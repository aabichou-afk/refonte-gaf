import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { brand } from "@/lib/content";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL(brand.url),
  title: {
    default: `${brand.name} · ${brand.tagline}`,
    template: `%s · ${brand.name}`,
  },
  description: brand.description,
  applicationName: brand.legalName,
  keywords: [
    "transport routier",
    "commissionnaire de transport",
    "messagerie",
    "caisse mobile",
    "semi-remorque",
    "formation transport",
    "capacité de transport",
    "FIMO",
    "FCO",
    "ADR",
    "titre pro exploitant",
    "Île-de-France",
    "Ris-Orangis",
    "GAF",
    "Groupe À Fret",
  ],
  authors: [{ name: brand.legalName }],
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: brand.url,
    siteName: brand.legalName,
    title: `${brand.name} · ${brand.tagline}`,
    description: brand.description,
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: `${brand.legalName} — ${brand.tagline}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${brand.name} · ${brand.tagline}`,
    description: brand.description,
    images: ["/og.jpg"],
  },
  alternates: { canonical: brand.url },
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
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className={montserrat.variable}>
      <body className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />

        {/* JSON-LD: Organization */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "MovingCompany",
              name: brand.legalName,
              alternateName: brand.name,
              url: brand.url,
              telephone: brand.phone,
              email: brand.email,
              address: {
                "@type": "PostalAddress",
                streetAddress: brand.address.line1,
                postalCode: brand.address.zip,
                addressLocality: brand.address.city,
                addressCountry: "FR",
              },
              areaServed: "France",
              description: brand.description,
              sameAs: [],
            }),
          }}
        />
      </body>
    </html>
  );
}
