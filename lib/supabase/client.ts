import { createClient } from '@supabase/supabase-js'

const url = process.env.NEXT_PUBLIC_SUPABASE_URL
const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

// Verdadeiro só quando há credenciais reais (não vazias e não placeholder).
export function isSupabaseConfigured(): boolean {
  return !!url && !!anon && !url.includes('placeholder')
}

// Fallback inofensivo para não quebrar o build/prerender quando ainda não há .env.local real.
export const supabaseBrowser = createClient(
  url ?? 'https://placeholder.supabase.co',
  anon ?? 'placeholder-anon-key',
  { auth: { persistSession: true, autoRefreshToken: true } },
)
