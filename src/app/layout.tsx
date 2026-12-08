import type { Metadata } from "next";
import "./globals.css";
import "./home-games.css";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} — code a path, collect the stars`,
    template: `%s · ${SITE.name}`,
  },
  description: SITE.description,
  applicationName: SITE.name,
  authors: [{ name: SITE.author, url: SITE.url }],
  creator: SITE.author,
  keywords: [
    "kids coding",
    "block coding",
    "coding for kids Bangladesh",
    "GENZ CODERS",
    "Scratch alternative for beginners",
    "bKash coding club",
  ],
  robots: { index: true, follow: true },
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_BD",
    url: SITE.url,
    siteName: SITE.name,
    title: `${SITE.name} — coding club for ages 6–12`,
    description: SITE.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} — coding club for ages 6–12`,
    description: SITE.description,
  },
  themeColor: "#0F6E6A",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: SITE.name,
  description: SITE.description,
  url: SITE.url,
  email: SITE.email,
  founder: {
    "@type": "Person",
    name: SITE.author,
    jobTitle: SITE.role,
    email: SITE.email,
    telephone: `+${SITE.whatsappE164}`,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
