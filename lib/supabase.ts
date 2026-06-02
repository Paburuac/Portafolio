import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "https://placeholder.supabase.co";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "placeholder";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Project = {
  id: string;
  name: string;
  description: string | null;
  image_url: string | null;
  github_url: string;
  tags: string[] | null;
  created_at: string;
};

export type ContactMessage = {
  id?: string;
  name: string;
  email: string;
  message: string;
  created_at?: string;
};
