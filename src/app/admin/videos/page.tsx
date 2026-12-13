import { createClient } from "@/lib/supabase/server";

export default async function Page() {
  const supabase = await createClient();
  
  return (
    <div>
      <h1 className="text-2xl font-bold">Videos</h1>
      <p className="mt-2 text-sm text-[var(--color-grey-600)]">
        Register YouTube and Instagram embeds. Do not download or re-host Instagram video files.
      </p>
      {!supabase ? (
        <p className="mt-4 rounded border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
          Connect Supabase environment variables to manage this section.
        </p>
      ) : null}
    </div>
  );
}
