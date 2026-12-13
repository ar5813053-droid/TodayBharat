import { getSessionUser } from "@/lib/auth/session";
import { createClient } from "@/lib/supabase/server";
import { MediaUploader } from "@/components/admin/MediaUploader";
import { redirect } from "next/navigation";

type MediaItem = {
  id: string;
  url: string;
  alt_text: string | null;
  created_at: string;
};

export default async function MediaPage() {
  const session = await getSessionUser();
  if (!session) redirect("/login");
  const supabase = await createClient();

  let items: MediaItem[] = [];
  if (supabase) {
    const { data } = await supabase
      .from("media")
      .select("id, url, alt_text, created_at")
      .order("created_at", { ascending: false })
      .limit(40);
    items = (data as MediaItem[] | null) ?? [];
  }

  return (
    <div>
      <h1 className="mb-4 text-2xl font-bold">Media library</h1>
      <p className="mb-4 text-sm text-[var(--color-grey-600)]">
        Uploads go to the <code className="text-xs">news-media</code> Supabase Storage bucket.
      </p>
      <MediaUploader userId={session.id} />
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item) => (
          <figure key={item.id} className="overflow-hidden rounded border bg-white">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={item.url} alt={item.alt_text ?? ""} className="aspect-video w-full object-cover" />
            <figcaption className="truncate p-2 text-xs text-[var(--color-grey-500)]">
              {item.url}
            </figcaption>
          </figure>
        ))}
      </div>
      {items.length === 0 ? (
        <p className="mt-4 text-sm text-[var(--color-grey-500)]">No media uploaded yet.</p>
      ) : null}
    </div>
  );
}
