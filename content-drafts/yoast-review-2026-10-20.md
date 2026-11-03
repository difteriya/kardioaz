# Yoast və məzmun uyğunluğu — 2026-10-20

49/49 yayımlanmış məqalənin tam mətni oxunub. İlkin baxışda bütün SEO sahələri dolu idi; əsas problem boş sahə deyil, məzmun və axtarış niyyəti ilə uyğunluq idi. 31 məqalə üçün əsaslandırılmış metadata düzəlişi hazırlanıb; 31 məqalədə CMS yazısı uğurla geri oxunub. 18 məqalədə mövcud üçlük saxlanılıb.

Yalnız `_yoast_wpseo_title`, `_yoast_wpseo_metadesc`, `_yoast_wpseo_focuskw` sahələri dəyişdirilir. Məqalə başlığı (H1), əsas mətn, xülasə, kateqoriya, URL və yayım statusu qorunur. Əsas mətnin bütövlüyü yazıdan əvvəl və sonra müqayisə edilir. WordPress yenilənmə tarixini avtomatik dəyişə bilər; bu tarix tibbi baxış təsdiqi deyil.

İstifadə edilən skillər: `seo-post-optimizer`, `kardio-medical-editorial`. İngilis və alman dillərindəki mətnlərin dili qorunub. AZ/ASCII variantları aşağıda araşdırma namizədləridir; axtarış həcmi və sıralama iddiası yoxdur. Əsas açar söz Yoast redaktorunun köməkçi sahəsidir; bu sahənin doldurulması Google sıralamasına zəmanət vermir. 60/155 simvol redaksiya hədəfidir, Google göstərim zəmanəti deyil.

İlkin sahələrin və tam mətnlərin ehtiyatı `.local/seo-review/2026-10-20/before.json`, ayrıca yazı ehtiyatları `*-before-write.json`, tətbiq jurnalı `applied.jsonl` faylındadır. Bu lokal fayllar repozitoriyaya daxil edilmir; giriş məlumatları hesabatda yoxdur.

## Əvvəl həll edilməli məzmun işləri

- **P0 — təcili həkim redaktəsi (3 məqalə):** 6680 paketə nəfəsalma; 6688 kalium cədvəlində qram/milliqram; 6797 sinə ağrısının 20 dəqiqə meyarı.
- **P1 — tibbi dəqiqlik və köhnəlmiş mətnlər (37 məqalə):** təzyiq hədlərini eyni təlimat/ölçmə şəraiti ilə uyğunlaşdırmaq, diaqnostik və dərman iddialarını yoxlamaq, tarixi təlimatları arxiv kimi göstərmək. Aşağıdakı qeydlər həkim baxışını tələb edən tapıntılardır, təsdiqlənmiş yeni klinik məsləhətlər deyil.
- **P2 — təqdimat və istinadlar (9 məqalə):** auditoriya/dil, orijinal müəlliflik və istifadə hüquqları, başlıq quruluşu, kontekstli daxili keçidlər və şəkillərin əlçatanlığı.
- Sonra əsas mətnlərdə təklif olunan daxili keçidləri və təsviri başlıqları tətbiq etmək; şəkillərə uyğun alternativ mətn yazmaq. Dekorativ şəkillərdə boş alt normaldır; aşağıdakı saylar avtomatik səhv hökmü deyil.

Bu işdə tibbi mətnlər redaktə edilməyib və həkim təsdiqi uydurulmayıb. Məqalələrin avtomatik ümumi müəllifi xarici icmalların orijinal müəllifləri ilə qarışmamalıdır; müəllif, tərcüməçi/redaktor və tibbi yoxlayan rolları ayrıca göstərmək növbəti işdir.

## Yoxlama

- Tam əvvəlki məzmun və metadata ehtiyatı: 2026-10-20T19:34:32.235Z.
- Plan üzrə 49 unikal post; icazəli üç sahə; hamısında başlıq ≤60, təsvir ≤155 simvol. Ön baxışda paralel mətn və metadata dəyişikliyi aşkarlanmayıb.
- İctimai CMS/Yoast yoxlaması: 49/49; canlı frontend yoxlaması: 49/49. Ətraflı nəticə lokal `verification.json` faylındadır.

## Tibbi qeydlər üçün yoxlanmış mənbələr

