import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Also read NEXT_PUBLIC_* variables: the Vercel + Supabase integration adds
  // NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY automatically.
  // (Only public keys use these prefixes; the service-role key is never exposed.)
  envPrefix: ['VITE_', 'NEXT_PUBLIC_'],
});
