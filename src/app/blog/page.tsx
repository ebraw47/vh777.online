import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import AffiliateNote from "@/components/AffiliateNote";
import DownloadButton from "@/components/DownloadButton";
import { BLOG_POSTS } from "@/content/blogs";
import { BRAND, SITE_URL } from "@/content/home";

export const metadata: Metadata = {
  title: "VH777 Blog – Review, Safety and Bonus Guides",
  description:
    "VH777 articles for Pakistan search demand: VH777 Game review 2026, whether VH777 is real or fake, and the bonus and referral guide.",
  alternates: { canonical: `${SITE_URL}/blog` },
  openGraph: {
    title: "VH777 Blog",
    description:
      "VH777 review, safety and bonus guides for players searching vh777 in Pakistan.",
    url: `${SITE_URL}/blog`,
  },
};

export default function BlogIndexPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 md:px-8 md:py-14">
      <div className="mx-auto max-w-3xl text-center">
        <p className="section-eyebrow">Guides</p>
        <h1 className="mt-3 font-display text-3xl font-bold text-ink md:text-5xl">
          {BRAND} Blog
        </h1>
        <p className="mt-3 text-base leading-relaxed text-muted md:text-lg">
          Review, safety and bonus topics that show up in VH777 search. Download,
          login, deposit and withdrawal live on the dedicated how-to pages.
        </p>
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {BLOG_POSTS.map((post) => (
          <article key={post.slug} className="panel-card overflow-hidden rounded-3xl">
            <Link href={`/blog/${post.slug}`} className="block">
              <div className="relative aspect-[4/3] overflow-hidden bg-primary">
                <Image
                  src={post.heroImage}
                  alt={post.heroAlt}
                  width={post.heroWidth}
                  height={post.heroHeight}
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div className="p-5">
                <time
                  dateTime={post.datePublished}
                  className="text-xs font-semibold uppercase tracking-wide text-accent"
                >
                  {post.datePublished}
                </time>
                <h2 className="mt-2 font-display text-xl font-bold text-ink">
                  {post.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted">{post.excerpt}</p>
                <span className="mt-4 inline-block text-sm font-semibold text-accent">
                  Read guide →
                </span>
              </div>
            </Link>
          </article>
        ))}
      </div>

      <div className="mt-10 flex flex-col items-center gap-3">
        <DownloadButton label="Download VH777" />
        <AffiliateNote className="text-center" />
      </div>
    </div>
  );
}
