import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Script from "next/script";
import DownloadButton from "@/components/DownloadButton";
import {
  BLOG_POSTS,
  blogUrl,
  getAllBlogSlugs,
  getBlogBySlug,
} from "@/content/blogs";
import { BRAND, SITE_URL } from "@/content/home";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getAllBlogSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.description,
    keywords: post.keywords,
    alternates: { canonical: blogUrl(post.slug) },
    openGraph: {
      title: post.title,
      description: post.description,
      url: blogUrl(post.slug),
      type: "article",
      publishedTime: post.datePublished,
      modifiedTime: post.dateModified,
      images: [
        {
          url: `${SITE_URL}${post.heroImage}`,
          width: post.heroWidth,
          height: post.heroHeight,
          alt: post.heroAlt,
        },
      ],
    },
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) notFound();

  const related = BLOG_POSTS.filter((item) => item.slug !== post.slug).slice(0, 3);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    datePublished: post.datePublished,
    dateModified: post.dateModified,
    author: {
      "@type": "Organization",
      name: BRAND,
    },
    publisher: {
      "@type": "Organization",
      name: BRAND,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/assets/betaa-game-hero-logo.webp`,
      },
    },
    image: [`${SITE_URL}${post.heroImage}`],
    mainEntityOfPage: blogUrl(post.slug),
  };

  return (
    <>
      <Script
        id="article-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      <article className="container mx-auto max-w-3xl px-4 py-12 md:px-8 md:py-16">
        <nav className="text-sm text-gray-400">
          <Link href="/" className="hover:text-accent">
            Home
          </Link>
          <span className="mx-2">/</span>
          <Link href="/blog" className="hover:text-accent">
            Blog
          </Link>
          <span className="mx-2">/</span>
          <span className="text-gray-300">{post.title}</span>
        </nav>

        <header className="mt-6">
          <p className="section-eyebrow">{BRAND} guide</p>
          <h1 className="mt-4 font-display text-3xl font-bold leading-tight md:text-4xl">
            {post.title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-gray-300 md:text-lg">
            {post.excerpt}
          </p>
          <time
            dateTime={post.datePublished}
            className="mt-4 block text-sm font-semibold text-accent"
          >
            Updated {post.dateModified}
          </time>
        </header>

        <div className="mt-8 overflow-hidden rounded-3xl border border-accent/20 bg-black/20">
          <Image
            src={post.heroImage}
            alt={post.heroAlt}
            width={post.heroWidth}
            height={post.heroHeight}
            className="mx-auto h-auto max-h-[520px] w-auto object-contain"
            priority
          />
        </div>

        <div className="prose-blog mt-10 space-y-8">
          {post.sections.map((section) => (
            <section key={section.heading}>
              <h2>{section.heading}</h2>
              {section.paragraphs?.map((paragraph) => (
                <p key={paragraph.slice(0, 40)} className="mt-3">
                  {paragraph}
                </p>
              ))}
              {section.steps && (
                <ol className="mt-4 space-y-2">
                  {section.steps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              )}
              {section.bullets && (
                <ul className="mt-4 space-y-2">
                  {section.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
          <DownloadButton label="Download BetAA APK" />
          <Link
            href="/download"
            className="text-sm font-semibold text-accent underline-offset-4 hover:underline"
          >
            BetAA Game APK download page →
          </Link>
        </div>

        <aside className="mt-14 border-t border-white/10 pt-10">
          <h2 className="font-display text-2xl font-bold text-accent">
            Primary {BRAND} how-to pages
          </h2>
          <ul className="mt-5 space-y-3">
            <li>
              <Link href="/download" className="font-semibold text-white hover:text-accent">
                BetAA Game APK Download Pakistan 2026
              </Link>
            </li>
            <li>
              <Link href="/install" className="font-semibold text-white hover:text-accent">
                How to Install BetAA Game on Android
              </Link>
            </li>
            <li>
              <Link href="/register" className="font-semibold text-white hover:text-accent">
                BetAA Game Register – Create Account
              </Link>
            </li>
            <li>
              <Link href="/login" className="font-semibold text-white hover:text-accent">
                BetAA Game Login – Sign In Guide
              </Link>
            </li>
            <li>
              <Link href="/deposit" className="font-semibold text-white hover:text-accent">
                BetAA Game Deposit – Add Funds
              </Link>
            </li>
            <li>
              <Link href="/withdraw" className="font-semibold text-white hover:text-accent">
                BetAA Game Withdraw – Cash Out Guide
              </Link>
            </li>
          </ul>
        </aside>

        {related.length > 0 && (
          <aside className="mt-10 border-t border-white/10 pt-10">
            <h2 className="font-display text-2xl font-bold text-accent">
              Related BetAA blog posts
            </h2>
            <ul className="mt-5 space-y-3">
              {related.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={`/blog/${item.slug}`}
                    className="font-semibold text-white hover:text-accent"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </aside>
        )}
      </article>
    </>
  );
}
