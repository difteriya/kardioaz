# Kardio.az ana səhifəsi üçün GSC və rəqib araşdırması

20 oktyabr 2026, Asia/Baku. Lokal tətbiq dəyişiklikləri; canlı deploy edilməyib. Ana səhifənin əsas rolu Dr. Kənan Əhmədovu, ixtisasını, təcrübəsini və qəbul imkanlarını təqdim etməkdir. Xəstəlik haqqında məlumat axtarışları məqalələrə, müayinə və paket axtarışları uyğun xidmət səhifələrinə yönəlməlidir.

## Əsas nəticə

“Kardioloq” üzrə görünürlük var, klik yoxdur. Yer və “ən yaxşı” kombinasiyalarında müşahidə olunan həcmlər qərarı yalnız açar söz sayına bağlamaq üçün çox kiçikdir. Prioritet: həkimin adını ilk ekranda göstərmək, təcrübəni yoxlana bilən tarixlərlə təqdim etmək, kabinet və video qəbulunu ayırmaq, mövcud xidmət səhifələrinə aydın keçid vermək. Yeni “Bakıda/Azərbaycanda ən yaxşı kardioloq” dublikat səhifələri yaratmaq əsaslandırılmır.

## GSC mənbəyi və metod

Mövcud servis hesabı ilə `sc-domain:kardio.az`, yalnız `webmasters.readonly`. Search Analytics: `type=web`, `dataState=final`; 25 000 sətirlik səhifələmə. Heç bir ixrac bu həddə çatmadı. Dövrlər: 20 sentyabr–17 oktyabr (28 gün), 23 avqust–19 sentyabr (28 gün), 20 iyul–17 oktyabr (90 gün). Əsas cədvəllər bütün ölkələr üçündür; ayrıca Azərbaycan (`aze`) və cihaz kəsimləri də alınıb.

| Ölçü | Əvvəlki 28 gün | Cari 28 gün | Şərh |
|---|---:|---:|---|
| Property klikləri | 290 | 294 | +1,4% |
| Property göstərilmələri | 19 634 | 16 132 | −17,8% |
| Property CTR | 1,48% | 1,82% | +0,35 faiz bəndi |
| Property orta mövqe | 7,52 | 6,38 | Müxtəlif sorğuların aqreqatı |
| Ana səhifə klikləri, `dimensions=page` | 10 | 17 | +70%, kiçik baza |
| Ana səhifə göstərilmələri | 683 | 818 | +19,8% |
| Ana səhifə CTR | 1,46% | 2,08% | +0,61 faiz bəndi |
| Ana səhifə orta mövqe | 6,83 | 6,12 | Konkret açar söz mövqeyi deyil |

90 günlük property: 862 klik / 52 437 göstərilmə. Ana səhifə: 34 klik / 2 078 göstərilmə, CTR 1,64%, mövqe 6,63. Cari query ixracı 330, əvvəlki 417, 90 günlük 705 sətirdir; query–page kəsişmələri 497/582/1 105 sətirdir.

**Ölçmə fərqi:** page-only hesabatında ana səhifə 17/818-dir; eyni URL filtri, `dimensions=page`, `aggregationType=byPage` ilə bu nəticə təkrar təsdiqləndi. Page+device isə desktop 0/58 və mobile 0/202 qaytarır. Page+country cəmi 0/260-dır; onun Azərbaycan hissəsi 0/236-dır və ayrıca Azərbaycan+homepage filtri bunu təkrar verir. Property-country Azərbaycan göstəricisi 282 klik / 13 365 göstərilmədir. Bu kəsimlər bir-birinə bərabərləşdirilmir; səbəb API cavablarından dəqiq müəyyən edilməyib. Ana səhifə üçün əsas KPI page-only 17/818 olaraq qalır. Cihaz/ölkə nəticələrindən “kliklərin hamısı itirilib” və ya “mobil CTR mütləq sıfırdır” nəticəsi çıxarılmamalıdır.

