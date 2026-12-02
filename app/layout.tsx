import type { Metadata } from "next";
import Script from "next/script";
import { Plus_Jakarta_Sans, Outfit, Playfair_Display } from "next/font/google";
import { SeoJsonLd } from "@/components/SeoJsonLd";
import { SITE_URL } from "@/data/showroom";
import "./globals.css";

const GA_MEASUREMENT_ID =
  process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() || "G-69S3SFDFWY";
const GOOGLE_SITE_VERIFICATION =
  process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim() ||
  "NpOn9ha9fopLzC4XhLZQ4tBvSgP10gSwqMh50WHfCPE";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: "/",
  },
  ...(GOOGLE_SITE_VERIFICATION
    ? {
        verification: {
          google: GOOGLE_SITE_VERIFICATION,
        },
      }
    : {}),
  title: {
    default: "NJ Furniture | Handcrafted Custom Furniture, Readymade Mandirs & Turnkey Interiors",
    template: "%s | NJ Furniture",
  },
  description:
    "NJ Furniture builds memories at Shop No. 01, Opp. Vispute College, Podi, Sector 16, New Panvel East, Panvel, Navi Mumbai, Maharashtra 410206 — 100% handmade, customisable sofas, modular kitchens, wardrobes, and readymade pure timber Pooja Mandirs.",
  keywords: [
    "NJ Furniture",
    "NJ Furniture Panvel",
    "custom furniture Navi Mumbai",
    "handmade customisable sofa",
    "readymade wooden mandir",
    "teak wood pooja mandir",
    "sofa cum bed manufacturer",
    "modular kitchen interior design",
    "custom sliding wardrobe",
    "fluted TV unit decor",
    "turnkey home renovation",
    "custom furniture workshop New Panvel East",
  ],
  authors: [{ name: "NJ Furniture" }],
  creator: "NJ Furniture",
  publisher: "NJ Furniture",
  category: "Furniture & Interior Design",
  manifest: "/manifest.webmanifest",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: "/NL-logo.png",
    shortcut: "/NL-logo.png",
    apple: "/NL-logo.png",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: `${SITE_URL}/`,
    siteName: "NJ Furniture",
    title: "NJ Furniture | We Build Memories — Custom Furniture & Readymade Mandirs",
    description:
      "Handmade & customisable furniture tailored to your preference, turnkey home interior renovations, and readymade hand-carved pure timber Mandirs in New Panvel East, Navi Mumbai.",
    images: [
      {
        url: "/Hero-frames/ezgif-frame-250.jpg",
        width: 1280,
        height: 720,
        alt: "NJ Furniture Readymade Hand-Carved Pure Timber Mandir",
      },
      {
        url: "/NL-logo.png",
        width: 800,
        height: 600,
        alt: "NJ Furniture Monogram Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "NJ Furniture | Handcrafted Custom Furniture & Readymade Mandirs",
    description:
      "We build memories. Handmade customisable sofas, kitchens, wardrobes & readymade teak wood Mandirs. Visit us at Sector 16, New Panvel East.",
    images: ["/Hero-frames/ezgif-frame-250.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${outfit.variable} ${playfairDisplay.variable} scroll-smooth`}
    >
      <body className="bg-surface text-on-surface font-sans antialiased min-h-screen relative selection:bg-amber-900 selection:text-stone-100">
        {GA_MEASUREMENT_ID ? (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
              strategy="beforeInteractive"
            />
            <Script id="google-analytics-ga4" strategy="beforeInteractive">
              {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_MEASUREMENT_ID}', { page_path: window.location.pathname });`}
            </Script>
          </>
        ) : null}
        <SeoJsonLd />
        {children}
      </body>
    </html>
  );
}
