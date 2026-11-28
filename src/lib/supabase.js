import { createClient } from '@supabase/supabase-js'

// Browser client. Only the public anon key belongs here; access is enforced
// by Row Level Security in the database, never by hiding this key.
export const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY,
)
