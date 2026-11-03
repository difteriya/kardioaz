import { Children, cloneElement, isValidElement, type ReactNode } from "react";
import { LOCALIZED_PATHS, localizedPath } from "@/lib/i18n";
export type Messages = Record<string, string>;
export const normalText = (s: string) => s.replace(/\s+/g, " ").trim();
const textProps = new Set(["title", "description", "label", "eyebrow", "alt", "aria-label", "placeholder", "name", "desc", "question", "answer"]);
// Translate display values only, never URLs, CSS classes, field names, IDs or CMS article content.
export function localizeTree(node: ReactNode, messages: Messages, locale: string, collect?: Set<string>): ReactNode {
  function text(s: string) {
    const key = normalText(s); if (!key || !/[\p{L}]/u.test(key)) return s;
    collect?.add(key);
    const translated = messages[key];
    return translated === undefined ? s : `${/^\s/.test(s) ? " " : ""}${translated}${/\s$/.test(s) ? " " : ""}`;
  }
  function displayValue(v: unknown, key: string): unknown {
    if (typeof v === "string" && key === "href" && v.startsWith("/")) return translateLink(v);
    if (typeof v === "string") return textProps.has(key) ? text(v) : v;
    if (Array.isArray(v)) return v.map(x => displayValue(x, key));
    if (v && typeof v === "object" && !isValidElement(v)) return Object.fromEntries(Object.entries(v).map(([k,x]) => [k, displayValue(x,k)]));
    return v;
  }
  function translateLink(value: string) {
    const [path, anchor] = value.split("#");
    return LOCALIZED_PATHS.includes(path) ? localizedPath(path,locale) + (anchor ? `#${anchor}` : "") : value;
  }
  return Children.map(node, child => {
    if (typeof child === "string") return text(child);
    if (!isValidElement<Record<string, unknown>>(child)) return child;
    const props: Record<string, unknown> = {};
    // Original JSON-LD belongs to the AZ page; localized routes supply their own schema.
    if (child.type === "script" || "data" in child.props && typeof child.type !== "string") return null;
    for (const [key, value] of Object.entries(child.props)) {
      if (key === "children") props.children = localizeTree(value as ReactNode, messages, locale, collect);
      else if (key === "href" && typeof value === "string") props.href = translateLink(value);
      else if (["cta", "tabs"].includes(key) || textProps.has(key) && !(key === "name" && typeof child.type === "string")) props[key] = displayValue(value, key);
    }
    return cloneElement(child, props);
  });
}
