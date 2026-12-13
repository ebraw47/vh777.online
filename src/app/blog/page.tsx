import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import DownloadButton from "@/components/DownloadButton";
import { BLOG_POSTS } from "@/content/blogs";
import { BRAND, SITE_URL } from "@/content/home";

export const metadata: Metadata = {
  title: `${BRAND} Blog – Download, Install, Login & Wallet Guides`,
  description: `SERP-matched ${BRAND} guides for APK download, Android install, registration, login, deposit and withdrawal on betaa-app.com.pk.`,
  alternates: { canonical: `${SITE_URL}/blog` },
  openGraph: {
    title: `${BRAND} Blog`,
    description: `Practical BetAA Game guides for the betaa queries people search in Pakistan.`,
    url: `${SITE_URL}/blog`,
  },
};

export default function BlogIndexPage() {
  return (
    <div className="container mx-auto px-4 py-16 md:px-8 md:py-20">
      <div className="mx-auto max-w-3xl text-center">
        <p className="section-eyebrow">Guides</p>
        <h1 className="mt-4 font-display text-3xl font-bold md:text-5xl">
          {BRAND} Blog
        </h1>
        <p className="mt-4 text-base leading-relaxed text-gray-300 md:text-lg">
          Only BetAA Game topics that show up in search: APK download, install,
          register, login, deposit and withdrawal. No filler posts.
        </p>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {BLOG_POSTS.map((post) => (
          <article
            key={post.slug}
            className="panel-card overflow-hidden rounded-3xl"
          >
            <Link href={`/blog/${post.slug}`} className="block">
              <div className="relative aspect-[4/3] overflow-hidden bg-black/30">
                <Image
                  src={post.heroImage}
                  alt={post.heroAlt}
                  width={post.heroWidth}
                  height={post.heroHeight}
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div className="p-6">
                <time
                  dateTime={post.datePublished}
                  className="text-xs font-semibold uppercase tracking-wide text-accent"
                >
                  {post.datePublished}
                </time>
                <h2 className="mt-2 font-display text-xl font-bold text-white">
                  {post.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-gray-300">
                  {post.excerpt}
                </p>
                <span className="mt-4 inline-block text-sm font-semibold text-accent">
                  Read guide →
                </span>
              </div>
            </Link>
          </article>
        ))}
      </div>

      <div className="mt-12 flex justify-center">
        <DownloadButton label="Download BetAA APK" />
      </div>
    </div>
  );
}
