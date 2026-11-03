# Ana səhifə, şəxsi EKQ göndərişi və EN/RU — lokal iş qeydi

Status: lokal dəyişikliklərdir; canlı deploy, SQL tətbiqi, CMS yazısı və xarici test emaili aparılmayıb.

## Sahibin qərarları

- Tibbi faylları saxlamamaq prinsipi yalnız canlı video konsultasiyaya aiddir. Yeni EKQ forması ayrıca axındır. Təklif edilən 7 günlük şəxsi saxlama və emaildə adminə giriş bildirişi əsas götürülüb.
- Tərcümə yalnız AZ məqalələr üçündür. Mövcud EN/DE orijinalları qorunur; AZ izahı olan xarici başlıqlar da konservativ olaraq tərcümə axınından çıxarılır.
- EN/RU məqalələr qaralama, həkim baxışı və ayrı yayım tələb edir. Avtomatik kütləvi yayım yoxdur.
- Sahib tərcümələri agentin hazırlamasını istəyib; ödənişli xidmət qoşulmayıb. Əsas sayt üçün 348 mətn cütü lokal hazırlanıb.

## Tətbiq

- Ana həkim fotosu səhifənin ən sonuna keçirilib. Hero-nun sağında EKQ forması, aşağıda native React risk kalkulyatoru var. İstifadəçinin `kardio-risk-kalkulyator.html` faylı dəyişdirilməyib.
- 1 fayl, 5 MB, PDF/JPEG/PNG. Məcburi ad/email/fayl, seçimli telefon, ayrıca razılıq. Stream ölçüsü, signature/MIME/uzantı, həqiqi şəkil decode-u, PDF parse/səhifə limiti və aktiv məzmun yoxlaması, ClamAV skanı, persistent atomik limitlər. Fayl parserləri antivirusu əvəz etmir.
- Şəxsi bucket, RLS və client rolları üçün restrictive storage policy. Public/signed fayl URL-si yoxdur. Admin route-u hər yükləmədə sessiyanı və 7 günlük müddəti yoxlayır, faylı attachment/no-store/nosniff ilə verir. Emaildə fayl, pasiyent adı və sağlamlıq məlumatı yoxdur.
- Admin: `/admin/ecg`, göndərən adı/əlaqə/müddət/email statusu, yükləmə və erkən silmə. SMTP xətası gizlədilmir; göndəriş paneldə qalır. Avtomatik email retry yoxdur; nəticəsi qeyri-müəyyən SMTP-ni kor-koranə təkrarlamırıq.
- Admin cookie-si artıq parol deyil: təsadüfi sessiya, serverdə hash, 8 saat, production Secure. Parol dəyişəndə sessiyalar etibarsız olur. Login origin və persistent limit yoxlayır. Miqrasiya tətbiqindən sonra köhnə cookie-lərlə yenidən giriş lazımdır. Bu, bütün təxirə salınmış booking/LiveKit problemlərini həll etmir.
- `/en` və `/ru`: ana səhifə, haqqında, xidmətlər, check-up, əlaqə. Header/footer/yeni alətlər tərcümə olunur. Randevu, hüquqi səhifələr və idarəetmə axını hazırda AZ qalır. Məqalələr təsdiqlənmiş tərcümə yoxdursa orijinal dildə açılır. `/de` legacy redirect-i saxlanır; EN legacy article linkləri orijinala müvəqqəti yönlənir.
- `/admin/translations`: sayt qaralamaları və yalnız AZ məqalələr, ayrı mətn/başlıq/xülasə/SEO sahələri, qaralama/saxla/yayımla/yayımdan çıxar. Tibbi baxış checkbox-u və cari mənbə hash-i olmadan yayım yoxdur. Mənbə dəyişəndə köhnə post tərcüməsi göstərilmir. WordPress orijinalları dəyişmir. Məqalələrin tam EN/RU tərcümə korpusu bu işdə hazırlanmayıb; yalnız idarəetmə və yayım mexanizmi hazırdır.
- Lokal sayt tərcümələri qaralama preview-sidir; həkim təsdiqi kimi təqdim edilmir. Təsdiqlənməyən dillər noindex qalır. Sitemap/hreflang yalnız cari təsdiqli versiyaları göstərir. Canonical, HTML lang, OpenGraph locale və localized schema ayrıdır.

## Tibbi model

