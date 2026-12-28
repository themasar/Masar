import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://kjypxkeghopbebiotjll.supabase.co/';
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'sb_publishable__HjqagImzg-9xXnBLJ7zuQ_ZUwimUV7';

export const supabase = createClient(supabaseUrl, supabaseKey);
