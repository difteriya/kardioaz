"use client";

import { useEffect, useState } from "react";
import { useLocale } from "./locale-context";

export function PostViews({ slug }: { slug: string }) {
  const [result, setResult] = useState<{ slug: string; views: number } | null>(null);
  const { locale } = useLocale();

  useEffect(() => {
    let disposed = false;
    let started = false;
    let timer: ReturnType<typeof setTimeout> | undefined;

    function schedule() {
      if (started || document.visibilityState !== "visible") return;
      clearTimeout(timer);
      // Deferring also cancels the probe effect in React development StrictMode.
      timer = setTimeout(async () => {
        if (document.visibilityState !== "visible") return;
        started = true;
        try {
          const response = await fetch(`/api/post-views?slug=${encodeURIComponent(slug)}`, {
            method: "POST",
            cache: "no-store",
          });
          if (!response.ok || response.status === 204) return;
          const data = await response.json();
          if (!disposed && Number.isSafeInteger(data.views) && data.views >= 1) {
            setResult({ slug, views: data.views });
          }
        } catch {
          // A failed counter must never interrupt the article or show a false zero.
        }
      }, 300);
    }

    schedule();
    document.addEventListener("visibilitychange", schedule);
    return () => {
      disposed = true;
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", schedule);
    };
  }, [slug]);

  if (result?.slug !== slug) return null;
  const label = locale === "en" ? "views" : locale === "ru" ? "просмотров" : "baxış";

  return (
    <span className="inline-flex items-center gap-1.5">
      <span aria-hidden>·</span>
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-4 w-4">
        <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
        <circle cx="12" cy="12" r="3" />
      </svg>
      {new Intl.NumberFormat(locale).format(result.views)} {label}
    </span>
  );
}
