# Kardio.az bütün açıq səhifələrin SEO auditi

**21 oktyabr 2026, Bakı vaxtı. Canlı sayt və cari CMS üzrə yalnız oxuma auditi.** 64 kanonik səhifə: 49 məqalə və 15 əsas, kateqoriya, hüquqi və qəbul səhifəsi. Əlavə köhnə URL və yönləndirmə yoxlamaları ayrıca diaqnostikadır; səhifə sayına təkrar daxil edilmir.

## Əsas cavablar

| Sual | Cari sübutlu nəticə |
|---|---|
| Yoast düzəlişi edilib? | Bəli. 20 oktyabrda 49 məqalə nəzərdən keçirilib, 31-də metadata dəyişib, 18-də saxlanılıb. Sonra iki təzyiq məqaləsi ayrıca yenilənib. Cari 49 üçlük həmin plan və sonrakı təsdiqli dəyişikliklərlə uyğundur. |
| Canlı sayt həmin metadata-nı göstərir? | 49/49 SEO başlığı və 49/49 meta təsviri uyğun gəlir. Başlığa frontend-in “— kardio.az” əlavəsi normal olaraq nəzərə alınıb. |
| Bütün mətnlər düzəldilib? | Xeyr. 47/49 əsas mətn əvvəlki yoxlama nüsxəsi ilə eynidir. Üç təcili klinik redaktə və digər mənbə/struktur məsələləri qalır. |
| Bütün səhifələr Google indeksindədir? | 64 cari URL-dən 63 indeksdədir; yeni “Ürəyim bəzən…” URL-i Google-a məlum deyil. Köhnə ünvan hələ indeksdədir, canlı cavabı isə 404-dür. |
| Sitemap işləyir? | Bəli: 64 unikal HTTPS URL, hamısı 200 və self-canonical, noindex və redirect yoxdur; 49/49 cari məqalə daxildir. |
| Cari sitemap GSC-yə təqdim edilib? | Təqdim edilmiş siyahıda yoxdur. Siyahıdakı 7 tarixi girişin 1 xəta və 34 xəbərdarlığı cari XML faylının xətası deyil. |

Bu nəticə saytın bütövlükdə indeksdən bloklandığını göstərmir. Əsas texniki təcili iş mövcud trafik alan köhnə URL-in yeni ünvana daimi yönləndirilməsidir. Tibbi məzmunun etibarlılığı isə ayrıca prioritetdir; metadata uyğunluğu klinik təsdiq demək deyil.

## Yoast sahələri və mətn redaktəsi arasındakı fərq

Mövcud tətbiq məqalələrin SEO title və description məlumatını WordPress/Yoast-dan alır. Fokus açar söz redaktor köməkçisidir; onun doldurulması ayrıca Google sıralaması vədi deyil. Əsas mətn, H1 və excerpt bu sahələr dəyişəndə avtomatik redaktə olunmur. Ana səhifə və digər 15 əsas/kateqoriya/hüquqi/forma səhifəsi ayrıca frontend kodu ilə idarə olunur; onları “Yoast 49 məqaləni düzəltdi” nəticəsinə daxil etmək düzgün deyil.

Cari autentifikasiyalı CMS GET yoxlaması:

- 49/49 yayımlanmış məqalədə SEO title, meta description və focus keyword doludur.
- 20 oktyabr tətbiq jurnalında 31 unikal metadata yeniləməsi təsdiqlənir.
- 47 üçlük ilkin redaktə planına uyğundur. 6182 və 6706 nömrəli hipertoniya məqalələri sonrakı, həkim baxışı təsdiqlənmiş yeniləmə planına uyğundur.
- Sonrakı yeniləmələrdən biri əvvəlki 31-in içindədir. Ona görə ilkin snapshot-la **cari müqayisə 32 dəyişmiş / 17 saxlanmış üçlükdür**; 31+2-ni 33 fərqli məqalə kimi toplamaq olmaz.
- Əsas mətn yalnız 6182 və 6706-da dəyişib. 6625-də H1 və slug yazılışı düzəlib, klinik mətn dəyişməyib.
- API ixracı Yoast redaktorunun rəngli təhlil ballarını vermir. “49/49 yaşıl bal” və ya “SEO tam hazırdır” nəticəsi çıxarılmır.

