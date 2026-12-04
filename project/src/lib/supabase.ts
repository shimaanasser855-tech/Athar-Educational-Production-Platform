import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

function createUnavailableClient() {
  const result = async () => ({ data: null, error: null });
  const query = {
    select: () => query,
    eq: () => query,
    order: result,
    insert: () => query,
    maybeSingle: result,
  };

  return {
    from: () => query,
    auth: {
      getSession: async () => ({ data: { session: null }, error: null }),
      onAuthStateChange: () => ({ data: { subscription: { unsubscribe: () => undefined } } }),
      signUp: async () => ({ data: { user: null }, error: new Error('Supabase is not configured') }),
      signInWithPassword: async () => ({ data: { user: null }, error: new Error('Supabase is not configured') }),
    },
  } as unknown as SupabaseClient;
}

export const supabase = supabaseUrl && supabaseAnonKey
  ? createClient(supabaseUrl, supabaseAnonKey)
  : createUnavailableClient();
