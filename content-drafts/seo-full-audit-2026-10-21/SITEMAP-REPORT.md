# Kardio.az sitemap yoxlaması

21 oktyabr 2026, Asia/Baku. Cari HTTP və GSC snapshotları yoxlanılıb; heç bir təqdimat, silmə və ya indeksləndirmə sorğusu göndərilməyib.

## Nəticə

**64/64 cari sitemap URL-i HTTP 200 qaytarır, self-canonical və indekslənməyə açıqdır. 49/49 CMS məqaləsi və 15 əsas, kateqoriya, hüquqi və forma səhifəsi əhatə olunur. Google-da 63 URL indeksdədir, bir yeni URL isə hələ Google-a məlum deyil.**

| Yoxlama | Nəticə |
|---|---|
| XML parse, namespace və UTF-8 deklarasiyası | Keçdi |
| URL sayı və fayl ölçüsü | 64 URL / 12 153 bayt; 50 000 URL və 50 MiB limitindən aşağı |
| Unikal, mütləq HTTPS apex URL-lər | 64/64 |
| HTTP 200 və self-canonical | 64/64 |
| Noindex və redirected sitemap URL-ləri | 0 / 0 |
| Robots.txt-də cari sitemap ünvanı | Var |
| CMS məqalələrinin əhatəsi | 49/49 |
| Crawl-da link verilən, sitemap-da çatışmayan ictimai URL | 0 |
| Google indeks vəziyyəti | 63 indeksdə / 1 Google-a məlum deyil |
| Lastmod formatı | 64/64 format baxımından keçərli |
| Lastmod məna dəqiqliyi | 15 statik səhifədə generasiya vaxtıdır; redaktə tarixi kimi etibarlı deyil |
| priority / changefreq | Hər biri 64/64; Google nəzərə almır, sintaksis xətası deyil |

## Yüksək prioritetli URL davamlılığı problemi

Yeni `/blog/ureyim-bezen-vurur-bezen-yox` cari sitemap-dadır və HTTP 200 qaytarır. GSC “URL is unknown to Google” göstərir. Köhnə `/blog/urayim-bezen-vurur-bezen-yox` hələ GSC-də indeksdədir, amma canlı saytda 404-dür; köhnə Unicode variantı da 308 ilə həmin 404 ünvana gedir.

Hər iki köhnə variantı birbaşa yeni URL-ə daimi yönləndirmək lazımdır. Yeni self-canonical və sitemap girişi saxlanmalıdır. Bu, XML sintaksisi deyil, slug dəyişikliyinin yönləndirmə davamlılığı problemidir.

## GSC-də təqdimat vəziyyəti

Cari `https://kardio.az/sitemap.xml` GSC-yə təqdim olunmuş siyahıda yoxdur; 7 tarixi giriş qalır. **1 xəta və 34 xəbərdarlıq həmin köhnə girişlərə aiddir**, cari XML-in xətası kimi təqdim edilməməlidir.

Orta prioritet: ayrıca icazə verilən əməliyyat kimi cari HTTPS sitemap təqdim edilsin, emal nəticəsi izlənilsin, köhnə girişlər silinməzdən əvvəl qiymətləndirilsin. Robots.txt cari sitemap-ı göstərdiyinə görə Google onu ayrıca təqdimat olmadan da aşkar edə bilər. Siyahıda olmaması bütün səhifələrin indeksdən kənarda olması demək deyil.

## Lastmod və əhatə

15 statik səhifə eyni generasiya tarixini paylaşır: `2026-10-20T20:15:21.569Z`. Real əhəmiyyətli məzmun dəyişikliyi tarixi varsa ondan istifadə etmək, yoxdursa statik lastmod-u buraxmaq daha düzgündür. Bu tapıntı aşağı prioritetlidir.

49 məqalənin lastmod-u CMS modified məlumatından gəlir. Metadata redaktəsi də bu tarixi irəli çəkə bilər; o, avtomatik tibbi baxış və ya həkim təsdiqi tarixi sayılmamalıdır.

