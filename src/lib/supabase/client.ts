"use client";

import { createBrowserClient } from "@supabase/ssr";
import type { Database } from "@/types/database";
import { getSupabaseEnv } from "./env";

export function createClient() {
  const { url, anonKey, isConfigured } = getSupabaseEnv();
  if (!isConfigured || !url || !anonKey) {
    throw new Error("Supabase is not configured in this environment");
  }
  return createBrowserClient<Database>(url, anonKey);
}

export function isSupabaseConfigured(): boolean {
  return getSupabaseEnv().isConfigured;
}
