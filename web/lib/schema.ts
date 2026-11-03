/**
 * JSON-LD schema builders (PROJECT-PLAN.md §5).
 * MedicalWebPage / Physician / MedicalOrganization / BreadcrumbList / FAQPage.
 * Physician.alternateName carries the ASCII-folded doctor name for AZ SEO.
 */
import { SITE, DOCTOR, CONTACT, PHOTOS } from "@/lib/site";
import type { Post, FaqItem } from "@/lib/content";

/**
 * Describe the physician with supported facts. Search terms are not entity
 * aliases, and structured data does not guarantee local rankings.
 */
const SERVED_CONDITIONS = [
  "Arterial hipertoniya",
  "Aritmiya",
  "Ürək çatışmazlığı",
  "Ateroskleroz",
  "Ürək qapaqlarının xəstəlikləri",
  "Koronar ürək xəstəliyi",
  "Yüksək xolesterol",
];

const SERVED_PROCEDURES = [
  "Kardioloq konsultasiyası",
  "Onlayn video konsultasiya",
  "Kardioloji check-up",
  "EKQ (elektrokardioqrafiya)",
  "Exokardioqrafiya",
  "Holter 24 saatlıq monitorinq",
  "Tredmil stress test",
  "İnvaziv kardiologiya",
];

export function physicianSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Physician",
    "@id": `${SITE.url}/#physician`,
    name: DOCTOR.name,
    alternateName: [DOCTOR.nameAscii],
    occupationalCategory: DOCTOR.title,
    medicalSpecialty: "https://schema.org/Cardiovascular",
    url: SITE.url,
    // A real photo of the physician is an E-E-A-T signal on a medical YMYL
    // site, and Google can surface it in the knowledge panel.
    image: `${SITE.url}${PHOTOS.hero.src}`,
    telephone: CONTACT.phone,
    email: CONTACT.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: CONTACT.addressStreet,
      addressLocality: CONTACT.addressLocality,
      addressRegion: "Bakı",
      postalCode: CONTACT.postalCode,
      addressCountry: CONTACT.addressCountry,
    },
    hasMap: CONTACT.mapsUrl,
    areaServed: [
      { "@type": "City", name: "Bakı" },
      { "@type": "Country", name: "Azərbaycan" },
    ],
    availableLanguage: ["az", "tr", "ru", "en"],
    knowsAbout: SERVED_CONDITIONS,
    availableService: SERVED_PROCEDURES.map((name) => ({
      "@type": "MedicalProcedure",
      name,
    })),
    hospitalAffiliation: {
      "@type": "Hospital",
      name: "Mərkəzi Klinika",
      url: "https://merkeziklinika.az/",
    },
    /**
     * Entity disambiguation, not vanity links. Google currently mixes this
     * doctor up with other people named Kənan Əhmədov (a dermatologist and a
     * urologist both rank for the name) and spreads him across four clinic
     * sites. sameAs tells it which profiles are the same person.
     * TODO: add the TikTok profile and the verified Google Business place URL
     * once the owner sends them — do not guess the handles.
     */
    sameAs: [
      "https://www.instagram.com/dr_kenanahmadov_kardioloq/",
      "https://merkeziklinika.az/doctors/dr-kenan-ehmedov-375",
    ],
    description: "Dr. Kənan Əhmədov — Bakıda invaziv kardioloq. Azərbaycan Tibb Universitetinin 2003-cü il məzunu, Mərkəzi Klinikada kardioloq.",
  };
}

/** Homepage identity, without implying a clinical review or inventing a date. */
export function homepageSchema(metadata: { title: string; description: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    "@id": `${SITE.url}/#webpage`,
    url: `${SITE.url}/`,
    name: metadata.title,
    description: metadata.description,
    inLanguage: "az",
    isPartOf: { "@id": `${SITE.url}/#website` },
    about: { "@id": `${SITE.url}/#physician` },
    mainEntity: { "@id": `${SITE.url}/#physician` },
    relatedLink: ["/haqqimda", "/xidmetler", "/kardioloji-check-up", "/elaqe"].map((path) => `${SITE.url}${path}`),
  };
}

/** Brand entity for the site itself — helps Google resolve `kardio.az`. */
export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE.url}/#website`,
    name: SITE.name,
    alternateName: ["kardio.az", "Kardio.az kardioloq", "Sizin ürək həkiminiz"],
    url: SITE.url,
    inLanguage: "az",
    publisher: { "@id": `${SITE.url}/#physician` },
  };
}

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "MedicalOrganization",
    "@id": `${SITE.url}/#organization`,
    name: SITE.name,
    alternateName: "Kardio.az — kardioloq Dr. Kənan Əhmədov",
    url: SITE.url,
    logo: `${SITE.url}${PHOTOS.hero.src}`,
    image: `${SITE.url}${PHOTOS.hero.src}`,
    slogan: SITE.tagline,
    medicalSpecialty: "Cardiovascular",
    telephone: CONTACT.phone,
    email: CONTACT.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: CONTACT.addressStreet,
      addressLocality: CONTACT.addressLocality,
      addressRegion: "Bakı",
      postalCode: CONTACT.postalCode,
      addressCountry: CONTACT.addressCountry,
    },
    hasMap: CONTACT.mapsUrl,
    areaServed: [
      { "@type": "City", name: "Bakı" },
      { "@type": "Country", name: "Azərbaycan" },
    ],
    employee: { "@id": `${SITE.url}/#physician` },
  };
}

export function breadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${SITE.url}${item.url}`,
    })),
  };
}

export function faqSchema(faq: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

export function articleSchema(post: Post, categoryPath: string) {
  return {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    headline: post.title,
    description: post.seo.metaDescription,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt ?? post.publishedAt,
    inLanguage: "az",
    author: { "@type": "Physician", name: DOCTOR.name, alternateName: DOCTOR.nameAscii },
    publisher: { "@type": "MedicalOrganization", name: SITE.name },
    mainEntityOfPage: `${SITE.url}/${categoryPath}/${post.slug}`,
  };
}
