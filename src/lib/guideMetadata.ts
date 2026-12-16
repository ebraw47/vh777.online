import type { Metadata } from "next";
import { guideUrl, type HowToGuide } from "@/content/guides";
import { SITE_URL } from "@/content/home";

export function buildGuideMetadata(guide: HowToGuide): Metadata {
  const url = guideUrl(guide.path);

  return {
    title: guide.title,
    description: guide.description,
    keywords: guide.keywords,
    alternates: { canonical: url },
    openGraph: {
      title: guide.title,
      description: guide.description,
      url,
      type: "article",
      publishedTime: guide.datePublished,
      modifiedTime: guide.dateModified,
      images: [
        {
          url: `${SITE_URL}${guide.heroImage}`,
          width: guide.heroWidth,
          height: guide.heroHeight,
          alt: guide.heroAlt,
        },
      ],
    },
  };
}
