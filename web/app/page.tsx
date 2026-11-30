import { localizedMetadata } from "@/lib/localized-metadata";
import { EcgForm } from "@/components/ecg-form";
import { ecgEnabled } from "@/lib/ecg";
import { RiskCalculator } from "@/components/risk-calculator";
import { CalculatorEmbed } from "@/components/calculator-embed";
import { embeddableHtml, getPublishedCalculator } from "@/lib/calculators";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { PulseMark } from "@/components/pulse-mark";
import { HomePostTabs } from "@/components/home-post-tabs";
import { VideoBackground } from "@/components/video-background";
import { BookingButton } from "@/components/booking-button";
import { ConsultationCallout } from "@/components/consultation-callout";
import { JsonLd } from "@/components/json-ld";
import { physicianSchema, organizationSchema, websiteSchema, homepageSchema, faqSchema } from "@/lib/schema";
import { content } from "@/lib/content";
import { DOCTOR, SITE, CONTACT, PHOTOS } from "@/lib/site";

const HOME_TITLE = "Bakıda kardioloq — Dr. Kənan Əhmədov | ürək həkimi";
const HOME_DESCRIPTION =
  "Bakıda ürək həkimi, invaziv kardioloq Dr. Kənan Əhmədov. Təhsil və iş təcrübəsi, EKQ, exokardioqrafiya, Holter və qəbul məlumatları. Mərkəzi Klinika.";

const metadata: Metadata = {
  title: { absolute: HOME_TITLE },
  description: HOME_DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "az_AZ",
    siteName: SITE.name,
    url: SITE.url,
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: [{ url: PHOTOS.hero.src, width: 1800, height: 2700, alt: `${DOCTOR.name} — ${DOCTOR.title}` }],
  },
  twitter: { card: "summary_large_image", title: HOME_TITLE, description: HOME_DESCRIPTION, images: [PHOTOS.hero.src] },
};

const SERVICES = [
  {
    title: "Ürək diaqnostikası",
    desc: "Ürək-damar sisteminin dəqiq və hərtərəfli qiymətləndirilməsi üçün müasir müayinələr.",
    items: ["EKQ və exokardioqrafiya", "Holter 24 saatlıq monitorinq", "Tredmil stress test", "Ürək KT və MRT"],
    href: "/xidmetler#diaqnostika",
  },
  {
    title: "Xəstəliklərin müalicəsi",
    desc: "Ürək-damar xəstəliklərinin geniş spektri üzrə fərdi müalicə planı.",
    items: ["Arterial hipertoniya", "Aritmiya (ritm pozğunluğu)", "Ürək çatışmazlığı", "Ateroskleroz və xolesterin"],
    href: "/xidmetler#mualice",
  },
  {
    title: "İnvaziv kardiologiya",
    desc: "Açıq əməliyyatsız, müasir invaziv müayinə və müalicə metodları.",
    items: ["TAVİ — aorta qapağı", "EVAR və TEVAR", "Ritm cihazı implantasiyası", "Stasionar təqib"],
    href: "/xidmetler#invaziv",
  },
  {
    title: "Onlayn konsultasiya",
    desc: "Video zəng vasitəsilə həkimlə birbaşa məsləhət — evdən çıxmadan.",
    items: ["Video konsultasiya", "Analiz nəticələrinin təhlili", "Müalicənin təkrar baxışı", "İkinci rəy"],
    href: SITE.bookingUrl,
  },
];

const STATS = [
  { value: "2003", label: "ATU məzunu" },
  { value: "2004", label: "kardiologiya internaturasını bitirib" },
  { value: "Vyana", label: "kardiologiya üzrə təlim" },
];

const CREDENTIALS = ["İnvaziv kardioloq", "Mərkəzi Klinika, Bakı", "ATU · 2003", "Vyanada ixtisasartırma"];

