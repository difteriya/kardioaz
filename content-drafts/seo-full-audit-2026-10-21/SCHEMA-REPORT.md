# Canlı 64 səhifənin schema auditi

21 oktyabr 2026. Mənbə: cari canlı HTML snapshot; lokal tətbiqdəki hələ yayımlanmamış dəyişikliklər nəticəyə qarışdırılmayıb. Bu audit CMS/koda yazmır.

## Yoxlanan çıxış

64 kanonik səhifənin hamısında JSON-LD var, JSON parse və HTTPS context yoxlaması keçir. 121 əsas tipli node: 63 BreadcrumbList, 49 MedicalWebPage, 3 Physician, 3 FAQPage, 2 MedicalOrganization və 1 WebSite. Microdata `itemscope` və RDFa `typeof` aşkar edilmədi. 63 breadcrumb zəncirində ad, mövqe və URL var, son element kanonik ünvanla uyğundur. Ana səhifədə breadcrumb olmaması normaldır. Sintaksis yoxlaması bütün sahələrin semantik düzgünlüyü və Google rich result təsdiqi deyil.

## Konkret tapıntılar

| Prioritet | Əhatə | Problem və düzəliş |
|---|---:|---|
| Medium | 3 Physician səhifəsi: `/`, `/haqqimda`, `/elaqe` | Physician Schema.org-da Organization/LocalBusiness alt tipidir. `jobTitle` və `alumniOf` Person üçündür; `availableLanguage` Physician domain-i deyil. Person identity və provider node-larını ayırın; dil məlumatını ContactPoint-ə köçürün. |
| Medium | Eyni 3 səhifə | `alternateName` içində “Bakıda kardioloq”, “Urek hekimi” kimi ümumi açar sözlər şəxs adı kimi təqdim olunur. Yalnız həqiqi ad variantlarını saxlayın. |
| Medium | 2 MedicalOrganization node-u | `employee` mövcud qrafda Physician tipli `#physician` node-una işarə edir; property Person gözləyir. Həqiqi əlaqə saxlanacaqsa ayrıca Person node-una bağlayın. |
| Medium | 18 xarici dildə məqalə | İngilis/alman əsas mətnləri üçün `inLanguage=az` düzgün deyil. Əsl dili göstərin. Bu, bütün məqalələri tərcümə etmək və ya mövcud URL-ləri dəyişmək tələbi deyil. Qarışıq AZ/EN olan əlavə 3 məqalədə əsas dil və mənbə bölməsi aydınlaşdırılsın. |
| Medium | 21 ingilis/alman/qarışıq məqalə | Hamısında avtomatik eyni həkim author-u görünür. Orijinal müəllif, tərcüməçi/redaktor və həkim-review rollarını mətnlə tutuşdurun. Audit müəllif hüququnu və klinik təsdiqi vermir. |
| Medium opportunity | 49 məqalə | MedicalWebPage düzgün lüğət tipidir, amma Google Article/BlogPosting xüsusiyyətləri ilə eyni deyil. İstənərsə mövcud MedicalWebPage-ə bağlı truthful BlogPosting əlavə edin; bu indexing üçün məcburi tələb deyil. |
| Low opportunity | 49 məqalə | Structured page/article-də `image`/`primaryImageOfPage`, sabit `@id` yoxdur. Məqaləyə aid real şəkli və sabit ID-ləri əlavə edin. Author/publisher profil URL-ləri əlaqələri gücləndirər. Hər postun real authorship-i əvvəl yoxlanmalıdır. |
| Low | 49 məqalə | Date timestamp-ları ISO 8601 kimi parse olunur, amma timezone offset-i yoxdur. Düzgün CMS `date_gmt` və ya təsdiqlənən timezone ilə çıxarın. WordPress modified vaxtı tibbi review tarixi deyil. |
| Low | 5 entity node-u | `medicalSpecialty` bare `Cardiovascular` literalıdır. Daha dəqiq enum mapping üçün `https://schema.org/Cardiovascular` istifadə edin. |
| Info | 3 FAQPage | Suallar və cavablar görünən mətnlə uyğundur. Google FAQ rich result funksiyası **7 may 2026-dan göstərilmir**, sənədi iyunda silinib; köhnə 2023 “yalnız səhiyyə/dövlət” qaydası bu tarix üçün yetərli deyil. FAQPage schema.org lüğəti olaraq saxlanıla bilər, amma Google rich result və ya AI citation zəmanəti yoxdur. |

Domain/range uyğunsuzluqları məzmun anlaşılmasının dəqiqliyi üçündür; bunlar saytın indeksdən çıxarıldığını sübut etmir. Schema.org əlavə property-lərə açıq lüğətdir; burada gözlənilən tip/domain uyğunluğu rəsmi lüğətə əsasən qiymətləndirilib, JSON parsing failure kimi etiketlənməyib.

## Tövsiyə olunan nümunə

`recommended-homepage-graph.json` lokal tətbiqə avtomatik tətbiq edilməyən nümunədir. Həkimi Person, tibbi provider-i Physician kimi ayırır; real ad, ünvan, telefon və rəsmi profil URL-ni istifadə edir. Saat, koordinat, rəy/reytinq və həkim review tarixi uydurulmur. Məqalə author-u və yeni BlogPosting node-u məqalə üzrə müəlliflik yoxlanışından sonra qurulmalıdır.

## Bal və məhdudiyyət

Müşahidə olunan schema keyfiyyəti üzrə redaksiya balı **75/100**: parse/context 20/20; breadcrumb 25/25; vocabulary/entity fit 14/20; dil/müəllif semantikası 10/20; article enhancement imkanları 6/15. Bu Google balı deyil və indekslənmə ölçüsü deyil. Rich Results Test və Schema.org validator UI-si ilə avtomatik təsdiq aparılmayıb; bu audit cari HTML, struktur yoxlamaları və rəsmi lüğət müqayisəsidir.

## Mənbələr

- [Physician](https://schema.org/Physician), [jobTitle](https://schema.org/jobTitle), [alumniOf](https://schema.org/alumniOf), [availableLanguage](https://schema.org/availableLanguage), [employee](https://schema.org/employee), [Cardiovascular](https://schema.org/Cardiovascular).
- [MedicalWebPage](https://schema.org/MedicalWebPage), [Google Article structured data](https://developers.google.com/search/docs/appearance/structured-data/article).
- [Google Search sənəd yenilikləri](https://developers.google.com/search/updates): 8 may 2026 FAQ deprecation; iyun 2026 FAQ sənədinin silinməsi.

Tam URL siyahısı və hər səhifənin schema tapıntıları `all-pages-schema.csv` və `schema-findings.json` daxilindədir.
