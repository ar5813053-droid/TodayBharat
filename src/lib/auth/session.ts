import { createClient } from "@/lib/supabase/server";
import type { Profile, UserRole } from "@/types/database";

export type SessionUser = {
  id: string;
  email: string | undefined;
  profile: Profile | null;
  role: UserRole | null;
};

export async function getSessionUser(): Promise<SessionUser | null> {
  const supabase = await createClient();
  if (!supabase) return null;

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .maybeSingle();

  const typed = profile as Profile | null;

  return {
    id: user.id,
    email: user.email,
    profile: typed,
    role: typed?.role ?? null,
  };
}

export async function requireStaff(): Promise<SessionUser> {
  const session = await getSessionUser();
  if (!session || !session.role) {
    throw new Error("Unauthorized");
  }
  if (!session.profile?.is_active) {
    throw new Error("Account inactive");
  }
  return session;
}
