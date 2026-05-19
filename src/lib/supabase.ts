import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

// Kita mengekspor instance client supabase untuk digunakan di seluruh file
export const supabase = createClient(supabaseUrl, supabaseAnonKey);
