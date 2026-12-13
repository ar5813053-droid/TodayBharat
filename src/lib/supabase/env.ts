/**
 * Environment helpers for Supabase.
 * Missing vars must not crash the public site in CI; admin/auth paths check explicitly.
 */

export function getSupabaseEnv(): {
  url: string | undefined;
  anonKey: string | undefined;
  isConfigured: boolean;
} {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  return {
    url,
    anonKey,
    isConfigured: Boolean(url && anonKey),
  };
}

export function requireSupabaseEnv(): { url: string; anonKey: string } {
  const { url, anonKey } = getSupabaseEnv();
  if (!url || !anonKey) {
    throw new Error(
      "Missing NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_ANON_KEY"
    );
  }
  return { url, anonKey };
}

/** Intended Super Admin email — assignment happens only via verified backend process. */
export const INTENDED_SUPER_ADMIN_EMAIL = "todaybharat1@hotmail.com";

export const MEDIA_BUCKET = "news-media";
