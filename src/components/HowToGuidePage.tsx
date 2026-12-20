import Image from "next/image";
import Link from "next/link";
import Script from "next/script";
import AffiliateNote from "@/components/AffiliateNote";
import DownloadButton from "@/components/DownloadButton";
import {
  BRAND,
  SITE_URL,
  getRelatedGuides,
  guideUrl,
  type HowToGuide,
} from "@/content/guides";

type HowToGuidePageProps = {
  guide: HowToGuide;
};

export default function HowToGuidePage({ guide }: HowToGuidePageProps) {
  const related = getRelatedGuides(guide.slug);
  const pageUrl = guideUrl(guide.path);

  const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: guide.h1,
    description: guide.description,
    datePublished: guide.datePublished,
    dateModified: guide.dateModified,
    image: [`${SITE_URL}${guide.heroImage}`],
    step: (guide.sections.find((section) => section.steps)?.steps ?? []).map(
      (text, index) => ({
        "@type": "HowToStep",
        position: index + 1,
        name: `Step ${index + 1}`,
        text,
      }),
    ),
  };

  const faqSchema =
    guide.faq.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: guide.faq.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: item.answer,
            },
          })),
        }
      : null;

  const webpageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: guide.h1,
    description: guide.description,
    url: pageUrl,
    isPartOf: {
      "@type": "WebSite",
      name: BRAND,
      url: SITE_URL,
    },
  };

  return (
    <>
      <Script
        id={`${guide.slug}-howto-schema`}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
      />
      {faqSchema && (
        <Script
          id={`${guide.slug}-faq-schema`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
      <Script
        id={`${guide.slug}-webpage-schema`}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webpageSchema) }}
      />

      <article className="mx-auto max-w-3xl px-4 py-8 md:px-8 md:py-14">
        <nav className="text-sm text-muted">
          <Link href="/" className="hover:text-accent">
            Home
          </Link>
          <span className="mx-2">/</span>
          <span className="text-ink">{guide.h1}</span>
        </nav>

        <header className="mt-5">
          <p className="section-eyebrow">{BRAND} how-to</p>
          <h1 className="mt-3 font-display text-[1.7rem] font-bold leading-tight text-ink md:text-4xl">
            {guide.h1}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-muted md:text-lg">
            {guide.intro}
          </p>
          <time
            dateTime={guide.dateModified}
            className="mt-3 block text-sm font-semibold text-accent"
          >
            Updated {guide.dateModified}
          </time>
        </header>

        <div className="mt-6 overflow-hidden rounded-3xl border border-line bg-white p-3">
          <Image
            src={guide.heroImage}
            alt={guide.heroAlt}
            width={guide.heroWidth}
            height={guide.heroHeight}
            className="mx-auto h-auto max-h-[420px] w-auto object-contain"
            priority
          />
        </div>

        <div className="mt-6">
          <DownloadButton label={guide.ctaLabel} className="w-full sm:w-auto" />
          <AffiliateNote className="mt-3" />
        </div>

        <div className="prose-blog mt-8 space-y-8">
          {guide.sections.map((section) => (
            <section key={section.heading}>
              <h2>{section.heading}</h2>
              {section.paragraphs?.map((paragraph) => (
                <p key={paragraph.slice(0, 48)} className="mt-3">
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

          {guide.faq.length > 0 && (
            <section>
              <h2>{BRAND} FAQ for this guide</h2>
              <div className="mt-4 space-y-4">
                {guide.faq.map((item) => (
                  <div key={item.question} className="rounded-2xl border border-line bg-white p-4">
                    <h3 className="font-display text-lg font-semibold text-ink">
                      {item.question}
                    </h3>
                    <p className="mt-2">{item.answer}</p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        <div className="mt-10 flex flex-col items-stretch gap-4 sm:flex-row sm:items-center">
          <DownloadButton label={guide.ctaLabel} />
          <Link
            href="/"
            className="text-sm font-semibold text-accent underline-offset-4 hover:underline"
          >
            Back to VH777 homepage →
          </Link>
        </div>

        {related.length > 0 && (
          <aside className="mt-12 border-t border-line pt-8">
            <h2 className="font-display text-2xl font-bold text-ink">
              Related {BRAND} how-to pages
            </h2>
            <ul className="mt-4 space-y-3">
              {related.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={item.path}
                    className="font-semibold text-accent hover:underline"
                  >
                    {item.h1}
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
