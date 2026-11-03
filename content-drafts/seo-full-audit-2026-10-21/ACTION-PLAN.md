# Kardio.az SEO auditinin icra planı

21 oktyabr 2026. Bu sənəd təklif olunan iş sırasıdır; audit zamanı canlı dəyişiklik edilməyib.

| Sıra | Prioritet | İş | Əhatə | Tamamlanma meyarı |
|---|---|---|---|---|
| 1 | P0 klinik, dərhal həkim baxışı | Paketə nəfəsalma, kalium vahidi və sinə ağrısında gözləmə mətnlərini düzəltmək | 6680, 6688, 6797 | Həkim təsdiqli yeni mətn; mənbə/porsiya/təcili müraciət izahı; CMS geri oxuma və canlı body/metadata yoxlaması. “Təcili klinik” SEO penalty etiketi deyil. |
| 2 | High, ilk texniki düzəliş | Dəyişmiş məqalənin köhnə URL-lərini yeni ünvana bağlamaq | Köhnə ASCII `urayim-bezen-vurur-bezen-yox`, köhnə Azərbaycan hərfli variant → `ureyim-bezen-vurur-bezen-yox` | Hər iki köhnə URL bir addımla 301/308 → yeni 200; canonical yeni URL; sitemap yeni URL-i saxlayır; 29 legacy xəritənin hamısı 200 hədəfə çatır. |
| 3 | High, URL düzəlişindən sonra | Cari sitemap təqdimatı və GSC izləmə | `/sitemap.xml`, 7 köhnə giriş | Cari HTTPS sitemap GSC-də uğurla oxunur. Köhnə girişlərin silinməsi ayrıca qiymətləndirilir. Yeni URL-in indeks statusu və Google canonical yenidən yoxlanır; indeksə düşmə zəmanəti verilmir. |
| 4 | Medium | Qırılmış klinik şəkilləri bərpa/əvəz etmək | Popeye, soyuq içki/aritmiya, cardiac amyloidosis: 3 asset | Orijinal fayl GET 200 və düzgün image MIME; səhifədə görünür; uyğun alt və mövcud istifadə hüquqları nəzərdən keçirilib. |
| 5 | Medium | Məqalə başlıq iyerarxiyasını düzəltmək | 5 iki-H1 məqalə | Səhifə başlığı ilə body strukturu aydın; mənbə başlığı uyğun H2/H3, atribusiya saxlanılıb; canlı HTML read-back. |
| 6 | Medium | Mətn/schema dilini uyğunlaşdırmaq | 18 EN/DE, 3 qarışıq mətn | Düzgün əsas dil; qarışıq hissələrdə uyğun lang; mövcud URL-lər qorunur. Yeni dillər sessiyasında hreflang yalnız faktiki ekvivalent səhifələr üçün qurulur. |
| 7 | Medium | Müəllif və klinik review rolları | Xarici/qarışıq 21 məqalə, digər tibbi mətnlər | Orijinal müəllif/mənbə, redaktor/tərcüməçi və real həkim baxışı ayrı göstərilir; metadata modified tarixi saxta review tarixi kimi istifadə edilmir. |
| 8 | Medium | Həkimə yönəldilən mətn məsələlərini sıralamaq | CONTENT-DETAILS.csv | P0-dan sonra riskli/köhnəlmiş müalicə və təlimat iddiaları; H1–excerpt–description vədi eyniləşdirilir. İki yeni hipertoniya məqaləsinin ayrılmış niyyəti və qarşılıqlı keçidləri qorunur. |
| 9 | Medium | Kontekstual mənbə və daxili keçidlər | 27 xarici-keçidsiz, 24 body-keçidsiz məqalə | Maddi iddialara uyğun ilkin mənbə; oxucunun növbəti sualına uyğun daxili keçid. Sırf say artırmaq üçün keçid yığılmır. |
| 10 | Medium | Canlı entity/schema təmizliyi | Physician olan 3 səhifə və Organization əlaqələri | Person/practice/ContactPoint rolları uyğun, həqiqi alias-lar, etibarlı ID əlaqələri; görünən mətnlə eynilik. İstifadəçi tərəfindən təsdiqlənmiş rollout planı ilə deploy. |
| 11 | Medium | Düzgün sitemap lastmod | 15 əsas səhifə | Real əhəmiyyətli redaktə tarixi və ya lastmod-un buraxılması; təkcə sitemap generasiyası ilə yeni tarix yazılmır. |
| 12 | Medium, ölçmə | Real mobil performans baseline-ı almaq | Homepage, yüksək trafik məqaləsi, xidmət səhifəsi | Uğurlu Lighthouse/lab; varsa CrUX sahə data. LCP/INP/CLS ayrı və data pəncərəsi ilə verilir; TBT INP əvəzi adlandırılmır. |
| 13 | Medium, əlaqəli etibar işi | Haqqımda/əlaqə/check-up və hüquqi mətnlər | 15 core səhifə arasındakı uyğun URL-lər | Obyektiv təcrübə, kabinet/video fərqi, real qəbul imkanları, hüquqi layihənin təsdiqi; yeni sübutsuz üstünlük/reytinq yoxdur. |
| 14 | Low/sonra | Şəkil alt/responsive, menyu toxunma sahəsi, redirect hop-ları | IMAGE-DETAILS.csv və texniki nümunələr | İnformativ şəkilə təsviri alt; dekorativ boş alt saxlanılır; lazımi raw şəkillərdə responsive çatdırılma; rahat toxunma sahəsi; əlavə hop-ların azaldılması. |

## Ölçmə və qəbul

İlk növbədə texniki read-back ölçülür: HTTP/redirect/canonical/sitemap və canlı HTML. Google indeksinin yenilənməsi ayrıca gecikə bilər. Yeni məqalə URL-i üçün URL Inspection nəticəsi bir həftəlik yoxlama nöqtəsində yenilənməlidir; aktiv monitor/avtomatlaşdırma bu auditlə yaradılmayıb.

Organik nəticə baseline-ı 21 sentyabr–18 oktyabr 2026-dır: property 297 klik / 16 135 göstərilmə; homepage 17/814. Sonrakı tam 28 gün eyni parametrlə müqayisə edilməli, məqalə redaktələri, slug dəyişməsi və homepage deploy tarixi qeyd edilməlidir. Eyni dövrdə paralel məzmun və çoxdillilik işi olduğu üçün bütün dəyişməni tək SEO düzəlişinə aid etmək olmaz.

CMS redaktəsi, sitemap təqdimatı və tətbiq deploy-u audit nəticəsini oxumaqdan fərqli əməliyyatlardır. Mövcud açıq icazə və razılaşdırılmış iş əhatəsi nəzərə alınaraq növbəti icra mərhələsində konkret paket kimi aparılmalıdır.
