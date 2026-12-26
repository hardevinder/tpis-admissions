import type { Metadata, Viewport } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";

import "./globals.css";
import { env } from "@/config/env";
import { admissionSession, school } from "@/config/school";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { MobileActionBar } from "@/components/layout/MobileActionBar";
import { Analytics } from "@/components/analytics/Analytics";
import { jsonLdString, schoolJsonLd } from "@/lib/structured-data";

const display = Fraunces({
  subsets: ["latin"],
  variable: "--font-display-serif",
  display: "swap",
  axes: ["opsz"],
});

const body = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const session = admissionSession.label;
const defaultTitle = `Admissions Open ${session} | ${school.name}, Ramgarh & Vijaypur`;
const defaultDescription = `Admissions ${session} are open at ${school.name} (TPIS), a CBSE-affiliated, English-medium school with two branches, at Ramgarh and Vijaypur, District Samba (J&K). Enquire online for Pre-Nursery to Class 9.`;

export const metadata: Metadata = {
  metadataBase: new URL(env.siteUrl),
  title: {
    default: defaultTitle,
    template: `%s | ${school.name}`,
  },
  description: defaultDescription,
  applicationName: `${school.shortName} Admissions`,
  keywords: [
    `The Pathseekers International School admissions ${admissionSession.slug}`,
    `TPIS admissions ${admissionSession.slug}`,
    "school admissions in Ramgarh",
    "school admissions in Vijaypur",
    "school admissions in Samba",
    "CBSE school admissions in Samba",
    `nursery admissions ${admissionSession.slug}`,
    "school admission enquiry Jammu and Kashmir",
  ],
  authors: [{ name: school.name, url: school.urls.officialWebsite }],
  creator: school.name,
  publisher: school.name,
  category: "education",
  formatDetection: { telephone: false, email: false, address: false },
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: `${school.name} — Admissions`,
    title: `Admissions Open ${session} — ${school.name}`,
    description: `CBSE-affiliated, English-medium school with branches at Ramgarh and Vijaypur, District Samba (J&K). Enquire online for Pre-Nursery to Class 9 for the ${session} session.`,
  },
  twitter: {
    card: "summary_large_image",
    title: `Admissions Open ${session} — ${school.name}`,
    description: `Enquire online for Pre-Nursery to Class 9 at ${school.shortName}, with branches at Ramgarh and Vijaypur, District Samba (J&K).`,
  },
  robots: env.allowIndexing
    ? { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } }
    : { index: false, follow: false },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-32x32.png", type: "image/png", sizes: "32x32" },
      { url: "/favicon-16x16.png", type: "image/png", sizes: "16x16" },
    ],
    apple: "/apple-touch-icon.png",
  },
  verification: env.analytics.googleSiteVerification
    ? { google: env.analytics.googleSiteVerification }
    : undefined,
};

export const viewport: Viewport = {
  themeColor: "#0a1f44",
  width: "device-width",
  initialScale: 1,
  colorScheme: "light",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" className={`${display.variable} ${body.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only z-[60] rounded-full bg-navy-900 px-5 py-3 text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdString(schoolJsonLd()) }}
        />
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <MobileActionBar />
        <Analytics />
      </body>
    </html>
  );
}
