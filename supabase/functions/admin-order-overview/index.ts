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
 if(userError||!userData.user)return respond({error:'Invalid session'},401,origin);
 const {data:role}=await service.from('user_roles').select('role').eq('user_id',userData.user.id).eq('role','admin').maybeSingle();
 if(!role)return respond({error:'Administrator access required'},403,origin);
 const [orders,products,sellers]=await Promise.all([
  service.from('orders').select('id,buyer_user_id,status,total_cents,currency,created_at,order_items(product_title_snapshot,quantity,line_total_cents)').order('created_at',{ascending:false}).limit(50),
  service.from('products').select('id',{count:'exact',head:true}),
  service.from('seller_applications').select('id',{count:'exact',head:true}).eq('status','submitted')
 ]);
 if(orders.error||products.error||sellers.error)return respond({error:'Admin overview could not be loaded'},500,origin);
 const recent=(orders.data||[]).map(order=>({id:order.id,buyer_user_id:order.buyer_user_id,status:order.status,total_cents:order.total_cents,currency:order.currency,created_at:order.created_at,items:order.order_items||[]}));
 return respond({metrics:{orders:recent.length,products:products.count||0,pending_seller_applications:sellers.count||0},recent_orders:recent},200,origin);
});
