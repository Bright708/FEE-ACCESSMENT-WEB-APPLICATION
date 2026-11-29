import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

// Browser client, or null when the env vars are not set (counting is then skipped).
// Only the public anon key belongs here: the database's Row Level Security lets
// this key insert rows and nothing else. No login, so no session is stored.
export const supabase =
  url && anonKey
    ? createClient(url, anonKey, { auth: { persistSession: false, autoRefreshToken: false } })
    : null
