import "react-native-url-polyfill/auto";

import AsyncStorage from "@react-native-async-storage/async-storage";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL?.trim() ?? "";
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY?.trim() ?? "";

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

export const supabaseStatus = isSupabaseConfigured
  ? "Supabase configurado para autenticacao."
  : "Supabase ainda nao esta configurado. Preencha o .env para ativar login real.";

class SupabaseNotConfiguredError extends Error {
  constructor() {
    super(supabaseStatus);
    this.name = "SupabaseNotConfiguredError";
  }
}

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        autoRefreshToken: true,
        detectSessionInUrl: false,
        persistSession: true,
        storage: AsyncStorage
      }
    })
  : null;

export function getSupabaseClient() {
  return supabase;
}

export function requireSupabaseClient() {
  if (!supabase) {
    throw new SupabaseNotConfiguredError();
  }

  return supabase;
}

export function getSupabaseConfigStatus() {
  return {
    isConfigured: isSupabaseConfigured,
    message: supabaseStatus
  };
}

export const supabasePlannedAreas = [
  "auth",
  "profiles",
  "progress",
  "favorites",
  "review_queue"
] as const;
