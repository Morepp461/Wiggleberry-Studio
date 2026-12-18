import { createClient } from 'npm:@supabase/supabase-js@2.120.1';
const URL=Deno.env.get('SUPABASE_URL')!;
const ANON_KEY=Deno.env.get('SUPABASE_ANON_KEY')!;
const SERVICE_ROLE_KEY=Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
const PROD='https://wiggleberry-studio-mu.vercel.app';
const PREVIEW=/^https:\/\/wiggleberry-studio-[a-z0-9-]+-morepp\.vercel\.app$/;
const allowed=(origin:string)=>origin===PROD||origin==='http://localhost:5173'||PREVIEW.test(origin);
const respond=(body:unknown,status:number,origin:string)=>new Response(JSON.stringify(body),{status,headers:{'Content-Type':'application/json','Cache-Control':'no-store','Access-Control-Allow-Origin':origin,'Access-Control-Allow-Headers':'authorization, x-client-info, apikey, content-type','Access-Control-Allow-Methods':'POST, OPTIONS','Vary':'Origin'}});
Deno.serve(async(req:Request)=>{
 const origin=req.headers.get('origin')||'';
 if(!allowed(origin))return respond({error:'Origin not allowed'},403,'');
 if(req.method==='OPTIONS')return new Response('ok',{headers:{'Access-Control-Allow-Origin':origin,'Access-Control-Allow-Headers':'authorization, x-client-info, apikey, content-type','Access-Control-Allow-Methods':'POST, OPTIONS','Vary':'Origin'}});
 if(req.method!=='POST')return respond({error:'Method not allowed'},405,origin);
 const authorization=req.headers.get('Authorization');
 if(!authorization?.startsWith('Bearer '))return respond({error:'Authentication required'},401,origin);
 const userClient=createClient(URL,ANON_KEY,{global:{headers:{Authorization:authorization}},auth:{persistSession:false,autoRefreshToken:false}});
 const service=createClient(URL,SERVICE_ROLE_KEY,{auth:{persistSession:false,autoRefreshToken:false}});
 const {data:userData,error:userError}=await userClient.auth.getUser();
 const user=userData.user;
 if(userError||!user)return respond({error:'Invalid session'},401,origin);
 const {data:role}=await service.from('user_roles').select('role').eq('user_id',user.id).eq('role','seller').maybeSingle();
 if(!role)return respond({error:'Active seller role required'},403,origin);
 const {data:items,error}=await service.from('order_items')
  .select('id,order_id,product_title_snapshot,quantity,unit_price_cents,line_total_cents,currency,created_at,orders(id,status,created_at)')
  .eq('seller_user_id',user.id).order('created_at',{ascending:false}).limit(100);
 if(error)return respond({error:'Seller order history could not be loaded'},500,origin);
 const safe=(items||[]).map(item=>({id:item.id,order_id:item.order_id,product_title:item.product_title_snapshot,quantity:item.quantity,unit_price_cents:item.unit_price_cents,line_total_cents:item.line_total_cents,currency:item.currency,order_status:Array.isArray(item.orders)?item.orders[0]?.status:item.orders?.status,order_created_at:Array.isArray(item.orders)?item.orders[0]?.created_at:item.orders?.created_at}));
 return respond({orders:safe},200,origin);
});
