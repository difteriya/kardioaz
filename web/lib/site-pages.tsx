import HomePage from "@/app/page";
import AboutPage from "@/app/haqqimda/page";
import ServicesPage from "@/app/xidmetler/page";
import CheckupPage from "@/app/kardioloji-check-up/page";
import ContactPage from "@/app/elaqe/page";
import { localizeTree, type Messages } from "@/lib/i18n-tree";
export const PAGE_TITLES: Record<string,string> = { "/": "Bakıda kardioloq — Dr. Kənan Əhmədov | ürək həkimi", "/haqqimda": "Kardioloq Dr. Kənan Əhmədov haqqında", "/xidmetler": "Kardioloji xidmətlər", "/kardioloji-check-up": "Kardioloji check-up", "/elaqe": "Kardioloq ilə əlaqə" };
export const PAGE_DESCRIPTIONS: Record<string,string> = {
  "/": "Bakıda ürək həkimi, invaziv kardioloq Dr. Kənan Əhmədov. Təhsil və iş təcrübəsi, EKQ, exokardioqrafiya, Holter və qəbul məlumatları. Mərkəzi Klinika.",
  "/haqqimda": "Azərbaycan Tibb Universitetinin 2003-cü il məzunu. Elmi-Tədqiqat Kardiologiya İnstitutunda internatura, intensiv terapiya və kardiologiya sahəsində iş təcrübəsi, Vyanada ixtisasartırma.",
  "/xidmetler": "Kardioloji xidmətlər: ürək diaqnostikası (EKQ, exokardioqrafiya, Holter, MRT), xəstəliklərin müalicəsi, invaziv kardiologiya (TAVİ, EVAR), onlayn konsultasiya və müayinələr.",
  "/kardioloji-check-up": "Kardioloji check-up: ürəyin kompleks müayinəsi (EKQ, exokardioqrafiya, təzyiq, lipid profili) və kardioloq şərhi. Ürək xəstəliklərini erkən aşkarlayın — Dr. Kənan Əhmədov.",
  "/elaqe": "Kardioloq Dr. Kənan Əhmədov ilə əlaqə — telefon, e-poçt və ünvan. Onlayn randevu üçün keçid.",
};
export async function sitePage(path: string, locale: string, messages: Messages, collect?: Set<string>) {
  const pages = { "/": HomePage, "/haqqimda": AboutPage, "/xidmetler": ServicesPage, "/kardioloji-check-up": CheckupPage, "/elaqe": ContactPage };
  const page = pages[path as keyof typeof pages]; if (!page) return null;
  return localizeTree(await page(), messages, locale, collect);
}