const CONDITIONS = [
  { title: "Arterial hipertoniya", href: "/xestelikler/hipertoniya-xesteliyi" },
  { title: "Aritmiya (ritm pozğunluğu)", href: "/xestelikler/aritmiya" },
  { title: "Ürək çatışmazlığı", href: "/xestelikler/urek-catismazligi" },
  { title: "Ürək qapaqlarının xəstəlikləri", href: "/xidmetler#mualice" },
  { title: "Ateroskleroz", href: "/xestelikler/ateroskleroz" },
  { title: "Yüksək xolesterol", href: "/xestelikler/yuksek-xolesterol" },
];

const STEPS = [
  { n: "01", title: "Uyğun vaxtı seçin", desc: "Boş vaxtlardan birini seçin və e-poçtunuzu daxil edin." },
  { n: "02", title: "E-poçtu təsdiqləyin", desc: "Göndərilən keçidlə randevunu 15 dəqiqə ərzində təsdiqləyin." },
  { n: "03", title: "Video ilə görüşün", desc: "Təyin olunan vaxtda həkimlə birbaşa video konsultasiya." },
];

const EXAMINATIONS = [
  { title: "Kardioloji check-up", desc: "Şikayətlərə və fərdi risklərə uyğun ürək-damar sağlamlığının qiymətləndirilməsi." },
  { title: "EKG", desc: "Elektrokardioqramma — ürəyin bioelektrik aktivliyinin müayinə üsulu." },
  { title: "EXOKG", desc: "Exo-kardioqrafiya — ürəyin ultrasəs diaqnostikası metodu." },
  { title: "Holter 24 saatlıq EKG", desc: "24 saat və daha uzun müddət ürək ritminin portativ qeydiyyatı." },
  { title: "Fiziki yük sınağı (Tredmil)", desc: "Fiziki yüklənmə zamanı EKQ ilə ürəyin qiymətləndirilməsi." },
  { title: "Stress exokardioqrafiya", desc: "Ritmi sürətləndirən dərmanlarla aparılan exokardioqrafiya." },
  { title: "Ürək Kompüter Tomoqrafiya", desc: "Ürək damarlarının görüntülənməsi üçün şüa diaqnostikası." },
  { title: "Ürək MRT (Kardiak MRT)", desc: "Ən müasir ürək diaqnostika metodlarından biri." },
];

const PROCEDURES = [
  { title: "Stasionar və kardioreanimasion təqib", desc: "Ürək xəstəliklərinin müalicəsində stasionar nəzarət." },
  { title: "İnvaziv kardiologiya", desc: "Müasir invaziv müayinə və müalicə metodları." },
  { title: "TAVİ", desc: "Aorta qapağının açıq əməliyyatsız metodla müalicəsi." },
  { title: "EVAR və TEVAR", desc: "Aorta anevrizmalarının açıq əməliyyatsız müalicəsi." },
  { title: "Ürək süni ritm cihazı implantasiyası", desc: "Bradikardiya hallarında ürəyin düzgün işini təmin edən prosedur." },
];

