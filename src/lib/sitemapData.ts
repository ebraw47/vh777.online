import { BLOG_POSTS } from "@/content/blogs";
import { HOW_TO_GUIDES } from "@/content/guides";

export const SITE_URL = "https://betaa-app.com.pk";
export const LAST_MODIFIED = "2026-12-16";

export const SITEMAP_XML_HEADERS = {
  "Content-Type": "application/xml; charset=utf-8",
  "Cache-Control": "public, max-age=3600, s-maxage=86400",
} as const;

export type SitemapImage = {
  path: string;
  title: string;
  caption: string;
};

export type SitemapPage = {
  path: string;
  lastModified: string;
  changeFrequency: "daily" | "weekly" | "monthly" | "yearly";
  priority: number;
  images?: SitemapImage[];
};

const HOME_IMAGES: SitemapImage[] = [
  {
    path: "/assets/betaa-game-hero-logo.webp",
    title: "BetAA Game hero logo",
    caption: "BetAA Game official logo for betaa-app.com.pk",
  },
  {
    path: "/assets/betaa-game-header-logo.webp",
    title: "BetAA Game header logo",
    caption: "BetAA Game transparent header logo used in site navigation",
  },
  {
    path: "/assets/betaa-game-home-lobby.webp",
    title: "BetAA Game lobby",
    caption: "BetAA Game home lobby with Hot, Slot, Fishing and Cards categories",
  },
  {
    path: "/assets/betaa-game-login.webp",
    title: "BetAA Game login page",
    caption: "BetAA Game Android login screen",
  },
  {
    path: "/assets/betaa-game-register.webp",
    title: "BetAA Game registration page",
    caption: "BetAA Game Android registration screen",
  },
  {
    path: "/assets/betaa-game-online-deposit.webp",
    title: "BetAA Game online deposit",
    caption: "BetAA Game online deposit funding options screen",
  },
  {
    path: "/assets/betaa-game-crypto-deposit.webp",
    title: "BetAA Game crypto deposit",
    caption: "BetAA Game crypto-style deposit channel screen",
  },
  {
    path: "/assets/betaa-game-request-withdrawal.webp",
    title: "BetAA Game withdrawal request",
    caption: "BetAA Game request withdrawal screen",
  },
  {
    path: "/assets/betaa-game-free-draw-bonus.webp",
    title: "BetAA Game free draw bonus",
    caption: "BetAA Game free draw bonus promotional screen",
  },
  {
    path: "/assets/betaa-game-premium-payment-service.webp",
    title: "BetAA Game premium payment service",
    caption: "BetAA Game NO Wallet premium payment exclusive rewards promo",
  },
  {
    path: "/feature/og-image.webp",
    title: "BetAA Game Open Graph image",
    caption: "BetAA Game social share image for betaa-app.com.pk",
  },
];

export const SITEMAP_PAGES: SitemapPage[] = [
  {
    path: "/",
    lastModified: LAST_MODIFIED,
    changeFrequency: "daily",
    priority: 1,
    images: HOME_IMAGES,
  },
  ...HOW_TO_GUIDES.map((guide) => ({
    path: guide.path,
    lastModified: guide.dateModified,
    changeFrequency: "weekly" as const,
    priority: guide.slug === "download" ? 0.95 : 0.9,
    images: [
      {
        path: guide.heroImage,
        title: guide.h1,
        caption: guide.heroAlt,
      },
    ],
  })),
  {
    path: "/blog",
    lastModified: LAST_MODIFIED,
    changeFrequency: "weekly",
    priority: 0.8,
  },
  ...BLOG_POSTS.map((post) => ({
    path: `/blog/${post.slug}`,
    lastModified: post.dateModified,
    changeFrequency: "weekly" as const,
    priority: 0.65,
    images: [
      {
        path: post.heroImage,
        title: post.title,
        caption: post.heroAlt,
      },
    ],
  })),
  {
    path: "/privacy",
    lastModified: LAST_MODIFIED,
    changeFrequency: "yearly",
    priority: 0.4,
  },
  {
    path: "/disclaimer",
    lastModified: LAST_MODIFIED,
    changeFrequency: "yearly",
    priority: 0.4,
  },
];

export function absoluteUrl(path: string) {
  return `${SITE_URL}${path === "/" ? "" : path}`;
}

export function escapeXml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

export function buildPageSitemapXml() {
  const urls = SITEMAP_PAGES.map(
    (page) => `  <url>
    <loc>${escapeXml(absoluteUrl(page.path))}</loc>
    <lastmod>${page.lastModified}</lastmod>
    <changefreq>${page.changeFrequency}</changefreq>
    <priority>${page.priority.toFixed(1)}</priority>
  </url>`,
  ).join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;
}

export function buildImageSitemapXml() {
  const urls = SITEMAP_PAGES.filter((page) => (page.images?.length ?? 0) > 0)
    .map((page) => {
      const images = (page.images ?? [])
        .map(
          (image) => `    <image:image>
      <image:loc>${escapeXml(absoluteUrl(image.path))}</image:loc>
      <image:title>${escapeXml(image.title)}</image:title>
      <image:caption>${escapeXml(image.caption)}</image:caption>
    </image:image>`,
        )
        .join("\n");

      return `  <url>
    <loc>${escapeXml(absoluteUrl(page.path))}</loc>
${images}
  </url>`;
    })
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls}
</urlset>`;
}
