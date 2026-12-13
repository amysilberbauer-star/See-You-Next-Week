import { localBackend } from './localBackend';
import { createSupabaseBackend } from './supabaseBackend';
import type { Backend } from './types';

const env = import.meta.env;

// Either naming works: VITE_* (set by hand) or NEXT_PUBLIC_* (set by the
// Vercel + Supabase integration).
const url = (env.VITE_SUPABASE_URL || env.NEXT_PUBLIC_SUPABASE_URL) as string | undefined;
const key = (env.VITE_SUPABASE_ANON_KEY ||
  env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY) as string | undefined;

/** Supabase when its keys are set, otherwise this browser only (test mode). */
export const backend: Backend = url && key ? createSupabaseBackend(url, key) : localBackend;
