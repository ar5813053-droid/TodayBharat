import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { getSupabaseEnv } from "./env";

function copyCookies(from: NextResponse, to: NextResponse) {
  from.cookies.getAll().forEach((cookie) => {
    to.cookies.set(cookie.name, cookie.value);
  });
  return to;
}

function safeNextPath(path: string | null | undefined): string {
  if (!path || !path.startsWith("/") || path.startsWith("//")) {
    return "/admin";
  }
  return path;
}

export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({ request });
  const { url, anonKey, isConfigured } = getSupabaseEnv();
  const path = request.nextUrl.pathname;

  if (!isConfigured || !url || !anonKey) {
    if (path.startsWith("/admin")) {
      const redirectUrl = request.nextUrl.clone();
      redirectUrl.pathname = "/login";
      redirectUrl.searchParams.set("next", path);
      return NextResponse.redirect(redirectUrl);
    }
    return supabaseResponse;
  }

  const supabase = createServerClient(url, anonKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(
        cookiesToSet: {
          name: string;
          value: string;
          options?: Record<string, unknown>;
        }[]
      ) {
        cookiesToSet.forEach(({ name, value }) => {
          request.cookies.set(name, value);
        });
        supabaseResponse = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) => {
          supabaseResponse.cookies.set(name, value, options as never);
        });
      },
    },
  });

  // Refresh session — must run before any redirect decision
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const isAuthPage =
    path === "/login" ||
    path === "/signup" ||
    path === "/forgot-password" ||
    path === "/reset-password";

  // Protected admin: require a user. Cookie jar from session refresh must travel with redirect.
  if (path.startsWith("/admin") && !user) {
    const redirectUrl = request.nextUrl.clone();
    redirectUrl.pathname = "/login";
    redirectUrl.search = "";
    redirectUrl.searchParams.set("next", path);
    const redirectResponse = NextResponse.redirect(redirectUrl);
    return copyCookies(supabaseResponse, redirectResponse);
  }

  // Authenticated users on auth pages → go to admin (or ?next=)
  // Do NOT bounce when the user was sent here for account issues (error=...)
  // That previously caused: /admin (no role) → /login → /admin → loop
  const authError = request.nextUrl.searchParams.get("error");
  if (isAuthPage && user && !authError) {
    const nextParam = request.nextUrl.searchParams.get("next");
    const redirectUrl = request.nextUrl.clone();
    redirectUrl.pathname = safeNextPath(nextParam);
    redirectUrl.search = "";
    const redirectResponse = NextResponse.redirect(redirectUrl);
    return copyCookies(supabaseResponse, redirectResponse);
  }

  return supabaseResponse;
}
