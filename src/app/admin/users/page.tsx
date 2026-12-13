import { createClient } from "@/lib/supabase/server";

export default async function Page() {
  const supabase = await createClient();
  
  return (
    <div>
      <h1 className="text-2xl font-bold">Users & roles</h1>
      <p className="mt-2 text-sm text-[var(--color-grey-600)]">
        Only Super Admins can change roles. Intended Super Admin identity: todaybharat1@hotmail.com — elevate only after that account registers and is verified.
      </p>
      {!supabase ? (
        <p className="mt-4 rounded border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
          Connect Supabase environment variables to manage this section.
        </p>
      ) : null}
    </div>
  );
}
