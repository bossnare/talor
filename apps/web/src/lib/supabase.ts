import { createClient } from '@supabase/supabase-js'

// Fallbacks only keep `next build` working when env vars are missing.
export const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL || 'http://localhost:54321',
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'missing-anon-key',
)
