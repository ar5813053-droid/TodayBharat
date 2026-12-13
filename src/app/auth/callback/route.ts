import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

function safeInternalPath(next: string | null): string {
  if (!next || !next.startsWith("/") || next.startsWith("//")) {
    return "/admin";
  }
  return next;
}

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const next = safeInternalPath(searchParams.get("next"));

  if (code) {
    const supabase = await createClient();
    if (supabase) {
      const { error } = await supabase.auth.exchangeCodeForSession(code);
      if (error) {
        const login = new URL("/login", origin);
        login.searchParams.set("error", "verification");
        login.searchParams.set(
          "message",
          error.message || "Email verification failed. Try signing in."
        );
        return NextResponse.redirect(login);
      }
    }
  }

  // Prefer the request origin so preview and production both work.
  return NextResponse.redirect(new URL(next, origin));
}
