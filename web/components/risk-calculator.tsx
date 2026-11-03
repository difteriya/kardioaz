"use client";
import { localizeTree } from "@/lib/i18n-tree";
import { useLocale } from "./locale-context";
import { useState } from "react";
import { calculateRisk } from "@/lib/risk";

export function RiskCalculator() {
  const [unit, setUnit] = useState<"mmol" | "mgdl">("mmol");
  const [result, setResult] = useState<number | null>(null);
  const [error, setError] = useState("");
  const { locale, messages } = useLocale();
  return localizeTree(<section id="risk-kalkulyatoru" className="card p-6 sm:p-8">
    <p className="eyebrow">Sağlamlığınızı tanıyın</p><h2 className="mt-3 font-display text-2xl font-semibold">Ürək-damar riski kalkulyatoru</h2>
    <p className="mt-3 text-sm text-ink-soft">Framingham 2008: növbəti 10 ildə ilk ürək-damar hadisəsinin təxmini ehtimalı. Yalnız 30–74 yaş və əvvəldən ürək-damar xəstəliyi olmayan şəxslər üçün.</p>
    <form className="mt-5 grid gap-4 sm:grid-cols-2" onChange={() => { setResult(null); setError(""); }} onSubmit={e => {
      e.preventDefault(); const d = new FormData(e.currentTarget);
      try { setResult(calculateRisk({ sex: d.get("sex") as "m" | "f", age: Number(d.get("age")), sbp: Number(d.get("sbp")), tc: Number(d.get("tc")), hdl: Number(d.get("hdl")), unit, treated: d.get("treated") === "on", smoker: d.get("smoker") === "on", diabetes: d.get("diabetes") === "on", knownCvd: d.get("cvd") === "on" })); setError(""); } catch (err) { setError((err as Error).message); setResult(null); }
    }}>
      <label>Cins<select name="sex" className="tool-input"><option value="m">Kişi</option><option value="f">Qadın</option></select></label>
      <label>Yaş (30–74)<input className="tool-input" name="age" type="number" min="30" max="74" step="1" required /></label>
      <label className="sm:col-span-2">Xolesterol vahidi<select className="tool-input" value={unit} onChange={e => { setUnit(e.target.value as typeof unit); }}><option value="mmol">mmol/L</option><option value="mgdl">mg/dL</option></select><span className="text-xs text-ink-soft">Vahidi dəyişəndə dəyərləri yenidən daxil edin.</span></label>
      <label>Ümumi xolesterol ({unit === "mmol" ? "mmol/L" : "mg/dL"})<input key={`tc-${unit}`} className="tool-input" name="tc" type="number" step="any" min={100 / (unit === "mmol" ? 38.67 : 1)} max={400 / (unit === "mmol" ? 38.67 : 1)} required /></label>
      <label>HDL xolesterol<input key={`hdl-${unit}`} className="tool-input" name="hdl" type="number" step="any" min={20 / (unit === "mmol" ? 38.67 : 1)} max={100 / (unit === "mmol" ? 38.67 : 1)} required /></label>
      <label className="sm:col-span-2">Sistolik təzyiq (mm c.süt.)<input className="tool-input" name="sbp" type="number" min="90" max="200" required /></label>
      {[ ["treated", "Təzyiq dərmanı qəbul edirəm"], ["smoker", "Hazırda siqaret çəkirəm"], ["diabetes", "Şəkərli diabetim var"], ["cvd", "Məndə ürək-damar xəstəliyi aşkarlanıb"] ].map(([name, label]) => <label key={name} className="flex items-start gap-2 text-sm"><input name={name} type="checkbox" className="mt-1" />{label}</label>)}
      <button className="tool-button sm:col-span-2">Riski hesabla</button>
    </form>
    {error && <p role="alert" className="mt-4 text-sm text-pulse">{error}</p>}
    {result !== null && <div aria-live="polite" className="mt-5 rounded-xl bg-teal/10 p-5"><p className="text-4xl font-semibold text-teal">{result < 0.1 ? "<0,1" : result.toLocaleString("az-AZ", { maximumFractionDigits: 1 })}%</p><p className="mt-2 text-sm">10 illik ümumi ürək-damar hadisəsi ehtimalı. Bu rəqəm diaqnoz və ya müalicəyə başlama həddi deyil. Nəticəni həkimlə müzakirə edin.</p></div>}
    <p className="mt-5 text-xs leading-relaxed text-ink-soft">Dəyərlər yalnız bu brauzerdə hesablanır, serverə göndərilmir. Giriş aralıqları tətbiqin texniki məhdudiyyətidir. Azərbaycan əhalisi üçün uyğunlaşdırılması təsdiqlənməyib; fərdi qərar üçün istifadə edilməməlidir. Klinik mətn həkim baxışını gözləyir. <a className="underline" href="https://www.framinghamheartstudy.org/fhs-for-researchers/fhs-risk-functions/cardiovascular-disease-10-year-risk/">Model və əmsallar: Framingham Heart Study</a>.</p>
  </section>, messages, locale);
}
