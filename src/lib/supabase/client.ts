"use client";

import { createBrowserClient } from "@supabase/ssr";
import { getSupabaseEnv } from "./env";

export function createClient() {
  const { url, anonKey, isConfigured } = getSupabaseEnv();
  if (!isConfigured || !url || !anonKey) {
    throw new Error("Supabase is not configured in this environment");
  }
  return createBrowserClient(url, anonKey);
}

export function isSupabaseConfigured(): boolean {
  return getSupabaseEnv().isConfigured;
}
