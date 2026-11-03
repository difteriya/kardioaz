# kardio.az — yoxlanmış vəziyyət və prioritetlər

**Yoxlama tarixi:** 20 oktyabr 2026, Asia/Baku. **Lokal baza:** `main`, `47324c6`.
Bu sənəd status və qalan işlər üçün əsas istinaddır; əvvəlki planın status qeydləri bununla uyğunlaşdırılıb.

## Əhatə və məhdudiyyətlər

Kod, SQL miqrasiyaları, açıq HTTP cavabları, DNS və Search Console oxuma API-si yoxlanıb. Build və lint icra olunub. Canlı məlumat dəyişdirilməyib, sitemap göndərilməyib, pasiyent məlumatları ixrac edilməyib, real randevu/e-poçt/video sessiyası yaradılmayıb.

Plesk panelinə, istehsal bazasının daxili sxeminə, provayder hesablarına və GBP idarə panelinə daxil olunmayıb. Bu səbəbdən server versiyası, tətbiq edilmiş SQL miqrasiyaları, Supabase regionu, SMTP çatdırılması, cron-un işləmə tarixçəsi və hüquqi təsdiq yoxlanmış hesab edilmir. Bu yoxlama tam tibbi/hüquqi ekspertiza, vizual mobil audit və ya Core Web Vitals ölçümü deyil.

## Canlı nəticələr

