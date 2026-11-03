# Kardioqramma göndərişi — əlavə məxfilik mətni (qaralama)

Hüquqşünas baxışı tələb olunur. Bu mətn canlı onlayn konsultasiyanın sessiya ərzində fayl paylaşımından ayrı olan yeni göndəriş üçündür.

Ad, email, seçimli telefon və bir PDF/JPEG/PNG faylı həkimin baxışı üçün ayrıca, əvvəlcədən işarələnməmiş razılıqla qəbul edilir. Razılıq versiyası və qəbul vaxtı saxlanır. Məqsəd müraciətin qiymətləndirilməsi və göndərənlə əlaqədir; təcili yardım, diaqnoz və ya cavab müddəti zəmanəti deyil.

Fayl və həmin müraciətin əlaqə məlumatları şəxsi Supabase bucket/cədvəldə 7 gün saxlanır. Public URL və email əlavəsi verilmir. Giriş admin sessiyası ilə yoxlanır, müddət bitəndə dərhal bağlanır; planlaşdırılmış təmizləmə faylı və qeydi silir. Admin daha tez silə bilər. Emailə yalnız adminə giriş bildirişi gedir. Müraciət pasiyent kataloquna avtomatik əlavə edilmir.

Aktivləşməzdən əvvəl: məlumatlara məsul tərəfin rekvizitləri, Supabase və SMTP provayderləri/regionları, ehtiyat nüsxələr və onların silinmə qaydası, məxfi müvəqqəti faylların disk/OS siyasəti, hüquqlar üzrə əlaqə kanalı və hüquqi əsas baxışdan keçirilməlidir. 7 günlük tətbiq qaydası provayder backup-larından dərhal fiziki silinmə zəmanəti deyil.

Tətbiq mətni: `web/lib/legal.ts`, forma: `web/components/ecg-form.tsx`, razılıq versiyası `ecg-7-days-v1`.
