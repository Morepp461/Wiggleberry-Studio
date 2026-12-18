import { createClient } from 'npm:@supabase/supabase-js@2.120.1';

const URL = Deno.env.get('SUPABASE_URL')!;
const ANON_KEY = Deno.env.get('SUPABASE_ANON_KEY')!;
const SERVICE_ROLE_KEY = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
const PROD = 'https://wiggleberry-studio-mu.vercel.app';
const PREVIEW = /^https:\/\/wiggleberry-studio-[a-z0-9-]+-morepp\.vercel\.app$/;
const allowed = (origin: string) => origin === PROD || origin === 'http://localhost:5173' || PREVIEW.test(origin);
const response = (body: unknown, status: number, origin: string) => new Response(JSON.stringify(body), {
  status, headers: { 'Content-Type':'application/json', 'Cache-Control':'no-store',
    'Access-Control-Allow-Origin':origin, 'Access-Control-Allow-Headers':'authorization, x-client-info, apikey, content-type',
    'Access-Control-Allow-Methods':'POST, OPTIONS', 'Vary':'Origin' },
});

Deno.serve(async (req: Request) => {
  const origin=req.headers.get('origin')||'';
  if(!allowed(origin))return response({error:'Origin not allowed'},403,'');
  if(req.method==='OPTIONS')return new Response('ok',{headers:{'Access-Control-Allow-Origin':origin,'Access-Control-Allow-Headers':'authorization, x-client-info, apikey, content-type','Access-Control-Allow-Methods':'POST, OPTIONS','Vary':'Origin'}});
  if(req.method!=='POST')return response({error:'Method not allowed'},405,origin);
  const authorization=req.headers.get('Authorization');
  if(!authorization?.startsWith('Bearer '))return response({error:'Authentication required'},401,origin);
  try{
    const userClient=createClient(URL,ANON_KEY,{global:{headers:{Authorization:authorization}},auth:{persistSession:false,autoRefreshToken:false}});
    const service=createClient(URL,SERVICE_ROLE_KEY,{auth:{persistSession:false,autoRefreshToken:false}});
    const {data:userData,error:userError}=await userClient.auth.getUser();
    if(userError||!userData.user)return response({error:'Invalid session'},401,origin);
    const body=await req.json().catch(()=>({}));
    const entitlementId=String(body?.entitlement_id||'');
    if(!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(entitlementId))
      return response({error:'A valid download entitlement is required'},400,origin);
    const {data,error}=await service.rpc('claim_product_download',{p_entitlement_id:entitlementId,p_buyer_user_id:userData.user.id});
    if(error)throw error;
    const file=Array.isArray(data)?data[0]:null;
    if(!file?.object_key)return response({error:'Download file is unavailable'},404,origin);
    const {data:signed,error:signedError}=await service.storage.from('product-files').createSignedUrl(file.object_key,60,{download:file.original_filename});
    if(signedError)throw signedError;
    return response({download_url:signed.signedUrl,expires_in_seconds:60,download_limit:1},200,origin);
  }catch(error){
    return response({error:error instanceof Error?error.message:'Download could not be authorized'},403,origin);
  }
});
