import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import { BRAND, HOME_META, SITE_URL } from "@/content/home";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-jakarta",
  preload: true,
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
  variable: "--font-space",
  preload: true,
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: "#f4f7f2",
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: HOME_META.title,
    template: `%s | ${BRAND}`,
  },
  description: HOME_META.description,
  keywords: [
    "vh777",
    "VH777",
    "VH777 Game",
    "VH777 APK",
    "VH777 download",
    "VH777 login",
    "VH777 register",
    "VH777 Pakistan",
    "vh777.online",
  ],
  authors: [{ name: "VH777 Guide" }],
  creator: BRAND,
  publisher: BRAND,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico?v=5", type: "image/x-icon", sizes: "any" },
      { url: "/favicon-32x32.png?v=5", type: "image/png", sizes: "32x32" },
      { url: "/icon-192.png?v=5", type: "image/png", sizes: "192x192" },
      { url: "/icon-512.png?v=5", type: "image/png", sizes: "512x512" },
    ],
    apple: [{ url: "/apple-touch-icon.png?v=5", sizes: "180x180", type: "image/png" }],
    shortcut: [{ url: "/favicon.ico?v=5", type: "image/x-icon" }],
  },
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    title: HOME_META.title,
    description: HOME_META.description,
    url: SITE_URL,
    siteName: BRAND,
    locale: "en_PK",
    type: "website",
    images: [
      {
        url: `${SITE_URL}/feature/og-image.webp`,
        width: 1200,
        height: 630,
        alt: "VH777 APK Download Pakistan 2026 on vh777.online",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_META.title,
    description: HOME_META.description,
    images: [
      {
        url: `${SITE_URL}/feature/twitter-card.webp`,
        width: 1200,
        height: 630,
        alt: "VH777 APK Download Pakistan promotional card",
      },
    ],
  },
  applicationName: BRAND,
  category: "Gaming",
  manifest: "/manifest.json",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${jakarta.variable} ${spaceGrotesk.variable}`} suppressHydrationWarning>
      <body
        className={`${jakarta.className} flex min-h-screen flex-col bg-primary text-ink antialiased`}
        suppressHydrationWarning
      >
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <div className="vh-atmosphere" aria-hidden="true" />
        <Header />
        <main id="main" className="relative z-10 flex-1 pb-20 md:pb-0">
          {children}
        </main>
        <Footer />
        <ScrollToTop />

        <Script
          id="organization-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: BRAND,
              url: SITE_URL,
              logo: `${SITE_URL}/assets/vh777-logo.webp`,
              description:
                "Independent VH777 guide for Pakistan covering APK download, register, login, EasyPaisa and JazzCash deposits, and PKR withdrawals.",
            }),
          }}
        />

        <Script
          id="app-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "SoftwareApplication",
              name: "VH777 Game",
              operatingSystem: "Android, iOS web app",
              applicationCategory: "GameApplication",
              offers: {
                "@type": "Offer",
                price: "0",
                priceCurrency: "PKR",
              },
              image: `${SITE_URL}/assets/vh777-logo.webp`,
              url: SITE_URL,
            }),
          }}
        />
      </body>
    </html>
  );
}