Hər məqalənin yoxlaması: [YOAST-VERIFICATION.csv](./YOAST-VERIFICATION.csv). Əvvəl/sonra redaktə qeydləri: [əvvəlki Yoast hesabatı](../yoast-review-2026-10-20.md). Sonrakı iki məqalə: [hipertoniya yayım qeydi](../hypertension-review-2026-10-21.html).

## Google indeksindəki konkret problem

| Ünvan | Canlı HTTP | Google URL Inspection | Qərar |
|---|---:|---|---|
| [Köhnə ASCII URL](https://kardio.az/blog/urayim-bezen-vurur-bezen-yox) | 404, redirect yoxdur | PASS; hələ köhnə ünvana self-canonical, son crawl 15 oktyabr | Yeni ünvana birbaşa daimi redirect |
| [Yeni düzəldilmiş URL](https://kardio.az/blog/ureyim-bezen-vurur-bezen-yox) | 200, self-canonical | NEUTRAL; “URL is unknown to Google” | Yeni URL-i saxla; köhnə siqnalları redirect ilə birləşdir |
| Köhnə Azərbaycan hərfli variant | 308 → köhnə ASCII → 404 | Bu mərhələdə ayrıca indeks hökmü verilmir | Onu da birbaşa yeni ünvana yönləndir |

Köhnə ASCII URL son tamamlanmış 28 gündə **6 klik / 1 152 göstərilmə** alıb. Bu səbəbdən 404 sadəcə nəzəri struktur qeydi deyil. Yeni URL-in Google-a hələ məlum olmaması təkbaşına cəza sübutu deyil; yeni slug, işləməyən köhnə keçid və yenidən crawl vaxtı birlikdə qiymətləndirilməlidir. Google-un sənədində daimi yönləndirmə və canonical uyğunluğu birləşdirmə siqnalları kimi izah olunur. [Google canonical təlimatı](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls).

Qalan 63 cari URL indeksdədir. 64 URL Inspection sorğusunun hamısı uğurlu cavab verib; API xətası və normallaşdırılmış Google/user canonical uyğunsuzluğu yoxdur. Google-un bildirdiyi rich-result xətası yoxdur; bu, bütün Schema.org sahələrinin tam semantik validasiyası demək deyil.

İndeksdəki səhifələrin son crawl vaxtı 10 avqust–20 oktyabr UTC aralığındadır. Məsələn, yüksək xolesterol səhifəsinin Google nüsxəsi 10 avqustdandır. Deməli, “indeksdədir” ilə “20–21 oktyabr Yoast düzəlişi Google tərəfindən artıq yenidən oxunub” ayrı nəticələrdir. URL Inspection mövcud indeks nüsxəsini bildirir, canlı test deyil.

Tam cədvəl: [INDEXATION.csv](./INDEXATION.csv). GSC dövrü: **21 sentyabr–18 oktyabr 2026**, `web`, yalnız tamamlanmış data. Property: 297 klik / 16 135 göstərilmə, CTR 1,84%, orta mövqe 6,38; homepage: 17 klik / 814 göstərilmə. Bunlar aqreqat göstəricilərdir, hər açar sözün sıralaması deyil.

## Məzmun səviyyəsində prioritetlər

### P0 klinik redaktə

Bu üç tapıntı hazırkı mətnlərdə yenidən təsdiqlənib. “P0 klinik” tibbi redaktə təcililiyidir; Google cəzası və ya bütün saytın indeksdən çıxması iddiası deyil.

| Səhifə | Tapıntı | Tələb olunan iş və sübut |
|---|---|---|
| [Dərindən nəfəs ala bilməmək](https://kardio.az/blog/nefesi-derinden-ala-bilmirem-da-kosta-sindromu) | Kağız/plastik paketə təkrar nəfəsalma məsləhəti | Həkim təcili yenidən baxmalıdır. [ANZCOR 9.2.8](https://www.anzcor.org/home/first-aid/guideline-9-2-8-first-aid-management-of-rapid-breathing-including-panic-attack) bu yanaşmanı tövsiyə etmir. Audit yeni fərdi müalicə məsləhəti vermir. |
| [Kalium və qan təzyiqi](https://kardio.az/blog/kalium-qan-tezyiqinin-enmesine-sebeb-olurmu) | Qida cədvəlində yüzlərlə rəqəm üçün vahid “qram” yazılıb | Vahidi və hər qidanın porsiya əsasını mənbəyə görə yoxlamaq; avtomatik bütün rəqəmləri çevirməmək. [NIH ODS kalium məlumatı](https://ods.od.nih.gov/factsheets/Potassium-HealthProfessional/). |
| [Ürək/sinə ağrısı](https://kardio.az/blog/urek-sine-agrisi) | 20 dəqiqədən çox davam etmə meyarı oxucu tərəfindən gözləmə göstərişi kimi anlaşıla bilər | Təcili əlamətlərdə gecikməmək izahı həkim tərəfindən düzəldilməlidir. [AHA infarkt xəbərdarlıq əlamətləri](https://www.heart.org/en/health-topics/heart-attack/warning-signs-of-a-heart-attack). |

### Məqalələrdə ümumi redaksiya boşluqları

| Müşahidə | Say | Şərh |
|---|---:|---|
| Əsas mətndə xarici keçid yoxdur | 27/49 | Link sayı klinik düzgünlük meyarı deyil; mətn şəklində istinad da ola bilər. Maddi tibbi iddiaların mənbəyə bağlanmasını yoxlamaq lazımdır. |
| Əsas mətndə ümumiyyətlə keçid yoxdur | 24/49 | Naviqasiya/footer/avtomatik əlaqəli yazılar bu saya daxil deyil. Uyğun kontekstual keçidlər əlavə edilməlidir. |
| H2–H6 altbaşlıqları yoxdur | 12/49 | Qısa icmalda həmişə xəta deyil; uzun mətnin hissələrə bölünməsi oxunmanı asanlaşdırar. |
| 300 sözdən az məqalə | 3/49 | Avtomatik “thin content” cəzası sayılmır; niyyət və məlumatın tamamlığına baxılmalıdır. |
| 500 sözdən az məqalə | 20/49 | Faydalı həkim xülasəsini sırf limit üçün uzatmaq tövsiyə edilmir. |
| Saf ingilis/alman məqalələri | 18/49 | Orijinal dil özü qüsur deyil. Dil işarələnməsi və auditoriya/müəlliflik rolu dəqiqləşməlidir. |
| Qarışıq AZ/EN mətnlər | 3/49 | Xarici hissələrə uyğun dil və mənbə/redaktor izahı lazımdır. |

Başlıq, meta və əsas mətnin vədi bəzi yazılarda ayrılır. Məsələn, Vitamin D məqaləsinin H1-i çatışmazlığın müalicəsini vəd edir, istinad etdiyi mənbənin əhatəsi isə profilaktikadır. “Hormonlar” yazısının kart excerpt-i də ayrıca yenidən baxılmalıdır. Yoast description-u dəyişmək H1 və excerpt-i avtomatik düzəltmir. Bu hallar və digər həkim yoxlamasına yönəldilən suallar [CONTENT-DETAILS.csv](./CONTENT-DETAILS.csv) faylında hər URL üçün qeyd olunub; bütün High qeydləri eyni dərəcədə sübut olunmuş klinik səhv kimi oxunmamalıdır.

### Əsas və xidmət səhifələri

- **Ana səhifə:** GitHub-da hazırlanan həkim-adlı H1, daha dəqiq təcrübə/CTA/schema versiyası hələ canlı deyil; canlı köhnə versiya audit edilib.
- **Haqqımda:** nəticə və sertifikat iddiaları konkret, yoxlanılan sübutla təqdim olunmalıdır. Məzuniyyət və ümumi iş ili invaziv təcrübə müddəti ilə eyniləşdirilməməlidir.
- **Kardioloji check-up:** hamıya eyni paket/tezlik vədi əvəzinə ehtiyac və risk üzrə həkim qərarı aydın olmalıdır.
- **Əlaqə/qəbul:** kabinet qəbulu ilə video vaxt seçiminin ayrılması lazımdır.
- **Altı hüquqi səhifə:** draft bildirişləri və real əməliyyat imkanları ilə uyğunluğu həll edilməlidir. Bu audit hüquqi təsdiq vermir və hamısına avtomatik noindex tələb etmir.
- **Kateqoriyalar:** hazırkı məqalə keçidləri görünür. Xəstə və həkim auditoriyasının ayrılması, seçilmiş giriş materialları və qısa faydalı təqdimat məqsədəuyğundur.

Google faydalı məzmunu yalnız söz sayı ilə qiymətləndirməyi tövsiyə etmir; mövzunun aydın cavabı, mənbə və etibar xüsusilə tibbi məzmunda əhəmiyyətlidir. [Google faydalı məzmun təlimatı](https://developers.google.com/search/docs/fundamentals/creating-helpful-content).

## Texniki və strukturlaşdırılmış məlumat tapıntıları

| Prioritet | Tapıntı | Əhatə və həll |
|---|---|---|
| High | Köhnə 6625 URL-i və ona gedən legacy xəritə 404-də bitir | Köhnə ASCII və Azərbaycan hərfli variantlardan yeni kanonik ünvana birbaşa permanent redirect. 29 legacy xəritədən 28-i hədəfə çatır. |
| Medium | İki H1 | 5 məqalədə səhifə H1-i və köçürülmüş mənbə H1-i var. Body başlıqlarını uyğun H2/H3 səviyyəsinə gətirmək; avtomatik məzmun silməmək. |
| Medium | Əsas xarici mətnin dili səhv işarələnir | 18 EN/DE məqalədə HTML və MedicalWebPage dili `az`-dır. Mətnin dili düz göstərilməlidir; olmayan tərcümələrə hreflang uydurulmamalıdır. |
| Medium | Physician sahələri və entity əlaqələri | 3 səhifədə Person/ContactPoint sahələri Physician üzərindədir; ümumi açar sözlər şəxs adı alias-ı kimi verilib. 2 Organization node-unda employee Person əvəzinə Physician node-una bağlanır. |
| Medium | Mənbə müəllifi, həkim, redaktor və reviewer rolları qarışa bilər | 21 xarici/qarışıq mənbəli məqalədə avtomatik eyni müəllif təyinatı ayrıca yoxlanmalıdır. |
| Medium | Statik sitemap lastmod generasiya vaxtıdır | 15 əsas səhifədə həqiqi əhəmiyyətli redaktə tarixi istifadə edilməli və ya lastmod buraxılmalıdır. |
| Medium, hardening | Cavablarda seçilmiş təhlükəsizlik başlıqları yoxdur | HSTS/CSP/nosniff/referrer/frame qaydaları uyğun server səviyyəsində sınaqla qurulmalıdır. Bu müşahidə indekslənmənin bloklandığına sübut deyil. |
| Low/opportunity | Article/BlogPosting və məqalə image/page identity məlumatı | 49 MedicalWebPage parse olunur; əlavə article enhancement niyyətə və görünən məzmuna uyğun düşünülə bilər. İndekslənmə tələbi deyil. |
| Low | Bəzi dil-prefiksi/trailing-slash yolları 2 hop edir | Mümkün olduqda birbaşa kanonik ünvana yönləndirmək. Yeni çoxdilli sessiya bunu ayrıca nəzərə almalıdır. |
| Info | FAQ görünüşü barədə köhnəlmiş fərziyyə | Google FAQ rich result-u 7 may 2026-dan göstərmir; iyunda sənədi çıxarıb. Mövcud 3 FAQPage görünən mətnlə uyğundur, amma Google FAQ görünüşü vəd edilə bilməz. [Google yenilikləri](https://developers.google.com/search/updates). |

Müsbət yoxlamalar: 64/64 title, description, viewport və parse olunan JSON-LD; 64 self-canonical; distinct URL-lər üzrə duplicate title yoxdur; 63 düzgün breadcrumb; əsas məzmun server HTML-ində görünür; HTTP və www HTTPS apex-ə yönlənir. Autentifikasiyasız `/admin` `noindex, nofollow` qaytarır; adminin sitemap-da olmaması qüsur deyil.

19 title 60 simvoldan, 5 description 160 simvoldan uzundur. Bunlar qısa/məzmuna uyğun mətn üçün redaksiya baxış namizədləridir, avtomatik texniki xəta və ya indeks maneəsi deyil. Google title üçün sərt simvol limiti təyin etmir; ekranda göstərimə görə qısalda bilər. [Google title link təlimatı](https://developers.google.com/search/docs/appearance/title-link).

## Sitemap-ın cari vəziyyəti

[Cari sitemap](https://kardio.az/sitemap.xml) XML və UTF-8 baxımından keçir, təxminən 12 KB-dır. 64 URL həddən xeyli aşağıdır; əlavə sitemap index parçalanmasına ehtiyac görünmür. Robots.txt cari sitemap-ı göstərir. Cari CMS inventarı və ictimai crawl üzrə sitemap-dan kənarda qalan dəstəklənən public səhifə tapılmayıb. Admin, tokenli təsdiq/ləğv və konsultasiya yollarının kənarda qalması məqsədəuyğundur.

**Qalan iş:** cari HTTPS sitemap-ı ayrıca GSC-yə təqdim etmək və 7 tarixi girişi ayrıca nəzərdən keçirmək. Onların xəbərdarlıqlarını cari XML-ə aid etmək olmaz. Sitemap faylının olması və ya təqdimatı bütün URL-lərin avtomatik indekslənməsinə zəmanət vermir. `priority`/`changefreq` teqlərinin olması xəta deyil, Google onları nəzərə almır. [Google sitemap qaydaları](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap).

## Performansın ölçülən və ölçülməyən hissəsi

64 səhifədə resurs/HTML inventarı aparılıb. Üç PageSpeed API cəhdi `429 RESOURCE_EXHAUSTED` verib; uğurlu Lighthouse/CrUX nəticəsi yoxdur. **LCP, INP, CLS və performans balı məlum deyil**. Bu bölməyə “keçdi” və ya “pisdir” hökmü verilmir.

Responsive WebP, hero preload, lazy loading, aspect-ratio və uzunmüddətli immutable asset cache müsbət görünür. Bütün səhifələrdə altı font preload-u var; font büdcəsi və başlanğıc JavaScript həcmi real browser ölçümü ilə optimallaşdırma namizədidir. Ana səhifə HTML ölçüsü və resurs baytları render vaxtı və ya CWV əvəzi kimi istifadə edilməyib.

## Bütün səhifələr və sonrakı iş

### Görünüş və şəkillər

64 səhifədəki 367 şəkil elementi və 84 unikal orijinal asset yoxlanıb: **81 asset 200, 3 asset təsdiqlənmiş 404** qaytarır. Bu üç şəkil bərpa edilməli və ya uyğun yeni faylla əvəz olunmalıdır:

- [Popeye/amiloidoz məqaləsi](https://kardio.az/hekimler-ucun/amilaidoz-xestelerinde-yarana-bilecek-popeya-elameti): `popeya-3-1024x575.jpeg`.
- [Soyuq içki və aritmiya](https://kardio.az/blog/soyuq-icki-seyici-aritmiyaya-sebeb-ola-biler): `Understanding_AFib_isqaha.avif`.
- [Cardiac amyloidosis key points](https://kardio.az/hekimler-ucun/cardiac-amyloidosis-key-points): `Cardiac-Amyloid-ACC-817x1024.jpeg`.

Alt atributu tamamilə olmayan şəkil yoxdur. 24 səhifədəki 37 boş alt informativ/dekorativ roluna görə ayrıca yoxlanmalıdır; hamısı səhv deyil. 7 raw şəkil elementində responsive `srcset/sizes` yoxdur. Next Image `fill` ilə verilən şəkillərdə width/height atributunun olmaması təkbaşına CLS xətası adlandırılmayıb.

Canlı homepage desktop 1920×1080 və mobil 390×844, bir təzyiq məqaləsi isə mobil ölçüdə yoxlanıb. Başlıq, əsas CTA və foto görünür; nümunələrdə üfüqi daşma yoxdur. Mobil menyu işləyir, 32×26 px düymənin rahat toxunma sahəsini böyütmək Low prioritetdir; bu müşahidə avtomatik WCAG AA pozuntusu kimi verilməyib. Bu iki səhifədə vizual baxış 64 səhifənin bütün viewport-larının sınağı demək deyil.

[Desktop görüntüsü](./screenshots/homepage-desktop.png), [mobil görüntü](./screenshots/homepage-mobile.png), [məqalənin mobil görüntüsü](./screenshots/article-mobile.png). Tam inventar: [IMAGE-DETAILS.csv](./IMAGE-DETAILS.csv).

### Lokal axtarış, AI hazırlığı və axtarış niyyəti

Ünvan/telefon məlumatları görünən əsas səhifələr və schema arasında uyğun görünür. Xəritə linki ünvan üzrə axtarışdır; təsdiqlənmiş GBP place əlaqəsi, rəylər və Insights bu auditdə yoxlanmayıb. Uydurma review, reytinq və koordinat əlavə etmək tövsiyə edilmir.

64 səhifənin mətni ilkin HTML-dədir. İctimai robots qaydası AI axtarış botlarına açıqdır; botun real IP-si və WAF davranışı yoxlanmayıb. `llms.txt` 404-dür, ancaq Google üçün məcburi fayl və ya indeks bloklayıcısı deyil. Mənbə, klinik doğruluq və müəllif/redaktor rolunun aydınlığı daha əsas işlərdir. [Google AI axtarış xüsusiyyətləri](https://developers.google.com/search/docs/appearance/ai-features).

Ana səhifənin fərdi həkim/xidmət tipi yerli niyyətə uyğundur; kataloq yaratmaq və ya ayrıca “ən yaxşı kardioloq” dublikat səhifələri açmaq ehtiyacı sübut olunmur. İki yenilənmiş hipertoniya məqaləsinin ümumi xəstəlik və həyat tərzi niyyətləri ayrıdır; təkcə mövzu yaxınlığı zərərli cannibalization sübutu deyil. Mövzu qrupları semantik inventar namizədləridir; sabit Bakı SERP overlap klasterləri və axtarış həcmləri ölçülməyib.

### SEO Health Score və ölçmə əhatəsi

| Kateqoriya | Çəki | Müşahidə balı | Şərh |
|---|---:|---:|---|
| Texniki SEO | 22% | 78 | URL davamlılığı, SSR, crawlability və mövcud texniki çatışmazlıqlar |
| Məzmun keyfiyyəti | 23% | 53 | Redaksiya/E-E-A-T və klinik baxış boşluqları; Google və ya həkim sertifikasiyası deyil |
| On-page struktur | 20% | 98,44 | Title/unikallıq/description/canonical mövcudluğu və H1 iyerarxiyası üzrə mexaniki rubric; klinik məzmun keyfiyyətini ölçmür |
| Schema | 10% | 75 | Parse, breadcrumb, vocabulary və semantik uyğunluq üzrə ekspert rubric-i |
| Performans | 10% | Ölçülməyib | PSI 429; uğursuz bal kimi sıfırlaşdırılmır |
| AI hazırlığı | 10% | 64,3 | Hazırlıq göstəricisidir, faktiki platforma görünürlüyü deyil |
| Şəkil keyfiyyəti | 5% | Tam bal verilmir | 64 səhifə/84 asset inventarı var, bütün şəkillərin alt semantikası və vizual keyfiyyəti fərdi qiymətləndirilməyib |

Ölçülən/rubric-lə qiymətləndirilən **85% çəki üzrə normallaşdırılmış müvəqqəti bal 74,08/100**-dür. Qalan 15%-i avtomatik keçmiş və ya uğursuz hesab etmədən tam 100-ballıq aralıq **62,97–77,97** olur. Bu geniş interval naməlum hissəni açıq saxlamaq üçündür, proqnoz və Google balı deyil. Praktik qərarlar baldan çox yuxarıdakı URL və sübutlu prioritetlərə əsaslanmalıdır. SXO 74/100 ayrıca niyyət/istifadəçi yolu qiymətidir və bu cəmə əlavə edilmir.

[ALL-PAGES.csv](./ALL-PAGES.csv) **64/64 URL** üçün HTTP, canonical, robots, Google statusu/crawl vaxtı, Yoast uyğunluğu, H1, söz/keçid inventarı və ayrıca content/technical qeydlərini birləşdirir. [INDEXATION.csv](./INDEXATION.csv) Google hissəsini, [CONTENT-DETAILS.csv](./CONTENT-DETAILS.csv) redaksiya hissəsini ayrıca verir. Tam sxem, sitemap, performans və vizual əlavələr yekun paketə daxildir.

İcra sırası və qəbul meyarları: [ACTION-PLAN.md](./ACTION-PLAN.md). Əlavələr: [schema](./SCHEMA-REPORT.md), [sitemap](./SITEMAP-REPORT.md), [performans](./PERFORMANCE-REPORT.md), [vizual/şəkillər](./VISUAL-REPORT.md), [lokal](./LOCAL-REPORT.md), [AI hazırlığı](./GEO-REPORT.md), [axtarış niyyəti](./SXO-REPORT.md), [mövzu inventarı](./CLUSTER-NOTES.md). [SCHEMA-DETAILS.csv](./SCHEMA-DETAILS.csv) və [SITEMAP-DETAILS.csv](./SITEMAP-DETAILS.csv) hər URL-in həmin hissələrini ayrıca verir.

Məhdudiyyətlər: backlink profilinin tam inventarı, təsdiqlənmiş GBP hesab məlumatları, bütün səhifələrin real cihazlarda vizual testi və faktiki AI platforma görünürlüyü ölçülməyib. Bu hissələr barədə yoxlanmamış müsbət/mənfi hökm verilməyib. Məlumatlar toplanma anını göstərir; paralel CMS və yeni funksiyalar işi sonradan vəziyyəti dəyişə bilər.

Audit CMS məzmununu və canlı tətbiqi dəyişdirməyib, sitemap göndərməyib və silməyib. Dəyişikliklər ayrıca icra mərhələsində, əvvəlcə yüksək prioritetli URL davamlılığı və klinik redaktə üzrə konkretləşdirilməlidir. Mövcud kod düzəlişləri ilə canlı sayt nəticələri qarışdırılmamalıdır.