- **S1:** [ANZCOR: rapid breathing and panic attack](https://www.anzcor.org/home/first-aid/guideline-9-2-8-first-aid-management-of-rapid-breathing-including-panic-attack) — Paketə təkrar nəfəsalma məsləhətinin təhlükəsizliyi; bu üsul tövsiyə edilmir.
- **S2:** [AHA: target heart rates](https://www.heart.org/en/healthy-living/exercise-and-physical-activity/fitness-basics/target-heart-rates) — 220−yaş orta statistik təxmindir; fərdi təhlükəsiz maksimum kimi verilməməlidir.
- **S3:** [AHA: warning signs of a heart attack](https://www.heart.org/en/health-topics/heart-attack/warning-signs-of-a-heart-attack) — Təcili əlamətlərdə gözləməmək; qadınlarda da sinə narahatlığının əhəmiyyəti.
- **S4:** [Endocrine Society: Vitamin D for the Prevention of Disease, 2024](https://www.endocrine.org/clinical-practice-guidelines/vitamin-d-for-prevention-of-disease) — 6639 mətninin əsl əhatəsi profilaktikadır; mövcud çatışmazlığın müalicəsi ilə eyniləşdirilməməlidir.
- **S5:** [FDA: acoramidis for ATTR-CM](https://www.fda.gov/drugs/news-events-human-drugs/fda-approves-drug-heart-disorder-caused-transthyretin-mediated-amyloidosis) — Tafamidisin yeganə FDA təsdiqli vasitə olması haqqında 2023 ifadəsinin köhnəldiyini göstərir; yerli əlçatanlığı təsdiq etmir.
- **S6:** [NIH ODS: Potassium fact sheet](https://ods.od.nih.gov/factsheets/potassium-healthprofessional/) — Qida cədvəllərinin milliqram və porsiya əsası ilə yoxlanması; böyrək funksiyası və dərmanlarla əlaqə.
- **S7:** [NHS SPS: DOAC monitoring](https://sps.nhs.uk/monitorings/doacs-direct-oral-anticoagulants-monitoring/) — DOAC monitorinqi varfarinin INR nəzarəti ilə eyniləşdirilməməlidir; qan sayımı, böyrək və qaraciyər funksiyasının fərdi nəzarəti nəzərə alınır.

Bu mənbələr 2026-10-20 tarixində açılıb yoxlanıb. S1–S7 konkret tapıntıları dəstəkləyir; qalan qeydlər tam klinik ekspertiza əvəzi deyil və məqalə üzrə həkim yoxlamasına yönləndirilib.

## Məqalə üzrə əvvəl/sonra və növbəti iş

### 6842 — Ürək üçün hansı qan analizləri lazımdır?

[https://kardio.az/blog/urek-ucun-qan-analizleri](https://kardio.az/blog/urek-ucun-qan-analizleri)

**Nəticə:** CMS-də yenilənib və geri oxunub. **Dil:** az. **Niyyət:** Məlumatlandırıcı. **Məzmun prioriteti:** P1.

| Sahə | Əvvəl | Sonra |
|---|---|---|
| SEO başlıq | Ürək üçün qan analizləri: hansılar lazımdır? | Ürək üçün qan analizləri: hansılar lazımdır? |
| Meta təsvir | Ürək üçün hansı qan analizləri lazımdır — troponin, lipid paneli, ProBNP, koaquloqramma. Nə vaxt hansı göstərici təyin olunur, kardioloq izah edir. | Ürək üçün qan analizləri: lipid paneli, troponin, ProBNP və laxtalanma göstəricilərinin hansı məqsədlə istifadə edildiyini öyrənin. |
| Əsas açar söz | ürək üçün qan analizləri | ürək üçün qan analizləri |

Başlıq/təsvir uzunluğu: **44/131** simvol. Açar söz/ASCII: **ürək üçün qan analizləri / urek ucun qan analizleri**.

**Məzmun qeydi:** Antikoaqulyantların hamısı üçün koaquloqramma tələbi ümumiləşdirilib; DOAC və varfarin monitorinqi ayrılmalıdır. İllik analiz və aclıq tələbləri üçün mənbə və fərdi göstəriş lazımdır.

**Yoxlanmış istinad:** S7.

**Quruluş inventarı:** 850 söz; başlıqlar: {'h2': 7, 'h3': 6}; mətndə 0 şəkil, 0 boş/olmayan alt; 2 unikal keçid. Bu göstəricilər təkbaşına keyfiyyət balı deyil.

**Məzmun daxilində təklif olunan keçidlər:** [Yüksək xolesterol: səbəbləri, norması və endirmək](https://kardio.az/xestelikler/yuksek-xolesterol); [Ürək çatışmazlığı: əlamətləri, mərhələləri və müalicəsi](https://kardio.az/xestelikler/urek-catismazligi). Hədəflər mövcud CMS inventarına və cari kateqoriya marşrutuna əsaslanır; avtomatik əlavə edilməyib.

### 6844 — Ürək üçün idman: hansı növ, nə qədər və hansı nəbzlə?

[https://kardio.az/blog/urek-ucun-idman](https://kardio.az/blog/urek-ucun-idman)

**Nəticə:** CMS-də yenilənib və geri oxunub. **Dil:** az. **Niyyət:** Məlumatlandırıcı. **Məzmun prioriteti:** P1.

| Sahə | Əvvəl | Sonra |
|---|---|---|
| SEO başlıq | Ürək üçün idman: hansı növ və nə qədər? | Ürək üçün idman: hansı növ və nə qədər? |
| Meta təsvir | Ürək üçün ən faydalı idman növləri, təhlükəsiz nəbz həddi (220 − yaş), aerob və anaerob fərqi — kardioloq Dr. Kənan Əhmədovun tövsiyələri. | Ürək üçün idman: aerob və anaerob məşqlər, məşqin müddəti, intensivliyi və nəbzə nəzarət barədə kardioloqun izahı. |
| Əsas açar söz | ürək üçün idman | ürək üçün idman |

Başlıq/təsvir uzunluğu: **39/114** simvol. Açar söz/ASCII: **ürək üçün idman / urek ucun idman**.

**Məzmun qeydi:** 220−yaş təhlükəsiz maksimum kimi təqdim edilir; bu, orta statistik təxmini göstəricidir. Yüksək nəbz zamanı məşqi dayandırmamaq məsləhətində təhlükə əlamətləri ayrılmalıdır.

**Yoxlanmış istinad:** S2.

**Quruluş inventarı:** 831 söz; başlıqlar: {'h2': 8, 'h3': 4}; mətndə 0 şəkil, 0 boş/olmayan alt; 3 unikal keçid. Bu göstəricilər təkbaşına keyfiyyət balı deyil.

**Məzmun daxilində təklif olunan keçidlər:** [Ürəyi gücləndirən qidalar — kardioloqun siyahısı](https://kardio.az/blog/ureyi-guclendiren-qidalar); [Aritmiya; növləri, əlamətləri və müalicəsi](https://kardio.az/xestelikler/aritmiya). Hədəflər mövcud CMS inventarına və cari kateqoriya marşrutuna əsaslanır; avtomatik əlavə edilməyib.

### 6846 — Ürəyi gücləndirən qidalar — kardioloqun siyahısı

[https://kardio.az/blog/ureyi-guclendiren-qidalar](https://kardio.az/blog/ureyi-guclendiren-qidalar)

**Nəticə:** CMS-də yenilənib və geri oxunub. **Dil:** az. **Niyyət:** Məlumatlandırıcı. **Məzmun prioriteti:** P2.

| Sahə | Əvvəl | Sonra |
|---|---|---|
| SEO başlıq | Ürəyi gücləndirən qidalar — kardioloq siyahısı | Ürəyi gücləndirən qidalar — kardioloq siyahısı |
| Meta təsvir | Ürəyi gücləndirən qidalar: balıq və omeqa-3, yaşıl tərəvəz, badam, qaragilə. Nəyi azaltmaq lazımdır — kardioloq Dr. Kənan Əhmədovdan. | Ürək sağlamlığı üçün qidalanma: balıq, tərəvəz, qoz-fındıq və giləmeyvələr, həmçinin duz və şəkərin azaldılması barədə məlumat. |
| Əsas açar söz | ürəyi gücləndirən qidalar | ürəyi gücləndirən qidalar |

Başlıq/təsvir uzunluğu: **46/127** simvol. Açar söz/ASCII: **ürəyi gücləndirən qidalar / ureyi guclendiren qidalar**.

**Məzmun qeydi:** Omeqa-3 və xolesterin, kalium və təzyiqə təsir rəqəmləri üçün mənbə və kontekst verilməlidir. Qoz-fındıq üçün quru meyvə termini dəqiqləşdirilməlidir.

**Quruluş inventarı:** 792 söz; başlıqlar: {'h2': 8, 'h3': 4}; mətndə 0 şəkil, 0 boş/olmayan alt; 2 unikal keçid. Bu göstəricilər təkbaşına keyfiyyət balı deyil.

**Məzmun daxilində təklif olunan keçidlər:** [Yüksək xolesterol: səbəbləri, norması və endirmək](https://kardio.az/xestelikler/yuksek-xolesterol); [Kalium - qan təzyiqinin enməsinə səbəb olurmu?](https://kardio.az/blog/kalium-qan-tezyiqinin-enmesine-sebeb-olurmu). Hədəflər mövcud CMS inventarına və cari kateqoriya marşrutuna əsaslanır; avtomatik əlavə edilməyib.

### 6805 — Ateroskleroz: səbəbləri, əlamətləri və müalicəsi

[https://kardio.az/xestelikler/ateroskleroz](https://kardio.az/xestelikler/ateroskleroz)

**Nəticə:** Mövcud metadata saxlanılıb. **Dil:** az. **Niyyət:** Məlumatlandırıcı. **Məzmun prioriteti:** P2.

| Sahə | Əvvəl | Sonra |
|---|---|---|
| SEO başlıq | Ateroskleroz: səbəbləri, əlamətləri və müalicəsi | Ateroskleroz: səbəbləri, əlamətləri və müalicəsi |
| Meta təsvir | Ateroskleroz (damar sərtləşməsi) nədir, səbəbləri, təhlükələri (infarkt, insult) və qarşısının alınması — kardioloq izahı. | Ateroskleroz (damar sərtləşməsi) nədir, səbəbləri, təhlükələri (infarkt, insult) və qarşısının alınması — kardioloq izahı. |
| Əsas açar söz | ateroskleroz | ateroskleroz |

Başlıq/təsvir uzunluğu: **48/122** simvol. Açar söz/ASCII: **ateroskleroz / ateroskleroz**.

**Məzmun qeydi:** İstinadlar və diaqnostika bölməsi çatışmır; dərman seçiminin fərdi riskdən asılılığı aydınlaşdırılmalıdır.

**Quruluş inventarı:** 387 söz; başlıqlar: {'h2': 5, 'h3': 5}; mətndə 0 şəkil, 0 boş/olmayan alt; 0 unikal keçid. Bu göstəricilər təkbaşına keyfiyyət balı deyil.

**Məzmun daxilində təklif olunan keçidlər:** [Yüksək xolesterol: səbəbləri, norması və endirmək](https://kardio.az/xestelikler/yuksek-xolesterol); [Ürək işemik xəstəlikləri](https://kardio.az/xestelikler/urek-isemik-xestelikleri). Hədəflər mövcud CMS inventarına və cari kateqoriya marşrutuna əsaslanır; avtomatik əlavə edilməyib.

### 6803 — Aritmiya; növləri, əlamətləri və müalicəsi

[https://kardio.az/xestelikler/aritmiya](https://kardio.az/xestelikler/aritmiya)

**Nəticə:** Mövcud metadata saxlanılıb. **Dil:** az. **Niyyət:** Məlumatlandırıcı. **Məzmun prioriteti:** P1.

| Sahə | Əvvəl | Sonra |
|---|---|---|
| SEO başlıq | Aritmiya: növləri, əlamətləri və müalicəsi | Aritmiya: növləri, əlamətləri və müalicəsi |
| Meta təsvir | Aritmiya (ürək ritmi pozğunluğu) nədir — taxikardiya, bradikardiya, atrial fibrilyasiya; əlamətləri, diaqnostikası və müalicəsi. Kardioloq izah edir. | Aritmiya (ürək ritmi pozğunluğu) nədir — taxikardiya, bradikardiya, atrial fibrilyasiya; əlamətləri, diaqnostikası və müalicəsi. Kardioloq izah edir. |
| Əsas açar söz | aritmiya | aritmiya |

Başlıq/təsvir uzunluğu: **42/149** simvol. Açar söz/ASCII: **aritmiya / aritmiya**.

**Məzmun qeydi:** EKQ-nin bütün ritm dəyişikliklərini aşkar etdiyi mənası düzəldilməli, Holterin rolu izah edilməlidir. Təcili qiymətləndirmə tələb edən əlamətlər ayrılmalıdır.

**Quruluş inventarı:** 829 söz; başlıqlar: {'h2': 9, 'h3': 7}; mətndə 0 şəkil, 0 boş/olmayan alt; 0 unikal keçid. Bu göstəricilər təkbaşına keyfiyyət balı deyil.

**Məzmun daxilində təklif olunan keçidlər:** [EKG (elektrokardioqrafiya) nədir və nə göstərir?](https://kardio.az/blog/ekg-elektrokardioqrafiya); [Ürayim bəzən vurur bəzən yox...](https://kardio.az/blog/urayim-bezen-vurur-bezen-yox). Hədəflər mövcud CMS inventarına və cari kateqoriya marşrutuna əsaslanır; avtomatik əlavə edilməyib.

### 6807 — EKG (elektrokardioqrafiya) nədir və nə göstərir?

[https://kardio.az/blog/ekg-elektrokardioqrafiya](https://kardio.az/blog/ekg-elektrokardioqrafiya)

**Nəticə:** CMS-də yenilənib və geri oxunub. **Dil:** az. **Niyyət:** Məlumatlandırıcı. **Məzmun prioriteti:** P1.

| Sahə | Əvvəl | Sonra |
|---|---|---|
| SEO başlıq | EKG nədir, nə göstərir və kimə lazımdır? | EKG nədir, nə göstərir və kimə lazımdır? |
| Meta təsvir | EKG (elektrokardioqrafiya) nədir, nə göstərir, kimlər mütləq keçməlidir və necə aparılır — kardioloq Dr. Kənan Əhmədovdan. | EKG (elektrokardioqrafiya) necə aparılır, ürəyin elektrik fəaliyyəti barədə nə göstərir və hansı hallarda istifadə olunur? |
| Əsas açar söz | elektrokardioqrafiya | elektrokardioqrafiya |

Başlıq/təsvir uzunluğu: **40/122** simvol. Açar söz/ASCII: **elektrokardioqrafiya / elektrokardioqrafiya**.

**Məzmun qeydi:** Hamiləlik, yaş və əməliyyata görə hamıya mütləq EKQ iddiası fərdi göstərişlərlə əvəz edilməlidir. EKQ-nin aşkarlama imkanları həddən artıq ümumiləşdirilib.

**Quruluş inventarı:** 604 söz; başlıqlar: {'h2': 8, 'h3': 4}; mətndə 0 şəkil, 0 boş/olmayan alt; 0 unikal keçid. Bu göstəricilər təkbaşına keyfiyyət balı deyil.

**Məzmun daxilində təklif olunan keçidlər:** [Aritmiya; növləri, əlamətləri və müalicəsi](https://kardio.az/xestelikler/aritmiya); [Exokardioqrafiya nədir? Ürəyin ultrasəs müayinəsi](https://kardio.az/blog/exokardioqrafiya). Hədəflər mövcud CMS inventarına və cari kateqoriya marşrutuna əsaslanır; avtomatik əlavə edilməyib.

### 6810 — Qan təzyiqi norması: göstəricilər cədvəli

[https://kardio.az/blog/qan-tezyiqi-normasi](https://kardio.az/blog/qan-tezyiqi-normasi)

**Nəticə:** Mövcud metadata saxlanılıb. **Dil:** az. **Niyyət:** Məlumatlandırıcı. **Məzmun prioriteti:** P1.

| Sahə | Əvvəl | Sonra |
|---|---|---|
| SEO başlıq | Qan təzyiqi norması: göstəricilər cədvəli | Qan təzyiqi norması: göstəricilər cədvəli |
| Meta təsvir | Normal qan təzyiqi neçə olmalıdır? Norma cədvəli, düzgün ölçmə qaydaları və yüksək/aşağı təzyiq — kardioloq izahı. | Normal qan təzyiqi neçə olmalıdır? Norma cədvəli, düzgün ölçmə qaydaları və yüksək/aşağı təzyiq — kardioloq izahı. |
| Əsas açar söz | qan təzyiqi norması | qan təzyiqi norması |

Başlıq/təsvir uzunluğu: **41/114** simvol. Açar söz/ASCII: **qan təzyiqi norması / qan tezyiqi normasi**.

**Məzmun qeydi:** 130/80 təsnifatı digər yazıların 135/85, 135/90 və 140/90 hədləri ilə kontekstsiz ziddiyyət yaradır. Təlimatın ili, klinik və ev ölçmələri ayrılmalıdır.

**Quruluş inventarı:** 314 söz; başlıqlar: {'h2': 5, 'h3': 3}; mətndə 0 şəkil, 0 boş/olmayan alt; 0 unikal keçid. Bu göstəricilər təkbaşına keyfiyyət balı deyil.

**Məzmun daxilində təklif olunan keçidlər:** [Hipertoniya xəstəliyi](https://kardio.az/xestelikler/hipertoniya-xesteliyi); [Yüksək qan təzyiqi hansi hallarda yaranır?](https://kardio.az/blog/yuksek-qan-tezyiqi-hansi-hallarda-yaranir). Hədəflər mövcud CMS inventarına və cari kateqoriya marşrutuna əsaslanır; avtomatik əlavə edilməyib.

### 6797 — Sinə (ürək) ağrısı: səbəbləri və təhlükə əlamətləri

[https://kardio.az/blog/urek-sine-agrisi](https://kardio.az/blog/urek-sine-agrisi)

**Nəticə:** Mövcud metadata saxlanılıb. **Dil:** az. **Niyyət:** Məlumatlandırıcı. **Məzmun prioriteti:** P0.

| Sahə | Əvvəl | Sonra |
|---|---|---|
| SEO başlıq | Sinə (ürək) ağrısı: səbəbləri və təhlükə əlamətləri | Sinə (ürək) ağrısı: səbəbləri və təhlükə əlamətləri |
| Meta təsvir | Sinə və ürək ağrısının səbəbləri, ürək mənşəli ağrının əlamətləri və nə zaman təcili yardıma müraciət etmək lazımdır — kardioloq izahı. | Sinə və ürək ağrısının səbəbləri, ürək mənşəli ağrının əlamətləri və nə zaman təcili yardıma müraciət etmək lazımdır — kardioloq izahı. |
| Əsas açar söz | sinə ağrısı | sinə ağrısı |

Başlıq/təsvir uzunluğu: **51/135** simvol. Açar söz/ASCII: **sinə ağrısı / sine agrisi**.

**Məzmun qeydi:** 20 dəqiqə davam edən ağrı meyarı gözləmək göstərişi kimi başa düşülə bilər. Təcili əlamətlərdə gözləməmək izahı üçün həkim redaktəsi lazımdır.

**Yoxlanmış istinad:** S3.

**Quruluş inventarı:** 448 söz; başlıqlar: {'h2': 6, 'h3': 3}; mətndə 0 şəkil, 0 boş/olmayan alt; 0 unikal keçid. Bu göstəricilər təkbaşına keyfiyyət balı deyil.

**Məzmun daxilində təklif olunan keçidlər:** [Ürək işemik xəstəlikləri](https://kardio.az/xestelikler/urek-isemik-xestelikleri); [EKG (elektrokardioqrafiya) nədir və nə göstərir?](https://kardio.az/blog/ekg-elektrokardioqrafiya). Hədəflər mövcud CMS inventarına və cari kateqoriya marşrutuna əsaslanır; avtomatik əlavə edilməyib.

### 6795 — Yüksək xolesterol: səbəbləri, norması və endirmək

[https://kardio.az/xestelikler/yuksek-xolesterol](https://kardio.az/xestelikler/yuksek-xolesterol)

**Nəticə:** Mövcud metadata saxlanılıb. **Dil:** az. **Niyyət:** Məlumatlandırıcı. **Məzmun prioriteti:** P1.

| Sahə | Əvvəl | Sonra |
|---|---|---|
| SEO başlıq | Yüksək xolesterol: səbəbləri, norması və endirmək | Yüksək xolesterol: səbəbləri, norması və endirmək |
| Meta təsvir | Yüksək xolesterol nədir, norması, səbəbləri, əlamətləri və onu endirmək yolları — kardioloq Dr. Kənan Əhmədovdan. | Yüksək xolesterol nədir, norması, səbəbləri, əlamətləri və onu endirmək yolları — kardioloq Dr. Kənan Əhmədovdan. |
| Əsas açar söz | yüksək xolesterol | yüksək xolesterol |

Başlıq/təsvir uzunluğu: **49/113** simvol. Açar söz/ASCII: **yüksək xolesterol / yuksek xolesterol**.

**Məzmun qeydi:** LDL hədəfləri fərdi ürək-damar riskinə görə ayrılmalıdır. Yüksək HDL-nin həmişə qoruyucu olduğu mənası və norma/hədəf qarışıqlığı yoxlanmalıdır.

**Quruluş inventarı:** 432 söz; başlıqlar: {'h2': 6, 'h3': 5}; mətndə 0 şəkil, 0 boş/olmayan alt; 0 unikal keçid. Bu göstəricilər təkbaşına keyfiyyət balı deyil.

**Məzmun daxilində təklif olunan keçidlər:** [Ateroskleroz: səbəbləri, əlamətləri və müalicəsi](https://kardio.az/xestelikler/ateroskleroz); [Ürəyi gücləndirən qidalar — kardioloqun siyahısı](https://kardio.az/blog/ureyi-guclendiren-qidalar). Hədəflər mövcud CMS inventarına və cari kateqoriya marşrutuna əsaslanır; avtomatik əlavə edilməyib.

### 6793 — Exokardioqrafiya nədir? Ürəyin ultrasəs müayinəsi

[https://kardio.az/blog/exokardioqrafiya](https://kardio.az/blog/exokardioqrafiya)

**Nəticə:** Mövcud metadata saxlanılıb. **Dil:** az. **Niyyət:** Məlumatlandırıcı. **Məzmun prioriteti:** P1.

| Sahə | Əvvəl | Sonra |
|---|---|---|
| SEO başlıq | Exokardioqrafiya: ürəyin ultrasəs müayinəsi | Exokardioqrafiya: ürəyin ultrasəs müayinəsi |
| Meta təsvir | Exokardioqrafiya (ürəyin USM-i, EXO) nədir, necə işləyir, nə göstərir və kimə lazımdır — kardioloq Dr. Kənan Əhmədovdan. | Exokardioqrafiya (ürəyin USM-i, EXO) nədir, necə işləyir, nə göstərir və kimə lazımdır — kardioloq Dr. Kənan Əhmədovdan. |
| Əsas açar söz | exokardioqrafiya | exokardioqrafiya |

Başlıq/təsvir uzunluğu: **43/120** simvol. Açar söz/ASCII: **exokardioqrafiya / exokardioqrafiya**.

**Məzmun qeydi:** 40–45 yaşdan sonra hamıya rutin EXO-KQ və tam risksizlik iddiaları dəqiqləşdirilməlidir; transtorakal və transezofageal müayinə fərqləndirilməlidir.

**Quruluş inventarı:** 583 söz; başlıqlar: {'h2': 7, 'h3': 4}; mətndə 0 şəkil, 0 boş/olmayan alt; 0 unikal keçid. Bu göstəricilər təkbaşına keyfiyyət balı deyil.

**Məzmun daxilində təklif olunan keçidlər:** [EKG (elektrokardioqrafiya) nədir və nə göstərir?](https://kardio.az/blog/ekg-elektrokardioqrafiya); [Ürək çatışmazlığı: əlamətləri, mərhələləri və müalicəsi](https://kardio.az/xestelikler/urek-catismazligi). Hədəflər mövcud CMS inventarına və cari kateqoriya marşrutuna əsaslanır; avtomatik əlavə edilməyib.

### 6789 — Ürək çatışmazlığı: əlamətləri, mərhələləri və müalicəsi

[https://kardio.az/xestelikler/urek-catismazligi](https://kardio.az/xestelikler/urek-catismazligi)

**Nəticə:** CMS-də yenilənib və geri oxunub. **Dil:** az. **Niyyət:** Məlumatlandırıcı. **Məzmun prioriteti:** P1.

| Sahə | Əvvəl | Sonra |
|---|---|---|
| SEO başlıq | Ürək çatışmazlığı: əlamətləri, mərhələləri və müalicəsi | Ürək çatışmazlığı: əlamətləri, mərhələləri və müalicəsi |
| Meta təsvir | Ürək çatışmazlığı nədir, əlamətləri, mərhələləri (NYHA) və müasir müalicəsi — kardioloq Dr. Kənan Əhmədovdan. | Ürək çatışmazlığının əlamətləri, səbəbləri, EXO-KQ ilə qiymətləndirilməsi, NYHA funksional sinifləri və müalicə yanaşmaları. |
| Əsas açar söz | ürək çatışmazlığı | ürək çatışmazlığı |

Başlıq/təsvir uzunluğu: **55/124** simvol. Açar söz/ASCII: **ürək çatışmazlığı / urek catismazligi**.

**Məzmun qeydi:** NYHA funksional sinifləri xəstəliyin mərhələləri kimi verilir. ESC 2021 istinadına 2023 yeniləməsi üzrə baxılmalı, diaqnostikanın yalnız EF ilə məhdudlaşmadığı izah edilməlidir.

**Quruluş inventarı:** 1065 söz; başlıqlar: {'h2': 10, 'h3': 8}; mətndə 0 şəkil, 0 boş/olmayan alt; 0 unikal keçid. Bu göstəricilər təkbaşına keyfiyyət balı deyil.

**Məzmun daxilində təklif olunan keçidlər:** [Exokardioqrafiya nədir? Ürəyin ultrasəs müayinəsi](https://kardio.az/blog/exokardioqrafiya); [Corablarım ayaqlarıma iz salıb- Aşağı ətraf ödemləri nə səbəbdən olur?](https://kardio.az/blog/corablarim-ayaqlarima-iz-salib-asagi-etraf-odemleri-ne-sbebden-olur). Hədəflər mövcud CMS inventarına və cari kateqoriya marşrutuna əsaslanır; avtomatik əlavə edilməyib.

### 6768 — Amilaidoz xəstələrində yarana biləcək Popeya əlaməti

[https://kardio.az/hekimler-ucun/amilaidoz-xestelerinde-yarana-bilecek-popeya-elameti](https://kardio.az/hekimler-ucun/amilaidoz-xestelerinde-yarana-bilecek-popeya-elameti)

**Nəticə:** CMS-də yenilənib və geri oxunub. **Dil:** az+en. **Niyyət:** Məlumatlandırıcı. **Məzmun prioriteti:** P1.

| Sahə | Əvvəl | Sonra |
|---|---|---|
| SEO başlıq | Popeye əlaməti və ürək amiloidozu | Amiloidoz və Popeye əlaməti: klinik hallar |
| Meta təsvir | Popeye deformasiyası nədir, biseps vətərinin qopması ilə sistem amiloidozu arasında əlaqə və kardioloqun nəyə diqqət etməli olduğu. | Ürək amiloidozu ilə əlaqəli Popeye əlaməti barədə Azərbaycan dilində giriş və ingilis dilində iki klinik halın təqdimatı. |
| Əsas açar söz | popeye əlaməti amiloidoz | amiloidoz və Popeye əlaməti |

Başlıq/təsvir uzunluğu: **42/121** simvol. Açar söz/ASCII: **amiloidoz və Popeye əlaməti / amiloidoz ve Popeye elameti**.

**Məzmun qeydi:** Azərbaycan dilində girişdən sonra xarici klinik hallar olduğu aydın göstərilməlidir. Tafamidisin gələcəkdə əlçatan olacağı ifadəsi tarixlənməlidir; video keçidinin vaxt parametri keçib. Orijinal müəlliflik və istifadə hüquqları yoxlanmalıdır.

**Quruluş inventarı:** 699 söz; başlıqlar: yoxdur; mətndə 2 şəkil, 2 boş/olmayan alt; 6 unikal keçid. Bu göstəricilər təkbaşına keyfiyyət balı deyil.

**Quruluş işi:** mövzunu izahlı H2 bölmələrinə ayırmaq; yalnız söz sayını artırmaq məqsəd deyil.

**Məzmun daxilində təklif olunan keçidlər:** [Cardiac Amyloidosis: Key Points](https://kardio.az/hekimler-ucun/cardiac-amyloidosis-key-points). Hədəflər mövcud CMS inventarına və cari kateqoriya marşrutuna əsaslanır; avtomatik əlavə edilməyib.

### 6764 — Seliak Xəstəliyi(Qlüten həssaslığı xəstəliyi) ilə Ürək xəstəlikləri arasında nə əlaqə?

[https://kardio.az/blog/seliak-xesteliyiqluten-hessasligi-xesteliyi-ile-urek-xestelikleri-arasinda-ne-elaqe](https://kardio.az/blog/seliak-xesteliyiqluten-hessasligi-xesteliyi-ile-urek-xestelikleri-arasinda-ne-elaqe)

**Nəticə:** CMS-də yenilənib və geri oxunub. **Dil:** az+en. **Niyyət:** Məlumatlandırıcı. **Məzmun prioriteti:** P1.

| Sahə | Əvvəl | Sonra |
|---|---|---|
| SEO başlıq | Seliak xəstəliyi ilə ürək xəstəlikləri arasında əlaqə | Seliak xəstəliyi və ürək-damar riski: UK Biobank |
| Meta təsvir | Seliak (qlüten həssaslığı) xəstəliyi ilə ürək-damar xəstəlikləri arasında əlaqə. Kardioloq Dr. Kənan Əhmədovdan. | Seliak xəstəliyi ilə ürək-damar riski arasındakı əlaqəyə dair UK Biobank kohort tədqiqatı: Azərbaycan dilində giriş və ingiliscə mətn. |
| Əsas açar söz | seliak xəstəliyi və ürək | seliak xəstəliyi və ürək-damar riski |

Başlıq/təsvir uzunluğu: **48/134** simvol. Açar söz/ASCII: **seliak xəstəliyi və ürək-damar riski / seliak xesteliyi ve urek-damar riski**.

**Məzmun qeydi:** Prospektiv müşahidə tədqiqatı girişdə randomizə kimi təqdim olunur; 500000 min yazılışı səhvdir. Qlütensiz pəhrizin ürək riskini azaltdığına səbəb-nəticə çıxarılmamalıdır. Köçürülmüş naviqasiya və istifadə hüquqları yoxlanmalıdır.

**Quruluş inventarı:** 5191 söz; başlıqlar: {'h1': 1, 'h2': 5, 'h3': 13}; mətndə 4 şəkil, 1 boş/olmayan alt; 50 unikal keçid. Bu göstəricilər təkbaşına keyfiyyət balı deyil.

**Başlıq işi:** şablonun H1-i ilə mətn daxilindəki H1 təkrarını yoxlamaq.

**Məzmun daxilində təklif olunan keçidlər:** [Ateroskleroz: səbəbləri, əlamətləri və müalicəsi](https://kardio.az/xestelikler/ateroskleroz); [Yüksək xolesterol: səbəbləri, norması və endirmək](https://kardio.az/xestelikler/yuksek-xolesterol). Hədəflər mövcud CMS inventarına və cari kateqoriya marşrutuna əsaslanır; avtomatik əlavə edilməyib.

### 6746 — Soyuq içki Səyici aritmiyaya səbəb ola bilər!?

[https://kardio.az/blog/soyuq-icki-seyici-aritmiyaya-sebeb-ola-biler](https://kardio.az/blog/soyuq-icki-seyici-aritmiyaya-sebeb-ola-biler)

**Nəticə:** CMS-də yenilənib və geri oxunub. **Dil:** az+en. **Niyyət:** Məlumatlandırıcı. **Məzmun prioriteti:** P2.

| Sahə | Əvvəl | Sonra |
|---|---|---|
| SEO başlıq | Soyuq içki səyici aritmiyaya səbəb ola bilər? | Soyuq içki səyirici aritmiyaya səbəb ola bilər? |
| Meta təsvir | Soyuq içki ürək ritmini poza bilərmi (səyici aritmiya)? Kardioloq Dr. Kənan Əhmədovdan izah. | Soyuq qida və içkilərlə əlaqələndirilən səyirici aritmiya epizodları haqqında ingilis dilində sorğu əsaslı yazı. |
| Əsas açar söz | soyuq içki ürək ritmi | səyirici aritmiya və soyuq içki |

Başlıq/təsvir uzunluğu: **47/112** simvol. Açar söz/ASCII: **səyirici aritmiya və soyuq içki / seyirici aritmiya ve soyuq icki**.

**Məzmun qeydi:** Özünü seçən 101 iştirakçılı sorğu səbəb-nəticə və bütün xəstələrə ümumiləşdirmə üçün kifayət deyil. AZ başlıq və ingilis mətnin auditoriyası, orijinal müəllif və istifadə hüquqları açıqlanmalıdır.

**Quruluş inventarı:** 944 söz; başlıqlar: {'h1': 1, 'h2': 1, 'h4': 1}; mətndə 1 şəkil, 1 boş/olmayan alt; 3 unikal keçid. Bu göstəricilər təkbaşına keyfiyyət balı deyil.

**Başlıq işi:** şablonun H1-i ilə mətn daxilindəki H1 təkrarını yoxlamaq.

**Məzmun daxilində təklif olunan keçidlər:** [Aritmiya; növləri, əlamətləri və müalicəsi](https://kardio.az/xestelikler/aritmiya); [Atrial Fibrillation Treatment](https://kardio.az/hekimler-ucun/atrial-fibrillation-treatment). Hədəflər mövcud CMS inventarına və cari kateqoriya marşrutuna əsaslanır; avtomatik əlavə edilməyib.

### 6743 — Urine Test May Reveal 4x Risk of Cardiovascular Death in Type 2 Diabetes Patients

[https://kardio.az/blog/urine-test-may-reveal-4x-risk-of-cardiovascular-death-in-type-2-diabetes-patients](https://kardio.az/blog/urine-test-may-reveal-4x-risk-of-cardiovascular-death-in-type-2-diabetes-patients)

**Nəticə:** CMS-də yenilənib və geri oxunub. **Dil:** en. **Niyyət:** Peşəkar məlumat/xülasə. **Məzmun prioriteti:** P1.

| Sahə | Əvvəl | Sonra |
|---|---|---|
| SEO başlıq | Albuminuria: 4x cardiovascular death risk in T2D | Albuminuria and cardiovascular risk in type 2 diabetes |
| Meta təsvir | Albuminuria in type 2 diabetes carries up to four times the cardiovascular death risk — why the urine ACR test is underused and who should get it. | An English-language article on urine albumin testing, UACR and cardiovascular risk in people with type 2 diabetes. |
| Əsas açar söz | albuminuria cardiovascular risk | albuminuria cardiovascular risk type 2 diabetes |

Başlıq/təsvir uzunluğu: **54/114** simvol. Açar söz/ASCII: **albuminuria cardiovascular risk type 2 diabetes / albuminuria cardiovascular risk type 2 diabetes**.

**Məzmun qeydi:** Dördqat nisbi riskin populyasiyası və mütləq risk aydınlaşdırılmalıdır. Bayer dəstəyi və məsləhətçi əlaqələri görünən saxlanmalı; xarici mətn sayt həkiminin orijinal yazısı kimi təqdim edilməməlidir.

**Quruluş inventarı:** 1005 söz; başlıqlar: yoxdur; mətndə 0 şəkil, 0 boş/olmayan alt; 13 unikal keçid. Bu göstəricilər təkbaşına keyfiyyət balı deyil.

**Quruluş işi:** mövzunu izahlı H2 bölmələrinə ayırmaq; yalnız söz sayını artırmaq məqsəd deyil.

**Məzmun daxilində təklif olunan keçidlər:** [Chronic Kidney Disease and Risk Management: Standards of Care in Diabetes—2024](https://kardio.az/hekimler-ucun/chronic-kidney-disease-and-risk-management-standards-of-care-in-diabetes-2024). Hədəflər mövcud CMS inventarına və cari kateqoriya marşrutuna əsaslanır; avtomatik əlavə edilməyib.

### 6739 — Paroxysmale supraventrikuläre Tachykardien

[https://kardio.az/blog/paroxysmale-supraventrikulare-tachykardien](https://kardio.az/blog/paroxysmale-supraventrikulare-tachykardien)

**Nəticə:** CMS-də yenilənib və geri oxunub. **Dil:** de. **Niyyət:** Peşəkar məlumat/xülasə. **Məzmun prioriteti:** P1.

| Sahə | Əvvəl | Sonra |
|---|---|---|
| SEO başlıq | PSVT: Etripamil-Nasenspray zur Selbstbehandlung | PSVT: Studien zu Etripamil-Nasenspray |
| Meta təsvir | Paroxysmale supraventrikuläre Tachykardien: Intranasales Etripamil beendet die Episode oft in Eigenregie und erspart die Notaufnahme. | Deutschsprachiger Überblick zu paroxysmalen supraventrikulären Tachykardien und Studien zum Etripamil-Nasenspray. |
| Əsas açar söz | paroxysmale supraventrikuläre Tachykardie | Etripamil bei PSVT |

Başlıq/təsvir uzunluğu: **37/113** simvol. Açar söz/ASCII: **Etripamil bei PSVT / Etripamil bei PSVT**.

**Məzmun qeydi:** 2025-ci ilə aid gözlənilən təsdiq və əlçatanlıq xəbərləri indiki vəziyyət kimi göstərilməməlidir. Təlimat, yerli əlçatanlıq və xəbər tarixi həkim tərəfindən yoxlanmalıdır.

**Quruluş inventarı:** 599 söz; başlıqlar: {'h1': 1, 'h3': 3}; mətndə 1 şəkil, 1 boş/olmayan alt; 1 unikal keçid. Bu göstəricilər təkbaşına keyfiyyət balı deyil.

**Başlıq işi:** şablonun H1-i ilə mətn daxilindəki H1 təkrarını yoxlamaq.

**Məzmun daxilində təklif olunan keçidlər:** [Aritmiya; növləri, əlamətləri və müalicəsi](https://kardio.az/xestelikler/aritmiya). Hədəflər mövcud CMS inventarına və cari kateqoriya marşrutuna əsaslanır; avtomatik əlavə edilməyib.

### 6734 — Belastungs-EKG hilft

[https://kardio.az/hekimler-ucun/belastungs-ekg-hilft](https://kardio.az/hekimler-ucun/belastungs-ekg-hilft)

**Nəticə:** CMS-də yenilənib və geri oxunub. **Dil:** de. **Niyyət:** Peşəkar məlumat/xülasə. **Məzmun prioriteti:** P2.

| Sahə | Əvvəl | Sonra |
|---|---|---|
| SEO başlıq | Belastungs-EKG bei mikrovaskulärer Dysfunktion | Belastungs-EKG bei ANOCA: Studienergebnisse |
| Meta təsvir | Angina pectoris ohne Stenose in der CT-Koronarangiografie: Wann das Belastungs-EKG auf eine mikrovaskuläre Dysfunktion hinweist. | Deutschsprachiger Studienbericht zur Aussagekraft des Belastungs-EKG bei ANOCA, mikrovaskulären Störungen und Koronarspasmen. |
| Əsas açar söz | Belastungs-EKG | Belastungs-EKG bei ANOCA |

Başlıq/təsvir uzunluğu: **43/125** simvol. Açar söz/ASCII: **Belastungs-EKG bei ANOCA / Belastungs-EKG bei ANOCA**.

**Məzmun qeydi:** Seçilmiş 163 xəstənin nəticələri hamıya şamil edilməməlidir; vazospazm üzrə nəticələr mənfi EKQ ilə bütün səbəblərin istisnasını dəstəkləmir. Orijinal mənbə və istifadə hüquqları yoxlanmalıdır.

**Quruluş inventarı:** 504 söz; başlıqlar: {'h1': 1, 'h2': 2}; mətndə 1 şəkil, 1 boş/olmayan alt; 1 unikal keçid. Bu göstəricilər təkbaşına keyfiyyət balı deyil.

**Başlıq işi:** şablonun H1-i ilə mətn daxilindəki H1 təkrarını yoxlamaq.

**Məzmun daxilində təklif olunan keçidlər:** [EKG (elektrokardioqrafiya) nədir və nə göstərir?](https://kardio.az/blog/ekg-elektrokardioqrafiya); [Ürək işemik xəstəlikləri](https://kardio.az/xestelikler/urek-isemik-xestelikleri). Hədəflər mövcud CMS inventarına və cari kateqoriya marşrutuna əsaslanır; avtomatik əlavə edilməyib.

### 6728 — Alkoqolun ürəyə təsiri

[https://kardio.az/blog/alkoqolun-ureye-tesiri](https://kardio.az/blog/alkoqolun-ureye-tesiri)

**Nəticə:** Mövcud metadata saxlanılıb. **Dil:** az. **Niyyət:** Məlumatlandırıcı. **Məzmun prioriteti:** P1.

| Sahə | Əvvəl | Sonra |
|---|---|---|
| SEO başlıq | Alkoqolun ürəyə təsiri: nə qədər təhlükəlidir? | Alkoqolun ürəyə təsiri: nə qədər təhlükəlidir? |
| Meta təsvir | Alkoqol ürəyə necə təsir edir — ritm pozğunluğu, təzyiq və ürək əzələsi. Kardioloq Dr. Kənan Əhmədovdan izah. | Alkoqol ürəyə necə təsir edir — ritm pozğunluğu, təzyiq və ürək əzələsi. Kardioloq Dr. Kənan Əhmədovdan izah. |
| Əsas açar söz | alkoqolun ürəyə təsiri | alkoqolun ürəyə təsiri |

Başlıq/təsvir uzunluğu: **46/109** simvol. Açar söz/ASCII: **alkoqolun ürəyə təsiri / alkoqolun ureye tesiri**.

**Məzmun qeydi:** Alkoqolun təsirlərinin geridönənliyi barədə qəti ümumiləşdirmələr mənbələndirilməlidir. Bayram yazısındakı təhlükəsiz doza ifadəsi ilə uyğunlaşdırılmalıdır; çılpaq sosial keçid əvəzinə aydın istinad lazımdır.

**Quruluş inventarı:** 364 söz; başlıqlar: {'h2': 6, 'h3': 2}; mətndə 1 şəkil, 0 boş/olmayan alt; 0 unikal keçid. Bu göstəricilər təkbaşına keyfiyyət balı deyil.

**Məzmun daxilində təklif olunan keçidlər:** [Yeni il qabagi Ürək xəstələrinə qidalanma ilə bağlı məsləhətlər!](https://kardio.az/blog/yeni-il-qabagi-urek-xestelerine-qidalanma-ile-bagli-meslehetler); [Aritmiya; növləri, əlamətləri və müalicəsi](https://kardio.az/xestelikler/aritmiya). Hədəflər mövcud CMS inventarına və cari kateqoriya marşrutuna əsaslanır; avtomatik əlavə edilməyib.

### 6721 — Qanda olan hormonların ürək xəstəlikləri ilə əlaqəsi

[https://kardio.az/blog/qanda-olan-hormonlarin-urek-xestelikleri-ile-elaqesi](https://kardio.az/blog/qanda-olan-hormonlarin-urek-xestelikleri-ile-elaqesi)

**Nəticə:** CMS-də yenilənib və geri oxunub. **Dil:** az. **Niyyət:** Məlumatlandırıcı. **Məzmun prioriteti:** P1.

| Sahə | Əvvəl | Sonra |
|---|---|---|
| SEO başlıq | Hormonların ürək xəstəlikləri ilə əlaqəsi | Cinsi hormonların ürək sağlamlığına təsiri |
| Meta təsvir | Qanda hormonların ürək-damar sağlamlığına təsiri — qalxanabənzər vəzi, stress hormonları və ürək. Kardioloq izahı. | Estrogen, progesteron və testosteronun ürək-damar sağlamlığı ilə əlaqəsi, menopauza və stress barədə məqalə. |
| Əsas açar söz | hormonlar və ürək xəstəlikləri | cinsi hormonlar və ürək sağlamlığı |

Başlıq/təsvir uzunluğu: **42/108** simvol. Açar söz/ASCII: **cinsi hormonlar və ürək sağlamlığı / cinsi hormonlar ve urek saglamligi**.

**Məzmun qeydi:** Köhnə metadata qalxanabənzər vəzi haqqında idi, mətn isə cinsi hormonlardan bəhs edir. Hormonların qoruyucu təsiri iddiaları mənbə və məhdudiyyətlərlə verilməli, profilaktik hormon təyini mənası yaranmamalıdır.

**Quruluş inventarı:** 313 söz; başlıqlar: {'h2': 4, 'h3': 3}; mətndə 1 şəkil, 0 boş/olmayan alt; 0 unikal keçid. Bu göstəricilər təkbaşına keyfiyyət balı deyil.

**Məzmun daxilində təklif olunan keçidlər:** [Ürək xəstəliklərinin yaranmasında Qadınlar və Kişilər arasında fərqlər varmı?](https://kardio.az/blog/urek-xesteliklerinin-yaranmasinda-qadinlar-ve-kisiler-arasinda-ferqler-varmi). Hədəflər mövcud CMS inventarına və cari kateqoriya marşrutuna əsaslanır; avtomatik əlavə edilməyib.

### 6715 — Ürək xəstəliklərinin yaranmasında Qadınlar və Kişilər arasında fərqlər varmı?

[https://kardio.az/blog/urek-xesteliklerinin-yaranmasinda-qadinlar-ve-kisiler-arasinda-ferqler-varmi](https://kardio.az/blog/urek-xesteliklerinin-yaranmasinda-qadinlar-ve-kisiler-arasinda-ferqler-varmi)

**Nəticə:** Mövcud metadata saxlanılıb. **Dil:** az. **Niyyət:** Məlumatlandırıcı. **Məzmun prioriteti:** P1.

| Sahə | Əvvəl | Sonra |
|---|---|---|
| SEO başlıq | Ürək xəstəliyi: qadın və kişi arasında fərqlər | Ürək xəstəliyi: qadın və kişi arasında fərqlər |
| Meta təsvir | Ürək xəstəlikləri qadınlarda və kişilərdə necə fərqlənir — əlamətlər, risklər və diaqnostika. Kardioloq izahı. | Ürək xəstəlikləri qadınlarda və kişilərdə necə fərqlənir — əlamətlər, risklər və diaqnostika. Kardioloq izahı. |
| Əsas açar söz | ürək xəstəliyi qadın kişi fərqi | ürək xəstəliyi qadın kişi fərqi |

Başlıq/təsvir uzunluğu: **46/110** simvol. Açar söz/ASCII: **ürək xəstəliyi qadın kişi fərqi / urek xesteliyi qadin kisi ferqi**.

**Məzmun qeydi:** Qadınlarda sinə ağrısının əsasən olmadığı və aritmiyanın cinslər üzrə yayılması iddiaları yoxlanmalıdır. AHA qadınlarda da ən çox rastlanan infarkt əlamətinin sinə narahatlığı olduğunu göstərir.

**Yoxlanmış istinad:** S3.

**Quruluş inventarı:** 310 söz; başlıqlar: {'h2': 7, 'h3': 2}; mətndə 1 şəkil, 0 boş/olmayan alt; 0 unikal keçid. Bu göstəricilər təkbaşına keyfiyyət balı deyil.

**Məzmun daxilində təklif olunan keçidlər:** [Sinə (ürək) ağrısı: səbəbləri və təhlükə əlamətləri](https://kardio.az/blog/urek-sine-agrisi); [Qanda olan hormonların ürək xəstəlikləri ilə əlaqəsi](https://kardio.az/blog/qanda-olan-hormonlarin-urek-xestelikleri-ile-elaqesi). Hədəflər mövcud CMS inventarına və cari kateqoriya marşrutuna əsaslanır; avtomatik əlavə edilməyib.

### 6706 — Yüksək Qan Təzyiqinin Dərmansız  idarə olunmasının 10 yolu

[https://kardio.az/blog/yuksek-qan-tezyiqinin-dermansiz-idare-olunmasinin-10-yolu](https://kardio.az/blog/yuksek-qan-tezyiqinin-dermansiz-idare-olunmasinin-10-yolu)

**Nəticə:** CMS-də yenilənib və geri oxunub. **Dil:** az. **Niyyət:** Məlumatlandırıcı. **Məzmun prioriteti:** P1.

| Sahə | Əvvəl | Sonra |
|---|---|---|
| SEO başlıq | Qan təzyiqini dərmansız endirməyin 10 yolu | Yüksək təzyiqin idarəsi: həyat tərzində 10 dəyişiklik |
| Meta təsvir | Yüksək qan təzyiqini dərmansız endirməyin 10 yolu — çəki, hərəkət, duz, yuxu və stress. Hər addımın mmHg ilə təsiri göstərilib. | Yüksək qan təzyiqinin idarəsində çəki, duz, fiziki fəallıq, qidalanma, alkoqol, siqaret və stressin rolu barədə 10 yanaşma. |
| Əsas açar söz | qan təzyiqini dərmansız endirmək | yüksək təzyiq və həyat tərzi |

Başlıq/təsvir uzunluğu: **53/123** simvol. Açar söz/ASCII: **yüksək təzyiq və həyat tərzi / yuksek tezyiq ve heyat terzi**.

**Məzmun qeydi:** Girişdə təsirlərin cəmlənməsi, FAQ-da tam cəmlənməməsi ziddiyyətlidir. Təzyiq azalması rəqəmlərinə mənbə verilməli; stress nəticəsində yaranmanı orqanik xəstəliyi istisna edən meyar saymaq olmaz.

**Quruluş inventarı:** 678 söz; başlıqlar: {'h2': 12, 'h3': 3}; mətndə 1 şəkil, 0 boş/olmayan alt; 1 unikal keçid. Bu göstəricilər təkbaşına keyfiyyət balı deyil.

**Məzmun daxilində təklif olunan keçidlər:** [Hipertoniya xəstəliyi](https://kardio.az/xestelikler/hipertoniya-xesteliyi); [Ürək üçün idman: hansı növ, nə qədər və hansı nəbzlə?](https://kardio.az/blog/urek-ucun-idman). Hədəflər mövcud CMS inventarına və cari kateqoriya marşrutuna əsaslanır; avtomatik əlavə edilməyib.

### 6693 — Corablarım ayaqlarıma iz salıb- Aşağı ətraf ödemləri nə səbəbdən olur?

[https://kardio.az/blog/corablarim-ayaqlarima-iz-salib-asagi-etraf-odemleri-ne-sbebden-olur](https://kardio.az/blog/corablarim-ayaqlarima-iz-salib-asagi-etraf-odemleri-ne-sbebden-olur)

**Nəticə:** CMS-də yenilənib və geri oxunub. **Dil:** az. **Niyyət:** Məlumatlandırıcı. **Məzmun prioriteti:** P1.

| Sahə | Əvvəl | Sonra |
|---|---|---|
| SEO başlıq | Ayaqlarda ödem (şişkinlik): səbəbləri | Ayaqda corab izi və ödem: mümkün səbəblər |
| Meta təsvir | Ayaqlarda ödem (şişkinlik) nə üçün olur — ürək, damar və digər səbəblər. Nə zaman həkimə müraciət etməli. | Ayaqda corab izi və şişkinlik nə ilə bağlı ola bilər? Ürək, böyrək, venoz və digər səbəblər haqqında kardioloqun izahı. |
| Əsas açar söz | ayaq ödemi | ayaqda corab izi və ödem |

Başlıq/təsvir uzunluğu: **41/119** simvol. Açar söz/ASCII: **ayaqda corab izi və ödem / ayaqda corab izi ve odem**.

**Məzmun qeydi:** Ödemin rəng və sərtliyinə əsasən səbəbini müəyyən etmək olmaz. Birtərəfli ağrılı şişkinlik və hamiləlikdə əlavə təhlükə əlamətləri üçün qiymətləndirmə çərçivəsi lazımdır.

**Quruluş inventarı:** 661 söz; başlıqlar: yoxdur; mətndə 1 şəkil, 1 boş/olmayan alt; 0 unikal keçid. Bu göstəricilər təkbaşına keyfiyyət balı deyil.

**Quruluş işi:** mövzunu izahlı H2 bölmələrinə ayırmaq; yalnız söz sayını artırmaq məqsəd deyil.

**Məzmun daxilində təklif olunan keçidlər:** [Ürək çatışmazlığı: əlamətləri, mərhələləri və müalicəsi](https://kardio.az/xestelikler/urek-catismazligi); [“Ürəyimə su yığılıb” - əslində bu nə deməkdir..](https://kardio.az/blog/ureyime-su-yigilib-eslinde-bu-ne-demekdir). Hədəflər mövcud CMS inventarına və cari kateqoriya marşrutuna əsaslanır; avtomatik əlavə edilməyib.

### 6688 — Kalium - qan təzyiqinin enməsinə səbəb olurmu?

[https://kardio.az/blog/kalium-qan-tezyiqinin-enmesine-sebeb-olurmu](https://kardio.az/blog/kalium-qan-tezyiqinin-enmesine-sebeb-olurmu)

**Nəticə:** Mövcud metadata saxlanılıb. **Dil:** az. **Niyyət:** Məlumatlandırıcı. **Məzmun prioriteti:** P0.

| Sahə | Əvvəl | Sonra |
|---|---|---|
| SEO başlıq | Kalium qan təzyiqini endirirmi? | Kalium qan təzyiqini endirirmi? |
| Meta təsvir | Kaliumun qan təzyiqinə təsiri — hansı qidalarda var və ürək üçün əhəmiyyəti. Kardioloq Dr. Kənan Əhmədovdan. | Kaliumun qan təzyiqinə təsiri — hansı qidalarda var və ürək üçün əhəmiyyəti. Kardioloq Dr. Kənan Əhmədovdan. |
| Əsas açar söz | kalium qan təzyiqi | kalium qan təzyiqi |

Başlıq/təsvir uzunluğu: **31/108** simvol. Açar söz/ASCII: **kalium qan təzyiqi / kalium qan tezyiqi**.

**Məzmun qeydi:** Qida cədvəlinin vahidi qram göstərilib, yüzlərlə olan rəqəmlər milliqramla yoxlanmalıdır; porsiyalar da mənbəyə bağlanmalıdır. Böyrək xəstəliyi və dərmanlarla hiperkalemiya riski dəqiqləşdirilməlidir.

**Yoxlanmış istinad:** S6.

**Quruluş inventarı:** 456 söz; başlıqlar: yoxdur; mətndə 1 şəkil, 1 boş/olmayan alt; 0 unikal keçid. Bu göstəricilər təkbaşına keyfiyyət balı deyil.

**Quruluş işi:** mövzunu izahlı H2 bölmələrinə ayırmaq; yalnız söz sayını artırmaq məqsəd deyil.

**Məzmun daxilində təklif olunan keçidlər:** [Ürəyi gücləndirən qidalar — kardioloqun siyahısı](https://kardio.az/blog/ureyi-guclendiren-qidalar); [Hipertoniya xəstəliyi](https://kardio.az/xestelikler/hipertoniya-xesteliyi). Hədəflər mövcud CMS inventarına və cari kateqoriya marşrutuna əsaslanır; avtomatik əlavə edilməyib.

### 6684 — Qan təzyiqim aşağıdır-Hipotenziyanı müalicə etmək lazımdırmı?

[https://kardio.az/blog/qan-tezyiqim-asagidir-hipotenziyani-mualice-etmek-lazimdirmi](https://kardio.az/blog/qan-tezyiqim-asagidir-hipotenziyani-mualice-etmek-lazimdirmi)

**Nəticə:** CMS-də yenilənib və geri oxunub. **Dil:** az. **Niyyət:** Məlumatlandırıcı. **Məzmun prioriteti:** P1.

| Sahə | Əvvəl | Sonra |
|---|---|---|
| SEO başlıq | Aşağı təzyiq (hipotenziya): müalicə lazımdırmı? | Aşağı qan təzyiqi: hipotenziya nə zaman əhəmiyyətlidir? |
| Meta təsvir | Aşağı qan təzyiqi (hipotenziya) nə üçün olur, əlamətləri və nə zaman müalicə lazımdır — kardioloq izahı. | Aşağı qan təzyiqinin mümkün səbəbləri, fizioloji hipotenziya, ortostatik və yeməkdən sonrakı təzyiq enməsi barədə məlumat. |
| Əsas açar söz | hipotenziya | aşağı qan təzyiqi |

Başlıq/təsvir uzunluğu: **55/122** simvol. Açar söz/ASCII: **aşağı qan təzyiqi / asagi qan tezyiqi**.

**Məzmun qeydi:** 120/80-dən 20% aşağı izahı ilə 90/60 meyarı qarışır. Simptomsuz hal, simptomatik hipotoniya və təcili hallar ayrılmalıdır; təkrarlanan sosial keçidlər təmizlənməlidir.

**Quruluş inventarı:** 471 söz; başlıqlar: yoxdur; mətndə 1 şəkil, 1 boş/olmayan alt; 1 unikal keçid. Bu göstəricilər təkbaşına keyfiyyət balı deyil.

**Quruluş işi:** mövzunu izahlı H2 bölmələrinə ayırmaq; yalnız söz sayını artırmaq məqsəd deyil.

**Məzmun daxilində təklif olunan keçidlər:** [Qan təzyiqi norması: göstəricilər cədvəli](https://kardio.az/blog/qan-tezyiqi-normasi). Hədəflər mövcud CMS inventarına və cari kateqoriya marşrutuna əsaslanır; avtomatik əlavə edilməyib.

### 6680 — Nəfəsi dərindən ala bilmirəm - “Da Kosta sindromu”

[https://kardio.az/blog/nefesi-derinden-ala-bilmirem-da-kosta-sindromu](https://kardio.az/blog/nefesi-derinden-ala-bilmirem-da-kosta-sindromu)

**Nəticə:** CMS-də yenilənib və geri oxunub. **Dil:** az. **Niyyət:** Məlumatlandırıcı. **Məzmun prioriteti:** P0.

| Sahə | Əvvəl | Sonra |
|---|---|---|
| SEO başlıq | Da Kosta sindromu: nəfəs çatışmazlığı hissi | Dərindən nəfəs ala bilmirəm: Da Kosta sindromu |
| Meta təsvir | Nəfəsi dərindən ala bilməmək və Da Kosta sindromu — səbəbləri və ürəklə əlaqəsi. Kardioloq Dr. Kənan Əhmədovdan. | Dərindən nəfəs ala bilməmək şikayəti, hiperventilyasiya və Da Kosta sindromu barədə izah; digər səbəblərin qiymətləndirilməsi. |
| Əsas açar söz | da kosta sindromu | dərindən nəfəs ala bilmirəm |

Başlıq/təsvir uzunluğu: **46/126** simvol. Açar söz/ASCII: **dərindən nəfəs ala bilmirəm / derinden nefes ala bilmirem**.

**Məzmun qeydi:** Kağız və plastik paketə təkrar nəfəsalma məsləhəti ANZCOR ilə ziddiyyətlidir və təcili həkim redaktəsi tələb edir. Diaqnostik provokasiya təsviri evdə tətbiq kimi anlaşılmamalı; yayılma rəqəmləri mənbələndirilməlidir.

**Yoxlanmış istinad:** S1.

**Quruluş inventarı:** 658 söz; başlıqlar: yoxdur; mətndə 1 şəkil, 1 boş/olmayan alt; 0 unikal keçid. Bu göstəricilər təkbaşına keyfiyyət balı deyil.

**Quruluş işi:** mövzunu izahlı H2 bölmələrinə ayırmaq; yalnız söz sayını artırmaq məqsəd deyil.

**Məzmun daxilində təklif olunan keçidlər:** [Sinə (ürək) ağrısı: səbəbləri və təhlükə əlamətləri](https://kardio.az/blog/urek-sine-agrisi); [Ürəyimə Oksigen çatmır....](https://kardio.az/blog/ureyime-oksigen-catmir). Hədəflər mövcud CMS inventarına və cari kateqoriya marşrutuna əsaslanır; avtomatik əlavə edilməyib.

### 6674 — Cardiac Amyloidosis: Key Points

[https://kardio.az/hekimler-ucun/cardiac-amyloidosis-key-points](https://kardio.az/hekimler-ucun/cardiac-amyloidosis-key-points)

**Nəticə:** CMS-də yenilənib və geri oxunub. **Dil:** en. **Niyyət:** Peşəkar məlumat/xülasə. **Məzmun prioriteti:** P1.

| Sahə | Əvvəl | Sonra |
|---|---|---|
| SEO başlıq | Cardiac amyloidosis: 2023 ACC consensus key points | Cardiac amyloidosis: 2023 ACC consensus key points |
| Meta təsvir | Cardiac amyloidosis (ürək amiloidozu) — red flags, diagnostic pathway and multidisciplinary care, from the 2023 ACC expert consensus decision pathway. | Key points from the 2023 ACC consensus on cardiac amyloidosis: AL and ATTR diagnosis, imaging and treatment considerations. |
| Əsas açar söz | cardiac amyloidosis | cardiac amyloidosis 2023 ACC consensus |

Başlıq/təsvir uzunluğu: **50/123** simvol. Açar söz/ASCII: **cardiac amyloidosis 2023 ACC consensus / cardiac amyloidosis 2023 ACC consensus**.

**Məzmun qeydi:** 2023 məzmunu arxiv kimi göstərilməlidir. Tafamidisin yeganə FDA təsdiqli ATTR-CM dərmanı olması artıq aktual deyil: acoramidis də təsdiqlənib. Azərbaycanda əlçatanlıq ayrıca yoxlanmalıdır.

**Yoxlanmış istinad:** S5.

**Quruluş inventarı:** 814 söz; başlıqlar: yoxdur; mətndə 1 şəkil, 1 boş/olmayan alt; 4 unikal keçid. Bu göstəricilər təkbaşına keyfiyyət balı deyil.

**Quruluş işi:** mövzunu izahlı H2 bölmələrinə ayırmaq; yalnız söz sayını artırmaq məqsəd deyil.

**Məzmun daxilində təklif olunan keçidlər:** [Amilaidoz xəstələrində yarana biləcək Popeya əlaməti](https://kardio.az/hekimler-ucun/amilaidoz-xestelerinde-yarana-bilecek-popeya-elameti). Hədəflər mövcud CMS inventarına və cari kateqoriya marşrutuna əsaslanır; avtomatik əlavə edilməyib.

### 6667 — Chronic Kidney Disease and Risk Management: Standards of Care in Diabetes—2024

[https://kardio.az/hekimler-ucun/chronic-kidney-disease-and-risk-management-standards-of-care-in-diabetes-2024](https://kardio.az/hekimler-ucun/chronic-kidney-disease-and-risk-management-standards-of-care-in-diabetes-2024)

**Nəticə:** CMS-də yenilənib və geri oxunub. **Dil:** en. **Niyyət:** Peşəkar məlumat/xülasə. **Məzmun prioriteti:** P1.

| Sahə | Əvvəl | Sonra |
|---|---|---|
| SEO başlıq | CKD and risk management: ADA Standards of Care 2024 | Diabetic kidney disease: ADA 2024 recommendations |
| Meta təsvir | ADA Standards of Care in Diabetes 2024 — chronic kidney disease screening, albuminuria staging, SGLT2 inhibitors and cardiovascular risk management. | Selected ADA Standards of Care 2024 recommendations on diabetic kidney disease, albuminuria, eGFR and cardiovascular risk management. |
| Əsas açar söz | chronic kidney disease diabetes | diabetic kidney disease ADA 2024 |

Başlıq/təsvir uzunluğu: **49/133** simvol. Açar söz/ASCII: **diabetic kidney disease ADA 2024 / diabetic kidney disease ADA 2024**.

**Məzmun qeydi:** İllik ADA 2024 sənədi aktual 2026 təlimatı kimi təqdim edilməməlidir. İxtisar olunmuş tövsiyələrin populyasiyası, məhdudiyyətləri və orijinal mənbə ilə uyğunluğu həkim tərəfindən yoxlanmalıdır.

**Quruluş inventarı:** 706 söz; başlıqlar: {'h2': 1, 'h3': 1, 'h4': 1}; mətndə 2 şəkil, 2 boş/olmayan alt; 3 unikal keçid. Bu göstəricilər təkbaşına keyfiyyət balı deyil.

**Məzmun daxilində təklif olunan keçidlər:** [Urine Test May Reveal 4x Risk of Cardiovascular Death in Type 2 Diabetes Patients](https://kardio.az/blog/urine-test-may-reveal-4x-risk-of-cardiovascular-death-in-type-2-diabetes-patients); [DOAK therapy  in Patients with Kidney Disease](https://kardio.az/hekimler-ucun/doak-therapy-in-patients-with-kidney-disease). Hədəflər mövcud CMS inventarına və cari kateqoriya marşrutuna əsaslanır; avtomatik əlavə edilməyib.

### 6660 — Yeni il qabagi Ürək xəstələrinə qidalanma ilə bağlı məsləhətlər!

[https://kardio.az/blog/yeni-il-qabagi-urek-xestelerine-qidalanma-ile-bagli-meslehetler](https://kardio.az/blog/yeni-il-qabagi-urek-xestelerine-qidalanma-ile-bagli-meslehetler)

**Nəticə:** Mövcud metadata saxlanılıb. **Dil:** az. **Niyyət:** Məlumatlandırıcı. **Məzmun prioriteti:** P1.

| Sahə | Əvvəl | Sonra |
|---|---|---|
| SEO başlıq | Ürək xəstələri üçün bayram qidalanma məsləhətləri | Ürək xəstələri üçün bayram qidalanma məsləhətləri |
| Meta təsvir | Bayram süfrəsində ürək xəstələri üçün qidalanma məsləhətləri — duz, yağ və porsiya. Kardioloq tövsiyələri. | Bayram süfrəsində ürək xəstələri üçün qidalanma məsləhətləri — duz, yağ və porsiya. Kardioloq tövsiyələri. |
| Əsas açar söz | ürək xəstələri üçün qidalanma | ürək xəstələri üçün qidalanma |

Başlıq/təsvir uzunluğu: **49/106** simvol. Açar söz/ASCII: **ürək xəstələri üçün qidalanma / urek xesteleri ucun qidalanma**.

**Məzmun qeydi:** 25–26 dekabr bayramının adı və İsveçin 2022 dünya çempionatında iştirakı barədə faktlar düzəldilməlidir. Alkoqolun təhlükəsiz miqdarı digər yazı ilə ziddiyyətlidir; sakitləşdirici bitki tövsiyələrinin sübut və əks-göstərişləri yoxlanmalıdır.

**Quruluş inventarı:** 589 söz; başlıqlar: {'h2': 2}; mətndə 2 şəkil, 2 boş/olmayan alt; 0 unikal keçid. Bu göstəricilər təkbaşına keyfiyyət balı deyil.

**Məzmun daxilində təklif olunan keçidlər:** [Alkoqolun ürəyə təsiri](https://kardio.az/blog/alkoqolun-ureye-tesiri); [Ürəyi gücləndirən qidalar — kardioloqun siyahısı](https://kardio.az/blog/ureyi-guclendiren-qidalar). Hədəflər mövcud CMS inventarına və cari kateqoriya marşrutuna əsaslanır; avtomatik əlavə edilməyib.

### 6653 — Valerian, Korvalol, Valokordin- Bunlar ürək dərmanlarıdırmı?

[https://kardio.az/blog/valerian-korvalol-valokordin-bunlar-urek-dermanlaridirmi](https://kardio.az/blog/valerian-korvalol-valokordin-bunlar-urek-dermanlaridirmi)

**Nəticə:** CMS-də yenilənib və geri oxunub. **Dil:** az. **Niyyət:** Məlumatlandırıcı. **Məzmun prioriteti:** P1.

| Sahə | Əvvəl | Sonra |
|---|---|---|
| SEO başlıq | Valerian, Korvalol, Valokordin ürək dərmanıdırmı? | Valerian, Korvalol və Valokordin ürək dərmanıdırmı? |
| Meta təsvir | Valerian, Korvalol və Valokordin əslində ürək dərmanıdırmı? Kardioloqdan həqiqət və təhlükələr haqqında. | Valerian, Korvalol və Valokordinin tərkibi, istifadə məqsədi və ürək şikayətləri zamanı nə üçün ayrıca qiymətləndirmə lazım olduğu barədə izah. |
| Əsas açar söz | valerian korvalol ürək | Korvalol və Valokordin |

Başlıq/təsvir uzunluğu: **51/143** simvol. Açar söz/ASCII: **Korvalol və Valokordin / Korvalol ve Valokordin**.

**Məzmun qeydi:** Fenobarbital, asılılıq, mənşə və ölkələr üzrə qadağa tarixləri rəsmi mənbə tələb edir. Sinə ağrısında bu vasitələrə arxalanmamaq və təcili əlamətləri ayırmaq izah edilməlidir.

**Quruluş inventarı:** 475 söz; başlıqlar: yoxdur; mətndə 2 şəkil, 2 boş/olmayan alt; 0 unikal keçid. Bu göstəricilər təkbaşına keyfiyyət balı deyil.

**Quruluş işi:** mövzunu izahlı H2 bölmələrinə ayırmaq; yalnız söz sayını artırmaq məqsəd deyil.

**Məzmun daxilində təklif olunan keçidlər:** [Sinə (ürək) ağrısı: səbəbləri və təhlükə əlamətləri](https://kardio.az/blog/urek-sine-agrisi). Hədəflər mövcud CMS inventarına və cari kateqoriya marşrutuna əsaslanır; avtomatik əlavə edilməyib.

### 6645 — İnfarkt tək Ürəkdə olurmu?

[https://kardio.az/blog/infarkt-tek-urekde-olurmu](https://kardio.az/blog/infarkt-tek-urekde-olurmu)

**Nəticə:** CMS-də yenilənib və geri oxunub. **Dil:** az. **Niyyət:** Məlumatlandırıcı. **Məzmun prioriteti:** P1.

| Sahə | Əvvəl | Sonra |
|---|---|---|
| SEO başlıq | İnfarkt yalnız ürəkdə olurmu? | İnfarkt yalnız ürəkdə olur? Orqanlara görə növləri |
| Meta təsvir | İnfarkt nədir, yalnız ürəkdə olurmu, əlamətləri və təcili yardım. Kardioloq Dr. Kənan Əhmədovdan izah. | İnfarkt anlayışı və ürəkdən başqa beyin, ağciyər, bağırsaq, göz və digər orqanlarda qan dövranı pozğunluqları barədə izah. |
| Əsas açar söz | infarkt | infarkt hansı orqanlarda olur |

Başlıq/təsvir uzunluğu: **50/122** simvol. Açar söz/ASCII: **infarkt hansı orqanlarda olur / infarkt hansi orqanlarda olur**.

**Məzmun qeydi:** Göz üçün 40–50 dəqiqəlik sərhəd, ağciyər emboliyasının tam sağalması və hiss edilən ağrı haqqında qəti ifadələr yoxlanmalıdır. Emboliya, infarkt və varikoz eyniləşdirilməməlidir; ingilis şəkil qeydləri redaktə tələb edir.

**Quruluş inventarı:** 698 söz; başlıqlar: {'h2': 1}; mətndə 3 şəkil, 3 boş/olmayan alt; 0 unikal keçid. Bu göstəricilər təkbaşına keyfiyyət balı deyil.

**Məzmun daxilində təklif olunan keçidlər:** [Ürək işemik xəstəlikləri](https://kardio.az/xestelikler/urek-isemik-xestelikleri); [Sinə (ürək) ağrısı: səbəbləri və təhlükə əlamətləri](https://kardio.az/blog/urek-sine-agrisi). Hədəflər mövcud CMS inventarına və cari kateqoriya marşrutuna əsaslanır; avtomatik əlavə edilməyib.

### 6639 — Guidelines for Preventing and Treating Vitamin D Deficiency ( Vitamin D çatışmazlığı müalicəsi)

[https://kardio.az/hekimler-ucun/guidelines-for-preventing-and-treating-vitamin-d-deficiency-vitamin-d-catismazligi-mualicesi](https://kardio.az/hekimler-ucun/guidelines-for-preventing-and-treating-vitamin-d-deficiency-vitamin-d-catismazligi-mualicesi)

**Nəticə:** CMS-də yenilənib və geri oxunub. **Dil:** en. **Niyyət:** Peşəkar məlumat/xülasə. **Məzmun prioriteti:** P1.

| Sahə | Əvvəl | Sonra |
|---|---|---|
| SEO başlıq | Vitamin D deficiency: Endocrine Society guideline | Vitamin D: disease prevention — 2024 guideline |
| Meta təsvir | Vitamin D for the prevention of disease — the 2024 Endocrine Society clinical practice guideline: who to test, who to treat, and at what dose. | Selected recommendations from the Endocrine Society's 2024 guideline on vitamin D for disease prevention in generally healthy populations. |
| Əsas açar söz | vitamin D deficiency guideline | vitamin D disease prevention |

Başlıq/təsvir uzunluğu: **46/138** simvol. Açar söz/ASCII: **vitamin D disease prevention / vitamin D disease prevention**.

**Məzmun qeydi:** Əsas başlıq və URL çatışmazlığın müalicəsini vəd edir, mətn isə 2024 xəstəlik profilaktikası təlimatıdır. SEO vəd düzəldildi; əsas başlıq ayrıca redaktə tələb edir. İl səssizcə yenilənməməli, çatışmazlıq müalicəsi kimi istifadə edilməməlidir.

**Yoxlanmış istinad:** S4.

**Quruluş inventarı:** 1761 söz; başlıqlar: {'h1': 1}; mətndə 2 şəkil, 2 boş/olmayan alt; 4 unikal keçid. Bu göstəricilər təkbaşına keyfiyyət balı deyil.

**Başlıq işi:** şablonun H1-i ilə mətn daxilindəki H1 təkrarını yoxlamaq.

**Məzmun daxilində təklif olunan keçidlər:** [Ürəyi gücləndirən qidalar — kardioloqun siyahısı](https://kardio.az/blog/ureyi-guclendiren-qidalar). Hədəflər mövcud CMS inventarına və cari kateqoriya marşrutuna əsaslanır; avtomatik əlavə edilməyib.

### 6631 — Multimodality Imaging in Cardiac Masses

[https://kardio.az/hekimler-ucun/multimodality-imaging-in-cardiac-masses](https://kardio.az/hekimler-ucun/multimodality-imaging-in-cardiac-masses)

**Nəticə:** CMS-də yenilənib və geri oxunub. **Dil:** en. **Niyyət:** Peşəkar məlumat/xülasə. **Məzmun prioriteti:** P2.

| Sahə | Əvvəl | Sonra |
|---|---|---|
| SEO başlıq | Multimodality imaging in cardiac masses | Cardiac masses: multimodality imaging overview |
| Meta təsvir | Echo, cardiac MRI, CT and PET in cardiac masses — what each modality adds, the practical imaging sequence, and the anatomical variants that mimic tumours. | A brief overview of echocardiography, CT and MRI in evaluating cardiac masses, with imaging clues for thrombus and tumours. |
| Əsas açar söz | cardiac masses imaging | cardiac masses imaging |

Başlıq/təsvir uzunluğu: **46/123** simvol. Açar söz/ASCII: **cardiac masses imaging / cardiac masses imaging**.

**Məzmun qeydi:** Qısa həkim xülasəsi kimi təqdim edilməlidir. MRT və kontrast tutulması üzrə qəti ifadələrə məhdudiyyət və ilkin istinad verilməlidir; şəkil daxilindəki məlumat mətnlə də əlçatan olmalıdır.

**Quruluş inventarı:** 268 söz; başlıqlar: {'h2': 2}; mətndə 4 şəkil, 0 boş/olmayan alt; 4 unikal keçid. Bu göstəricilər təkbaşına keyfiyyət balı deyil.

**Məzmun daxilində təklif olunan keçidlər:** [Exokardioqrafiya nədir? Ürəyin ultrasəs müayinəsi](https://kardio.az/blog/exokardioqrafiya). Hədəflər mövcud CMS inventarına və cari kateqoriya marşrutuna əsaslanır; avtomatik əlavə edilməyib.

### 6625 — Ürayim bəzən vurur bəzən yox...

[https://kardio.az/blog/urayim-bezen-vurur-bezen-yox](https://kardio.az/blog/urayim-bezen-vurur-bezen-yox)

**Nəticə:** CMS-də yenilənib və geri oxunub. **Dil:** az. **Niyyət:** Məlumatlandırıcı. **Məzmun prioriteti:** P1.

| Sahə | Əvvəl | Sonra |
|---|---|---|
| SEO başlıq | Ürəyim bəzən vurur, bəzən yox: ekstrasistol | Ürəyin fasilələrlə döyünməsi: aritmiya və müayinə |
| Meta təsvir | Ürəyin 'atlaması' hissi (ekstrasistol) nə üçün olur, təhlükəlidirmi və nə zaman həkimə müraciət etməli. | Ürək döyüntüsündə fasilə hissi, taxikardiya, bradikardiya və səyirici aritmiya; səbəbin araşdırılmasında EKQ və Holterin rolu. |
| Əsas açar söz | ekstrasistol | ürəyin fasilələrlə döyünməsi |

Başlıq/təsvir uzunluğu: **49/126** simvol. Açar söz/ASCII: **ürəyin fasilələrlə döyünməsi / ureyin fasilelerle doyunmesi**.

**Məzmun qeydi:** Metadata yalnız ekstrasistoliya deyirdi, mətn isə müxtəlif aritmiyaları əhatə edir. 60–90 nəbzin həmişə narahatlıq yaratmaması fikri klinik vəziyyətlə məhdudlaşdırılmalıdır. Aritmiya yazısı ilə təkrarlanan hissələr ayrılmalıdır.

**Quruluş inventarı:** 691 söz; başlıqlar: yoxdur; mətndə 2 şəkil, 2 boş/olmayan alt; 0 unikal keçid. Bu göstəricilər təkbaşına keyfiyyət balı deyil.

**Quruluş işi:** mövzunu izahlı H2 bölmələrinə ayırmaq; yalnız söz sayını artırmaq məqsəd deyil.

**Məzmun daxilində təklif olunan keçidlər:** [Aritmiya; növləri, əlamətləri və müalicəsi](https://kardio.az/xestelikler/aritmiya); [EKG (elektrokardioqrafiya) nədir və nə göstərir?](https://kardio.az/blog/ekg-elektrokardioqrafiya). Hədəflər mövcud CMS inventarına və cari kateqoriya marşrutuna əsaslanır; avtomatik əlavə edilməyib.

### 6618 — Treatment of Dyslipidemia in Common Liver Diseases ( Qaraciyər xəstəlikləri zamanı Dislipidemiyanın müalicəsi)

[https://kardio.az/hekimler-ucun/treatment-of-dyslipidemia-in-common-liver-diseases-qaraciyer-xestelikleri-zamani-dislipidemiyanin-mualicesi](https://kardio.az/hekimler-ucun/treatment-of-dyslipidemia-in-common-liver-diseases-qaraciyer-xestelikleri-zamani-dislipidemiyanin-mualicesi)

**Nəticə:** CMS-də yenilənib və geri oxunub. **Dil:** en. **Niyyət:** Peşəkar məlumat/xülasə. **Məzmun prioriteti:** P1.

| Sahə | Əvvəl | Sonra |
|---|---|---|
| SEO başlıq | Dyslipidemia treatment in common liver diseases | Dyslipidemia in liver disease: a 2018 review |
| Meta təsvir | Treating dyslipidemia in NAFLD, hepatitis and cirrhosis — statin safety in liver disease, monitoring, and when to withhold therapy. | A 2018 review of dyslipidemia management in common liver diseases, including NAFLD, viral hepatitis, cholestasis and cirrhosis. |
| Əsas açar söz | dyslipidemia liver disease | dyslipidemia in liver disease |

Başlıq/təsvir uzunluğu: **44/127** simvol. Açar söz/ASCII: **dyslipidemia in liver disease / dyslipidemia in liver disease**.

**Məzmun qeydi:** 2018 icmalı və daha köhnə təlimatlar əsasında dərman məsləhətləri aktual yoxlama tələb edir. OCA daxil olmaqla dərmanların statusu və xüsusi qaraciyər qrupları yenidən yoxlanmalı, orijinal müəllif və istifadə hüquqları göstərilməlidir.

**Quruluş inventarı:** 4374 söz; başlıqlar: {'h2': 8, 'h3': 2}; mətndə 2 şəkil, 2 boş/olmayan alt; 61 unikal keçid. Bu göstəricilər təkbaşına keyfiyyət balı deyil.

**Məzmun daxilində təklif olunan keçidlər:** [Yüksək xolesterol: səbəbləri, norması və endirmək](https://kardio.az/xestelikler/yuksek-xolesterol). Hədəflər mövcud CMS inventarına və cari kateqoriya marşrutuna əsaslanır; avtomatik əlavə edilməyib.

### 6603 — Guidelines for the diagnosis and management of diabetic ketoacidosis

[https://kardio.az/hekimler-ucun/guidelines-for-the-diagnosis-and-management-of-diabetic-ketoacidosis](https://kardio.az/hekimler-ucun/guidelines-for-the-diagnosis-and-management-of-diabetic-ketoacidosis)

**Nəticə:** CMS-də yenilənib və geri oxunub. **Dil:** en. **Niyyət:** Peşəkar məlumat/xülasə. **Məzmun prioriteti:** P1.

| Sahə | Əvvəl | Sonra |
|---|---|---|
| SEO başlıq | Diabetic ketoacidosis: diagnosis and management | Diabetic ketoacidosis: diagnosis and management overview |
| Meta təsvir | DKA diagnosis, the fluid-potassium-insulin sequence, euglycaemic DKA and resolution criteria — a guideline summary for clinicians. | A brief English-language overview of diabetic ketoacidosis, covering diagnosis, treatment principles and references to clinical guidelines. |
| Əsas açar söz | diabetic ketoacidosis management | diabetic ketoacidosis overview |

Başlıq/təsvir uzunluğu: **56/139** simvol. Açar söz/ASCII: **diabetic ketoacidosis overview / diabetic ketoacidosis overview**.

**Məzmun qeydi:** Böyüklər və pediatrik istinadlar qarışıb; auditoriya ayrılmalıdır. 2024 hiperglisemik böhran konsensusu üzrə yenilənmə və diaqnostik meyar yoxlaması lazımdır. Qısa mətn tam müalicə təlimatı kimi təqdim edilməməlidir.

**Quruluş inventarı:** 315 söz; başlıqlar: {'h2': 3}; mətndə 4 şəkil, 0 boş/olmayan alt; 3 unikal keçid. Bu göstəricilər təkbaşına keyfiyyət balı deyil.

**Məzmun daxilində təklif olunan keçidlər:** [Chronic Kidney Disease and Risk Management: Standards of Care in Diabetes—2024](https://kardio.az/hekimler-ucun/chronic-kidney-disease-and-risk-management-standards-of-care-in-diabetes-2024). Hədəflər mövcud CMS inventarına və cari kateqoriya marşrutuna əsaslanır; avtomatik əlavə edilməyib.

### 6594 — Vasculitis

[https://kardio.az/hekimler-ucun/vasculitis](https://kardio.az/hekimler-ucun/vasculitis)

**Nəticə:** Mövcud metadata saxlanılıb. **Dil:** en. **Niyyət:** Peşəkar məlumat/xülasə. **Məzmun prioriteti:** P2.

| Sahə | Əvvəl | Sonra |
|---|---|---|
| SEO başlıq | Vasculitis: classification and cardiovascular risk | Vasculitis: classification and cardiovascular risk |
| Meta təsvir | Vasculitis classified by vessel size — large, medium and small vessel disease — and why chronic vascular inflammation raises cardiovascular risk. | Vasculitis classified by vessel size — large, medium and small vessel disease — and why chronic vascular inflammation raises cardiovascular risk. |
| Əsas açar söz | vasculitis classification | vasculitis classification |

Başlıq/təsvir uzunluğu: **50/145** simvol. Açar söz/ASCII: **vasculitis classification / vasculitis classification**.

**Məzmun qeydi:** Qısa təsnifat xülasəsi üçün məqsəd və istinad aydınlaşdırılmalıdır. Diaqramdakı məlumat əlçatan mətnlə də verilməli; tam diaqnostika və müalicə təlimatı vəd edilməməlidir.

**Quruluş inventarı:** 223 söz; başlıqlar: {'h2': 2}; mətndə 4 şəkil, 0 boş/olmayan alt; 1 unikal keçid. Bu göstəricilər təkbaşına keyfiyyət balı deyil.

### 6589 — Managing Hypertension in Pregnancy ( Hamiləlik zamanı Yüksək qan təzyiqinin müalicəsi)

[https://kardio.az/hekimler-ucun/managing-hypertension-in-pregnancy-hamilelik-zamani-yuksek-qan-tezyiqinin-mualicesi](https://kardio.az/hekimler-ucun/managing-hypertension-in-pregnancy-hamilelik-zamani-yuksek-qan-tezyiqinin-mualicesi)

**Nəticə:** CMS-də yenilənib və geri oxunub. **Dil:** en. **Niyyət:** Peşəkar məlumat/xülasə. **Məzmun prioriteti:** P1.

| Sahə | Əvvəl | Sonra |
|---|---|---|
| SEO başlıq | Hypertension in pregnancy: management guide | Hypertension in pregnancy: clinical overview |
| Meta təsvir | Hypertension in pregnancy — the four categories, safe agents (labetalol, nifedipine, methyldopa), contraindicated drug classes and postpartum risk. | An English-language overview of hypertension in pregnancy, its classification and treatment considerations, with clinical references. |
| Əsas açar söz | hypertension in pregnancy | hypertension in pregnancy |

Başlıq/təsvir uzunluğu: **44/133** simvol. Açar söz/ASCII: **hypertension in pregnancy / hypertension in pregnancy**.

**Məzmun qeydi:** Dərmanların təhlükəsizliyi barədə ümumi ifadələr göstəriş və hamiləlik mərhələsinə görə yoxlanmalıdır. 2022 istinadları və hazırkı ESC tövsiyələri ilə uyğunluğa həkim baxışı lazımdır.

**Quruluş inventarı:** 265 söz; başlıqlar: {'h2': 3}; mətndə 2 şəkil, 0 boş/olmayan alt; 2 unikal keçid. Bu göstəricilər təkbaşına keyfiyyət balı deyil.

**Məzmun daxilində təklif olunan keçidlər:** [Hipertoniya xəstəliyi](https://kardio.az/xestelikler/hipertoniya-xesteliyi). Hədəflər mövcud CMS inventarına və cari kateqoriya marşrutuna əsaslanır; avtomatik əlavə edilməyib.

### 6585 — Cold Weather Heart Attacks; Preemptive Valve Procedures Flop; Better Bleeding Score ...

[https://kardio.az/hekimler-ucun/cold-weather-heart-attacks-preemptive-valve-procedures-flop-better-bleeding-score](https://kardio.az/hekimler-ucun/cold-weather-heart-attacks-preemptive-valve-procedures-flop-better-bleeding-score)

**Nəticə:** CMS-də yenilənib və geri oxunub. **Dil:** en. **Niyyət:** Peşəkar məlumat/xülasə. **Məzmun prioriteti:** P2.

| Sahə | Əvvəl | Sonra |
|---|---|---|
| SEO başlıq | Cold weather MINOCA, valve timing, bleeding score | Cardiology news: MINOCA, valve trials and bleeding risk |
| Meta təsvir | Cardiology round-up: cold weather and MINOCA risk, preemptive valve procedures that failed to deliver, and a better bleeding risk score. | An October 2024 cardiology news roundup covering MINOCA in cold weather, valve intervention trials and bleeding risk assessment. |
| Əsas açar söz | cold weather heart attack | cardiology news October 2024 |

Başlıq/təsvir uzunluğu: **55/128** simvol. Açar söz/ASCII: **cardiology news October 2024 / cardiology news October 2024**.

**Məzmun qeydi:** 2024 xəbər icmalı olduğu görünməlidir; yalnız soyuq hava mövzusu bütün mətni əhatə etmir. Sınaq nəticələri bütün qapaq müdaxilələrinə ümumiləşdirilməməli, xarici xəbər mətninin istifadə hüquqları yoxlanmalıdır.

**Quruluş inventarı:** 511 söz; başlıqlar: yoxdur; mətndə 1 şəkil, 1 boş/olmayan alt; 16 unikal keçid. Bu göstəricilər təkbaşına keyfiyyət balı deyil.

**Quruluş işi:** mövzunu izahlı H2 bölmələrinə ayırmaq; yalnız söz sayını artırmaq məqsəd deyil.

**Məzmun daxilində təklif olunan keçidlər:** [Ürək işemik xəstəlikləri](https://kardio.az/xestelikler/urek-isemik-xestelikleri); [Mechanical Indications for Anticoagulation](https://kardio.az/hekimler-ucun/mechanical-indications-for-anticoagulation). Hədəflər mövcud CMS inventarına və cari kateqoriya marşrutuna əsaslanır; avtomatik əlavə edilməyib.

### 6580 — Entzündliche Ursachen von Schlaganfällen – Diagnostik und Therapie    ( İşemik İnsultun İltihabi səbəbləri- Diaqnostika və Müalicəsi)

[https://kardio.az/hekimler-ucun/entzundliche-ursachen-von-schlaganfallen-diagnostik-und-therapie-isemik-insultun-iltihabi-sebebleri-diaqnostika-ve-mualicesi](https://kardio.az/hekimler-ucun/entzundliche-ursachen-von-schlaganfallen-diagnostik-und-therapie-isemik-insultun-iltihabi-sebebleri-diaqnostika-ve-mualicesi)

**Nəticə:** Mövcud metadata saxlanılıb. **Dil:** de. **Niyyət:** Peşəkar məlumat/xülasə. **Məzmun prioriteti:** P2.

| Sahə | Əvvəl | Sonra |
|---|---|---|
| SEO başlıq | Entzündliche Ursachen von Schlaganfällen | Entzündliche Ursachen von Schlaganfällen |
| Meta təsvir | Ischämischer Schlaganfall durch Vaskulitis und andere entzündliche Ursachen — Diagnostik und Therapie im Überblick (Der Nervenarzt 10/2024). | Ischämischer Schlaganfall durch Vaskulitis und andere entzündliche Ursachen — Diagnostik und Therapie im Überblick (Der Nervenarzt 10/2024). |
| Əsas açar söz | entzündliche Ursachen Schlaganfall | entzündliche Ursachen Schlaganfall |

Başlıq/təsvir uzunluğu: **40/140** simvol. Açar söz/ASCII: **entzündliche Ursachen Schlaganfall / entzundliche Ursachen Schlaganfall**.

**Məzmun qeydi:** 2024 alman dilli ixtisas mətninin orijinal müəllifi, mənbəsi və istifadə hüquqları aydınlaşdırılmalıdır. Uzun mətn yerli pasiyent məzmunundan auditoriya baxımından ayrılmalıdır.

**Quruluş inventarı:** 3010 söz; başlıqlar: {'h2': 7, 'h3': 1}; mətndə 2 şəkil, 2 boş/olmayan alt; 6 unikal keçid. Bu göstəricilər təkbaşına keyfiyyət balı deyil.

**Məzmun daxilində təklif olunan keçidlər:** [İnfarkt tək Ürəkdə olurmu?](https://kardio.az/blog/infarkt-tek-urekde-olurmu). Hədəflər mövcud CMS inventarına və cari kateqoriya marşrutuna əsaslanır; avtomatik əlavə edilməyib.

### 6573 — DOAK therapy  in Patients with Kidney Disease

[https://kardio.az/hekimler-ucun/doak-therapy-in-patients-with-kidney-disease](https://kardio.az/hekimler-ucun/doak-therapy-in-patients-with-kidney-disease)

**Nəticə:** CMS-də yenilənib və geri oxunub. **Dil:** en. **Niyyət:** Peşəkar məlumat/xülasə. **Məzmun prioriteti:** P1.

| Sahə | Əvvəl | Sonra |
|---|---|---|
| SEO başlıq | DOAC therapy in patients with kidney disease | DOACs in kidney disease: anticoagulation considerations |
| Meta təsvir | Anticoagulation in atrial fibrillation with chronic kidney disease — DOAC dosing across eGFR ranges, and where warfarin still has the edge. | A review of DOAC use in kidney disease, including renal clearance, dialysis and drug interactions in kidney transplant recipients. |
| Əsas açar söz | DOAC kidney disease | DOACs in kidney disease |

Başlıq/təsvir uzunluğu: **55/130** simvol. Açar söz/ASCII: **DOACs in kidney disease / DOACs in kidney disease**.

**Məzmun qeydi:** Metadata eGFR üzrə doza cədvəli vəd edirdi, mətn sadəcə xülasədir. Köhnə gələcək sınaq ifadələri tarixlənməli, dializ və transplantasiya üzrə tövsiyələr cari mənbə ilə yoxlanmalıdır.

**Quruluş inventarı:** 250 söz; başlıqlar: yoxdur; mətndə 3 şəkil, 3 boş/olmayan alt; 1 unikal keçid. Bu göstəricilər təkbaşına keyfiyyət balı deyil.

**Quruluş işi:** mövzunu izahlı H2 bölmələrinə ayırmaq; yalnız söz sayını artırmaq məqsəd deyil.

**Məzmun daxilində təklif olunan keçidlər:** [Chronic Kidney Disease and Risk Management: Standards of Care in Diabetes—2024](https://kardio.az/hekimler-ucun/chronic-kidney-disease-and-risk-management-standards-of-care-in-diabetes-2024); [Atrial Fibrillation Treatment](https://kardio.az/hekimler-ucun/atrial-fibrillation-treatment). Hədəflər mövcud CMS inventarına və cari kateqoriya marşrutuna əsaslanır; avtomatik əlavə edilməyib.

### 6521 — Aorta aneurysm

[https://kardio.az/hekimler-ucun/aorta-size](https://kardio.az/hekimler-ucun/aorta-size)

**Nəticə:** CMS-də yenilənib və geri oxunub. **Dil:** en. **Niyyət:** Peşəkar məlumat/xülasə. **Məzmun prioriteti:** P1.

| Sahə | Əvvəl | Sonra |
|---|---|---|
| SEO başlıq | Normal aorta size and aortic aneurysm thresholds | Aortic aneurysm and dissection: mechanisms and types |
| Meta təsvir | Normal aortic diameter by segment, what counts as an aneurysm, medial degeneration, and the size thresholds that trigger surveillance or repair. | An overview based on a 2014 review of aortic aneurysm and dissection, medial degeneration, and the Stanford and DeBakey classifications. |
| Əsas açar söz | aorta size | aortic aneurysm and dissection |

Başlıq/təsvir uzunluğu: **52/136** simvol. Açar söz/ASCII: **aortic aneurysm and dissection / aortic aneurysm and dissection**.

**Məzmun qeydi:** Metadata normal diametr və əməliyyat hədləri vəd edirdi, mətn əsasən mexanizm və təsnifatdır. 2014 mənbə arxiv kimi göstərilməli; normal ölçü və müdaxilə meyarları ayrıca cari mənbə tələb edir.

**Quruluş inventarı:** 445 söz; başlıqlar: {'h3': 2}; mətndə 2 şəkil, 2 boş/olmayan alt; 4 unikal keçid. Bu göstəricilər təkbaşına keyfiyyət balı deyil.

### 6517 — Mechanical Indications for Anticoagulation

[https://kardio.az/hekimler-ucun/mechanical-indications-for-anticoagulation](https://kardio.az/hekimler-ucun/mechanical-indications-for-anticoagulation)

**Nəticə:** Mövcud metadata saxlanılıb. **Dil:** en. **Niyyət:** Peşəkar məlumat/xülasə. **Məzmun prioriteti:** P1.

| Sahə | Əvvəl | Sonra |
|---|---|---|
| SEO başlıq | Anticoagulation after valve surgery: INR goals | Anticoagulation after valve surgery: INR goals |
| Meta təsvir | INR targets, aspirin and bridging by valve type — mechanical, bioprosthetic, repair and LVAD. Quick reference from the 2020 ACC/AHA valve guideline. | INR targets, aspirin and bridging by valve type — mechanical, bioprosthetic, repair and LVAD. Quick reference from the 2020 ACC/AHA valve guideline. |
| Əsas açar söz | mechanical valve anticoagulation | mechanical valve anticoagulation |

Başlıq/təsvir uzunluğu: **46/148** simvol. Açar söz/ASCII: **mechanical valve anticoagulation / mechanical valve anticoagulation**.

**Məzmun qeydi:** 2020 ACC/AHA əsaslı cədvəlin tarixi saxlanmalıdır. Mexaniki/bioprotez qapaq və LVAD üzrə INR və əlavə antitrombotik seçimlərinin bütün xəstələrə şamil edilməməsi həkim tərəfindən yoxlanmalıdır.

**Quruluş inventarı:** 306 söz; başlıqlar: {'h2': 2}; mətndə 1 şəkil, 0 boş/olmayan alt; 0 unikal keçid. Bu göstəricilər təkbaşına keyfiyyət balı deyil.

**Məzmun daxilində təklif olunan keçidlər:** [Atrial Fibrillation Treatment](https://kardio.az/hekimler-ucun/atrial-fibrillation-treatment). Hədəflər mövcud CMS inventarına və cari kateqoriya marşrutuna əsaslanır; avtomatik əlavə edilməyib.

### 6513 — Atrial Fibrillation Treatment

[https://kardio.az/hekimler-ucun/atrial-fibrillation-treatment](https://kardio.az/hekimler-ucun/atrial-fibrillation-treatment)

**Nəticə:** Mövcud metadata saxlanılıb. **Dil:** en. **Niyyət:** Peşəkar məlumat/xülasə. **Məzmun prioriteti:** P1.

| Sahə | Əvvəl | Sonra |
|---|---|---|
| SEO başlıq | Atrial fibrillation treatment: 2023 guideline review | Atrial fibrillation treatment: 2023 guideline review |
| Meta təsvir | AF staging, CHA2DS2-VASc and HAS-BLED, DOAC versus warfarin, rate versus rhythm control — a one-page review of the 2023 ACC/AHA/ACCP/HRS guideline. | AF staging, CHA2DS2-VASc and HAS-BLED, DOAC versus warfarin, rate versus rhythm control — a one-page review of the 2023 ACC/AHA/ACCP/HRS guideline. |
| Əsas açar söz | atrial fibrillation treatment | atrial fibrillation treatment |

Başlıq/təsvir uzunluğu: **52/147** simvol. Açar söz/ASCII: **atrial fibrillation treatment / atrial fibrillation treatment**.

**Məzmun qeydi:** Erkən ritm nəzarətinin faydası ilə ölümə təsirin olmaması ifadələri populyasiya və tədqiqatlara görə ayrılmalıdır. Son mərhələ böyrək xəstəliyində varfarinin həmişə seçilməsi mənası yoxlanmalıdır.

**Quruluş inventarı:** 379 söz; başlıqlar: {'h2': 3}; mətndə 1 şəkil, 0 boş/olmayan alt; 0 unikal keçid. Bu göstəricilər təkbaşına keyfiyyət balı deyil.

**Məzmun daxilində təklif olunan keçidlər:** [Neue ESC-Praxisleitlinien Vorhofflimmern: Was sich geändert hat](https://kardio.az/hekimler-ucun/neue-esc-praxisleitlinien-vorhofflimmern-was-sich-geandert-hat); [DOAK therapy  in Patients with Kidney Disease](https://kardio.az/hekimler-ucun/doak-therapy-in-patients-with-kidney-disease). Hədəflər mövcud CMS inventarına və cari kateqoriya marşrutuna əsaslanır; avtomatik əlavə edilməyib.

### 6495 — Ürəyimə Oksigen çatmır....

[https://kardio.az/blog/ureyime-oksigen-catmir](https://kardio.az/blog/ureyime-oksigen-catmir)

**Nəticə:** CMS-də yenilənib və geri oxunub. **Dil:** az. **Niyyət:** Məlumatlandırıcı. **Məzmun prioriteti:** P1.

| Sahə | Əvvəl | Sonra |
|---|---|---|
| SEO başlıq | Ürəyə oksigen çatmır: angina və işemiya | Ürəyə oksigen çatmır: səbəblər və müayinə |
| Meta təsvir | Ürəyə oksigen çatmaması (angina) nə üçün olur, əlamətləri və müalicəsi. Kardioloq Dr. Kənan Əhmədovdan. | Ürəyə oksigen çatmaması şikayəti, hipoksiya, tənəffüs problemləri və anemiya kimi mümkün səbəblər və müayinə barədə izah. |
| Əsas açar söz | ürəyə oksigen çatmır | ürəyə oksigen çatmır |

Başlıq/təsvir uzunluğu: **41/121** simvol. Açar söz/ASCII: **ürəyə oksigen çatmır / ureye oksigen catmir**.

**Məzmun qeydi:** Metadata angina ilə məhdud idi, mətn daha geniş hipoksiyanı əhatə edir. Antihipoksant və bitki vasitələrinin faydası iddiaları sübut və fərdi göstəriş tələb edir; təcili əlamətlər ayrılmalıdır.

**Quruluş inventarı:** 505 söz; başlıqlar: {'h2': 3}; mətndə 2 şəkil, 2 boş/olmayan alt; 0 unikal keçid. Bu göstəricilər təkbaşına keyfiyyət balı deyil.

**Məzmun daxilində təklif olunan keçidlər:** [Sinə (ürək) ağrısı: səbəbləri və təhlükə əlamətləri](https://kardio.az/blog/urek-sine-agrisi); [Nəfəsi dərindən ala bilmirəm - “Da Kosta sindromu”](https://kardio.az/blog/nefesi-derinden-ala-bilmirem-da-kosta-sindromu). Hədəflər mövcud CMS inventarına və cari kateqoriya marşrutuna əsaslanır; avtomatik əlavə edilməyib.

### 6480 — “Ürəyimə su yığılıb” - əslində bu nə deməkdir..

[https://kardio.az/blog/ureyime-su-yigilib-eslinde-bu-ne-demekdir](https://kardio.az/blog/ureyime-su-yigilib-eslinde-bu-ne-demekdir)

**Nəticə:** CMS-də yenilənib və geri oxunub. **Dil:** az. **Niyyət:** Məlumatlandırıcı. **Məzmun prioriteti:** P1.

| Sahə | Əvvəl | Sonra |
|---|---|---|
| SEO başlıq | «Ürəyimə su yığılıb» — bu nə deməkdir? | Ürək ətrafında maye: perikardial efüziya nədir? |
| Meta təsvir | Ürək ətrafında maye yığılması (perikardial maye) nə deməkdir, səbəbləri və müalicəsi — kardioloq izahı. | Ürək ətrafında maye yığılması, EXO-KQ ilə qiymətləndirmə, perikardial efüziya və müdaxilə haqqında kardioloqun izahı. |
| Əsas açar söz | ürəkdə su yığılması | ürək ətrafında maye |

Başlıq/təsvir uzunluğu: **47/117** simvol. Açar söz/ASCII: **ürək ətrafında maye / urek etrafinda maye**.

**Məzmun qeydi:** İynənin ürək boşluğuna yeridilməsi ifadəsi perikard boşluğu ilə dəqiqləşdirilməlidir. Drenaj tək maye həcmindən asılı deyil; səbəblər başlığının altında izahlı mətn çatışmır.

**Quruluş inventarı:** 551 söz; başlıqlar: {'h2': 4}; mətndə 1 şəkil, 1 boş/olmayan alt; 0 unikal keçid. Bu göstəricilər təkbaşına keyfiyyət balı deyil.

**Məzmun daxilində təklif olunan keçidlər:** [Exokardioqrafiya nədir? Ürəyin ultrasəs müayinəsi](https://kardio.az/blog/exokardioqrafiya); [Ürək çatışmazlığı: əlamətləri, mərhələləri və müalicəsi](https://kardio.az/xestelikler/urek-catismazligi). Hədəflər mövcud CMS inventarına və cari kateqoriya marşrutuna əsaslanır; avtomatik əlavə edilməyib.

### 6384 — Neue ESC-Praxisleitlinien Vorhofflimmern: Was sich geändert hat

[https://kardio.az/hekimler-ucun/neue-esc-praxisleitlinien-vorhofflimmern-was-sich-geandert-hat](https://kardio.az/hekimler-ucun/neue-esc-praxisleitlinien-vorhofflimmern-was-sich-geandert-hat)

**Nəticə:** Mövcud metadata saxlanılıb. **Dil:** de. **Niyyət:** Peşəkar məlumat/xülasə. **Məzmun prioriteti:** P2.

| Sahə | Əvvəl | Sonra |
|---|---|---|
| SEO başlıq | ESC-Leitlinien Vorhofflimmern 2024: was neu ist | ESC-Leitlinien Vorhofflimmern 2024: was neu ist |
| Meta təsvir | Die aktualisierten ESC-Praxisleitlinien zum Vorhofflimmern (2024): AF-CARE-Konzept, Antikoagulation, Frequenz- und Rhythmuskontrolle im Überblick. | Die aktualisierten ESC-Praxisleitlinien zum Vorhofflimmern (2024): AF-CARE-Konzept, Antikoagulation, Frequenz- und Rhythmuskontrolle im Überblick. |
| Əsas açar söz | ESC Leitlinien Vorhofflimmern | ESC Leitlinien Vorhofflimmern |

Başlıq/təsvir uzunluğu: **47/146** simvol. Açar söz/ASCII: **ESC Leitlinien Vorhofflimmern / ESC Leitlinien Vorhofflimmern**.

**Məzmun qeydi:** 2024 ESC yeniliklərinin alman dilli xülasəsi kimi tarixi və auditoriyası saxlanmalıdır. Orijinal mənbə və istifadə hüquqları, sonrakı düzəlişlərə ehtiyac yoxlanmalıdır.

**Quruluş inventarı:** 1122 söz; başlıqlar: {'h2': 6}; mətndə 1 şəkil, 1 boş/olmayan alt; 1 unikal keçid. Bu göstəricilər təkbaşına keyfiyyət balı deyil.

**Məzmun daxilində təklif olunan keçidlər:** [Atrial Fibrillation Treatment](https://kardio.az/hekimler-ucun/atrial-fibrillation-treatment). Hədəflər mövcud CMS inventarına və cari kateqoriya marşrutuna əsaslanır; avtomatik əlavə edilməyib.

### 6380 — Yüksək qan təzyiqi hansi hallarda yaranır?

[https://kardio.az/blog/yuksek-qan-tezyiqi-hansi-hallarda-yaranir](https://kardio.az/blog/yuksek-qan-tezyiqi-hansi-hallarda-yaranir)

**Nəticə:** Mövcud metadata saxlanılıb. **Dil:** az. **Niyyət:** Məlumatlandırıcı. **Məzmun prioriteti:** P1.

| Sahə | Əvvəl | Sonra |
|---|---|---|
| SEO başlıq | Yüksək qan təzyiqi hansı hallarda yaranır? | Yüksək qan təzyiqi hansı hallarda yaranır? |
| Meta təsvir | Yüksək qan təzyiqinin (hipertoniya) səbəbləri və risk faktorları — kardioloq Dr. Kənan Əhmədovdan izah. | Yüksək qan təzyiqinin (hipertoniya) səbəbləri və risk faktorları — kardioloq Dr. Kənan Əhmədovdan izah. |
| Əsas açar söz | yüksək qan təzyiqi səbəbləri | yüksək qan təzyiqi səbəbləri |

Başlıq/təsvir uzunluğu: **42/103** simvol. Açar söz/ASCII: **yüksək qan təzyiqi səbəbləri / yuksek qan tezyiqi sebebleri**.

**Məzmun qeydi:** Stress və panikanın ikincili hipertoniyanın əsas səbəbi kimi təqdimatı, sakitləşdirici ilə sürətli təzyiq salma ifadələri həkim yoxlaması tələb edir. 135/85 həddinin ölçmə şəraiti göstərilməlidir.

**Quruluş inventarı:** 439 söz; başlıqlar: {'h2': 4}; mətndə 0 şəkil, 0 boş/olmayan alt; 0 unikal keçid. Bu göstəricilər təkbaşına keyfiyyət balı deyil.

**Məzmun daxilində təklif olunan keçidlər:** [Hipertoniya xəstəliyi](https://kardio.az/xestelikler/hipertoniya-xesteliyi); [Qan təzyiqi norması: göstəricilər cədvəli](https://kardio.az/blog/qan-tezyiqi-normasi). Hədəflər mövcud CMS inventarına və cari kateqoriya marşrutuna əsaslanır; avtomatik əlavə edilməyib.

### 6182 — Hipertoniya xəstəliyi

[https://kardio.az/xestelikler/hipertoniya-xesteliyi](https://kardio.az/xestelikler/hipertoniya-xesteliyi)

**Nəticə:** Mövcud metadata saxlanılıb. **Dil:** az. **Niyyət:** Məlumatlandırıcı. **Məzmun prioriteti:** P1.

| Sahə | Əvvəl | Sonra |
|---|---|---|
| SEO başlıq | Hipertoniya (yüksək qan təzyiqi): əlamətlər və müalicə | Hipertoniya (yüksək qan təzyiqi): əlamətlər və müalicə |
| Meta təsvir | Hipertoniya (yüksək qan təzyiqi) nədir, əlamətləri, təhlükələri və müalicəsi — kardioloq Dr. Kənan Əhmədovdan. | Hipertoniya (yüksək qan təzyiqi) nədir, əlamətləri, təhlükələri və müalicəsi — kardioloq Dr. Kənan Əhmədovdan. |
| Əsas açar söz | hipertoniya | hipertoniya |

Başlıq/təsvir uzunluğu: **54/110** simvol. Açar söz/ASCII: **hipertoniya / hipertoniya**.

**Məzmun qeydi:** 135/90 və 140/90 hədləri eyni mətndə kontekstsizdir; digər təzyiq yazıları ilə uyğunlaşdırılmalıdır. Ev/klinik ölçmə, diaqnoz və müalicə hədəfi ayrılmalı, təlimat istinadı verilməlidir.

**Quruluş inventarı:** 500 söz; başlıqlar: {'h3': 6}; mətndə 0 şəkil, 0 boş/olmayan alt; 0 unikal keçid. Bu göstəricilər təkbaşına keyfiyyət balı deyil.

**Məzmun daxilində təklif olunan keçidlər:** [Qan təzyiqi norması: göstəricilər cədvəli](https://kardio.az/blog/qan-tezyiqi-normasi); [Yüksək Qan Təzyiqinin Dərmansız  idarə olunmasının 10 yolu](https://kardio.az/blog/yuksek-qan-tezyiqinin-dermansiz-idare-olunmasinin-10-yolu). Hədəflər mövcud CMS inventarına və cari kateqoriya marşrutuna əsaslanır; avtomatik əlavə edilməyib.

### 463 — Ürək işemik xəstəlikləri

[https://kardio.az/xestelikler/urek-isemik-xestelikleri](https://kardio.az/xestelikler/urek-isemik-xestelikleri)

**Nəticə:** Mövcud metadata saxlanılıb. **Dil:** az. **Niyyət:** Məlumatlandırıcı. **Məzmun prioriteti:** P1.

| Sahə | Əvvəl | Sonra |
|---|---|---|
| SEO başlıq | Ürəyin işemik xəstəliyi: əlamətlər və müalicə | Ürəyin işemik xəstəliyi: əlamətlər və müalicə |
| Meta təsvir | Ürəyin işemik (koronar) xəstəliyi nədir, əlamətləri, səbəbləri və müalicəsi — kardioloq Dr. Kənan Əhmədovdan. | Ürəyin işemik (koronar) xəstəliyi nədir, əlamətləri, səbəbləri və müalicəsi — kardioloq Dr. Kənan Əhmədovdan. |
| Əsas açar söz | ürək işemik xəstəliyi | ürək işemik xəstəliyi |

Başlıq/təsvir uzunluğu: **45/109** simvol. Açar söz/ASCII: **ürək işemik xəstəliyi / urek isemik xesteliyi**.

**Məzmun qeydi:** Təkrarlanan giriş yığcamlaşdırılmalı, angioplastikanın açıq əməliyyatla fərqi göstərilməli, təcili əlamətlər və ilkin mənbə əlavə edilməlidir.

**Quruluş inventarı:** 360 söz; başlıqlar: {'h3': 5}; mətndə 0 şəkil, 0 boş/olmayan alt; 0 unikal keçid. Bu göstəricilər təkbaşına keyfiyyət balı deyil.

**Məzmun daxilində təklif olunan keçidlər:** [Sinə (ürək) ağrısı: səbəbləri və təhlükə əlamətləri](https://kardio.az/blog/urek-sine-agrisi); [Ateroskleroz: səbəbləri, əlamətləri və müalicəsi](https://kardio.az/xestelikler/ateroskleroz). Hədəflər mövcud CMS inventarına və cari kateqoriya marşrutuna əsaslanır; avtomatik əlavə edilməyib.

