# Kardio.az AI axtarışına hazırlıq və lokal siqnallar

21 oktyabr 2026, Asia/Baku. Cari canlı crawl-dakı 64 kanonik URL qiymətləndirilib. Bu, ChatGPT, Google AI Overviews və ya Perplexity-də faktiki sitat/pay ölçümü deyil.

## Hazırlıq balı

**64,3/100 — ekspert redaksiya və texniki hazırlıq qiyməti.** Bu, Google balı və ya görünürlük zəmanəti deyil.

| Ölçü | Bal | Çəki | Müşahidə |
|---|---:|---:|---|
| Sitat gətirilə bilən məzmun | 47 | 25% | 27/49 məqalədə əsas mətn daxilində xarici istinad keçidi yoxdur; üç təcili klinik düzəliş qalır |
| Strukturun oxunaqlılığı | 70 | 20% | 12/49 məqalədə altbaşlıq yoxdur, beşində iki H1 var |
| Mətn və digər media | 60 | 15% | Fotolar və bəzi məqalə şəkilləri mövcuddur; şəkil olması onun tibbi izahı və ya mənbə keyfiyyətini təsdiqləmir |
| Müəlliflik və kimlik | 53 | 20% | Həkim və klinika kimliyi var; 21 xarici/qarışıq dilli məqalədə orijinal müəllif, redaktor və yoxlayan rolları dəqiqləşməlidir |
| Texniki əlçatanlıq | 95 | 20% | 64/64 açıq səhifədə ilkin HTML-də mətn var; robots ictimai hissəni bloklamır |

Söz sayı və ya müəyyən “optimal” paraqraf uzunluğu məcburi Google meyarı kimi tətbiq edilməyib. 64 URL üzrə inventar `all-pages-geo.csv` faylındadır.

## Robot qaydaları və HTML

Cari robots.txt-də ümumi `Allow: /` qaydası var. GPTBot, OAI-SearchBot, ClaudeBot və PerplexityBot üçün açıq ana səhifə və məqalə yolları robots baxımından icazəlidir. Şəxsi axınların bəzi yolları bloklanır; bu, normaldır. Real bot IP-lərinin WAF/CDN-dən keçməsi və server jurnallarındakı nəticələri yoxlanmayıb. User-agent adını imitasiya edən sorğu da həqiqi bot girişini təsdiqləməz.

OpenAI sənədlərinə görə **OAI-SearchBot axtarış**, **GPTBot isə model təlimi** üçündür; bunların icazələri ayrıdır. ChatGPT-User istifadəçi sorğusu ilə hərəkət edir. Təlim botunu açmaq ChatGPT axtarışında görünməyin şərti kimi təqdim edilməməlidir. [OpenAI crawler sənədi](https://developers.openai.com/api/docs/bots).

PerplexityBot axtarış nəticələri üçündür; rəsmi sənəddə onun foundation-model təlimi üçün istifadə olunmadığı bildirilir. [Perplexity crawler sənədi](https://docs.perplexity.ai/docs/resources/perplexity-crawlers).

SSR mətn əlçatanlığı yaxşıdır. Bununla belə, “bütün AI robotları JavaScript-i heç vaxt icra etmir” kimi ümumiləşdirmə edilməyib.

## llms.txt və lisenziya

`https://kardio.az/llms.txt` **404** qaytarır. Bu, Info səviyyəli, istəyə bağlı imkan kimi qeyd olunur; indekslənmə bloklayıcısı deyil. Saxlanmış HTML-də RSL üçün açıq lisenziya keçidi və ya xüsusi media tipi aşkarlanmadı; gizli/server konfiqurasiyası haqqında nəticə çıxarılmır.

Google AI Overviews/AI Mode üçün ayrıca AI mətn faylı və ya xüsusi schema tələbi qoymur. Əsas mətnin əlçatanlığı, düzgün strukturlaşdırılmış məlumat, daxili keçidlər və faydalı məzmun prioritetdir. [Google AI features](https://developers.google.com/search/docs/appearance/ai-features).

## Məzmunun əsas boşluqları

- Paketə nəfəsalma, kalium cədvəlində vahid və sinə ağrısı zamanı gözləmə meyarı ilə bağlı üç klinik P0 tapıntısı həll edilməlidir. Bunlar texniki indeks xətası deyil; həkim redaktəsi tələb edir.
- 27 məqalədə mətn daxilində xarici istinadın olmaması mənbələndirmə baxışı tələb edir. Link sayı təkbaşına doğruluq göstəricisi deyil.
- 18 ingilis/alman məqaləsinin `inLanguage=az` məlumatı uyğunsuzdur; üç qarışıq AZ/EN məqalədə bölmə dili və mənbə rolları nəzərdən keçirilməlidir.
- Məqalə müəllifi, tərcüməçi/redaktor və tibbi yoxlayan ayrılmalıdır. WordPress yenilənmə tarixini həkim təsdiqi kimi göstərmək olmaz.
- Mövcud FAQ mətnləri istifadəçiyə faydalı ola bilər. Google FAQ rich results 7 may 2026-dan dayandırılıb; köhnə healthcare istisnası əsasında xüsusi görünüş vədi verilməməlidir. [Google yenilikləri](https://developers.google.com/search/updates).

## Lokal kimlik

Fiziki qəbul Bakıda olan həkim praktikası və onlayn konsultasiya seçimi görünür. HTML və schema-da telefon/ünvan uyğunluğu müşahidə olunur: **Parlament prospekti 76, Bakı AZ1006**, **+994 10 382 29 99**. Map keçidi ünvan axtarışıdır; təsdiqlənmiş GBP place URL-i bu auditdə müəyyən edilməyib. Görünən sabit qəbul saatlarının aktual olması sahibdən təsdiqlənməlidir.

20 oktyabr tarixli homepage araşdırmasında Mərkəzi Klinikanın rəsmi həkim profili kimlik mənbəyi kimi yoxlanıb; Klinio fərdi profilində ixtisas məlumatının qarışması riski qeyd edilib. Bu, tarixli cache-dir, yeni SERP ölçümü deyil. Wikipedia, Reddit, YouTube və LinkedIn üzrə tam brend-mention inventarı aparılmayıb; onların mövcud olmadığı iddia edilmir. GBP rəyləri, Insights və geo-grid mövqeləri ölçülməyib.

## Prioritet addımlar

1. **High:** üç klinik P0 mətni həkimlə düzəltmək; sonra mənbələri və uyğun review qeydlərini göstərmək.
2. **High:** 6625-in köhnə URL-lərini yeni kanonik URL-ə daimi yönləndirmək; məzmunu və yeni URL-i geri çevirməmək.
3. **Medium:** ehtiyac olan məqalələrə ilkin mənbələr, aydın cavab hissələri və müəllif/redaktor rolları əlavə etmək.
4. **Medium:** xarici dilli məqalələrin dil və schema uyğunluğunu düzəltmək; olmayan tərcümələri hreflang ilə elan etməmək.
5. **Medium:** GBP kimliyi, ünvan/telefon/saatlar və səhv kataloq profilini sahibin iştirakı ilə dəqiqləşdirmək.

Google AI Overviews, ChatGPT Search, Perplexity və Bing Copilot üzrə ayrıca faktiki görünürlük balı **ölçülməyib**. Ümumi hazırlıq tapıntıları həmin sistemlərdə real sitat əldə edildiyini sübut etmir. Canlı sayt, CMS və sitemap dəyişdirilməyib.
