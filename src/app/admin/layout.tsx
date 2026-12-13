import { redirect } from "next/navigation";
import { getSessionUser } from "@/lib/auth/session";
import { AdminNav } from "@/components/admin/AdminNav";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getSessionUser();
  if (!session) {
    redirect("/login?next=/admin");
  }
  if (!session.profile?.is_active || !session.role) {
    redirect("/login?error=inactive");
  }

  return (
    <div className="flex min-h-screen flex-col bg-[var(--color-grey-100)] lg:flex-row">
      <AdminNav role={session.role} email={session.email} />
      <div className="flex-1 overflow-auto p-4 md:p-6">{children}</div>
    </div>
  );
}
