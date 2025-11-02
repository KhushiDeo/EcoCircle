import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

let supabaseInstance = null;

try {
  // We will only attempt to create a client if the URL is not a placeholder and seems valid.
  // The createClient function itself will throw a detailed error if the URL is malformed.
  if (supabaseUrl && supabaseAnonKey && !supabaseUrl.includes('YOUR_SUPABASE_URL') && supabaseUrl.startsWith('https')) {
    supabaseInstance = createClient(supabaseUrl, supabaseAnonKey);
  }
} catch (error) {
  console.error("Supabase initialization failed:", error.message);
  // If createClient throws, supabaseInstance remains null, preventing a crash.
}

export const supabase = supabaseInstance;
