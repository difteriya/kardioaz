"use client";
import { useEffect, useState } from "react";
type WpState = { id: number; status: string; stale: boolean; edit_url: string } | null;
type Source = { key: string; source: string; title: string; kind: string; wp?: Record<string, WpState> };
type Translation = { source_key: string; locale: string; source_hash: string; translated_text: string; status: string };
const calculatorFields = { title: "Ad", measures: "Nəyi ölçür", description: "Təsvir", html: "HTML kod (mətnlər və nəticə mesajları tərcümə olunur)" };
const fields = { title: "Başlıq", excerpt: "Xülasə", body: "Məqalənin tam mətni", seoTitle: "Axtarış başlığı", description: "Axtarış təsviri" };
function document(text: string): Record<string,string> { try { return JSON.parse(text); } catch { return {}; } }
export function TranslationAdmin() {
  const [sources, setSources] = useState<Source[]>([]), [rows,setRows] = useState<Translation[]>([]);
  const [key,setKey] = useState(""), [locale,setLocale] = useState("en"), [text,setText] = useState("");
  const [reviewed,setReviewed] = useState(false), [message,setMessage] = useState(""), [busy,setBusy] = useState(false), [provider,setProvider] = useState(false), [hash,setHash] = useState(""), [siteReviewed,setSiteReviewed] = useState(false), [wpConfigured,setWpConfigured] = useState(false);
  const source = sources.find(s => s.key === key), docFields = source?.kind === "calculator" ? calculatorFields : fields, row = rows.find(r => r.source_key === key && r.locale === locale);
  function receive(d: { sources: Source[]; translations: Translation[]; providerConfigured: boolean; wpConfigured?: boolean }) { setSources(d.sources); setRows(d.translations); setProvider(d.providerConfigured); setWpConfigured(!!d.wpConfigured); }
  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/admin/translations", { signal: controller.signal }).then(async res => { const d = await res.json(); if (!res.ok) { setMessage(d.error || "Əvvəl admin panelində daxil olun."); return; } receive(d); }).catch(e => { if (e.name !== "AbortError") setMessage("Bağlantı xətası."); });
    return () => controller.abort();
  }, []);
  function select(nextKey: string, nextLocale: string) { setKey(nextKey); setLocale(nextLocale); setReviewed(false); setMessage(""); const existing = rows.find(r => r.source_key === nextKey && r.locale === nextLocale); setText(existing?.translated_text || ""); setHash(existing?.source_hash || ""); }
  async function submit(action: string) {
    setBusy(true); setMessage("");
    try { const res = await fetch("/api/admin/translations", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ key, locale, text, action, reviewed, sourceHash: hash }) }); const d = await res.json(); if (!res.ok) { setMessage(d.error || "Əməliyyat alınmadı."); return; } setText(d.text); setHash(d.sourceHash); setMessage("Saxlanıldı."); setReviewed(false); const refreshed = await fetch("/api/admin/translations"); if (refreshed.ok) receive(await refreshed.json()); } catch { setMessage("Bağlantı xətası."); } finally { setBusy(false); }
  }
  async function refresh() { const r = await fetch("/api/admin/translations"); if (r.ok) receive(await r.json()); }
  // One request per source, so a long run survives proxy timeouts; stops at the first error.
  async function generateMissing() {
    const missing = sources.filter(s => s.kind === "post" ? wpConfigured && !s.wp?.[locale] : !rows.some(r => r.source_key === s.key && r.locale === locale));
    if (!missing.length) { setMessage("Çatışmayan tərcümə yoxdur."); return; }
    setBusy(true); let done = 0;
    for (const s of missing) {
      setMessage(`Qaralama yaradılır: ${done + 1}/${missing.length} — ${s.title.slice(0, 60)}`);
      try {
        const res = await fetch("/api/admin/translations", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ key: s.key, locale, action: s.kind === "post" ? "generate-wp" : "generate" }) });
        if (!res.ok) { const d = await res.json().catch(() => ({})); setMessage(`Dayandı (${done}/${missing.length}): ${d.error || res.status}`); break; }
      } catch { setMessage(`Bağlantı xətası (${done}/${missing.length}).`); break; }
      done++;
      if (done === missing.length) setMessage(`${done} qaralama yaradıldı. Hər birini yoxlayıb yayımlayın.`);
    }
    await refresh(); setBusy(false);
  }
  async function generateWp(sourceKey: string) {
    setBusy(true); setMessage("");
    try {
      const res = await fetch("/api/admin/translations", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ key: sourceKey, locale, action: "generate-wp" }) });
      const d = await res.json(); setMessage(res.ok ? "Qaralama WordPress-də yaradıldı. Orada oxuyub redaktə edin və yayımlayın." : d.error || "Əməliyyat alınmadı.");
      await refresh();
    } catch { setMessage("Bağlantı xətası."); } finally { setBusy(false); }
  }
  async function publishSite() {
    setBusy(true); setMessage("");
    try {
      const res = await fetch("/api/admin/translations", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ locale, action: "publish-site", reviewed: siteReviewed }) });
      const d = await res.json(); setMessage(res.ok ? `${d.published} sayt mətni yayımlandı${d.missing ? `, ${d.missing} mətnin tərcüməsi yoxdur` : ""}.` : d.error || "Əməliyyat alınmadı.");
      setSiteReviewed(false); await refresh();
    } catch { setMessage("Bağlantı xətası."); } finally { setBusy(false); }
  }
  return <div className="space-y-5">
    <p>Yalnız Azərbaycan dilindəki məqalələr bu siyahıdadır. İngilis və alman orijinalları qorunur. Məqalə tərcümələri WordPress-də redaktə və yayım olunur; sayt və kalkulyator mətnləri isə burada.</p>
    <p>Sayt mətnlərinin EN/RU qaralamaları lokal hazırlanıb; hər dil üçün yoxlayıb yayımlayın.</p>
    <label>Mənbə<select className="tool-input" value={key} onChange={e => select(e.target.value,locale)}><option value="">Seçin</option>{sources.map(s => <option value={s.key} key={s.key}>{s.kind === "post" ? "Məqalə" : s.kind === "calculator" ? "Kalkulyator" : "Sayt"}: {s.title.slice(0,100)}</option>)}</select></label>
    <label>Dil<select className="tool-input" value={locale} onChange={e => select(key,e.target.value)}><option value="en">English</option><option value="ru">Русский</option></select></label>
    <div className="card space-y-3 p-5">
      <h2 className="font-display text-lg font-semibold">Toplu əməliyyatlar ({locale === "en" ? "English" : "Русский"})</h2>
      {provider && <button className="tool-button" disabled={busy} onClick={generateMissing}>Çatışmayan bütün tərcümələr üçün qaralama yarat</button>}
      <p className="text-sm">Yalnız hələ tərcüməsi olmayan mənbələr üçün qaralama yaradır, mövcud tərcümələrə toxunmur və heç nəyi yayımlamır.</p>
      <label className="flex items-start gap-2 text-sm"><input type="checkbox" checked={siteReviewed} onChange={e => setSiteReviewed(e.target.checked)} />Bütün sayt mətnlərinin bu dildəki tərcüməsini oxuyub təsdiqləmişəm.</label>
      <button className="tool-button" disabled={busy || !siteReviewed} onClick={publishSite}>Bütün sayt mətnlərini yayımla</button>
    </div>
    {source?.kind === "post" && <div className="card space-y-3 p-5">
      <p>Məqalə tərcümələri WordPress-də (Polylang) saxlanılır, orada redaktə və yayım olunur.</p>
      <p>Status: {!source.wp ? "WordPress ilə əlaqə qurulmayıb (WP_APP_USER, WP_APP_PASSWORD)" : !source.wp[locale] ? "Hazırlanmayıb" : source.wp[locale]?.status === "publish" ? "Yayımlanıb" : "Qaralama"}{source.wp?.[locale]?.stale ? " · orijinal dəyişib, yenidən baxın" : ""}</p>
      {source.wp?.[locale]?.edit_url && <a className="text-teal underline" href={source.wp[locale]?.edit_url} target="_blank" rel="noreferrer">WordPress-də aç və redaktə et</a>}
      {provider && wpConfigured && source.wp && !source.wp[locale] && <button className="tool-button" disabled={busy} onClick={() => generateWp(source.key)}>Claude ilə WordPress-də qaralama yarat</button>}
    </div>}
    {source && source.kind !== "post" && <>
      <p>Status: {row?.status === "published" ? "Yayımlanıb" : row ? "Qaralama" : "Hazırlanmayıb"}</p>
      <details><summary>Orijinal mətn</summary><div className="max-h-96 overflow-auto whitespace-pre-wrap text-sm">{source.kind !== "site" ? Object.entries(docFields).map(([field,label]) => <div key={field} className="mt-4"><strong>{label}</strong><p>{document(source.source)[field]}</p></div>) : source.source}</div></details>
      {source.kind !== "site" ? Object.entries(docFields).map(([field,label]) => <label className="block" key={field}>{label}<textarea className={`tool-input ${field === "body" || field === "html" ? "min-h-96" : "min-h-20"}`} value={document(text)[field] || ""} onChange={e => { setText(JSON.stringify({...document(text),[field]:e.target.value})); setReviewed(false); }} /></label>) : <label className="block">Tərcümə<textarea className="tool-input min-h-40" value={text} onChange={e => { setText(e.target.value); setReviewed(false); }} /></label>}
      <label className="flex items-start gap-2"><input type="checkbox" checked={reviewed} onChange={e => setReviewed(e.target.checked)} />Cari mənbə ilə tutuşdurdum; məqalə və tibbi mətn üçün həkim baxışı tamamlanıb.</label>
      <div className="flex flex-wrap gap-3">
        {provider && <button className="tool-button" disabled={busy || !!row} onClick={() => submit("generate")}>Provayderlə qaralama yarat</button>}
        <button className="tool-button" disabled={busy || !text} onClick={() => submit("save")}>Qaralama saxla / mənbəni yenilə</button>
        <button className="tool-button" disabled={busy || !reviewed || !hash} onClick={() => submit("publish")}>Təsdiqlə və yayımla</button>
        <button className="tool-button" disabled={busy || !text} onClick={() => submit("unpublish")}>Yayımdan çıxar</button>
      </div>
    </>}
    <p role="status">{message}</p>
  </div>;
}