İctimai crawl-da əsas domenin link verdiyi və sitemap-dan kənarda qalan əlavə HTML səhifə tapılmadı. Admin, konsultasiya və təsdiq/ləğv səhifələrinin sitemap-da olmaması çatışmazlıq deyil; özəl və əməliyyat niyyətinə görə əlavə edilməməlidir. Bu, bütün mümkün və tarixi URL-lərin tam inventarı olduğu iddiası deyil.

30/50 lokasiya səhifəsi keyfiyyət hədləri tətbiq olunmur: belə miqyaslı lokasiya strukturu aşkarlanmayıb.

## URL üzrə nəticələr

| URL | Live HTTP / indekslənməyə açıq | Google coverage | Son Google crawl |
|---|---|---|---|
|https://kardio.az|200 / True|Submitted and indexed|2026-10-19T12:28:11Z|
|https://kardio.az/haqqimda|200 / True|Submitted and indexed|2026-10-14T21:46:04Z|
|https://kardio.az/xidmetler|200 / True|Submitted and indexed|2026-10-14T10:05:04Z|
|https://kardio.az/kardioloji-check-up|200 / True|Submitted and indexed|2026-10-13T04:56:30Z|
|https://kardio.az/randevu|200 / True|Submitted and indexed|2026-10-20T00:54:33Z|
|https://kardio.az/blog|200 / True|Submitted and indexed|2026-10-15T18:02:37Z|
|https://kardio.az/hekimler-ucun|200 / True|Submitted and indexed|2026-09-28T08:36:21Z|
|https://kardio.az/xestelikler|200 / True|Submitted and indexed|2026-10-14T12:49:49Z|
|https://kardio.az/elaqe|200 / True|Submitted and indexed|2026-10-13T17:13:43Z|
|https://kardio.az/mexfilik-siyaseti|200 / True|Submitted and indexed|2026-10-15T05:11:03Z|
|https://kardio.az/istifade-sertleri|200 / True|Submitted and indexed|2026-10-14T12:35:02Z|
|https://kardio.az/kuki-siyaseti|200 / True|Submitted and indexed|2026-10-14T13:12:11Z|
|https://kardio.az/tibbi-bildiris|200 / True|Submitted and indexed|2026-10-14T12:21:58Z|
|https://kardio.az/teletibb-razaliq|200 / True|Submitted and indexed|2026-10-14T14:42:46Z|
|https://kardio.az/randevu-siyaseti|200 / True|Submitted and indexed|2026-10-14T12:37:25Z|
|https://kardio.az/blog/urek-ucun-qan-analizleri|200 / True|Submitted and indexed|2026-10-15T20:31:11Z|
|https://kardio.az/blog/urek-ucun-idman|200 / True|Submitted and indexed|2026-10-18T18:30:57Z|
|https://kardio.az/blog/ureyi-guclendiren-qidalar|200 / True|Submitted and indexed|2026-10-20T01:41:44Z|
|https://kardio.az/xestelikler/ateroskleroz|200 / True|Submitted and indexed|2026-10-13T08:18:13Z|
|https://kardio.az/xestelikler/aritmiya|200 / True|Submitted and indexed|2026-10-14T11:08:38Z|
|https://kardio.az/blog/ekg-elektrokardioqrafiya|200 / True|Submitted and indexed|2026-10-14T12:18:08Z|
|https://kardio.az/blog/qan-tezyiqi-normasi|200 / True|Submitted and indexed|2026-10-13T22:25:55Z|
|https://kardio.az/blog/urek-sine-agrisi|200 / True|Submitted and indexed|2026-10-13T05:27:48Z|
|https://kardio.az/xestelikler/yuksek-xolesterol|200 / True|Submitted and indexed|2026-08-10T19:17:15Z|
|https://kardio.az/blog/exokardioqrafiya|200 / True|Submitted and indexed|2026-10-02T23:47:16Z|
|https://kardio.az/xestelikler/urek-catismazligi|200 / True|Submitted and indexed|2026-10-08T22:43:11Z|
|https://kardio.az/hekimler-ucun/amilaidoz-xestelerinde-yarana-bilecek-popeya-elameti|200 / True|Submitted and indexed|2026-10-13T03:54:48Z|
|https://kardio.az/blog/seliak-xesteliyiqluten-hessasligi-xesteliyi-ile-urek-xestelikleri-arasinda-ne-elaqe|200 / True|Submitted and indexed|2026-10-16T05:12:45Z|
|https://kardio.az/blog/soyuq-icki-seyici-aritmiyaya-sebeb-ola-biler|200 / True|Submitted and indexed|2026-10-03T10:10:16Z|
|https://kardio.az/blog/urine-test-may-reveal-4x-risk-of-cardiovascular-death-in-type-2-diabetes-patients|200 / True|Submitted and indexed|2026-10-14T01:52:08Z|
|https://kardio.az/blog/paroxysmale-supraventrikulare-tachykardien|200 / True|Submitted and indexed|2026-10-13T19:29:08Z|
|https://kardio.az/hekimler-ucun/belastungs-ekg-hilft|200 / True|Submitted and indexed|2026-10-14T02:03:24Z|
|https://kardio.az/blog/alkoqolun-ureye-tesiri|200 / True|Submitted and indexed|2026-10-19T13:48:58Z|
|https://kardio.az/blog/qanda-olan-hormonlarin-urek-xestelikleri-ile-elaqesi|200 / True|Submitted and indexed|2026-10-13T04:15:56Z|
|https://kardio.az/blog/urek-xesteliklerinin-yaranmasinda-qadinlar-ve-kisiler-arasinda-ferqler-varmi|200 / True|Submitted and indexed|2026-10-15T22:36:44Z|
|https://kardio.az/blog/yuksek-qan-tezyiqinin-dermansiz-idare-olunmasinin-10-yolu|200 / True|Submitted and indexed|2026-10-12T13:20:40Z|
|https://kardio.az/blog/corablarim-ayaqlarima-iz-salib-asagi-etraf-odemleri-ne-sbebden-olur|200 / True|Submitted and indexed|2026-10-14T23:12:00Z|
|https://kardio.az/blog/kalium-qan-tezyiqinin-enmesine-sebeb-olurmu|200 / True|Submitted and indexed|2026-09-30T01:51:55Z|
|https://kardio.az/blog/qan-tezyiqim-asagidir-hipotenziyani-mualice-etmek-lazimdirmi|200 / True|Submitted and indexed|2026-10-13T21:23:48Z|
|https://kardio.az/blog/nefesi-derinden-ala-bilmirem-da-kosta-sindromu|200 / True|Submitted and indexed|2026-10-12T13:49:23Z|
|https://kardio.az/hekimler-ucun/cardiac-amyloidosis-key-points|200 / True|Submitted and indexed|2026-10-19T19:46:40Z|
|https://kardio.az/hekimler-ucun/chronic-kidney-disease-and-risk-management-standards-of-care-in-diabetes-2024|200 / True|Submitted and indexed|2026-10-14T03:42:47Z|
|https://kardio.az/blog/yeni-il-qabagi-urek-xestelerine-qidalanma-ile-bagli-meslehetler|200 / True|Submitted and indexed|2026-09-25T00:22:19Z|
|https://kardio.az/blog/valerian-korvalol-valokordin-bunlar-urek-dermanlaridirmi|200 / True|Submitted and indexed|2026-10-14T13:35:46Z|
|https://kardio.az/blog/infarkt-tek-urekde-olurmu|200 / True|Submitted and indexed|2026-10-10T04:38:38Z|
|https://kardio.az/hekimler-ucun/guidelines-for-preventing-and-treating-vitamin-d-deficiency-vitamin-d-catismazligi-mualicesi|200 / True|Submitted and indexed|2026-10-20T07:26:59Z|
|https://kardio.az/hekimler-ucun/multimodality-imaging-in-cardiac-masses|200 / True|Submitted and indexed|2026-10-11T18:30:52Z|
|https://kardio.az/blog/ureyim-bezen-vurur-bezen-yox|200 / True|URL is unknown to Google||
|https://kardio.az/hekimler-ucun/treatment-of-dyslipidemia-in-common-liver-diseases-qaraciyer-xestelikleri-zamani-dislipidemiyanin-mualicesi|200 / True|Submitted and indexed|2026-10-03T06:04:32Z|
|https://kardio.az/hekimler-ucun/guidelines-for-the-diagnosis-and-management-of-diabetic-ketoacidosis|200 / True|Submitted and indexed|2026-09-24T17:49:32Z|
|https://kardio.az/hekimler-ucun/vasculitis|200 / True|Submitted and indexed|2026-10-14T09:27:19Z|
|https://kardio.az/hekimler-ucun/managing-hypertension-in-pregnancy-hamilelik-zamani-yuksek-qan-tezyiqinin-mualicesi|200 / True|Submitted and indexed|2026-10-14T23:10:39Z|
|https://kardio.az/hekimler-ucun/cold-weather-heart-attacks-preemptive-valve-procedures-flop-better-bleeding-score|200 / True|Submitted and indexed|2026-10-16T00:05:40Z|
|https://kardio.az/hekimler-ucun/entzundliche-ursachen-von-schlaganfallen-diagnostik-und-therapie-isemik-insultun-iltihabi-sebebleri-diaqnostika-ve-mualicesi|200 / True|Submitted and indexed|2026-09-15T22:54:29Z|
|https://kardio.az/hekimler-ucun/doak-therapy-in-patients-with-kidney-disease|200 / True|Submitted and indexed|2026-10-13T14:08:10Z|
|https://kardio.az/hekimler-ucun/aorta-size|200 / True|Submitted and indexed|2026-10-13T08:26:05Z|
|https://kardio.az/hekimler-ucun/mechanical-indications-for-anticoagulation|200 / True|Submitted and indexed|2026-10-08T02:22:41Z|
|https://kardio.az/hekimler-ucun/atrial-fibrillation-treatment|200 / True|Submitted and indexed|2026-10-14T12:56:59Z|
|https://kardio.az/blog/ureyime-oksigen-catmir|200 / True|Submitted and indexed|2026-10-19T17:26:12Z|
|https://kardio.az/blog/ureyime-su-yigilib-eslinde-bu-ne-demekdir|200 / True|Submitted and indexed|2026-10-15T12:18:27Z|
|https://kardio.az/hekimler-ucun/neue-esc-praxisleitlinien-vorhofflimmern-was-sich-geandert-hat|200 / True|Submitted and indexed|2026-10-15T11:25:23Z|
|https://kardio.az/blog/yuksek-qan-tezyiqi-hansi-hallarda-yaranir|200 / True|Submitted and indexed|2026-10-14T02:46:14Z|
|https://kardio.az/xestelikler/hipertoniya-xesteliyi|200 / True|Submitted and indexed|2026-10-20T20:18:12Z|
|https://kardio.az/xestelikler/urek-isemik-xestelikleri|200 / True|Submitted and indexed|2026-10-14T07:28:03Z|

## Sübutlar və məhdudiyyətlər

[Google sitemap qaydaları](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap) XML, lastmod və Google-un nəzərə almadığı tag-lar barədə əsas istinaddır.

Tam sübutlar: `crawl/manifest.json`, `google/all-inspections.json`, `google/submitted-sitemaps.json` və `google/old-slug-inspection.json`. URL cədvəli `sitemap-all-pages.csv`, strukturlaşdırılmış nəticələr `summary.json` faylındadır.

- GSC URL Inspection saxlanılan indeks vəziyyətidir; son dəyişikliklərin hamısının yenidən oxunduğunu təsdiq etmir.
- XML parse və namespace/encoding yoxlanıb; ayrıca XSD validator işlədilməyib.
- Yoxlamalar canlı HTTP snapshotlarına əsaslanır; sonrakı CMS dəyişiklikləri yeni nəticə yarada bilər.
- `priority` və `changefreq` tag-larının çıxarılması yalnız sadələşdirmədir; indekslənmə düzəlişi kimi vəd edilmir.
