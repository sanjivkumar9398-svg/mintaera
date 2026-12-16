import type { Metadata } from "next";
import { site } from "@/content/site";

/**
 * SEO helpers. SITE_URL can be overridden with NEXT_PUBLIC_SITE_URL in Vercel.
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.mintaera.com").replace(/\/$/, "");
export const BRAND = "Mintaera Consulting LLP";
export const SHORT = "Mintaera Consulting";
export const OG_IMAGE = "/og-image.png";

export const abs = (path = "/") => SITE_URL + (path.startsWith("/") ? path : `/${path}`);

/** Keywords used across the whole site (from the previous mintaera.com). */
export const baseKeywords = [
  "Mintaera",
  "Mintaera Consulting",
  "AI consulting Jaipur",
  "sales strategy consultant",
  "business development consultant India",
  "IT consulting Jaipur",
  "B2B marketing consultancy",
  "revenue growth consultant",
];

/** Keep meta descriptions within the ~160 characters Google shows. */
export function clampDesc(d: string, max = 158) {
  if (d.length <= max) return d;
  return d.slice(0, max - 1).replace(/[\s,;:.-]+\S*$/, "") + "…";
}

type MetaInput = {
  title: string; // page-specific title (the template adds " | Mintaera")
  description: string;
  path: string; // e.g. "/services/"
  keywords?: string[];
  type?: "website" | "article";
  image?: string;
  absoluteTitle?: boolean; // use the title as-is, without the brand suffix
  publishedTime?: string;
  noindex?: boolean;
};

/** Full metadata for a page: title, description, keywords, canonical, Open Graph, Twitter, robots. */
export function pageMeta(m: MetaInput): Metadata {
  const url = abs(m.path);
  const image = m.image || OG_IMAGE;
  const fullTitle = m.absoluteTitle ? m.title : `${m.title} | ${SHORT}`;
  const description = clampDesc(m.description);
  return {
    title: m.absoluteTitle ? { absolute: m.title } : m.title,
    description,
    keywords: [...(m.keywords ?? []), ...baseKeywords],
    alternates: { canonical: url },
    openGraph: {
      type: m.type ?? "website",
      url,
      siteName: BRAND,
      title: fullTitle,
      description,
      locale: "en_IN",
      images: [{ url: image, width: 1200, height: 630, alt: fullTitle }],
      ...(m.publishedTime ? { publishedTime: m.publishedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
            title: fullTitle,
      description,
      images: [image],
    },
    robots: m.noindex ? { index: false, follow: true } : undefined,
  };
}

/* ---------------- Structured data (JSON-LD) ---------------- */

export const ORG_ID = `${SITE_URL}/#organization`;

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "ProfessionalService"],
    "@id": ORG_ID,
    name: BRAND,
    alternateName: ["Mintaera", "Mintaera Consulting"],
    url: SITE_URL,
    logo: abs("/android-chrome-512x512.png"),
    image: abs(OG_IMAGE),
    email: site.email,
    telephone: site.phone,
    description:
      "Mintaera Consulting LLP is a Jaipur consultancy offering AI consulting, sales strategy, business development, IT consulting and B2B marketing for growing businesses.",
    slogan: "Business Growth. Sales Strategy. Revenue Acceleration.",
    address: {
      "@type": "PostalAddress",
      streetAddress: "115/116 Ajmer Road, Parshvanth Colony",
      addressLocality: "Jaipur",
      addressRegion: "Rajasthan",
      postalCode: "302019",
      addressCountry: "IN",
    },
    areaServed: ["North America", "Europe", "Middle East", "APAC"],
    knowsAbout: ["Sales strategy", "Business development", "Lead generation", "Sales training", "Revenue operations", "CRM implementation", "AI consulting"],
    sameAs: [site.socials.linkedin, site.socials.instagram],
    contactPoint: [{ "@type": "ContactPoint", contactType: "sales", email: site.email, telephone: site.phone, availableLanguage: ["English", "Hindi"] }],
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: BRAND,
    inLanguage: "en",
    publisher: { "@id": ORG_ID },
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...items].map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: abs(it.path),
    })),
  };
}

export function faqSchema(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

export function serviceSchema(s: { name: string; description: string; path: string; category: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.name,
    serviceType: s.name,
    category: s.category,
    description: s.description,
    url: abs(s.path),
    provider: { "@id": ORG_ID },
    areaServed: { "@type": "Place", name: "Worldwide" },
  };
}
