import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface Car {
  id: string;
  name: string;
  type: string;
  price: number;
  image_url: string;
  description: string;
  features: string[];
  created_at: string;
  updated_at: string;
}
