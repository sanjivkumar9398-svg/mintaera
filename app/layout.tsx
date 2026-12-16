import type { Metadata, Viewport } from "next";
import "@fontsource/poppins/300.css";
import "@fontsource/poppins/400.css";
import "@fontsource/poppins/500.css";
import "@fontsource/poppins/600.css";
import "@fontsource/montserrat/600.css";
import "@fontsource-variable/mona-sans/index.css";
import "@fontsource/montserrat/700.css";
import "./globals.css";
import Header from "@/components/Header";
import { Footer } from "@/components/SectionsBottom";
import BackToTop from "@/components/BackToTop";
import JsonLd from "@/components/JsonLd";
import { SITE_URL, OG_IMAGE, baseKeywords, organizationSchema, websiteSchema } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "AI Consulting, Sales & Business Development | Mintaera Consulting Jaipur",
    template: "%s | Mintaera Consulting",
  },
  description:
    "Mintaera Consulting LLP is a Jaipur consultancy offering AI consulting, sales strategy, business development, IT consulting and B2B marketing for growing businesses.",
  keywords: baseKeywords,
  applicationName: "Mintaera Consulting",
  authors: [{ name: "Mintaera Consulting LLP", url: SITE_URL }],
  creator: "Mintaera Consulting LLP",
  publisher: "Mintaera Consulting LLP",
  category: "business",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  alternates: { canonical: SITE_URL + "/" },
  openGraph: {
    type: "website",
    url: SITE_URL + "/",
    siteName: "Mintaera Consulting",
    locale: "en_IN",
    title: "Mintaera Consulting | Your business has potential. Let’s turn it into revenue.",
    description: "Sales strategy, business development, sales enablement and revenue operations for growing businesses. Jaipur, India.",
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "Mintaera Consulting" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mintaera Consulting | Your business has potential. Let’s turn it into revenue.",
    description: "Sales strategy, business development, sales enablement and revenue operations for growing businesses.",
    images: [OG_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  formatDetection: { telephone: false, address: false, email: false },
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION } : undefined,
  other: { "geo.region": "IN-RJ", "geo.placename": "Jaipur", "geo.position": "26.9124;75.7873", ICBM: "26.9124, 75.7873" },
};

export const viewport: Viewport = { themeColor: "#0B2420" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN">
      <head>
        {/* load the hero background early (it is a CSS background, so the browser would otherwise find it late) */}
        <link rel="preload" as="image" href="/img/hero-team.webp" type="image/webp" fetchPriority="high" />
      </head>
      <body>
        <JsonLd data={[organizationSchema(), websiteSchema()]} />
        <Header />
        <main>{children}</main>
        <Footer />
        <BackToTop />
      </body>
    </html>
  );
}
