# Canlı saytın görünüş və şəkil auditi

21 oktyabr 2026. Audit yalnız oxuma rejimində aparılıb.

64 səhifənin HTML şəkil inventarı yoxlanıb: 367 img elementi və 84 unikal orijinal şəkil URL-i. Bütün 84 URL-in cavab başlıqları yoxlanıb; 81-i 200, üçü həm HEAD, həm də GET sorğusunda 404 qaytarıb.

## Təsdiqlənmiş qırılmış şəkillər

- `popeya-3-1024x575.jpeg` — [Popeye əlaməti](https://kardio.az/hekimler-ucun/amilaidoz-xestelerinde-yarana-bilecek-popeya-elameti).
- `Understanding_AFib_isqaha.avif` — [Soyuq içki və səyici aritmiya](https://kardio.az/blog/soyuq-icki-seyici-aritmiyaya-sebeb-ola-biler).
- `Cardiac-Amyloid-ACC-817x1024.jpeg` — [Cardiac amyloidosis key points](https://kardio.az/hekimler-ucun/cardiac-amyloidosis-key-points).

Hər üç istinad CMS-dəki mövcud şəkil URL-inə aiddir. Şəkil bərpa edilməli və ya uyğun mövcud şəkillə əvəz olunmalı, sonra statusu, MIME tipi və görünüşü yenidən yoxlanmalıdır. Bu, səhifənin özünün 404 olması demək deyil.

## Desktop və mobil görünüş

Ana səhifə 1920×1080 və 390×844 ölçülərdə, qan təzyiqi norması məqaləsi 390×844 ölçüdə yoxlanıb. Başlıq və əsas CTA ilk ekranda görünür, foto yüklənir. Nümunələrdə üfüqi daşma və kəsilmiş mətn müşahidə edilməyib. Məqalənin əsas mətni 18 px, H1 başlığı 36 px-dir.

Mobil menyu açılıb-bağlanır. Menyu düyməsi 32×26 px-dir; effektiv toxunma sahəsini 48 px rahatlıq hədəfinə böyütmək Low prioritetdir. Bu, WCAG AA xətası kimi təqdim edilmir: onun minimum hədəf tələbi başqa ölçüdür.

Canlı ana səhifə hələ “Sizin ürək həkiminiz” versiyasıdır. GitHub-dakı həkim adı ilə yenilənən versiya canlı kimi qiymətləndirilməyib.

## Alt və responsive şəkillər

Alt atributu olmayan img elementi yoxdur. 24 səhifədə 37 boş alt elementi var. Klinik diaqram, formula və informativ foto üçün təsviri alt lazımdır; dekorativ şəkillərdə boş alt düzgündür. Buna görə bütün 37 element avtomatik xəta sayılmır.

Yeddi raw img elementi srcset/sizes olmadan verilir; qalanların əksəriyyəti responsive Next Image variantlarıdır. Böyük, məzmun daşıyan şəkillərin responsive çatdırılması nəzərdən keçirilməlidir. width/height atributları olmayan fill şəkillər rezerv CSS konteynerində ola bilər; atributun yoxluğu ölçülmüş CLS problemi kimi təqdim edilmir.

Ümumi şəkil balı verilmir: URL mövcudluğu və HTML atributları bütün səhifələr üçün yoxlanıb, lakin bütün 84 şəklin semantik alt uyğunluğu və piksel məzmunu fərdi baxışdan keçməyib. CWV, real cihaz və tam kontrast/screen-reader sınağı bu alt auditdə ölçülməyib.

## Sübutlar

- `SUMMARY.json`
- `all-pages-image.csv`
- `all-original-image-status.json`
- `homepage-desktop.png`
- `homepage-mobile.png`
- `homepage-mobile-menu.png`
- `article-mobile.png`

Viewport override ilkin vəziyyətə qaytarılıb, müvəqqəti audit tabı bağlanıb. Sayt və CMS dəyişdirilməyib.
