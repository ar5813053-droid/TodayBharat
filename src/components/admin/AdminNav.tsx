"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Newspaper,
  FolderTree,
  Tags,
  Video,
  Images,
  Zap,
  Home,
  ImageIcon,
  Mail,
  Users,
  Settings,
  Search,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import { useState } from "react";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";
import type { UserRole } from "@/types/database";

const NAV = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard, min: "reporter" as const },
  { href: "/admin/news", label: "News", icon: Newspaper, min: "reporter" as const },
  { href: "/admin/categories", label: "Categories", icon: FolderTree, min: "editor" as const },
  { href: "/admin/tags", label: "Tags", icon: Tags, min: "editor" as const },
  { href: "/admin/videos", label: "Videos", icon: Video, min: "editor" as const },
  { href: "/admin/photos", label: "Photos", icon: Images, min: "editor" as const },
  { href: "/admin/breaking", label: "Breaking", icon: Zap, min: "editor" as const },
  { href: "/admin/homepage", label: "Homepage", icon: Home, min: "editor" as const },
  { href: "/admin/media", label: "Media", icon: ImageIcon, min: "reporter" as const },
  { href: "/admin/messages", label: "Messages", icon: Mail, min: "editor" as const },
  { href: "/admin/users", label: "Users", icon: Users, min: "super_admin" as const },
  { href: "/admin/seo", label: "SEO", icon: Search, min: "super_admin" as const },
  { href: "/admin/settings", label: "Settings", icon: Settings, min: "super_admin" as const },
];

function allowed(role: UserRole | null, min: UserRole) {
  if (!role) return false;
  const order = { reporter: 1, editor: 2, super_admin: 3 };
  return order[role] >= order[min];
}

export function AdminNav({ role, email }: { role: UserRole | null; email?: string }) {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  async function logout() {
    if (isSupabaseConfigured()) {
      const supabase = createClient();
      await supabase.auth.signOut();
    }
    router.push("/login");
    router.refresh();
  }

  const items = NAV.filter((n) => allowed(role, n.min));

  return (
    <>
      <div className="flex items-center justify-between border-b border-[var(--color-grey-200)] bg-white px-4 py-3 lg:hidden">
        <span className="font-bold text-[var(--color-primary)]">Admin</span>
        <button type="button" onClick={() => setOpen((v) => !v)} aria-label="Toggle menu">
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      <aside
        className={`${open ? "block" : "hidden"} w-full border-r border-[var(--color-grey-200)] bg-[var(--color-grey-50)] lg:block lg:w-56 lg:shrink-0`}
      >
        <div className="hidden border-b border-[var(--color-grey-200)] px-4 py-4 lg:block">
          <Link href="/admin" className="text-lg font-bold">
            <span className="text-[var(--color-primary)]">Today</span>Bharat
          </Link>
          <p className="mt-1 truncate text-xs text-[var(--color-grey-500)]">{email}</p>
          <p className="text-[10px] uppercase tracking-wide text-[var(--color-grey-400)]">
            {role?.replace("_", " ") ?? "no role"}
          </p>
        </div>
        <nav className="flex flex-col gap-0.5 p-2">
          {items.map((item) => {
            const active =
              item.href === "/admin"
                ? pathname === "/admin"
                : pathname.startsWith(item.href);
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`flex items-center gap-2 rounded px-3 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "bg-[var(--color-primary)] text-white"
                    : "text-[var(--color-grey-700)] hover:bg-white"
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                {item.label}
              </Link>
            );
          })}
          <button
            type="button"
            onClick={logout}
            className="mt-2 flex items-center gap-2 rounded px-3 py-2 text-sm font-medium text-[var(--color-grey-700)] hover:bg-white"
          >
            <LogOut className="h-4 w-4" />
            Sign out
          </button>
          <Link
            href="/"
            className="px-3 py-2 text-xs text-[var(--color-grey-500)] hover:underline"
          >
            ← View site
          </Link>
        </nav>
      </aside>
    </>
  );
}