Sorğu cədvəlləri anonimləşdirilmiş axtarışları daxil etmir; cəmləri property göstəricilərinə bərabər olmaya bilər. Query+page-də eyni sorğunun bir neçə URL-də göstərilməsi də property səviyyəsindəki sayla toplanmamalıdır. GSC göstərilmələri bazarın axtarış həcmi deyil. Qaytarılan sətirlərdə ifadənin olmaması sıfır tələb demək deyil. Google-un metod qeydləri: [Search Analytics API](https://developers.google.com/webmaster-tools/v1/searchanalytics/query), [Performance hesabatı](https://support.google.com/webmasters/answer/7576553).

## Açar söz və niyyət xəritəsi

| Sorğu, dəqiq GSC yazılışı | Klik | Göstərilmə | Mövqe | Əsas URL və qərar |
|---|---:|---:|---:|---|
| kardioloq | 0 | 32 | 5,25 | `/`; ixtisas + şəxs + qəbul |
| kənan əhmədov | 0 | 44 | 8,23 | `/`; eyni adlı şəxslərdən fərqləndirmə |
| kənan əhmədov kardioloq | 1 | 17 | 2,88 | `/` kimlik, `/haqqimda` tarixçə, `/randevu` video qəbul |
| bakıda ən yaxşı kardioloq | 0 | 2 | 9,50 | `/` seçmə meyarları; özünü reytinq qalibi elan etmə |
| bakida en yaxsi urek hekimi | 0 | 1 | 10,00 | Eyni `/` klasteri; ASCII-ni görünən mətnə yığma |
| kardioloji check up | 0 | 12 | 8,58 | `/kardioloji-check-up`; homepage-dən kontekstual keçid |

90 gündə “kardioloq” 74, “bakıda ən yaxşı kardioloq” 7, “bakida en yaxsi urek hekimi” 1, “kənan əhmədov” 113 göstərilmə alıb. “Ürək həkimi” və “urek hekimi” yalın formaları, “Bakıda kardioloq” dəqiq forması və “Azərbaycanda/Azerbaycanda” hədəf kombinasiyaları qaytarılan query sətirlərində görünmür. Onlar semantik hədəf/hipotezdir, təsdiqlənmiş yüksəkhəcmli tələb deyil.

[keyword-intent-map.csv](./keyword-intent-map.csv) iki əsas ifadənin yerli/ASCII, yer olmadan/Bakıda/Azərbaycanda və sifətsiz/yaxşı/ən yaxşı kombinasiyalarından **35 unikal yazılışı** xəritələyir. Eyni yazılışa çevrilən variantlar təkrarlanmır. Boş metrik xana “sətirdə müşahidə edilməyib” deməkdir. Söz sırası və qarışıq AZ/ASCII yazılışlar ayrıca səhifələr deyil, eyni klasterə aid monitorinq variantlarıdır.

| Klaster | Niyyət | Əsas səhifə | Digər səhifənin rolu |
|---|---|---|---|
| Kardioloq / ürək həkimi + Bakı | Həkim və qəbul seçmək | `/` | `/elaqe`: ünvan və əlaqə |
| Yaxşı / ən yaxşı + ixtisas | Təcrübə və uyğunluq müqayisəsi | `/` FAQ | Reytinq iddiası və uydurma rəylər əlavə edilmir |
| Azərbaycanda + ixtisas | Ölkə daxilində həkimə çıxış | `/` | Fiziki qəbul Bakıdadır; regionlara çıxış video seçimi ilə izah olunur |
| Dr. Kənan Əhmədov / Kenan Ehmedov | Həkimin kimliyini yoxlamaq | `/`, dəstək `/haqqimda` | Bioqrafiyada detallı tarixçə |
| EKQ, exo, Holter və invaziv xidmət | Konkret xidmət tapmaq | `/xidmetler#diaqnostika`, `#invaziv` | `/` qısa icmal və keçid verir |
| Kardioloji check-up | Paket və müayinə məlumatı | `/kardioloji-check-up` | `/` ayrıca məlumat səhifəsi ilə yarışmır |
| Təzyiq norması, aritmiya, nəfəs darlığı | Tibbi məlumat | Mövcud uyğun məqalə | Ana səhifə məqalə əvəzi deyil |

İnformasiya trafiki artıq güclüdür: cari dövrdə təzyiq norması məqaləsi 76, ürəyə su yığılması 56, dərin nəfəs ala bilməmək 31, valerian/korvalol məqaləsi 30 klik alıb. Sonrakı redaktə işində bu məqalələrdən ehtiyaca uyğun `/`, xidmət və əlaqə səhifələrinə neytral keçidlərin yoxlanması məqsədəuyğundur. Bu sessiyada CMS məqalələri dəyişdirilməyib.

## Cari rəqib və nəticə səhifələri

20 oktyabrda ümumi axtarış vasitəsilə “Bakıda kardioloq ürək həkimi ən yaxşı”, “urek hekimi Bakida yaxsi kardioloq”, Azərbaycanda “ən yaxşı” və həkim adı sorğuları yoxlanıb. Bu, Bakı GPS/IP-si və sabit cihazla çəkilmiş Google top-10 və ya local pack ölçümü deyil. Aşağıdakılar müşahidə olunan rəqib səhifələridir; sıra onların Google reytinqi deyil. İlk dördünün tam səhifə mətni açılıb yoxlanıb; Mobil Klinika üçün yalnız axtarış çıxarışı əlçatan olub, ayrıca açılış cache xətası verib:

| Mənbə | Səhifə tipi və sübut | Kardio.az üçün nəticə |
|---|---|---|
| [Doktorsitesi Bakı kardioloqları](https://www.doktorsitesi.az/ekspertiza-saheleri/kardioloq/baku) | Kataloq; həkim/klinika, xəritə və qəbul təqvimi | İstifadəçi yer və qəbul vaxtı gözləyir; fərdi həkimin kimliyi ilk ekranda aydın olmalıdır |
| [TapHekim Bakı kardioloqları](https://taphekim.com/baki/kardioloq/) | Kataloq; şəhər/ixtisas filtri, profil siyahısı və qəbul sualları | “Ən yaxşı” niyyətini seçim meyarları ilə qarşılamaq; kataloqdakı qiymət aralığını həkimin öz qiyməti kimi köçürməmək |
| [Klinio kardioloqları](https://klinio.az/hekim/kardioloq) | Kataloq; bioqrafiya, təcrübə və klinika müqayisəsi | Təhsil və iş tarixçəsinə, rəsmi profilə açıq keçid vermək |
| [RDM kardioloq xidməti](https://www.rdm.az/services/kardioloq) | Xidmət səhifəsi; konsultasiya, müayinə siyahısı və müraciət forması | Homepage-də xidmət icmalı, ətraflı məlumat üçün xidmət səhifəsinə keçid |
| [Mobil Klinika kardioloqlar](https://www.mobilklinika.az/hekimler/kardioloqlar/) | Axtarış çıxarışında onlayn xidmət və nəticələrin müzakirəsi; tam səhifə açılmadı | Video qəbulunun nə üçün olduğunu kabinet qəbulundan ayırmaq |

Nəticə seçimi qarışıqdır: kataloq və xidmət səhifələri birlikdə görünür. Nümunə sabit top-10 olmadığı üçün “SERP-in 60%-i filan tipdir”, rəqib trafik həcmi, backlink gücü və difficulty hesablanmır. Kardio.az üçün fərdi həkim/xidmət ana səhifəsi uyğundur; kataloq yaratmaq ehtiyacı sübut olunmur.

[Mərkəzi Klinikanın rəsmi profili](https://merkeziklinika.az/doctors/dr-kenan-ehmedov-375) həkimin 2003 ATU məzuniyyətini, 2003–2004 kardiologiya internaturasını, intensiv terapiya işini və Vyana ixtisaslaşmasını təsdiqləyir. Rəsmi profil 2011-dən kardioloq fəaliyyəti yazır, lokal bioqrafiya 2013 mərhələsini ayrıca göstərir; ümumi “22 il”, “15+ il” və məhz invaziv təcrübə müddəti eyni şey deyil. Ana səhifədə artan il sayı əvəzinə sabit, təsdiqlənən tarixlər istifadə edildi. Almaniya/Frankfurt məlumatı lokal bioqrafiyada var, bu rəsmi profildə görünmür; ana səhifədə yeni müstəqil təsdiq kimi göstərilmir.

[Klinio-dakı fərdi profil](https://klinio.az/hekim/kardioloq/kenan-ehmedov) kardioloq başlığı altında dermatovenerologiya internaturası göstərir. Bu, həmin kataloq profilində şəxs məlumatlarının qarışması riskidir; həkimin ixtisasına dair etibarlı sübut deyil. Rəsmi klinika profili `sameAs`-a əlavə edildi. Kataloqa düzəliş üçün sahibin müraciəti ayrıca işdir; mesaj göndərilməyib.

## Səhifələrarası rəqabət

[query-page-overlap.csv](./query-page-overlap.csv) cari hədəf kəsişmələrini saxlayır.

- “Kardioloq”: `/` 32 göstərilmə / 5,25 mövqe; `/randevu` 3 / 6,00. Ana səhifə əsas girişdir; az həcm zərərli cannibalization sübut etmir.
- “Kənan Əhmədov kardioloq”: `/` 17 / 2,88; `/haqqimda` 13 / 9,08; `/randevu` 3 / 14,33 və 1 klik. Kimlik → tarixçə → video qəbul ardıcıllığı məntiqlidir; 33 göstərilməni property sorğusunun 17 göstərilməsinə əlavə etmək olmaz.
- “Kardioloji check up”: homepage 1, xüsusi səhifə 11 göstərilmə. Xüsusi səhifə doğru hədəfdir; ona homepage daxilində yeni kontekstual keçid verildi.
- Köhnə `/de/` kəsişmələri GSC-də qalır. Bu tarixi göstərilmələr hazırda yönləndirmənin pozulduğunu sübut etmir; canonical/redirect ayrıca texniki izləmə mövzusudur.

Bu data əsasında `/haqqimda` və `/randevu` üçün noindex, birləşdirmə və ya yeni redirect təklif edilmir. Növbəti iki bərabər dövrdə eyni qeyri-brend klasterin hansı URL-ə keçdiyi və CTR/mövqe dəyişikliyi birlikdə izlənməlidir.

## Lokal tətbiq dəyişiklikləri

`web/app/page.tsx`: mövcud rənglər, foto, kartlar və responsive quruluş saxlanılaraq H1-də həkimin adı önə çıxarıldı. SEO title artıq uyğun olduğuna görə saxlanıldı; meta təsvir yeniləndi və OG/Twitter mətnləri eyniləşdirildi. Təkrarlanan metadata keyword siyahısı çıxarıldı. İlk ekranda ünvan, telefonla kabinet qəbulu və video konsultasiya ayrıldı. Təcrübə blokunda məzuniyyət/internatura/iş tarixləri, rəsmi profil və bioqrafiya keçidi var. Diaqnostika, check-up, əlaqə və invaziv xidmət keçidləri gücləndirildi; yanlış `#mualice` keçidi `#invaziv` ilə düzəldildi.

“Yaxşı” və “ən yaxşı” FAQ-ları uyğun ixtisas, yoxlana bilən tarixçə, qiymət və qəbul imkanları ilə cavablandırılır. ASCII variantları təhlil faylında izlənilir, görünən Azərbaycan mətninə əlavə söz siyahısı salınmır. Yeni ölkə/şəhər landing səhifəsi yaradılmayıb.

`web/lib/schema.ts`: homepage üçün `MedicalWebPage` və mövcud physician/website ID əlaqələri; Physician alias-larından ümumi açar sözlərin çıxarılması; kardiologiya specialty URL-i; rəsmi klinika profili və hospital affiliation əlavə olundu. Təsdiqlənməyən sabit qəbul saatları çıxarıldı, görünən mətn telefonla dəqiqləşdirməyə keçirildi. Physician-in uyğun olmayan `jobTitle/alumniOf` sahələri çıxarıldı, ixtisas `occupationalCategory` ilə saxlanıldı. Rəy, reytinq, geo koordinatı və həkim review tarixi uydurulmadı. Shared Physician builder-i digər onu istifadə edən səhifələrdə də yenilənir. Bu, bütün sayt üzrə tam schema auditi deyil. [Physician](https://schema.org/Physician), [MedicalWebPage](https://schema.org/MedicalWebPage).

## Tibbi redaktə və təsdiq vəziyyəti

Ana səhifədə əvvəlki “40 yaşdan sonra ... ildə bir dəfə kardioloji check-up keçirməlidir” cümləsi hər kəsə eyni paket tələb etməyən fərdi ehtiyac mətninə dəyişdirildi. [USPSTF, 12 iyun 2018](https://www.uspreventiveservicestaskforce.org/uspstf/recommendation/cardiovascular-disease-risk-screening-with-electrocardiography) simptomsuz aşağı riskli böyüklərdə rutin EKQ skrininqinə qarşıdır; bu mənbə hər risk qrupunda bütün müayinələri qadağan etmir və Azərbaycan üzrə yerli protokol kimi təqdim olunmur. [AHA, son baxış 12 dekabr 2024](https://www.heart.org/en/health-topics/heart-attack/warning-signs-of-a-heart-attack) kəskin sinə ağrısı/təngnəfəslikdə təcili yardımın gecikdirilməməsini dəstəkləyir. Saytdakı mövcud Azərbaycan 103 nömrəsi saxlanıldı. Mənbələr FAQ altında görünür.

**Həkim baxışı gözlənilir:** FAQ-nın yenilənmiş klinik cümlələri, təqdim edilən xidmət/prosedurlar və ilk qəbula hazırlıq mətni canlı yayım öncəsi həkim tərəfindən yoxlanmalıdır. Review tarixi schema-ya yazılmayıb. Almaniya iş/təlim tarixləri, dəqiq prosedur əhatəsi, xidmət dilləri, qiymət və qəbul cədvəli sahib tərəfindən təsdiqlənməlidir; bunlar yeni təsdiqli üstünlük kimi artırılmayıb.

## Prioritetlər və ölçmə planı

| Prioritet | Addım | Qəbul meyarı |
|---|---|---|
| P1, lokal hazır | Kimlik, əlaqə və xidmət keçidləri | H1-də ad və ixtisas, görünən NAP, ayrı kabinet/video CTA, uyğun canonical və JSON-LD |
| P1, yayım öncəsi | Həkim baxışı və sahib məlumatları | Klinik FAQ/xidmət əhatəsi təsdiqi; aktual qəbul cədvəli/qiyməti üzrə qərar |
| P1, ayrıca icazəli əməliyyat | Cari sitemap təqdimatı | `/sitemap.xml` GSC-də görünür, emal statusu izlənir; 7 legacy giriş ayrıca qiymətləndirilir |
| P2 | GBP yer məlumatı və kataloq kimliyi | Təsdiqlənmiş place URL, aktual ünvan/telefon/saatlar; səhv profil üçün sahibin düzəlişi |
| P2 | Məqalədən xidmətə keçidlər | Yüksək trafik alan mövcud məqalələrdə yalnız uyğun, neytral keçidlər; digər çatla scope uyğunluğu |
| P2 | Sonrakı ölçmə | Eyni GSC parametrləri ilə 28/56 günlük müqayisə və URL payının izlənməsi |

URL Inspection-da `/`, `/haqqimda`, `/xidmetler`, `/kardioloji-check-up` hamısı PASS / Submitted and indexed; Google canonical user canonical ilə eynidir. Son crawl tarixləri müvafiq olaraq 19, 14, 14 və 13 oktyabrdır. Cari sitemap GSC təqdim edilmiş siyahısında yoxdur; bu, bu dörd səhifənin indeksdə olmaması demək deyil. Sitemap təqdimatı/silmə aparılmayıb.

Canlı yayım üçün ayrıca qərar veriləndə tarixi və revision-u qeyd edin. Google yenidən crawl etdikdən sonra ilk tam 28 gün bitəndə, 3 günlük data gecikməsi saxlayaraq müqayisə edin; 56-cı gündə təkrar baxın. GSC gün sərhədləri Pacific vaxtıdır; hesabatın tərtib tarixi Bakı vaxtıdır. Hədəflər planlama meyarıdır, reytinq zəmanəti deyil:

1. Page-only homepage 17/818 baseline-ı ilə CTR və klikləri birlikdə izləyin. İlk 56 gündə 2,5% CTR və cari klik sayından artım sınaq hədəfidir; həcm kiçikdirsə qərarı uzadın.
2. “Kardioloq” cari 0/32, 90 günlük 0/74. İlk qeyri-brend klikləri, 28 günlük göstərilmə istiqaməti və faktiki landing URL-i izləyin. 1–2 göstərilməli “ən yaxşı” sorğularından nəticə çıxarmayın.
3. AZ/ASCII-ni əvvəl ayrı exact yazılışla, sonra `folded_cluster` üzrə qruplaşdırın. Yeni söz variantlarını birbaşa title-a əlavə etməyin; niyyət və konversiya ilə yoxlayın.
4. Mövcud 294 property klikinin ümumi dəyişməsini homepage dəyişikliyinə aid etməyin: paralel məqalə metadata işi, mövsümilik və SERP dəyişməsi qarışdırıcı amillərdir.
5. Sonrakı consent-aware analitika işində telefon keçidi, əlaqə səhifəsinə keçid, video qəbuluna giriş və təsdiqlənmiş qəbul hadisələrini ayrı ölçün. GA4 konversiya baseline-ı hazırda yoxdur; klinik şikayət və şəxsi məlumatları analitikaya göndərməyin.

## Təkrar istifadə edilən sübutlar

- [baseline.json](./baseline.json): dövrlər, indeks vəziyyəti və aqreqasiya fərqi.
- [observed-target-queries.csv](./observed-target-queries.csv): yalnız müşahidə edilən uyğun sorğular.
- [keyword-intent-map.csv](./keyword-intent-map.csv): tam yazılış/niyyət matrisi.
- [query-page-overlap.csv](./query-page-overlap.csv): cari hədəf URL kəsişmələri.
- `tools/gsc-mcp/homepage-research.mjs`: yalnız oxuma ixracı; `--segments-only` ölkə/cihaz hissəsini təkrar alır. `homepage-probe.mjs` aqreqasiya fərqini yoxlayır, `summarize-homepage.mjs` bu cədvəlləri yenidən yaradır.
- Tam query/page ixracları və açıq HTML snapshot `.seo-cache/homepage-2026-10-20/` daxilində lokal saxlanılır, Git-ə daxil edilmir. Servis açarı və autentifikasiya cavabları hesabatlara yazılmır.

Texniki yoxlama nəticələri [VALIDATION.md](./VALIDATION.md) faylındadır. Canlı CMS məzmunu, digər çatın Yoast faylları və paylaşılan status sənədləri dəyişdirilməyib.
