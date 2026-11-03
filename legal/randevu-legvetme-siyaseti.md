# Randevu, ləğvetmə və vaxt dəyişmə siyasəti

> ⚠️ **LAYİHƏ — hüquqşünas təsdiqi tələb olunur.** Yürürlük tarixi: [DOLDURULMALI].

## 1. Randevunun yaradılması

- Həkim əvvəlcədən boş vaxtları (**30 dəqiqəlik slotlar**) açır.
- Pasiyent boş slotu seçir, ad/soyad, mobil nömrə və e-poçt təqdim edir, üç məcburi razılıq mətnini qəbul edir.
- Slot seçildikdə e-poçtunuza **təsdiq linki** göndərilir.
- Linkə keçib təsdiq etdikdən sonra randevu sizin adınıza **broniya** olunur.
- Təsdiq **~15 dəqiqə** ərzində edilməzsə, slot cleanup işi ilə azad edilir.
  Texniki qeyd: istehsalda scheduler-in etibarlı işləməsi yoxlanmalıdır.

## 2. Vaxtlar

- Bütün vaxtlar **Azərbaycan vaxtı (UTC+4)** ilə göstərilir.
- Bir slotda yalnız **bir konsultasiya** keçirilir.

## 3. Ləğvetmə

- **Pasiyent tərəfindən:** təsdiq e-poçtundakı **unikal ləğvetmə linki** ilə (link birdəfəlikdir).
- **Həkim tərəfindən:** zərurət olduqda həkim randevunu ləğv edə bilər; bu halda sizə e-poçt ilə
  məlumat verilir və mümkünsə alternativ vaxt təklif olunur.

## 4. Vaxtın dəyişdirilməsi (reschedule)

Mövcud randevunu ləğv edib başqa boş slota yenidən yazıla bilərsiniz. Ayrı vaxt dəyişmə
endpoint-i və ya tokeni hazır deyil. Yeni randevu mümkün boş vaxtların mövcudluğundan asılıdır.

## 5. Gecikmə və iştirakçının qoşulmaması (no-show)

- Konsultasiyaya vaxtında qoşulmağınız tövsiyə olunur.
- Pasiyent razılaşdırılmış vaxtda qoşulmazsa, randevu **baş tutmamış (no-show)** sayıla bilər.
- Texniki problem yaranarsa, [DOLDURULMALI: əlaqə kanalı] vasitəsilə əlaqə saxlayın.

## 6. Ödəniş

Hazırda randevu **ödənişsizdir**, buna görə ləğvetmə ilə bağlı geri-ödəniş şərtləri tətbiq
olunmur. Ödənişli model tətbiq olunarsa, ləğvetmə/geri-ödəniş şərtləri bura əlavə olunacaq.

## 7. Bildirişlər

Təsdiq, ləğvetmə və (varsa) xatırlatma bildirişləri **e-poçt** vasitəsilə göndərilir.

Əlaqə: [DOLDURULMALI: e-poçt, telefon].
