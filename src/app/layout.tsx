import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/data/site";
import WhatsAppFloat from "@/components/layout/WhatsAppFloat";
import AnnouncementBar from "@/components/layout/AnnouncementBar";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "web design Puducherry",
    "web development Puducherry",
    "app development Puducherry",
    "digital marketing Puducherry",
    "graphic design Puducherry",
    "SaaS app development India",
    "Aarivu Studio",
  ],
  authors: [{ name: "Aarivu Studio" }],
  creator: "Aarivu Studio",
  publisher: "Aarivu Studio",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: siteConfig.title,
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.name,
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/aarivustudio-logo.png",
        width: 1200,
        height: 630,
        alt: "Aarivu Studio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    images: ["/aarivustudio-logo.png"],
  },
  icons: {
    icon: "/favicon.ico",
  },
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Aarivu Studio",
  image: `${siteConfig.url}/aarivustudio-logo.png`,
  url: siteConfig.url,
  telephone: siteConfig.phone,
  email: siteConfig.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "White Town 605001",
    addressLocality: "Puducherry",
    postalCode: "605001",
    addressCountry: "IN",
  },
  areaServed: ["Puducherry", "Chennai", "Tamil Nadu", "India"],
  sameAs: [],
  description: siteConfig.description,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning data-scroll-behavior="smooth">
      <body
        className={`${inter.className} min-h-screen bg-white text-zinc-950 antialiased`}
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-xl focus:bg-white focus:px-4 focus:py-2 focus:text-black focus:shadow-lg"
        >
          Skip to content
        </a>

        <div className="relative flex min-h-screen flex-col bg-white">
          <AnnouncementBar />
          <Header />

          <main
            id="main-content"
            className="flex-1 overflow-x-hidden"
          >
            {children}
          </main>

          <Footer />
          <WhatsAppFloat />
        </div>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
      </body>
    </html>
  );
}
