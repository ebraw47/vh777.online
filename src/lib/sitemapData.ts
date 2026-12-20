import { BLOG_POSTS } from "@/content/blogs";
import { HOW_TO_GUIDES } from "@/content/guides";
import { SITE_URL as HOME_SITE_URL } from "@/content/home";

export const SITE_URL = HOME_SITE_URL;
export const LAST_MODIFIED = "2026-12-20";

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
    path: "/assets/vh777-logo.webp",
    title: "VH777 hero logo",
    caption: "VH777 official logo for vh777.online",
  },
  {
    path: "/assets/vh777-header-logo.png",
    title: "VH777 header logo",
    caption: "VH777 wordmark used in the vh777.online site header",
  },
  {
    path: "/assets/VH777-game-menu.webp",
    title: "VH777 lobby",
    caption: "VH777 home lobby with Hot, Slot, Cards, Fishing and Sports",
  },
  {
    path: "/assets/VH777-game-login.webp",
    title: "VH777 login page",
    caption: "VH777 login screen",
  },
  {
    path: "/assets/VH777-game-register.webp",
    title: "VH777 registration page",
    caption: "VH777 registration screen",
  },
  {
    path: "/assets/VH777-game-deposit.webp",
    title: "VH777 deposit",
    caption: "VH777 deposit screen with EasyPaisa QR, JazzCash and PK wallet",
  },
  {
    path: "/assets/VH777-game-withdrawal.webp",
    title: "VH777 withdrawal",
    caption: "VH777 request withdrawal screen",
  },
  {
    path: "/feature/og-image.webp",
    title: "VH777 Open Graph image",
    caption: "VH777 social share image for vh777.online",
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
    priority: 0.7,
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
