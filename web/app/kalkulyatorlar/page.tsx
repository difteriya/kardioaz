import type { Metadata } from "next";
import Link from "next/link";
import { PulseMark } from "@/components/pulse-mark";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbSchema } from "@/lib/schema";
import { SITE } from "@/lib/site";
import { listPublishedCalculators } from "@/lib/calculators";

export const metadata: Metadata = {
  title: "Ürək sağlamlığı kalkulyatorları",
  description: "Ürək-damar riski və digər göstəriciləri hesablamaq üçün kalkulyatorlar. Nəticələr məlumat xarakterlidir və həkim müayinəsini əvəz etmir.",
  alternates: { canonical: "/kalkulyatorlar" },
};

export default async function CalculatorsPage() {
  const items = await listPublishedCalculators();
  return (
    <div className="mx-auto max-w-4xl px-5 pb-8 pt-14">
      <JsonLd data={[breadcrumbSchema([{ name: "Ana səhifə", url: "/" }, { name: "Kalkulyatorlar", url: "/kalkulyatorlar" }]), { "@context": "https://schema.org", "@type": "CollectionPage", name: "Ürək sağlamlığı kalkulyatorları", url: `${SITE.url}/kalkulyatorlar`, inLanguage: "az", hasPart: items.map((c) => ({ "@type": "WebPage", name: c.title, url: `${SITE.url}/kalkulyatorlar/${c.slug}` })) }]} />
      <p className="eyebrow eyebrow-tick">Alətlər</p>
      <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">Kalkulyatorlar</h1>
      <p className="mt-4 max-w-xl text-ink-soft">Hər kalkulyatorun nəyi ölçdüyü yanında yazılıb. Nəticələr yalnız məlumat üçündür və həkim müayinəsini əvəz etmir.</p>
      {!items.length ? (
        <p className="mt-10 text-ink-soft">Hələ kalkulyator əlavə olunmayıb.</p>
      ) : (
        <ul className="mt-10 grid gap-4">
          {items.map((c) => (
            <li key={c.id}>
              <Link href={`/kalkulyatorlar/${c.slug}`} className="card card-hover group flex items-start justify-between gap-4 p-6">
                <div>
                  <PulseMark className="h-2.5 w-11 text-pulse/70" />
                  <h2 className="mt-3 font-display text-xl font-semibold text-ink">{c.title}</h2>
                  <p className="mt-2 text-sm text-ink"><span className="eyebrow mr-2 text-ink-soft">Ölçür</span>{c.measures}</p>
                  {c.description && <p className="mt-2 text-sm leading-relaxed text-ink-soft">{c.description}</p>}
                </div>
                <span aria-hidden="true" className="mt-1 shrink-0 text-teal transition-transform group-hover:translate-x-1">→</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
