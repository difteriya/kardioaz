# Search Console — kardio.az

## Yoxlanmış vəziyyət — 2026-10-20

**Giriş işləyir.** Mövcud servis hesabı açarı ilə Google API-dən oxuma təsdiqləndi:
property **sc-domain:kardio.az**, icazə `siteFullUser`. Açar faylı mövcuddur; yenisini yaratmaq və ya sahibdən mütləq CSV istəmək lazım deyil.

2026-09-20–2026-10-17 üçün property aqreqatı: **294 klik, 16 132 göstərilmə, CTR 1,82%, orta mövqe 6,38**. Bu rəqəmlər bütün sorğuların cəmidir; açar söz xəritəsi ayrıca hazırlanmalıdır.

GSC sitemap siyahısında **7 köhnə giriş** var (Joomla com_jmap ünvanları və HTTP sitemap_index.xml). Cari [HTTPS sitemap](https://kardio.az/sitemap.xml) həmin siyahıda yoxdur. Onu təqdim etmək və köhnə girişləri nəzərdən keçirmək növbəti işdir; bu yoxlamada heç bir yazma əməliyyatı edilməyib.

Ətraflı sübut və prioritetlər: [PROJECT-STATUS.md](./PROJECT-STATUS.md).

## Mövcud server

Layihənin öz MCP serveri: `tools/gsc-mcp/index.mjs`, asılılıqları `tools/gsc-mcp/package.json`. Google-un googleapis kitabxanası və MCP SDK istifadə olunur.

| Alət | Funksiya |
|---|---|
| gsc_list_sites | Əlçatan property-lər və dəqiq siteUrl |
| gsc_search_analytics | Sorğu/səhifə üzrə klik, göstərilmə, CTR, orta mövqe |
| gsc_inspect_url | URL Inspection ilə indeks/kanonik məlumatı |
| gsc_list_sitemaps | Təqdim edilmiş sitemap-lar |
| gsc_submit_sitemap | Sitemap təqdimatı; yeganə yazma aləti |

`GSC_READONLY=1` yazma alətini gizlədir və oxuma scope-u seçir. URL Inspection aləti URL-ni indeksə təqdim etmir; serverdə ümumi “request indexing” aləti yoxdur.

## Codex və Claude bağlantısı fərqi

Repo `.mcp.json` Claude üçün mövcud konfiqurasiya nümunəsidir; onun mövcudluğu Codex sessiyasında MCP-nin qoşulduğunu sübut etmir. Bu baxışda Google API-yə birbaşa oxuma edildi. Codex-də serveri istifadə edərkən alətlərin sessiyada həqiqətən göründüyünü və gsc_list_sites nəticəsini yoxlayın; qurulmuş giriş işləyirsə hesab/açarı yenidən yaratmayın.

Server üçün:
- başlanğıc: Node ilə `tools/gsc-mcp/index.mjs`;
- `GOOGLE_APPLICATION_CREDENTIALS`: mövcud servis hesabı JSON faylı;
- `GSC_SITE_URL=sc-domain:kardio.az`;
- oxuma işləri üçün `GSC_READONLY=1`.

Açarın yeri: `C:\Users\User\.secrets\kardio-gsc.json`. Faylı və məzmununu layihəyə, hesabatlara və git-ə köçürməyin.

## Giriş itərsə bərpa

1. Əvvəlcə mövcud açar yolu, API-nin aktivliyi və property icazəsini yoxlayın.
2. Lazımdırsa Google Cloud-da Search Console API-ni aktiv edin və uyğun servis hesabına property girişini verin.
3. Yalnız açar itibsə/ləğv olunubsa yenisini yaradın; köhnə açarı təhlükəsiz ləğv edin.
4. Property tipini sayt siyahısından götürün: domain və URL-prefix formatları fərqlidir.
5. Yenidən list-sites və məhdud oxuma sorğusu ilə yoxlayın.

Tarixi Hostinger DNS təsdiq addımlarını təkrarlamayın: domenin cari DNS-i Cloudflare-dadır. Domen bu baxışda artıq əlçatan GSC property-si kimi təsdiqləndi.

## Növbəti istifadə

- Cari sitemap təqdimatını ayrıca icazəli əməliyyat kimi edin; robots-da sitemap olması təqdimatla eyni deyil.
- Query/page datasını uyğun dövr üçün çıxarın; cavab limitinə çatdıqda səhifələyin. Son günlərdəki data gecikməsini nəzərə alın.
- AZ/ASCII sorğularını 49 cari məqalə ilə uyğunlaşdırın, fürsətləri və məzmun boşluqlarını prioritetləşdirin.
- Əsas/yeni URL-ləri Inspection ilə nümunəvi yoxlayın; bütün səhifələrə indekslənmiş status verməyin.
- Kvotaları və API davranışını həcmli işdən əvvəl cari rəsmi sənədlərdən yoxlayın; bu faylda sabit kvota və qiymət vədi verilmir.
