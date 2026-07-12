import type { Metadata } from "next";
import { Mukta, Spectral } from "next/font/google";
import Script from "next/script";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import JsonLd from "@/components/ui/JsonLd";
import { site } from "@/lib/site-config";
import "./globals.css";

const spectral = Spectral({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  style: ["normal", "italic"],
  variable: "--font-spectral",
  display: "swap",
});

const mukta = Mukta({
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-mukta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "E.F.A. Public School — CBSE School in Ramgarh, Kaimur, Bihar",
    template: "%s | E.F.A. Public School",
  },
  description:
    "E.F.A. Public School is a CBSE-affiliated, co-educational school in Ramgarh, Kaimur (Bhabua), Bihar — est. 2012. Strong academics, small caring classes, smart classrooms, sport and activities. Admissions open.",
  keywords: [
    "EFA Public School",
    "E.F.A. Public School",
    "CBSE school Kaimur",
    "school in Ramgarh Bihar",
    "best school Bhabua",
    "CBSE school Bihar",
    "school admission Kaimur",
  ],
  applicationName: site.name,
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: site.url,
    siteName: site.name,
    title: "E.F.A. Public School — CBSE School in Ramgarh, Kaimur, Bihar",
    description:
      "A CBSE-affiliated school in Ramgarh, Kaimur, Bihar — nurturing curious, confident and caring young people since 2012.",
    images: [
      { url: "/images/students-group.jpg", width: 2000, height: 1333, alt: "Students of E.F.A. Public School" },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "E.F.A. Public School — CBSE School in Ramgarh, Kaimur, Bihar",
    description:
      "A CBSE-affiliated school in Ramgarh, Kaimur, Bihar — nurturing curious, confident and caring young people since 2012.",
    images: ["/images/students-group.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  formatDetection: { telephone: true },
};

const schoolSchema = {
  "@context": "https://schema.org",
  "@type": "School",
  name: site.name,
  alternateName: site.shortName,
  slogan: site.tagline,
  url: site.url,
  logo: `${site.url}/images/efa-logo-square.jpg`,
  image: `${site.url}/images/campus-building.jpg`,
  foundingDate: site.foundedDate,
  telephone: site.phone.main,
  email: site.email.info,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.locality,
    addressRegion: site.address.region,
    postalCode: site.address.postalCode,
    addressCountry: site.address.country,
  },
  identifier: [
    { "@type": "PropertyValue", name: "CBSE Affiliation No.", value: site.affiliation.number },
    { "@type": "PropertyValue", name: "U-DISE", value: site.affiliation.udise },
  ],
} as const;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    // suppressHydrationWarning: the beforeInteractive script below adds `js-anim`
    // to <html> pre-hydration; React must not warn about or revert that class
    <html
      lang="en"
      className={`${spectral.variable} ${mukta.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* gate reveal animations on JS availability — no-JS visitors see everything */}
        <Script id="js-anim" strategy="beforeInteractive">
          {`document.documentElement.classList.add('js-anim')`}
        </Script>
      </head>
      <body className="min-h-svh flex flex-col">
        <JsonLd data={schoolSchema} />
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
