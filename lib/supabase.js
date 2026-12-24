import { createClient } from "@supabase/supabase-js";

let cliente = null;

export function getSupabase() {
  if (cliente) return cliente;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) return null;
  cliente = createClient(url, key);
  return cliente;
}