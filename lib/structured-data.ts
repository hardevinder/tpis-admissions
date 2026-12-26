import { env } from "@/config/env";
import { faqs } from "@/config/content";
import { admissionSession, school } from "@/config/school";

export function absoluteUrl(path = "/"): string {
  return `${env.siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
}

export function schoolJsonLd() {
  const { contact } = school;
  const branches = school.branches.map((b) => ({
    "@type": "Place",
    name: `${school.name}, ${b.name}`,
    telephone: b.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: b.street,
      addressLocality: b.locality,
      addressRegion: school.region,
      ...(b.postalCode ? { postalCode: b.postalCode } : {}),
      addressCountry: school.country,
    },
  }));
  return {
    "@context": "https://schema.org",
    "@type": ["School", "EducationalOrganization"],
    "@id": `${school.urls.officialWebsite}#school`,
    name: school.name,
    alternateName: [...school.alternateNames],
    slogan: school.motto,
    url: school.urls.officialWebsite,
    logo: absoluteUrl("/images/brand/tpis-logo-512.png"),
    image: absoluteUrl("/opengraph-image"),
    telephone: contact.phone,
    email: contact.email,
    address: branches.map((b) => b.address),
    location: branches,
    areaServed: ["Ramgarh", "Vijaypur", "Samba", "Jammu and Kashmir"],
    founder: { "@type": "Person", name: school.leadership.chairman.name },
    sameAs: Object.values(school.social),
    hasCredential: {
      "@type": "EducationalOccupationalCredential",
      credentialCategory: `CBSE Affiliation No. ${school.affiliation.affiliationNumber}`,
      recognizedBy: { "@type": "Organization", name: school.affiliation.board },
    },
  };
}

export function admissionsPageJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${absoluteUrl("/")}#webpage`,
    url: absoluteUrl("/"),
    name: `Admissions ${admissionSession.label} | ${school.name}`,
    about: { "@id": `${school.urls.officialWebsite}#school` },
    inLanguage: "en-IN",
  };
}

export function faqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

/** Serialise JSON-LD safely for a <script> tag. */
export function jsonLdString(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
