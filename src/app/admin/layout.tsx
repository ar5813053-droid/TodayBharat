import Link from "next/link";
import { redirect } from "next/navigation";
import { getSessionUser } from "@/lib/auth/session";
import { AdminNav } from "@/components/admin/AdminNav";
import { SignOutButton } from "@/components/auth/SignOutButton";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getSessionUser();

  // Not authenticated — middleware should catch this; belt-and-suspenders.
  if (!session) {
    redirect("/login?next=/admin");
  }

  // Authenticated but profile missing, inactive, or no role:
  // NEVER redirect back to /login (that causes ERR_TOO_MANY_REDIRECTS).
  // RBAC: still deny admin UI until a valid active role exists.
  if (!session.profile || !session.profile.is_active || !session.role) {
    return (
      <div className="mx-auto flex min-h-screen max-w-lg flex-col justify-center px-4 py-16">
        <h1 className="text-2xl font-bold text-[var(--color-black)]">
          Account not ready for admin access
        </h1>
        <p className="mt-3 text-sm text-[var(--color-grey-600)]">
          You are signed in as{" "}
          <span className="font-medium text-[var(--color-black)]">
            {session.email ?? "unknown"}
          </span>
          , but your staff profile is missing, inactive, or has no role assigned
          yet.
        </p>
        <ul className="mt-4 list-disc space-y-1 pl-5 text-sm text-[var(--color-grey-600)]">
          <li>
            New accounts start as Reporter after the profile row is created by
            the auth trigger.
          </li>
          <li>
            If you just verified your email, wait a moment and refresh this page.
          </li>
          <li>
            Super Admin privileges are never granted automatically — an existing
            administrator must assign roles.
          </li>
        </ul>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/admin"
            className="bg-[var(--color-primary)] px-4 py-2 text-sm font-semibold text-white"
          >
            Retry
          </Link>
          <Link
            href="/"
            className="border border-[var(--color-grey-300)] bg-white px-4 py-2 text-sm font-semibold"
          >
            View site
          </Link>
          <SignOutButton />
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-[var(--color-grey-100)] lg:flex-row">
      <AdminNav role={session.role} email={session.email} />
      <div className="flex-1 overflow-auto p-4 md:p-6">{children}</div>
    </div>
  );
}
