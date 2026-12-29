
import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://tsjauuvxnswxwimpejcb.supabase.co';

const SUPABASE_PUBLISHABLE_KEY =
  'sb_publishable_8kdpryJvpXQWNeKrMUM7-A_jF3zcQHh';

export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY,
  {
    auth: {
      autoRefreshToken: true,
      persistSession: true,
      detectSessionInUrl: true
    }
  }
);
