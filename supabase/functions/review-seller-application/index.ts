import { createClient } from 'npm:@supabase/supabase-js@2.120.1';

const SUPABASE_URL = Deno.env.get('SUPABASE_URL')!;
const SUPABASE_ANON_KEY = Deno.env.get('SUPABASE_ANON_KEY')!;
const SUPABASE_SERVICE_ROLE_KEY = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
const PRODUCTION_ORIGIN = 'https://wiggleberry-studio-mu.vercel.app';
const PREVIEW_ORIGIN = /^https:\\/\\/wiggleberry-studio-[a-z0-9-]+-morepp\\.vercel\\.app$/;
const isAllowedOrigin = (origin: string) => origin === PRODUCTION_ORIGIN || origin === 'http://localhost:5173' || PREVIEW_ORIGIN.test(origin);

function response(body: unknown, status = 200, origin = '') {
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

Deno.serve(async (req: Request) => {
  const origin = req.headers.get('origin') || '';
  const allowedOrigin = isAllowedOrigin(origin) ? origin : '';
  if (req.method === 'OPTIONS') {
    if (!allowedOrigin) return new Response('Origin not allowed', { status: 403 });
    return new Response('ok', {
      headers: {
        'Access-Control-Allow-Origin': allowedOrigin,
        'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
        'Access-Control-Allow-Methods': 'POST, OPTIONS',
        'Vary': 'Origin',
      },
    });
  }
  if (req.method !== 'POST') return response({ error: 'Method not allowed' }, 405, allowedOrigin);
  if (!allowedOrigin) return response({ error: 'Origin not allowed' }, 403);

  const authorization = req.headers.get('Authorization');
  if (!authorization?.startsWith('Bearer ')) {
    return response({ error: 'Authentication required' }, 401, allowedOrigin);
  }

  const userClient = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    global: { headers: { Authorization: authorization } },
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const adminClient = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  const { data: userData, error: userError } = await userClient.auth.getUser();
  if (userError || !userData.user) {
    return response({ error: 'Invalid session' }, 401, allowedOrigin);
  }

  const { data: adminRole, error: roleError } = await adminClient
    .from('user_roles')
    .select('role')
    .eq('user_id', userData.user.id)
    .eq('role', 'admin')
    .maybeSingle();

  if (roleError || !adminRole) {
    return response({ error: 'Administrator access required' }, 403, allowedOrigin);
  }

  let payload: { applicationId?: string; decision?: string; note?: string };
  try {
    payload = await req.json();
  } catch {
    return response({ error: 'Invalid JSON body' }, 400, allowedOrigin);
  }

  if (!payload.applicationId || !['approved', 'rejected', 'needs_information'].includes(payload.decision || '')) {
    return response({ error: 'A valid applicationId and decision are required' }, 400, allowedOrigin);
  }

  const { data, error } = await adminClient.rpc('admin_review_seller_application', {
    p_application_id: payload.applicationId,
    p_decision: payload.decision,
    p_note: typeof payload.note === 'string' ? payload.note.slice(0, 2000) : null,
    p_admin_user_id: userData.user.id,
  });

  if (error) {
    const status = error.code === 'P0002' ? 404 : error.code === '42501' ? 403 : 400;
    return response({ error: error.message }, status, allowedOrigin);
  }

  return response({ data }, 200, allowedOrigin);
});