// Visible questions and JSON-LD share one source. Selection questions explain
// criteria; they do not imply a ranking or a guaranteed search enhancement.
const FAQ = [
  {
    question: "Bakıda yaxşı kardioloq necə seçilir?",
    answer:
      "İxtisasın şikayətinizə uyğunluğuna, təhsil və iş tarixçəsinə, müayinə imkanlarına və həkimin nəticələri necə izah etdiyinə baxın. İnvaziv prosedur hər pasiyentə lazım deyil. Dr. Kənan Əhmədovun təhsil və iş təcrübəsi ilə bu saytda, həmçinin Mərkəzi Klinikanın rəsmi profilində tanış ola bilərsiniz.",
  },
  {
    question: "Azərbaycanda ən yaxşı ürək həkimini necə seçmək olar?",
    answer:
      "Hamı üçün eyni bir “ən yaxşı” ürək həkimi yoxdur. Seçim şikayətə, həkimin uyğun sahədə təcrübəsinə, tələb olunan müayinələrə və qəbul imkanına bağlıdır. Təhsil və iş tarixçəsini rəsmi mənbə ilə yoxlayın, qəbulun yerini və qiymətini əvvəlcədən dəqiqləşdirin. Dr. Kənan Əhmədov Bakıda qəbul edir; Azərbaycanın digər şəhər və rayonlarından müraciət edənlər üçün onlayn video konsultasiya seçimi də var.",
  },
  {
    question: "Ürək həkimi (kardioloq) hansı hallara baxır?",
    answer:
      "Kardioloq arterial hipertoniya (yüksək təzyiq), aritmiya və ürəkdöyünmə, ürək çatışmazlığı, ürək qapaqlarının xəstəlikləri, ateroskleroz, yüksək xolesterol və koronar ürək xəstəliyi ilə məşğul olur. Döş qəfəsində ağrı, təngnəfəslik, ürəyin tez-tez və ya nizamsız döyünməsi, ayaqlarda ödem, tez yorulma və huşitirmə — hamısı ürək həkiminə müraciət üçün əsasdır.",
  },
  {
    question: "Nə vaxt kardioloqa müraciət etmək lazımdır?",
    answer:
      "Yüksək təzyiq, təkrarlanan ürəkdöyünmə və ya əvvəl aşkarlanmış ürək-damar xəstəliyi ilə bağlı kardioloqla görüş planlaşdırın. Şikayətiniz yoxdursa, müayinə ehtiyacını və təkrar baxış vaxtını fərdi risklərinizə görə həkimlə müəyyənləşdirin; hər kəs üçün eyni illik müayinə paketi tələb olunmur. Kəskin döş ağrısı, güclü təngnəfəslik və ya huşitirmə zamanı randevu gözləmədən 103-ə zəng edin.",
  },
  {
    question: "Bakıda kardioloq qəbuluna necə yazılmaq olar?",
    answer:
      "Bakıda kabinet qəbulunun vaxtını, qiymətini və müayinə imkanlarını +994 10 382 29 99 nömrəsi ilə dəqiqləşdirin. Qəbul ünvanı: Parlament prospekti 76, Bakı. Saytdakı vaxt seçimi onlayn video konsultasiya üçündür: uyğun vaxtı seçib e-poçtla təsdiqləyirsiniz.",
  },
  {
    question: "Onlayn kardioloq konsultasiyası mümkündürmü?",
    answer:
      "Bəli. Video zəng vasitəsilə şikayətlərinizi müzakirə etmək, analiz və müayinə nəticələrini birlikdə nəzərdən keçirmək, təyin olunmuş müalicəyə ikinci rəy almaq mümkündür. Onlayn konsultasiya regionlardan və xaricdən müraciət edənlər üçün, həmçinin təkrar baxışlar üçün əlverişlidir. Fiziki müayinə tələb edən hallarda həkim sizi kabinet qəbuluna dəvət edir.",
  },
  {
    question: "İlk kardioloq qəbuluna nə gətirmək lazımdır?",
    answer:
      "Əvvəlki EKQ, exokardioqrafiya və Holter nəticələrini, son qan analizlərini (xolesterol, qan şəkəri), hazırda qəbul etdiyiniz dərmanların siyahısını və varsa təzyiq ölçmə qeydlərinizi götürün. Bu sənədlər diaqnozu dəqiqləşdirir və təkrar müayinələrə ehtiyacı azaldır.",
  },
];

function SectionHead({ eyebrow, title, cta }: { eyebrow: string; title: string; cta?: { label: string; href: string } }) {
  return (
    <div className="flex items-end justify-between gap-6">
      <div>
        <p className="eyebrow eyebrow-tick">{eyebrow}</p>
        <h2 className="mt-3 max-w-xl font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
          {title}
        </h2>
      </div>
      {cta && (
        <Link href={cta.href} className="hidden shrink-0 text-sm font-medium text-teal hover:text-teal-deep sm:block">
          {cta.label} →
        </Link>
      )}
    </div>
  );
}

