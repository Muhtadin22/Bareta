import type { Metadata } from "next";
import { Barlow_Condensed, Inter } from "next/font/google";
import type { ReactNode } from "react";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { SITE_INFO } from "@/lib/data";
import "./globals.css";

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-barlow-condensed",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const BASE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://barettamotoart.com";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: `${SITE_INFO.name} — Bengkel Spesialis & Custom Harley-Davidson Jakarta`,
    template: `%s | ${SITE_INFO.name}`,
  },
  description: SITE_INFO.description,
  keywords: [
    "Baretta Motoart",
    "Bareta Motor Art",
    "Baretta Motor Art",
    "Bareta Motoart",
    "bengkel Harley-Davidson Jakarta",
    "bengkel moge Bintaro",
    "custom Harley-Davidson Indonesia",
    "dyno tuning Harley-Davidson",
    "towing moge 24 jam Jakarta",
    "sparepart Harley-Davidson original",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: BASE_URL,
    siteName: SITE_INFO.name,
    title: `${SITE_INFO.name} — Bengkel Spesialis & Custom Harley-Davidson`,
    description: SITE_INFO.description,
    images: [
      {
        url: "/images/hero-workshop.jpg",
        width: 1280,
        height: 720,
        alt: "Workshop Baretta Motoart — Bengkel Spesialis Harley-Davidson",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_INFO.name} — Bengkel Spesialis & Custom Harley-Davidson`,
    description: SITE_INFO.description,
    images: ["/images/hero-workshop.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "AutoRepair",
  name: SITE_INFO.name,
  alternateName: ["Bareta Motor Art", "Baretta Motor Art", "Bareta Motoart"],
  url: BASE_URL,
  image: `${BASE_URL}/images/hero-workshop.jpg`,
  logo: `${BASE_URL}/images/logo.png`,
  description: SITE_INFO.description,
  telephone: SITE_INFO.phoneDisplay,
  email: SITE_INFO.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Jl. RC. Veteran No. 42, Bintaro, Pesanggrahan",
    addressLocality: "Jakarta Selatan",
    addressRegion: "DKI Jakarta",
    postalCode: "12330",
    addressCountry: "ID",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      opens: "08:00",
      closes: "18:00",
    },
  ],
  areaServed: "Jabodetabek & Indonesia",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="id"
      className={`font-loaded ${barlowCondensed.variable} ${inter.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-[var(--color-bg)] text-[var(--color-text)]">
        <script
          type="application/ld+json"
          // aman: objek statis dikendalikan kode sumber, bukan input user
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <MotionProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
