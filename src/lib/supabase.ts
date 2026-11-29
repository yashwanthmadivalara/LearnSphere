import { createClient } from '@supabase/supabase-js';
import type { Database } from '../types/database';

const e2e = import.meta.env.VITE_E2E === 'true';
const url = e2e ? '' : import.meta.env.VITE_SUPABASE_URL;
const anonKey = e2e ? '' : import.meta.env.VITE_SUPABASE_ANON_KEY;

export const isSupabaseConfigured = Boolean(url && anonKey);
export const supabase = isSupabaseConfigured ? createClient<Database>(url, anonKey) : null;