| Yoxlama | 2026-10-20 nəticəsi |
|---|---|
| [Ana səhifə](https://kardio.az/) | 200; Next.js; cari SEO başlığı lokal kodla eynidir; Physician/MedicalOrganization JSON-LD var |
| [CMS məqalələri](https://cms.kardio.az/wp-json/wp/v2/posts?per_page=100&_fields=id,slug,categories,link) | 49 yayımlanmış məqalə; köhnə 38 sayı tarixi inventardır |
| Kateqoriyalar | Kanonik bölgü: bloq 26, həkimlər üçün 17, xəstəliklər 6. WP üzvlükləri 26/17/8-dir; iki məqalə iki kateqoriyadadır. Boş uncategorized da var |
| [Sitemap](https://kardio.az/sitemap.xml) | 64 URL: 49 məqalə + 15 əsas/hüquqi/kateqoriya səhifəsi; hamısı 200 və canonical teqi ilə |
| CMS–sitemap uyğunluğu | 49/49 cari məqalə sitemap-da var; tarixi məzmun ixracı ilə tam müqayisə aparılmayıb |
| Köhnə URL xəritəsi | Aktiv `web/lib/redirect-map.json`: 29 giriş; 29/29 düzgün hədəfə 308 verir |
| Dil prefiksləri | /en və /de kanonik prefikssiz yola yönlənir; son slash olan nümunədə əlavə yönləndirmə var |
| HTTP və www | Hər ikisi 301 ilə HTTPS əsas domenə keçir; www işləyir |
| Səhv URL | Yoxlama üçün mövcud olmayan ünvan 404 qaytarır |
| [Əsas robots](https://kardio.az/robots.txt) | Açıq sayt, şəxsi axınlar üçün məhdudiyyətlər və sitemap ünvanı var |
| [CMS robots](https://cms.kardio.az/robots.txt) | Disallow: /; noindex/nofollow/noarchive başlığı. CMS kökü giriş səhifəsinə yönlənir; REST 200/noindex |
| DNS | Cloudflare NS: beth/carlos. Apex və CMS: 185.129.1.250; www Cloudflare ünvanlarından cavab verir |
| [Randevu](https://kardio.az/randevu) | 200; açıq availability API 200 və 18 gələcək boş slot. Bu say zamanla dəyişir |
| Hüquqi səhifələr | Altısının hamısı açıqdır və “hazırlıq mərhələsindədir” bildirişi göstərir |
| Analitika | Lokal tətbiqdə GA4 qoşulması tapılmadı; yoxlanmış canlı HTML-də GA4 skripti görünmədi. Banner yalnız seçimi localStorage-da saxlayır |
| GBP | Kodda ünvanla axtarış linki var, təsdiqlənmiş place linki və geo koordinatları yoxdur. Profilin təsdiq vəziyyəti bu baxışda yoxlanmayıb |

Əsas səhifənin başlığı: **Bakıda kardioloq — Dr. Kənan Əhmədov | ürək həkimi**.
Başlığın uyğunluğu tam Git/build eyniliyini sübut etmir; yayımlanmış revision identifikatoru məlum deyil.

## Search Console

Mövcud servis hesabı ilə **sc-domain:kardio.az**, `siteFullUser` çıxışı təsdiqləndi. Açar faylı mövcuddur; “yalnız açar çatmır” və “mütləq CSV ixracı lazımdır” qeydləri köhnəlib. Bu, ayrıca Codex MCP bağlantısının aktiv olduğunu sübut etmir: oxuma Google API vasitəsilə aparıldı.

**2026-09-20–2026-10-17** dövrü: 294 klik, 16 132 göstərilmə, CTR təxminən 1,82%, orta mövqe təxminən 6,38. Bunlar property üzrə aqreqat göstəricilərdir, hər açar sözün mövqeyi deyil.

Sitemap siyahısında **7 tarixi giriş** var: Joomla `com_jmap` ünvanları və köhnə `http://kardio.az/sitemap_index.xml`. Cari HTTPS `/sitemap.xml` həmin siyahıda yoxdur. Cari fayl robots-da göstərilir, lakin bu onun GSC-yə ayrıca təqdim edildiyini və ya bütün URL-lərin indeksləndiyini sübut etmir. Bu baxışda siyahı dəyişdirilməyib.

## Kodun təsdiqlədiyi vəziyyət

- Aktiv tətbiq `web/`-dir; `video-consult-mvp/` starter olaraq qalıb.
- CMS məlumatı REST/Yoast-dan gəlir. GraphQL və ACF əvvəlki planın hissələridir, cari frontend inteqrasiyası deyil. Əsas səhifə mətnləri kodda saxlanılır.
- LiveKit, e-poçt təsdiqi, admin, pasiyent siyahısı, XLSX/CSV ixracı və keş yeniləmə receiver-i yazılıb.
- WordPress webhook sender-i də `migration/wp-revalidate-hook.php` faylında var. Serverdə quraşdırılması, sirrin doldurulması və uğurlu çatdırılma yoxlanmayıb.
- Randevu məlumatlarının tamamlanmadan bir saat sonra silinməsi üçün SQL var; yalnız scheduler işləyərsə icra olunur. Ləğv/no-show qeydləri üçün silinmə qaydası yoxdur.
- Pasiyent əlaqə məlumatları və görüş sayları qalır. `STATS_SALT` və fingerprint modeli cari runtime-dan çıxıb.
- `appointments.patient_user_id` 0005-də silinir. Tətbiq pasiyent Supabase Auth hesabı yaratmır.
- CSV UTF-8 BOM istifadə edir, **sep=, sətri əlavə etmir**; formula qorunması var. Standart ixrac XLSX-dir.
- Razılıq versiyası saxlanılır; ayrıca qəbul vaxtı və hər checkbox üzrə sübut saxlanmır. `created_at` randevu vaxtıdır.
- Dedicated reschedule, xatırlatma məktubları, ödəniş və WhatsApp hazır deyil.
- Tam sektor açar söz xəritəsi, klasterlər və yekun məzmun boşluğu hesabatı repoda tapılmadı. Mövcud 49 məqalə SEO üzrə heç bir iş görülmədiyi demək deyil.

## Lokal yoxlamalar

| Yoxlama | Nəticə |
|---|---|
| `npm run lint` | Uğursuz: 10 xəta, 6 xəbərdarlıq |
| `npm run build` | Şəbəkə çıxışı ilə uğurlu: kompilyasiya, TypeScript, statik generasiya, standalone postbuild |
| İlk məhdud mühit build-i | Google Fonts şəbəkə xətası ilə dayanıb; sonrakı şəbəkəli build keçib |
| Avtomatlaşdırılmış testlər | package.json-da test skripti yoxdur; DB yarışları və real video/e-poçt axını bu baxışda test edilməyib |

Lint xətaları `react-hooks/set-state-in-effect` və `react-hooks/purity` qaydalarındadır:
`admin-new-booking`, `admin-panel`, `admin-patients`, `admin-slot-calendar`, `booking-calendar`, `comment-section`, `consultation-gate`, `consultation-room`, `cookie-banner`, `token-action`.
Xəbərdarlıqlar istifadəsiz importlardır. Build-in keçməsi lint-in keçməsi demək deyil.

## 2026-10-21 — ana səhifə üçün SEO kodu

GSC və rəqib araşdırması əsasında `web/app/page.tsx` və `web/lib/schema.ts` yeniləndi: H1-də “Bakıda ürək həkimi · kardioloq” və həkimin adı; rəsmi klinika profilinə bağlanan məzuniyyət/internatura məlumatları; təcrübə və qəbul blokunun xidmət/alət siyahısından əvvələ çəkilməsi; xəstəlik kartlarından mövcud məqalələrə keçidlər; metadata və MedicalWebPage təsvirinin eyni mətnə bağlanması. Əvvəlki araşdırmanın SEO title-ı saxlanılır. İş qovluğundakı digər aktiv funksiyalar geri qaytarılmayıb. [Dəyişikliklər, sübutlar və preview nəticələri](./content-drafts/homepage-seo-2026-10-21/summary.html).

Yeni GSC başlanğıcı: **21 sentyabr–18 oktyabr 2026**, ana səhifə page-only 17 klik / 814 göstərilmə / 2,09% CTR / 6,15 orta mövqe; “kardioloq” homepage sorğusu 0 klik / 31 göstərilmə / 5,42 orta mövqe. Ölkə və sorğu kəsimləri ayrıca saxlanılır, anonim sorğular sıfır tələb kimi yozulmur. Dəyişən iki fayl üçün lint və diff yoxlaması keçib; ayrıca iş nüsxəsində istehsal kompilyasiyası, TypeScript və 91 marşrutun yığımı keçib. Mobil 390×844 və masaüstü 1280×900 preview yoxlamaları keçib: tək H1, həkim adı, metadata/canonical, MedicalWebPage uyğunluğu, görünən FAQ/JSON-LD eyniliyi, beş xəstəlik keçidi və təcrübə blokunun sırası; üfüqi daşma yoxdur. Doqquz canlı keçid hədəfi 200 və düzgün canonical qaytardı. Görüntülər və yoxlama JSON-u hesabat qovluğundadır. Canlı sayt bu işdə dəyişdirilməyib: Plesk yayımı və canlı nəticənin təsdiqi ayrıca qalır. Sıralama təsiri hələ ölçülməyib.

## 2026-10-21 — hipertoniya və həyat tərzi məzmunu

Sahibin tapşırığı ilə 6182 (ümumi **yüksək qan təzyiqi**) və 6706 (**təzyiqin dərmansız idarəsi**) üçün ayrıca axtarış niyyəti, yeni H1/Yoast/xülasə, əsas mətn, mənbələr və qarşılıqlı keçidlər hazırlanıb. [Tam mətnlər və əvvəl/sonra tibbi qeydlər](./content-drafts/hypertension-review-2026-10-21.html). Klinik/ev ölçmə meyarları, ABŞ təsnifatının fərqi, duz/natrium vahidləri, stress və zəmanətli mmHg vədləri üzrə düzəlişlər var. Hər iki cari postun tam ehtiyatı `.local/seo-review/2026-10-21/hypertension-before.json` faylındadır.

**Status: həkim baxışı istifadəçi tərəfindən təsdiqlənib, CMS-də yayımlanıb və canlı yoxlanıb.** Sahib 21 oktyabr 2026-da “Həkim baxışını təsdiqləyirəm, yayımla” cavabını verdi. Təsdiq konkret mətnin hash-inə bağlanaraq lokal qeydə alındı; rəyçinin adı və faktiki tibbi baxış tarixi uydurulmadı. `migration/update-hypertension-content.mjs` ilə 6182 və 6706-nın başlığı, əsas mətni, xülasəsi və üç Yoast sahəsi yeniləndi, hər ikisi geri oxunaraq təsdiqləndi. URL/status/kateqoriya/ilkin yayım tarixi/müəllif/şəkillər qorundu. Keş yeniləndi: canlı səhifələr 200; H1/title/meta/canonical, mənbə lövbərləri, bütün mətn keçidləri və başlıqları, MedicalWebPage headline yoxlamaları **2/2 keçdi**. Dörd daxili keçid hədəfi də 200 və düzgün canonical qaytardı. Lokal sübutlar: `.local/seo-review/2026-10-21/doctor-approval.json`, `*-after.json`, `live-verification.json`. Google-un yeni mətnləri taraması və GSC-də nəticənin dəyişməsi hələ təsdiqlənməyib; bu, ayrıca sonrakı ölçümdür.

## Qalan işlər — icra sırası

**Sahibin cari qərarı (2026-10-20): konsultasiya işləri təxirə salınıb.** P0 qeydləri texniki risk kimi saxlanılır, lakin hazırkı icra sırasının başında deyil.

**3-cü mərhələ — aktiv:** əvvəl CMS Yoast sahələrinin məzmunla uyğunluğu, sonra məzmun keyfiyyəti/daxili keçidlər/mənbə baxışı; cari sitemap/indekslənmə, açar söz xəritəsi və lint.
**4-cü mərhələ — bundan sonra:** GBP/lokal məlumatlar, analitika/webhook və digər texniki keyfiyyət işləri.

**Yoast baxışı tamamlandı — 2026-10-20:** görünən 49 yayımlanmış məqalənin tam mətni oxundu; 31 məqalədə SEO başlıq/meta təsvir/əsas açar söz məzmuna uyğun yeniləndi və CMS-dən geri oxunaraq təsdiqləndi; 18-də mövcud metadata saxlanıldı. İlkin mətn və sahələr lokal ehtiyatlandı. Əsas mətn, H1, URL, kateqoriya və yayım statusu dəyişmədi; məzmun bütövlüyü yazıdan əvvəl və sonra müqayisə edildi. Bu, tibbi baxış təsdiqi və ya Yoast analiz balına zəmanət deyil. [49 məqalə üzrə əvvəl/sonra, məzmun qeydləri və mənbələr](./content-drafts/yoast-review-2026-10-20.md).

Məzmun işlərinin ilk sırası: **6680** paketə nəfəsalma məsləhəti; **6688** kalium cədvəlinin qram/milliqram vahidi; **6797** sinə ağrısında 20 dəqiqə meyarı. Bunlar həkim redaktəsi tələb edir; bu sessiyada əsas mətnlər dəyişdirilməyib. Sonra 37 P1 və 9 P2 məqalə üzrə tibbi dəqiqlik, köhnə təlimat, müəlliflik/istifadə hüquqları, quruluş və daxili keçid qeydləri işlənməlidir.

Sahibin ayrıca sessiya tələbi üzrə **“GSC, rəqib analizi və ana səhifə SEO-su”** açılıb (thread `01a15ad1-2684-71c3-b784-ba47aab1c298`): GSC məlumatları, AZ/ASCII və Bakıda/Azərbaycanda variantları, rəqiblər və həkimin işini önə çıxaran ana səhifə üzərində iş orada davam edir.

Aşağıdakı qəbul meyarları açıq qalır; konsultasiya maddələri təxirə salınmış blokda göstərilib.

| Sıra | Prioritet / iş | Sübut və qəbul meyarı |
|---|---|---|
| 1 | **Mərhələ 3 — Yoast baxışı tamamlandı** | 49 mətn oxundu, 31 metadata üçlüyü yeniləndi/read-back keçdi, 18 saxlanıldı; canlı metadata yoxlaması və əvvəl/sonra per-post hesabatda qeyd olunur |
| 2 | **Mərhələ 3 — Məzmun keyfiyyəti** | Əvvəl hesabatdakı 3 P0 tibbi qeyd, sonra 37 P1 və 9 P2 məqalə; təzyiq meyarları, köhnə təlimatlar, müəlliflik/istifadə hüquqları, quruluş, daxili keçidlər və şəkil-alt baxışı. Əhəmiyyətli tibbi düzəlişlər həkim baxışı tələb edir |
| 3 | **P1 — Cari sitemap və indekslənmə** | İcazəli növbəti mərhələdə HTTPS sitemap təqdim edilsin, tarixi girişlər nəzərdən keçirilsin; URL Inspection ilə əsas və yeni səhifələrin kanonik/indeks vəziyyəti ölçülsün |
| 4 | **P1 — Açar söz xəritəsi və məzmun boşluqları** | GSC-dən uyğun dövrün query/page datası, AZ/ASCII cütləri və rəqib niyyəti ilə 49 məqaləyə xəritə qurulsun; prioritet brief-lər və ölçülə bilən baseline hazırlansın |
| 5 | **P1 — Lint və regresiya yoxlamaları** | Cari SEO/məzmun işinə aid yoxlamalar və lint/build nəticələri izlənilsin. Konsultasiya komponentlərinin auth/booking/cleanup testləri təxirə salınmış blokla birlikdə saxlanılsın; həmin modullar yalnız lint balı üçün yenidən işlənməsin |
| 6 | **Mərhələ 4 — GBP və lokal məlumatlar** | Sahibdən təsdiqlənmiş profil/place URL və dəqiq koordinatlar alınsın; profil saatları/xidmətləri, əlaqə məlumatları və xəritə uyğunlaşdırılsın. Eyni lokal niyyəti hədəfləyən əlavə səhifə yalnız açar söz xəritəsi əsaslandırarsa yaradılsın |
| 7 | **Mərhələ 4 — Analitika və webhook** | GA4 qərarı/konfiqurasiyası, consent-ə bağlı yüklənmə və seçimi geri dəyişmək yoxlanılsın; WP publish→frontend yenilənməsi təyin olunmuş testlə təsdiqlənsin |
| 8 | **Mərhələ 4 — Texniki keyfiyyət** | Real CWV/mobil ölçüm, REST səhifələmə (100 limit), kateqoriya ID asılılığı, köhnə API fallback-i və sitemap lastModified dəqiqliyi; məzmun keyfiyyəti bu blokdan 3-cü mərhələyə keçirilib |

### Təxirə salınmış konsultasiya işləri

Sahib yenidən başladanda bu P0 qəbul meyarları qüvvədə qalır; bu siyahı onların həll edildiyini bildirmir.

| Sıra | Prioritet / iş | Sübut və qəbul meyarı |
|---|---|---|
| 1 | **P0 — Konsultasiya iştirakçısının yoxlanması** | `app/konsultasiya/[id]/page.tsx` yalnız booked/UUID ilə render edir və cancel_token-i ötürür; token route pasiyentin ayrıca sübutunu yoxlamır. Ayrı, vaxtı məhdud iştirakçı icazəsi tələb olunsun; icazəsiz sorğuya otaq/token/ləğv sirri verilməsin. Real pasiyent otağında sınaq edilməsin |
| 2 | **P0 — Admin sessiyası** | `lib/admin-auth.ts` cookie-də ADMIN_PASSWORD-un özünü saxlayır, Secure yoxdur; login route-da tətbiq səviyyəsində rate limit görünmür. İstifadəçi hesabı və ya ləğv edilən server sessiyası, Secure cookie, giriş məhdudiyyəti və çıxış yoxlanışı tələb olunur |
| 3 | **P0 — Booking/RPC bütövlüyü** | Confirm/accept/cancel/complete ayrı sorğulardır, status üzrə atomik keçid/hamısında xəta yoxlaması yoxdur. Paralel təsdiq/ləğv/expiry zamanı bir qalib və düzgün sayğaclar sübut edilsin. SQL SECURITY DEFINER funksiyalarının PUBLIC icazələri və search_path audit edilsin; istehsal grantları ayrıca yoxlanmalıdır |
| 4 | **P0 — Etibarlı cleanup və saxlanma siyasəti** | Yalnız prosesdaxili node-cron var, /api/cron route-u yoxdur; Passenger dayananda iş də dayana bilər. Server/DB scheduler, nəticə monitorinqi, completed/cancelled/no-show saxlanma qaydaları və pasiyent silinməsinin təkrar yaranma halları razılaşdırılıb sınaqdan keçirilsin |
| 5 | **P0 — E-poçt çatdırılması** | send() xətanı tutur, notified flag-ları çatdırılmadan əvvəl qoyulur. Təsdiq məktubunun çatmaması uğur sayılmasın; təyin olunmuş test ünvanında SMTP/TLS, domen autentifikasiyası, retry/idempotency və real çatdırılma sübut edilsin |
| 6 | **P0 — Hüquqi və texniki mətnlərin uyğunluğu** | Açıq səhifələr hələ qaralamadır. Hüquqi operator/VÖEN/provayder/region/saxlanma/razılıq sübutları təsdiqlənsin; `legal/*.md`, `lib/legal.ts` və form mətnləri eyniləşdirilsin; həkim/hüquqşünas təsdiqi olmadan təsdiqli status verilməsin |

### Daha sonrakı funksiyalar

| Sıra | Prioritet / iş | Sübut və qəbul meyarı |
|---|---|---|
| 13 | **P3 — Sonrakı funksiyalar** | Xatırlatmalar, xüsusi reschedule, SEO təklif avtomatlaşdırması, ödəniş, WhatsApp və LiveKit self-hosting yalnız ayrıca məhsul qərarı və qiymətləndirmə ilə |

## Dəyişdirilən sənədlərin rolu

`CLAUDE.md`: qısa cari kontekst. `PROJECT-PLAN.md`: məhsul/texniki spesifikasiya.
`PLESK-DEPLOY.md`: mövcud yerləşdirmənin əməliyyat qaydaları.
`migration/README.md`: aktiv CMS və redirect mexanizmi.
`GSC-MCP.md`: işlək giriş və təkrar quraşdırma təlimatı.
`legal/`: təsdiqlənməmiş tam mətnlər; runtime özü həmin Markdown fayllarını oxumur.

İlkin audit sənədləri yenilədi; sonrakı Yoast işi 31 postun yalnız üç SEO sahəsini CMS-də dəyişdirdi. Aşkar edilmiş tətbiq xətaları və əsas mətn düzəlişləri yuxarıdakı backlog-da açıq qalır. Ayrı ana səhifə sessiyasının lokal dəyişiklikləri onun hesabatında izlənilir.
