import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import { siteConfig } from "@/site.config";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { FloatingWhatsApp } from "@/components/floating-whatsapp";
import { JsonLd } from "@/components/json-ld";
import "./globals.css";

const displayFont = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.company.siteUrl),
  title: {
    default: `${siteConfig.company.name} | AdBlue / DEF Manufacturing Plants`,
    template: `%s | ${siteConfig.company.name}`,
  },
  description:
    "AdBlue and DEF (Diesel Exhaust Fluid) manufacturing plant machinery, engineering, automation, and concept-to-commissioning setup by NSD Associates, Kerala, India.",
  alternates: {
    canonical: "/",
    languages: {
      en: "/",
      "x-default": "/",
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: siteConfig.company.name,
    title: `${siteConfig.company.name} | AdBlue / DEF Manufacturing Plants`,
    description:
      "Turnkey AdBlue / DEF plant machinery, engineering, automation, and consultancy from concept to commissioning.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.company.name,
    url: siteConfig.company.siteUrl,
    telephone: siteConfig.company.phoneE164,
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.company.address.locality,
      addressLocality: siteConfig.company.address.district,
      addressRegion: siteConfig.company.address.state,
      postalCode: siteConfig.company.address.pin,
      addressCountry: "IN",
    },
  };

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: siteConfig.company.name,
    url: siteConfig.company.siteUrl,
    telephone: siteConfig.company.phoneE164,
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.company.address.locality,
      addressLocality: siteConfig.company.address.district,
      addressRegion: siteConfig.company.address.state,
      postalCode: siteConfig.company.address.pin,
      addressCountry: "IN",
    },
    areaServed: siteConfig.internationalRegions.map((region) => region.name),
  };

  return (
    <html lang="en" dir="ltr" className={`${displayFont.variable} h-full`}>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <JsonLd data={organizationSchema} />
        <JsonLd data={localBusinessSchema} />
        <SiteHeader />
        <main className="flex-1 pb-20 sm:pb-0">{children}</main>
        <SiteFooter />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
