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
  const origin = req.headers.get('origin') || '';
  if (!allowed(origin)) return response({error:'Origin not allowed'},403,'');
  if (req.method === 'OPTIONS') return new Response('ok',{headers:{'Access-Control-Allow-Origin':origin,'Access-Control-Allow-Headers':'authorization, x-client-info, apikey, content-type','Access-Control-Allow-Methods':'POST, OPTIONS','Vary':'Origin'}});
  if (req.method !== 'POST') return response({error:'Method not allowed'},405,origin);
  const authorization = req.headers.get('Authorization');
  if (!authorization?.startsWith('Bearer ')) return response({error:'Authentication required'},401,origin);

  try {
    const userClient = createClient(URL, ANON_KEY, {global:{headers:{Authorization:authorization}},auth:{persistSession:false,autoRefreshToken:false}});
    const service = createClient(URL, SERVICE_ROLE_KEY, {auth:{persistSession:false,autoRefreshToken:false}});
    const {data:userData,error:userError}=await userClient.auth.getUser();
    const user=userData.user;
    if(userError||!user)return response({error:'Invalid session'},401,origin);

    const form=await req.formData();
    const productId=String(form.get('product_id')||'');
    const file=form.get('file');
    if(!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(productId)||!(file instanceof File))
      return response({error:'A valid product and PDF file are required'},400,origin);
    if(file.size<8||file.size>26214400||file.type!=='application/pdf'||!file.name.toLowerCase().endsWith('.pdf'))
      return response({error:'Upload a PDF file up to 25 MB'},400,origin);
    const bytes=new Uint8Array(await file.slice(0,8).arrayBuffer());
    if(new TextDecoder().decode(bytes.slice(0,5))!=='%PDF-')return response({error:'The uploaded file is not a valid PDF'},400,origin);

    const [{data:role},{data:store},{data:product,error:productError}]=await Promise.all([
      service.from('user_roles').select('role').eq('user_id',user.id).eq('role','seller').maybeSingle(),
      service.from('stores').select('id,status').eq('seller_user_id',user.id).eq('status','active').maybeSingle(),
      service.from('products').select('id,status').eq('id',productId).eq('seller_user_id',user.id).maybeSingle(),
    ]);
    if(!role||!store)return response({error:'An active approved seller account is required'},403,origin);
    if(productError||!product||!['draft','needs_changes'].includes(product.status))
      return response({error:'Only your own draft or returned product can receive a file'},403,origin);

    const {data:latestFile,error:versionError}=await service.from('product_files').select('version').eq('product_id',productId).order('version',{ascending:false}).limit(1).maybeSingle();
    if(versionError)throw versionError;
    const nextVersion=(latestFile?.version||0)+1;
    const key=`${user.id}/${productId}/v${nextVersion}-${crypto.randomUUID()}.pdf`;
    const hash=await crypto.subtle.digest('SHA-256',await file.arrayBuffer());
    const sha256=Array.from(new Uint8Array(hash)).map(v=>v.toString(16).padStart(2,'0')).join('');
    const {error:uploadError}=await service.storage.from('product-files').upload(key,file,{contentType:'application/pdf',upsert:false});
    if(uploadError)throw uploadError;
    const {data:metadata,error:metadataError}=await service.from('product_files').insert({
      product_id:productId,object_key:key,original_filename:file.name.slice(0,240),
      content_type:'application/pdf',file_size_bytes:file.size,sha256,uploaded_by:user.id,version:nextVersion,
    }).select('id,product_id,original_filename,file_size_bytes,version,created_at').single();
    if(metadataError){await service.storage.from('product-files').remove([key]);throw metadataError;}
    return response({file:metadata},200,origin);
  } catch(error) {
    return response({error:error instanceof Error?error.message:'Upload failed'},400,origin);
  }
});
