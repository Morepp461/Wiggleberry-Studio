import { createClient } from 'npm:@supabase/supabase-js@2.120.1';

const SUPABASE_URL = Deno.env.get('SUPABASE_URL')!;
const SUPABASE_ANON_KEY = Deno.env.get('SUPABASE_ANON_KEY')!;
const SUPABASE_SERVICE_ROLE_KEY = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
const PRODUCTION_ORIGIN = 'https://wiggleberry-studio-mu.vercel.app';
const PREVIEW_ORIGIN = /^https:\\/\\/wiggleberry-studio-[a-z0-9-]+-morepp\\.vercel\\.app$/;
const isAllowedOrigin = (origin: string) => origin === PRODUCTION_ORIGIN || origin === 'http://localhost:5173' || PREVIEW_ORIGIN.test(origin);

function respond(body: unknown, status: number, origin: string) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'no-store',
      'Access-Control-Allow-Origin': origin,
      'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Vary': 'Origin',
    },
  });
}

Deno.serve(async (request: Request) => {
  const origin = request.headers.get('origin') || '';
  if (!isAllowedOrigin(origin)) return respond({ error: 'Origin not allowed' }, 403, '');
  if (request.method === 'OPTIONS') {
    return new Response('ok', {
      headers: {
        'Access-Control-Allow-Origin': origin,
        'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
        'Access-Control-Allow-Methods': 'POST, OPTIONS',
        'Vary': 'Origin',
      },
    });
  }
  if (request.method !== 'POST') return respond({ error: 'Method not allowed' }, 405, origin);

  const authorization = request.headers.get('Authorization');
  if (!authorization?.startsWith('Bearer ')) return respond({ error: 'Authentication required' }, 401, origin);

  const userClient = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    global: { headers: { Authorization: authorization } },
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const adminClient = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  const { data: userData, error: userError } = await userClient.auth.getUser();
  if (userError || !userData.user) return respond({ error: 'Invalid session' }, 401, origin);

  const { data: adminRole, error: roleError } = await adminClient
    .from('user_roles')
    .select('role')
    .eq('user_id', userData.user.id)
    .eq('role', 'admin')
    .maybeSingle();
  if (roleError || !adminRole) return respond({ error: 'Administrator access required' }, 403, origin);

  let payload: { productId?: string; decision?: string; note?: string };
  try { payload = await request.json(); }
  catch { return respond({ error: 'Invalid JSON body' }, 400, origin); }

  if (!payload.productId || !['approved', 'rejected', 'needs_changes', 'published', 'suspended'].includes(payload.decision || '')) {
    return respond({ error: 'A valid productId and decision are required' }, 400, origin);
  }

  const { data, error } = await adminClient.rpc('admin_review_product', {
    p_product_id: payload.productId,
    p_decision: payload.decision,
    p_note: typeof payload.note === 'string' ? payload.note.slice(0, 2000) : null,
    p_admin_user_id: userData.user.id,
  });
  if (error) {
    const status = error.code === 'P0002' ? 404 : error.code === '42501' ? 403 : 400;
    return respond({ error: error.message }, status, origin);
  }
  return respond({ data }, 200, origin);
});
