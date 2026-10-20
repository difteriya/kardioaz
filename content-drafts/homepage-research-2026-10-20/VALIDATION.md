# Ana səhifə yoxlamaları

20 oktyabr 2026. Nəticələr lokal dəyişikliklər üçündür; canlı deployment-in yoxlanması deyil.

| Yoxlama | Nəticə |
|---|---|
| Production build | Keçdi: Next.js kompilyasiyası, TypeScript, 86 səhifənin generasiyası və standalone postbuild |
| Dəyişən TS/TSX faylları üçün ESLint | Keçdi: `app/page.tsx`, `lib/schema.ts` |
| Diff boşluq yoxlaması | Keçdi |
| Dörd araşdırma/preview skriptinin sintaksisi | Keçdi: `node --check` |
| Hazırlanmış HTML | 17 struktur/məzmun yoxlaması keçdi; tək H1, həkim adı, əsas canonical və saxlanılan SEO title |
| Sosial metadata | Description, Open Graph və Twitter eynidir; meta təsvir 158 simvoldur |
| Daxili keçidlər | Haqqımda, əlaqə, check-up, video qəbul və xidmət hədəfləri build-də mövcuddur; `diaqnostika` və `invaziv` anchor-ları var |
| JSON-LD | JSON parse uğurludur; Physician, MedicalOrganization, WebSite, MedicalWebPage, FAQPage çıxır |
| FAQ uyğunluğu | 7 sual/cavab görünən mətnlə JSON-LD-də eynidir |
| Əsaslı schema məzmunu | Physician alias yalnız həkimin ASCII adıdır; yeni reytinq/review tarixi və təsdiqlənməmiş qəbul saatları yoxdur |
| Desktop vizual baxış | Standart 1280 px viewport-da ad, foto, ünvan və ayrı kabinet/video CTA görünür; scrollWidth 1265 px |
| Mobil vizual baxış | 390×844 viewport-da ad və CTA-lar oxunur; scrollWidth 375 px, üfüqi daşma yoxdur |
| GSC indeks yoxlaması | `/`, `/haqqimda`, `/xidmetler`, `/kardioloji-check-up`: PASS, uyğun Google/user canonical |

Brauzer baxışı yalnız hazırlanmış statik HTML/assets preview-si üzərindən aparıldı; rezervasiya və video görüş sınağı deyil. Preview serveri tətbiqin API-lərini və planlaşdırılmış işlərini işə salmır. Viewport müvəqqəti dəyişdirildi və yoxlamadan sonra əvvəlki ölçüyə qaytarıldı.

[Desktop görüntüsü](./desktop-preview.png) və [mobil görüntüsü](./mobile-preview.png) saxlanılıb. Tam HTML yoxlama çıxışı `.seo-cache/homepage-2026-10-20/html-validation.json`, ilkin/cari parser çıxışları eyni lokal qovluqdadır.

Bütün repo üzrə lint bu dəyişiklik üçün yenidən təsdiqlənmiş hesab edilmir: əvvəlki statusda konsultasiya və digər komponentlərin xətaları var. Burada dəyişən faylların lint-i keçib. Rich Results Test/Schema.org validator ilə canlı tam audit, Core Web Vitals, real mobil cihaz, GA4 qəbul konversiyası və bütün xarici keçidlər üzrə link-crawl aparılmayıb. JSON-LD-nin parse olunması Google nəticəsində xüsusi görünüş zəmanəti deyil.

Klinik FAQ və xidmət əhatəsi həkim təsdiqi gözləyən lokal redaktədir. Canlı deploy, CMS yazısı və sitemap təqdimatı/silmə edilməyib.
