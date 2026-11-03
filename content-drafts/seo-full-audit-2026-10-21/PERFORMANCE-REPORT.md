# Kardio.az sürət və Core Web Vitals baxışı

21 oktyabr 2026. Bütün 64 kanonik sitemap səhifəsinin ilkin HTML və resurs inventarı yoxlanıb. Bu əhatə 64 səhifənin real cihazda sürət ölçümü demək deyil.

## Ölçmə nəticəsi

| Ölçü | Nəticə |
|---|---|
| Lighthouse performance balı | Ölçülməyib; `null` |
| LCP | Ölçülməyib |
| INP | Ölçülməyib |
| CLS | Ölçülməyib |
| Ümumi CWV keçid vəziyyəti | Məlum deyil |

Google PageSpeed API-yə açarsız üç məhdud sorğu göndərildi: ana səhifənin mobil və desktop strategiyaları, həmçinin `/blog/qan-tezyiqi-normasi` mobil strategiyası. Hər üç cavab `429 RESOURCE_EXHAUSTED` oldu; gündəlik sorğu kvotası bitib. Bu, saytın sürət balının aşağı olmasını göstərmir. Təkrar çağırışlarla kvota aşılmağa çalışılmadı. Mövcud Search Console servis hesabı PageSpeed/CrUX üçün konfiqurasiya edilmiş API açarı əvəzi deyil.

[Google PSI sənədi](https://developers.google.com/speed/docs/insights/v5/get-started) açarsız istifadəyə icazə verir, müntəzəm sorğular üçün açar tövsiyə edir və field məlumatının API-dən çıxarılmasının planlaşdırıldığını bildirir. Real istifadəçi göstəriciləri ayrıca CrUX mənbəyi ilə təsdiqlənməlidir. [Google Web Vitals sənədinə](https://web.dev/articles/vitals) görə yaxşı hədlər LCP ≤2,5 saniyə, INP ≤200 ms və CLS ≤0,1-dir; qiymətləndirmə 75-ci persentildə aparılır. Bu saytda həmin hədlərin keçib-keçmədiyi bu auditdə ölçülməyib.

Skill-in `analyze_performance.py` skriptində HTML ölçüsü və script sayından süni LCP/INP/CLS hesablayan fallback var. Həmin nəticələr real ölçü kimi istifadə edilmədi və bala daxil edilmədi.

## Müşahidə olunan resurslar

- 64 səhifənin hamısında altı font preload-u var. Nümunə WOFF2 faylı 36 560 baytdır; fontların hamısının birgə köçürmə həcmi ölçülməyib. CSS-də `font-display:swap` mövcuddur.
- Ana səhifə HTML-i 225 329 UTF-8 baytdır. Həmin cavabda gzip üçün `Content-Length` 47 356 göstərilir. HTML ölçüsü LCP/TTFB deyil.
- Ana səhifənin HTML-də göstərilən 10 JavaScript faylı oxunub: ümumilikdə 661 785 dekompressiya olunmuş bayt. Bu rəqəm gzip şəbəkə ötürmə həcmi və ya main-thread icra müddəti deyil.
- Nümunə CSS 50 723 dekompressiya olunmuş baytdır. Yoxlanmış JavaScript, CSS və font resursları birillik `immutable` cache qaytarır.
- Ana səhifənin hero şəkli preload edilir; beş şəkildən dördü lazy-dir. Şəkillər Next Image vasitəsilə responsive verilir. Mövcud HTML-dəki ən böyük fallback hero URL-i `w=3840` üçün 103 500 bayt WebP qaytardı; bu, brauzerin mobil ekranda mütləq həmin variantı seçməsi demək deyil.
- Hero və kart şəkillərində HTML width/height atributu görünməsə də, `fill` stilləri və aspect-ratio saxlayan valideynlər var. Onları avtomatik CLS xətası kimi saymaq doğru deyil.
- İlkin HTML-də üçüncü tərəf script teqləri tapılmadı; maksimum DOM element sayı 627-dir. Sonradan yüklənən client davranışları bu müşahidəyə daxil deyil.
- İlkin HTML-də video elementi yoxdur. Bu nəticə hidratasiya və ya scroll-dan sonra video/resurs yüklənməsini istisna etmir.

## Prioritetlər

| Prioritet | Addım | Sübut və qəbul meyarı |
|---|---|---|
| Medium | Real mobil ölçmə əldə etmək | Kvotası olan PSI/CrUX və ya ayrıca Lighthouse ilə ana səhifə, ən çox trafik alan məqalə, xidmət və qəbul səhifəsini ölçmək; field və lab nəticələrini ayırmaq |
| Medium | Font preload büdcəsini yoxlamaq | İlk ekran üçün altı preload-un hamısının lazım olub-olmadığını font istifadəsi ilə yoxlamaq; dəyişiklikdən sonra vizual nəticə və LCP ölçmək |
| Medium | Homepage client bundle və serializasiya | Coverage/bundle analizi ilə istifadə olunmayan client kodunu və artıq serializasiyanı tapmaq; təkcə script sayı əsasında kod silməmək |
| Low | Mövcud düzgün davranışı qorumaq | Hero preload, digər şəkillərin lazy yükü, responsive variantlar, aspect-ratio, font swap və immutable cache saxlanılsın |

Canlı sayt və tətbiq kodu dəyişdirilməyib. Sübutlar: `SUMMARY.json`, `psi-attempts.json`, `resource-inventory.json`, `resource-probes.json` və `all-pages-performance-inventory.csv`.
