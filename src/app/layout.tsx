import type { Metadata, Viewport } from "next";
import { Outfit, Sora } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import WebVitalsTracker from "@/components/WebVitalsTracker";
import { BRAND, HOME_META, SITE_URL } from "@/content/home";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-outfit",
  preload: true,
});

const sora = Sora({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
  variable: "--font-sora",
  preload: true,
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: "#121214",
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
    "betaa",
    "BetAA",
    "BetAA Game",
    "BetAA Game APK",
    "BetAA Download",
    "BetAA Game Login",
    "BetAA Game Register",
    "BetAA Android",
    "BetAA Game Pakistan",
  ],
  authors: [{ name: "BetAA Game Guide" }],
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
      { url: "/favicon.ico?v=3", type: "image/x-icon", sizes: "any" },
      { url: "/favicon.png?v=3", type: "image/png", sizes: "32x32" },
      { url: "/icon-192.png?v=3", type: "image/png", sizes: "192x192" },
      { url: "/icon-512.png?v=3", type: "image/png", sizes: "512x512" },
    ],
    apple: [{ url: "/apple-touch-icon.png?v=3", sizes: "180x180", type: "image/png" }],
    shortcut: [{ url: "/favicon.ico?v=3", type: "image/x-icon" }],
  },
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    title: HOME_META.title,
    description: HOME_META.description,
    url: SITE_URL,
    siteName: BRAND,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: `${SITE_URL}/feature/og-image.webp`,
        width: 1024,
        height: 1024,
        alt: "BetAA Game APK download — official branding for betaa-app.com.pk",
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
        width: 1024,
        height: 1024,
        alt: "BetAA Game Android APK promotional card",
      },
    ],
  },
  applicationName: BRAND,
  category: "Gaming",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} ${sora.variable}`} suppressHydrationWarning>
      <head>
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black" />
        <link rel="icon" href="/favicon.ico?v=3" type="image/x-icon" sizes="any" />
        <link rel="icon" href="/favicon.png?v=3" type="image/png" sizes="32x32" />
        <link rel="icon" href="/icon-192.png?v=3" type="image/png" sizes="192x192" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png?v=3" sizes="180x180" />
      </head>
      <body
        className={`${outfit.className} flex min-h-screen flex-col bg-primary text-white antialiased`}
        suppressHydrationWarning
      >
        <div className="betaa-atmosphere" aria-hidden="true">
          <div className="betaa-atmosphere__base" />
          <div className="betaa-atmosphere__glow" />
          <div className="betaa-atmosphere__noise" />
        </div>

        <Header />
        <main className="relative z-10 flex-1 pb-20 md:pb-0">{children}</main>
        <Footer />
        <ScrollToTop />
        <WebVitalsTracker />

        <Script
          id="organization-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: BRAND,
              url: SITE_URL,
              logo: `${SITE_URL}/assets/betaa-game-hero-logo.webp`,
              description:
                "BetAA Game Android APK guide with verified screenshots, login and registration help, deposit and withdrawal walkthroughs, and install instructions for Pakistan.",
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
              name: BRAND,
              operatingSystem: "Android",
              applicationCategory: "GameApplication",
              offers: {
                "@type": "Offer",
                price: "0",
                priceCurrency: "PKR",
              },
              image: `${SITE_URL}/assets/betaa-game-hero-logo.webp`,
              url: SITE_URL,
            }),
          }}
        />
      </body>
    </html>
  );
}
