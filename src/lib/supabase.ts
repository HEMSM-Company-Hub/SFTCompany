import { createClient, SupabaseClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

let _supabase: SupabaseClient | null = null;

function getSupabase(): SupabaseClient | null {
  if (!supabaseUrl || !supabaseAnonKey) return null;
  if (!_supabase) {
    try {
      _supabase = createClient(supabaseUrl, supabaseAnonKey);
    } catch {
      return null;
    }
  }
  return _supabase;
}

export { getSupabase };

export interface Product {
  id: string;
  product_name: string;
  product_description: string;
  product_image: string | null;
  created_at: string;
}

export interface Service {
  id: string;
  service_name: string;
  service_description: string;
  service_icon: string | null;
  service_group: string | null;
  created_at: string;
}

export interface GalleryImage {
  id: string;
  image_url: string;
  image_label: string;
  image_description: string | null;
  image_category: string | null;
  display_order: number;
  created_at: string;
}

export interface ContactEnquiry {
  id: string;
  name: string;
  company: string | null;
  email: string;
  phone: string;
  service: string | null;
  message: string | null;
  status: string;
  created_at: string;
}
