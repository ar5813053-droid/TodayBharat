"use client";

import { useState } from "react";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";
import { MEDIA_BUCKET } from "@/lib/supabase/env";

const ALLOWED = ["image/jpeg", "image/png", "image/webp", "image/gif"];
const MAX_BYTES = 5 * 1024 * 1024;

export function MediaUploader({ userId }: { userId: string }) {
  const [progress, setProgress] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [url, setUrl] = useState<string | null>(null);

  async function onChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setError(null);
    setUrl(null);

    if (!ALLOWED.includes(file.type)) {
      setError("Only JPEG, PNG, WebP and GIF images are allowed.");
      return;
    }
    if (file.size > MAX_BYTES) {
      setError("File must be 5MB or smaller.");
      return;
    }
    if (!isSupabaseConfigured()) {
      setError("Supabase is not configured.");
      return;
    }

    try {
      setProgress(10);
      const supabase = createClient();
      const ext = file.name.split(".").pop() || "jpg";
      const path = `${userId}/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
      setProgress(40);
      const { error: uploadError } = await supabase.storage
        .from(MEDIA_BUCKET)
        .upload(path, file, { cacheControl: "3600", upsert: false });
      if (uploadError) throw uploadError;
      setProgress(70);
      const { data: publicData } = supabase.storage
        .from(MEDIA_BUCKET)
        .getPublicUrl(path);
      const publicUrl = publicData.publicUrl;
      await supabase.from("media").insert({
        storage_path: path,
        url: publicUrl,
        alt_text: file.name,
        mime_type: file.type,
        file_size: file.size,
        uploaded_by: userId,
      });
      setProgress(100);
      setUrl(publicUrl);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed");
      setProgress(null);
    }
  }

  return (
    <div className="rounded border border-[var(--color-grey-200)] bg-white p-4">
      <label className="mb-2 block text-sm font-medium">Upload image</label>
      <input type="file" accept={ALLOWED.join(",")} onChange={onChange} />
      {progress !== null ? (
        <div className="mt-3 h-2 w-full overflow-hidden rounded bg-[var(--color-grey-200)]">
          <div
            className="h-full bg-[var(--color-primary)] transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>
      ) : null}
      {error ? <p className="mt-2 text-sm text-red-600">{error}</p> : null}
      {url ? (
        <p className="mt-2 break-all text-xs text-[var(--color-grey-600)]">
          Uploaded: {url}
        </p>
      ) : null}
    </div>
  );
}
