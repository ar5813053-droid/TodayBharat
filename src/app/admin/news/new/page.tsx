import { redirect } from "next/navigation";
import { getSessionUser } from "@/lib/auth/session";
import { createClient } from "@/lib/supabase/server";
import { ArticleForm } from "@/components/admin/ArticleForm";

export default async function NewArticlePage() {
  const session = await getSessionUser();
  if (!session?.role) redirect("/login");

  const supabase = await createClient();
  let categories: { id: string; name: string; slug: string }[] = [];
  if (supabase) {
    const { data } = await supabase
      .from("categories")
      .select("id, name, slug")
      .eq("is_active", true)
      .order("sort_order");
    categories = (data as { id: string; name: string; slug: string }[] | null) ?? [];
  }

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">New article</h1>
      <ArticleForm
        mode="create"
        role={session.role}
        authorId={session.id}
        categories={categories}
      />
    </div>
  );
}