[Framingham ilkin mənbəsi](https://www.framinghamheartstudy.org/fhs-for-researchers/fhs-risk-functions/cardiovascular-disease-10-year-risk/), D’Agostino 2008 lipid modeli: verilən əmsallar və formula uyğun gəlir. 30–74 yaş, əvvəlcədən CVD olmayan şəxslər. Ümumi CVD nəticəsi yalnız infarkt/insult deyil. Xolesterol mg/dL ilə hesablanır; mmol/L çevirməsi 38.67. [CDC/NHANES vahid mənbəsi](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2001/DataFiles/L13_2_B.htm) mg/dL→mmol/L üçün 0.02586 verir; tərsi təxminən 38.67-dir. Təzyiq mmHg. Xolesterol/təzyiq aralıqları klinik normal və ya modelin validasiya aralığı kimi təqdim edilmir; bunlar tətbiq limitləridir. Əvvəlki 0.1–99 clamp, 30%+ gizlətmə və təsdiqsiz rəngli risk/müalicə kateqoriyaları çıxarılıb. Azərbaycan üzrə kalibrasiya təsdiqlənməyib. Klinik UI həkim baxışını gözləyir.

## Aktivləşdirmədən əvvəl

1. Staging-də `web/supabase/migrations/0006_ecg_translations.sql` tətbiq edilsin; anon/authenticated ilə şəxsi cədvəl/bucket girişinin rəddi, admin sessiya/login limiti, upload/download/delete/expiry yoxlanılsın. Canlı SQL bu sessiyada tətbiq edilməyib.
2. Plesk-də ClamAV executable/yenilənən bazası, 5 MB-dan bir qədər böyük reverse-proxy body limiti və SMTP/DOCTOR_EMAIL konfiqurasiya edilsin. Scanner əlçatan olmayanda göndəriş rədd edilir. Aktivləşmə default bağlıdır.
3. Tətbiqdən asılı olmayan scheduler hər 5 dəqiqədən bir `POST /api/internal/ecg-cleanup` çağırsın; Authorization Bearer dəyəri `ECG_CLEANUP_SECRET` olmalıdır. Uğursuzluq monitorinqi və storage silinməsinin sınağı tələb olunur. Tətbiqdaxili cron yalnız əlavə köməkdir. Müddət bitəndə oxuma dərhal bağlanır, fiziki silinmə scheduler-in icrasından asılıdır.
4. `TRUST_PROXY_IP=true` yalnız proxy x-real-ip-ni özü yazıb client dəyərini sildikdə istifadə edilsin. Default shared bucket təhlükəsiz, lakin bütün ziyarətçilər üçün sərt ümumi limitdir.
5. Hüquqi əlavə `legal/ecg-submissions-draft.md` və runtime privacy hissəsi baxışdan keçirilsin; provayder/region/backup silinməsi təsdiqlənsin. 7 günlük app qaydası provayder backup-larından eyni anda silinmə zəmanəti deyil.
6. Yalnız razılaşdırılmış test ünvanı ilə SMTP handoff/inbox yoxlanılsın. Test ünvanı verilməyib, xarici məktub göndərilməyib.
7. Əsas sayt və AZ məqalə tərcümələri həkim baxışından keçirilsin. Dəyişən əsas mətnlərdən sonra `node web/scripts/build-site-catalog.mjs` ilə kataloq yenilənsin; çatışmayan tərcümələr testdə görünür.

## Yoxlamalar və məhdudiyyətlər

- TypeScript və dəyişən faylların lint-i keçdi. Production compile, TypeScript və 48 statik səhifə generasiyası sintetik məzmunla uğurludur. Əvvəl görünən istifadəsiz import xəbərdarlıqları təmizləndi.
- `node web/scripts/test-home-features.cjs`: risk limitləri/vahid ekvivalentliyi, əks-göstəriş, saxta/zədələnmiş/aktiv fayl rəddi, sintetik PDF/PNG decode və EN/RU kataloq tamlığı.
- Tam build sintetik məzmunla ayrıca `.next-features-check` qovluğunda keçirilib. Canlı CMS ilə build şəbəkə timeout-u ilə dayanıb; bu, məzmun mənbəyinin istehsal əlaqəsinin sınaqdan keçdiyi demək deyil.
- Chrome desktop/mobil preview: AZ/EN/RU üçün HTML dili, canonical/noindex, mobil üfüqi daşmanın olmaması, kalkulyatorun sintetik 55 yaş/213 TC/50 HDL/120 SBP nəticəsi və qorunan endpoint-lərin 401/503 cavabları keçdi; JS xətası görünmədi; screenshot-lar `.local/home-features-2026-10-21/` içindədir. Pasiyent məlumatı işlədilməyib.
- İlkin preview mövcud cron-u planlaşdırdı; proses dayandırıldı, mock rejimdə cron bloklandı. İlk qısa intervalda job icrası logda görünmədi; canlı bazanın dəyişməzliyi ayrıca yoxlanmayıb. Sonrakı preview üçün bazanın ünvanı da qəsdən işləməyən lokal ünvana dəyişdirildi. Real booking, otaq, email və pasiyent faylı yaradılmayıb.
- Başqa çatların CMS/Yoast işlərinə toxunulmayıb. Paylaşılan status sənədləri bu iş üçün dəyişdirilməyib. Git commit/push və deploy edilməyib.
