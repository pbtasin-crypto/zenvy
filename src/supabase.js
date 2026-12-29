
import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://tsjauuvxnswxwimpejcb.supabase.co';

const SUPABASE_PUBLISHABLE_KEY =
  'YOUR_SUPABASE_PUBLISHABLE_KEY';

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
