
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.warn('Supabase environment variables are missing.');
}

export const supabase = createClient(
  supabaseUrl || 'https://tsjauuvxnswxwimpejcb.supabase.co',
  supabaseKey || 'sb_publishable_8kdpryJvpXQWNeKrMUM7-A_jF3zcQHh'
);
