"use client";

import { useEffect, useRef } from "react";

/**
 * Renders trusted calculator HTML inline. The HTML is server-rendered (so its
 * text is in the page source), but scripts injected through innerHTML never run,
 * so after mount each one is recreated to make the browser execute it.
 * Only for HTML added by trusted CMS administrators: it runs with full site access.
 */
export function CalculatorEmbed({ html }: { html: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    root.querySelectorAll("script:not([data-kc-run])").forEach((old) => {
      const fresh = document.createElement("script");
      for (const { name, value } of Array.from(old.attributes)) fresh.setAttribute(name, value);
      fresh.text = old.textContent ?? "";
      fresh.setAttribute("data-kc-run", "");
      old.replaceWith(fresh);
    });
  }, [html]);

  return <div ref={ref} className="calc-embed" dangerouslySetInnerHTML={{ __html: html }} suppressHydrationWarning />;
}
