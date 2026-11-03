"use client";
import Link from "next/link";
import { localizeTree } from "@/lib/i18n-tree";
import { useLocale } from "./locale-context";
import { useState } from "react";
const CONSENT = "ecg-7-days-v1";
export function EcgForm({ enabled = false }: { enabled?: boolean }) {
  const [busy, setBusy] = useState(false), [message, setMessage] = useState(""), [failed, setFailed] = useState(false);
  const { locale, messages } = useLocale();
  return localizeTree(<section id="kardioqramma" className="card p-6 sm:p-8">
    <p className="eyebrow">Həkimə müraciət</p><h2 className="mt-3 font-display text-2xl font-semibold">Kardioqrammanı göndər və konsultasiya al</h2>
    <p className="mt-3 text-sm text-ink-soft">EKQ sənədinizi həkimin baxışı üçün göndərin. Göndəriş diaqnoz, dərhal cavab və ya təsdiqlənmiş randevu demək deyil. Kəskin şikayətlər zamanı cavab gözləməyin.</p>
    {!enabled && <p role="status" className="mt-4 rounded-lg bg-porcelain-2 p-3 text-sm">Göndəriş hazırlıq mərhələsindədir. Hazırda əlaqə nömrəsi ilə müraciət edin.</p>}
    <form className="mt-5 grid gap-4" onSubmit={async e => {
      e.preventDefault(); const form = e.currentTarget, data = new FormData(form), file = data.get("file");
      if (!(file instanceof File) || !file.size || file.size > 5 * 1024 * 1024) { setFailed(true); setMessage("Bir ədəd, ən çox 5 MB PDF, JPG və ya PNG seçin."); return; }
      setBusy(true); setMessage("");
      try { const res = await fetch("/api/ecg", { method: "POST", body: data }); const d = await res.json(); setFailed(!res.ok); setMessage(d.message || d.error || "Göndəriş alınmadı."); if (res.ok) form.reset(); } catch { setFailed(true); setMessage("Bağlantı xətası. Göndərişin qəbulunu əlaqə nömrəsi ilə dəqiqləşdirin."); } finally { setBusy(false); }
    }}>
      <label>Ad və soyad *<input className="tool-input" name="name" autoComplete="name" minLength={2} maxLength={100} required /></label>
      <div className="grid gap-4 sm:grid-cols-2"><label>Email *<input className="tool-input" type="email" name="email" autoComplete="email" maxLength={254} required /></label><label>Telefon (seçimli)<input className="tool-input" type="tel" name="phone" autoComplete="tel" maxLength={25} pattern="[+0-9 ()-]{7,25}" /></label></div>
      <label>Kardioqramma *<input className="tool-input text-sm" name="file" type="file" accept=".pdf,.jpg,.jpeg,.png" required /><span className="text-xs text-ink-soft">Bir fayl · PDF, JPG və ya PNG · ən çox 5 MB</span></label>
      <div hidden aria-hidden="true"><input name="website" tabIndex={-1} autoComplete="off" /></div>
      <label className="flex items-start gap-2 text-xs leading-relaxed text-ink-soft"><input type="checkbox" name="consent" value={CONSENT} required className="mt-1" /><span>Adımın, əlaqə məlumatlarımın və tibbi faylımın bu müraciətə baxılması üçün işlənməsinə razıyam. Yalnız səlahiyyətli admin giriş əldə edir; fayl və bu müraciətin əlaqə məlumatları 7 gün sonra silinir, admin daha tez də silə bilər. Emailə yalnız giriş bildirişi göndərilir. <Link href="/mexfilik-siyaseti" className="underline">Məxfilik siyasəti</Link>.</span></label>
      <button disabled={!enabled || busy} className="tool-button disabled:opacity-50">{busy ? "Göndərilir…" : "Kardioqrammanı göndər"}</button>
    </form>
    {message && <p role={failed ? "alert" : "status"} className={`mt-4 text-sm ${failed ? "text-pulse" : "text-teal"}`}>{message}</p>}
  </section>, messages, locale);
}