export default async function HomePage() {
  // Same calculator as /kalkulyatorlar so both give the same kind of answer;
  // the bundled React one is only the fallback if WordPress is unreachable.
  const homeCalculator = await getPublishedCalculator("urek-damar-riski");
  const postTabDefs = [
    { slug: "blog", name: "Bloq" },
    { slug: "xestelikler", name: "Xəstəliklər" },
    { slug: "hekimler-ucun", name: "Həkimlər üçün" },
  ];
  const postTabs = (
    await Promise.all(
      postTabDefs.map(async (c) => ({
        ...c,
        posts: (await content.getPostsByCategory(c.slug).catch(() => [])).slice(0, 3),
      })),
    )
  ).filter((c) => c.posts.length > 0);

  return (
    <>
      <JsonLd data={[physicianSchema(), organizationSchema(), websiteSchema(), homepageSchema({ title: HOME_TITLE, description: HOME_DESCRIPTION }), faqSchema(FAQ)]} />

      {/* ---------------- Hero ---------------- */}
      <section className="relative flex min-h-[calc(100svh-73px)] flex-col overflow-hidden">
        <div className="hero-glow pointer-events-none absolute inset-0" aria-hidden />
        <div className="ecg-grid pointer-events-none absolute inset-0" aria-hidden />
        <div className="relative mx-auto grid w-full max-w-6xl flex-1 content-center gap-10 px-5 pt-4 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="flex flex-col justify-center">
            <h1 className="font-display text-5xl font-semibold leading-[1.05] tracking-tight text-ink sm:text-6xl">
              <span className="eyebrow eyebrow-tick block font-normal tracking-[0.13em]">
                Bakıda ürək həkimi · kardioloq
              </span>
              <span className="mt-4 block">
                Dr. Kənan
                <br />
                Əhmədov
              </span>
            </h1>
            <PulseMark loop className="mt-5 h-6 w-64 text-pulse" strokeWidth={2.5} />
            <p className="mt-6 max-w-md text-lg leading-relaxed text-ink-soft">
              İnvaziv kardioloq Dr. Kənan Əhmədov — Mərkəzi Klinikada
              ürək-damar xəstəliklərinin diaqnostikası və müalicəsi.
              Kabinet qəbulu Bakıda, video konsultasiya isə
              Azərbaycanın digər şəhər və rayonlarından da mümkündür.
            </p>
            <a href="#tecrube-ve-qebul" className="mt-4 w-fit text-sm font-medium text-teal underline decoration-teal/30 underline-offset-4 hover:text-teal-deep">
              Həkimin təcrübəsi və qəbul məlumatları →
            </a>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a href={CONTACT.phoneHref} className="rounded-xl bg-teal px-6 py-3 font-medium text-porcelain shadow-soft transition-all hover:bg-teal-deep hover:shadow-soft-lg">
                Kabinet qəbuluna yazıl
              </a>
              <BookingButton label="Video konsultasiya" className="rounded-xl border border-mist bg-porcelain/70 px-6 py-3 font-medium text-ink transition-colors hover:border-teal hover:text-teal" />
            </div>
            <p className="mt-4 text-sm leading-relaxed text-ink-soft">
              {CONTACT.address} · <a href={CONTACT.phoneHref} className="text-teal hover:text-teal-deep">{CONTACT.phone}</a>
            </p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {CREDENTIALS.map((c) => (
                <li key={c} className="rounded-full border border-mist bg-porcelain/70 px-3 py-1 text-xs text-ink-soft shadow-soft">
                  {c}
                </li>
              ))}
            </ul>
          </div>

          <div className="self-center"><EcgForm enabled={ecgEnabled()} /></div>
        </div>

        {/* stat cards */}
        <div className="relative mx-auto w-full max-w-6xl px-5 pb-6">
          <dl className="grid grid-cols-3 gap-3 sm:gap-6">
            {STATS.map((s) => (
              <div key={s.label} className="card px-4 py-5 text-center">
                <dt className="font-display text-3xl font-semibold text-ink sm:text-4xl">{s.value}</dt>
                <dd className="eyebrow mt-2 text-ink-soft">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ---------------- Physician and appointment details ---------------- */}
      <section id="tecrube-ve-qebul" className="mx-auto max-w-6xl scroll-mt-24 px-5 pt-24">
        <div className="grid gap-10 lg:grid-cols-[1fr_0.9fr] lg:items-start">
          <div>
            <p className="eyebrow eyebrow-tick">Bakıda kardioloq</p>
            <h2 className="mt-3 max-w-xl font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Həkimin təhsili, iş təcrübəsi və qəbulu
            </h2>
            <div className="mt-6 space-y-4 leading-relaxed text-ink-soft">
              <p>
                {DOCTOR.name} Azərbaycan Tibb Universitetini 2003-cü ildə bitirib,
                2003–2004-cü illərdə Elmi-Tədqiqat Kardiologiya İnstitutunda
                internatura keçib. İntensiv terapiya və kardiologiya üzrə iş
                təcrübəsinə malikdir, Mərkəzi Klinikada kardioloq kimi çalışır.
                <Link href="/haqqimda" className="ml-1 text-teal hover:text-teal-deep">Təhsil və iş tarixçəsi ilə tanış olun.</Link>
              </p>
              <p>
                Məzuniyyət, internatura və Vyanada kardiologiya və intensiv terapiya
                üzrə ixtisaslaşma məlumatları
                {" "}<a href="https://merkeziklinika.az/doctors/dr-kenan-ehmedov-375" className="text-teal hover:text-teal-deep">Mərkəzi Klinikanın rəsmi həkim profilində</a> də göstərilir.
              </p>
              <p>
                Qəbulda şikayətləriniz və risk faktorlarınız dəyərləndirilir, zərurət
                olduqda EKQ, exokardioqrafiya, Holter monitorinqi və ya tredmil stress
                test təyin olunur. Nəticələr bir yerdə şərh edilir və sizinlə anlaşılan
                dildə fərdi müalicə planı müzakirə olunur.
                <Link href="/xidmetler#diaqnostika" className="ml-1 text-teal hover:text-teal-deep">Diaqnostika imkanları</Link>
                {" "}və <Link href="/kardioloji-check-up" className="text-teal hover:text-teal-deep">kardioloji check-up</Link> haqqında ətraflı oxuyun.
              </p>
              <p>
                Bakıdan kənarda yaşayırsınızsa və ya təkrar baxışa ehtiyacınız varsa,
                onlayn video konsultasiya seçimi var: analizlərinizi birlikdə nəzərdən
                keçirir, təyin olunmuş müalicəyə ikinci rəy alırsınız.
              </p>
            </div>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <BookingButton className="rounded-xl bg-teal px-6 py-3 font-medium text-porcelain shadow-soft transition-all hover:bg-teal-deep hover:shadow-soft-lg" />
              <a
                href={CONTACT.phoneHref}
                className="rounded-xl border border-mist bg-porcelain/70 px-6 py-3 font-medium text-ink transition-colors hover:border-teal hover:text-teal"
              >
                {CONTACT.phone}
              </a>
            </div>
          </div>

          <div className="card p-8">
            <h3 className="font-display text-lg font-semibold text-ink">Qısa məlumat</h3>
            <dl className="mt-5 space-y-4 text-sm">
              <div>
                <dt className="eyebrow text-ink-soft">Həkim</dt>
                <dd className="mt-1 text-ink">
                  {DOCTOR.name} — {DOCTOR.title}
                </dd>
              </div>
              <div>
                <dt className="eyebrow text-ink-soft">İxtisas</dt>
                <dd className="mt-1 text-ink">Kardiologiya, ürək-damar xəstəlikləri</dd>
              </div>
              <div>
                <dt className="eyebrow text-ink-soft">Kabinet qəbulu</dt>
                <dd className="mt-1 text-ink">Mərkəzi Klinika · {CONTACT.address}</dd>
              </div>
              <div>
                <dt className="eyebrow text-ink-soft">Qəbul vaxtı və qiyməti</dt>
                <dd className="mt-1 text-ink">Kabinet qəbulunu telefonla əvvəlcədən dəqiqləşdirin.</dd>
              </div>
              <div>
                <dt className="eyebrow text-ink-soft">Randevu</dt>
                <dd className="mt-1 text-ink">
                  <a href={CONTACT.phoneHref} className="text-teal hover:text-teal-deep">
                    {CONTACT.phone}
                  </a>{" "}
                  · {" "}
                  <Link href={SITE.bookingUrl} className="text-teal hover:text-teal-deep">
                    video konsultasiya üçün vaxt seçin
                  </Link>
                </dd>
              </div>
            </dl>
            <Link href="/elaqe" className="mt-5 inline-block text-sm text-teal hover:text-teal-deep">Ünvan və əlaqə məlumatları →</Link>
            <p className="mt-6 border-t border-mist pt-5 text-xs leading-relaxed text-ink-soft">
              Təcili hallarda — kəskin döş ağrısı, güclü təngnəfəslik, huşitirmə —
              gözləmədən <strong className="text-ink">103</strong> nömrəsinə zəng edin.
            </p>
          </div>
        </div>
      </section>

      <div className="mx-auto mt-16 max-w-6xl px-5">
        {homeCalculator ? <CalculatorEmbed html={embeddableHtml(homeCalculator.html)} /> : <RiskCalculator />}
        <div className="mt-5 text-center">
          <Link href="/kalkulyatorlar" className="inline-block rounded-xl border border-mist bg-porcelain/70 px-6 py-3 font-medium text-ink transition-colors hover:border-teal hover:text-teal">
            Bütün kalkulyatorlara bax →
          </Link>
        </div>
      </div>

      {/* ---------------- Services ---------------- */}
      <section className="mx-auto max-w-6xl px-5 pt-24">
        <SectionHead eyebrow="Xidmətlər" title="Ürək sağlamlığınız üçün tam qayğı" cta={{ label: "Hamısına bax", href: "/xidmetler" }} />
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {SERVICES.map((svc) => (
            <Link
              key={svc.title}
              href={svc.href}
              className="card card-hover group flex flex-col gap-6 p-8 sm:p-10"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <PulseMark className="h-3 w-14 text-pulse/60 transition-colors group-hover:text-pulse" />
                  <h3 className="mt-4 font-display text-2xl font-semibold text-ink">{svc.title}</h3>
                  <p className="mt-2 max-w-md leading-relaxed text-ink-soft">{svc.desc}</p>
                </div>
                <span className="mt-1 shrink-0 text-teal transition-transform duration-300 group-hover:translate-x-1">→</span>
              </div>
              <ul className="grid gap-2.5 border-t border-mist pt-6 sm:grid-cols-2">
                {svc.items.map((it) => (
                  <li key={it} className="flex items-center gap-2.5 text-sm text-ink">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-teal" />
                    {it}
                  </li>
                ))}
              </ul>
            </Link>
          ))}
        </div>
      </section>

      {/* ---------------- Video consultation callout ---------------- */}
      <section className="mx-auto max-w-6xl px-5 pt-24">
        <ConsultationCallout />
      </section>

      {/* ---------------- Müayinələr ---------------- */}
      <section className="mx-auto max-w-6xl px-5 pt-24">
        <SectionHead eyebrow="Müayinələr" title="Kardioloq qəbulu və ürək müayinələri" cta={{ label: "Müayinə imkanları", href: "/xidmetler#diaqnostika" }} />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {EXAMINATIONS.map((e) => (
            <div key={e.title} className="card flex flex-col gap-2.5 p-6">
              <PulseMark className="h-2 w-9 text-pulse/60" />
              <h3 className="font-display text-base font-semibold leading-snug text-ink">{e.title}</h3>
              <p className="text-sm leading-relaxed text-ink-soft">{e.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ---------------- Video band ---------------- */}
      <VideoBackground />

      {/* ---------------- Prosedurlar ---------------- */}
      <section className="mx-auto max-w-6xl px-5 pt-24">
        <SectionHead eyebrow="Prosedurlar" title="Bizim əsas prosedurlarımız" cta={{ label: "İnvaziv kardiologiya", href: "/xidmetler#invaziv" }} />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PROCEDURES.map((p) => (
            <div key={p.title} className="card flex flex-col gap-3 p-7">
              <PulseMark className="h-2.5 w-11 text-pulse/70" />
              <h3 className="font-display text-lg font-semibold leading-snug text-ink">{p.title}</h3>
              <p className="text-sm leading-relaxed text-ink-soft">{p.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ---------------- Conditions ---------------- */}
      <section className="mx-auto max-w-6xl px-5 pt-24">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <div>
            <p className="eyebrow eyebrow-tick">Müalicə sahələri</p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Ürək həkiminin müalicə sahələri
            </h2>
            <p className="mt-4 text-ink-soft">
              Ürək-damar xəstəliklərinin geniş spektri üzrə diaqnostika və fərdi müalicə.
            </p>
            <Link href="/xestelikler" className="mt-6 inline-block text-sm font-medium text-teal hover:text-teal-deep">
              Xəstəliklər haqqında oxu →
            </Link>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {CONDITIONS.map((c) => (
              <li key={c.title}>
                <Link href={c.href} className="card card-hover flex h-full items-center gap-3 px-5 py-4 text-ink hover:text-teal">
                  <PulseMark className="h-2 w-7 shrink-0 text-pulse/70" />
                  <span className="text-sm font-medium">{c.title}</span>
                  <span aria-hidden="true" className="ml-auto text-teal">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------------- How it works ---------------- */}
      <section className="mx-auto max-w-6xl px-5 pt-24">
        <div className="overflow-hidden rounded-3xl border border-mist bg-gradient-to-br from-porcelain-2 to-porcelain p-8 shadow-soft-lg sm:p-12">
          <p className="eyebrow eyebrow-tick">Onlayn konsultasiya</p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">Necə işləyir</h2>
          <ol className="mt-10 grid gap-8 sm:grid-cols-3">
            {STEPS.map((s) => (
              <li key={s.n} className="relative">
                <span className="font-mono text-sm text-teal">{s.n}</span>
                <PulseMark className="mt-2 h-2 w-10 text-pulse/60" />
                <h3 className="mt-3 font-display text-lg font-semibold text-ink">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{s.desc}</p>
              </li>
            ))}
          </ol>
          <BookingButton className="mt-10 rounded-xl bg-teal px-6 py-3 font-medium text-porcelain shadow-soft transition-all hover:bg-teal-deep hover:shadow-soft-lg" />
        </div>
      </section>

      {/* ---------------- Latest posts (tabbed by category) ---------------- */}
      {postTabs.length > 0 && (
        <section className="mx-auto max-w-6xl px-5 pt-24">
          <SectionHead eyebrow="Bloq" title="Son yazılar" cta={{ label: "Bütün yazılar", href: "/blog" }} />
          <HomePostTabs categories={postTabs} />
        </section>
      )}

      {/* ---------------- About ---------------- */}
      <section className="mx-auto mt-24 max-w-6xl px-5">
        <div className="grid gap-10 overflow-hidden rounded-3xl border border-mist bg-gradient-to-br from-porcelain-2 to-porcelain p-8 shadow-soft-lg sm:p-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-xs overflow-hidden rounded-2xl border border-mist bg-gradient-to-b from-porcelain to-mist-soft shadow-soft">
            <Image
              src={PHOTOS.portrait.src}
              alt={`${DOCTOR.name} — ${DOCTOR.title}`}
              fill
              sizes="(max-width: 1024px) 100vw, 320px"
              className="object-cover"
              style={{ objectPosition: PHOTOS.portrait.focus }}
            />
          </div>
          <div>
            <p className="eyebrow eyebrow-tick">Haqqımda</p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink">{DOCTOR.name}</h2>
            <p className="mt-2 text-sm text-teal">{DOCTOR.credentials}</p>
            <p className="mt-5 text-lg leading-relaxed text-ink-soft">
              Azərbaycan Tibb Universitetinin 2003-cü il məzunu. Elmi-Tədqiqat
              Kardiologiya İnstitutunda internatura, intensiv terapiya və
              kardiologiya sahəsində iş təcrübəsi, Vyanada ixtisasartırma.
            </p>
            <a href="https://merkeziklinika.az/doctors/dr-kenan-ehmedov-375" className="mt-4 block text-sm text-teal hover:text-teal-deep">
              Mərkəzi Klinikanın rəsmi həkim profili →
            </a>
            <Link href="/haqqimda" className="mt-6 inline-block text-sm font-medium text-teal hover:text-teal-deep">
              Ətraflı tanış ol →
            </Link>
          </div>
        </div>
      </section>

      {/* ---------------- FAQ ---------------- */}
      <section className="mx-auto mt-24 max-w-6xl px-5">
        <SectionHead eyebrow="Suallar" title="Kardioloq haqqında tez-tez verilən suallar" />
        <dl className="mt-10 grid gap-4 lg:grid-cols-2">
          {FAQ.map((f) => (
            <div key={f.question} className="card p-7">
              <dt className="font-display text-lg font-semibold leading-snug text-ink">{f.question}</dt>
              <dd className="mt-3 text-sm leading-relaxed text-ink-soft">{f.answer}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-6 text-sm leading-relaxed text-ink-soft">
          Məlumat ümumi tanışlıq üçündür; fərdi müayinəni əvəz etmir.
          Müayinə ehtiyacı barədə <a href="https://www.uspreventiveservicestaskforce.org/uspstf/recommendation/cardiovascular-disease-risk-screening-with-electrocardiography" className="text-teal hover:text-teal-deep">USPSTF tövsiyəsi</a>
          {" "}və təcili əlamətlər barədə <a href="https://www.heart.org/en/health-topics/heart-attack/warning-signs-of-a-heart-attack" className="text-teal hover:text-teal-deep">American Heart Association məlumatı</a>.
        </p>
      </section>

      {/* ---------------- CTA ---------------- */}
      <section className="mx-auto mt-24 max-w-6xl px-5">
        <div className="relative overflow-hidden rounded-3xl bg-ink px-8 py-14 text-center shadow-soft-lg sm:px-12 sm:py-20">
          <div className="hero-glow pointer-events-none absolute inset-0 opacity-60" aria-hidden />
          <div className="relative grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
            <PulseMark className="mx-auto h-6 w-72 text-pulse/60" />
            <h2 className="mx-auto mt-6 max-w-xl font-display text-3xl font-semibold tracking-tight text-porcelain sm:text-4xl">
              Ürəyiniz üçün ilk addımı bu gün atın
            </h2>
            <p className="mx-auto mt-4 max-w-md text-porcelain/70">
              Kabinet qəbulu üçün zəng edin, video konsultasiya üçün uyğun vaxtı seçin.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <BookingButton label="Video konsultasiya" className="rounded-xl bg-pulse px-6 py-3 font-medium text-white transition-opacity hover:opacity-90" />
              <a href={CONTACT.phoneHref} className="rounded-xl border border-porcelain/25 px-6 py-3 font-medium text-porcelain transition-colors hover:bg-porcelain/10">
                Zəng et
              </a>
            </div>
            </div>
              <div className="relative flex items-end justify-center">
                <div className="relative aspect-[4/5] w-full max-w-sm overflow-hidden rounded-3xl border border-mist bg-gradient-to-b from-porcelain-2 to-mist-soft shadow-soft-lg">
                  {/* object-cover, not contain: these are real photographs with a
                      background, not the cut-out PNGs the frame was built for.
                      focus keeps the face in frame — see PHOTOS in lib/site.ts. */}
                  <Image
                    src={PHOTOS.hero.src}
                    alt={`${DOCTOR.name} — ${DOCTOR.title}`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 420px"
                    className="object-cover"
                    style={{ objectPosition: PHOTOS.hero.focus }}
                  />
                  <span className="absolute left-3 top-3 h-4 w-4 border-l-2 border-t-2 border-teal/70" />
                  <span className="absolute right-3 top-3 h-4 w-4 border-r-2 border-t-2 border-teal/70" />
                  <span className="absolute bottom-3 left-3 h-4 w-4 border-b-2 border-l-2 border-teal/70" />
                  <span className="absolute bottom-3 right-3 h-4 w-4 border-b-2 border-r-2 border-teal/70" />
                </div>
              </div>
          </div>
        </div>
      </section>
    </>
  );
}

export async function generateMetadata(): Promise<Metadata> { return localizedMetadata(metadata, "/"); }
