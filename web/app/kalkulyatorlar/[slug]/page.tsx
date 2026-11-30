import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CalculatorEmbed } from "@/components/calculator-embed";
import { embeddableHtml, getPublishedCalculator } from "@/lib/calculators";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = await getPublishedCalculator((await params).slug);
  if (!c) return { title: "Kalkulyator tapılmadı", robots: { index: false } };
  return {
    title: c.title,
    description: c.description || `${c.title}: ${c.measures}.`,
    alternates: { canonical: `/kalkulyatorlar/${c.slug}` },
  };
}

export default async function CalculatorPage({ params }: Props) {
  const c = await getPublishedCalculator((await params).slug);
  if (!c) notFound();
  return (
    <div className="mx-auto max-w-3xl px-5 pb-8 pt-14">
      <Link href="/kalkulyatorlar" className="text-sm text-teal hover:text-teal-deep">← Bütün kalkulyatorlar</Link>
      <h1 className="mt-4 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">{c.title}</h1>
      <p className="mt-3 text-ink-soft"><span className="eyebrow mr-2">Ölçür</span>{c.measures}</p>
      {c.description && <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink-soft">{c.description}</p>}
      <div className="mt-8"><CalculatorEmbed html={embeddableHtml(c.html)} /></div>
      <p className="mt-6 text-xs leading-relaxed text-ink-soft">Nəticə məlumat xarakterlidir, diaqnoz deyil və həkim müayinəsini əvəz etmir.</p>
    </div>
  );
}
