import Image from "next/image";
import Link from "next/link";
import Script from "next/script";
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

      <article className="container mx-auto max-w-3xl px-4 py-12 md:px-8 md:py-16">
        <nav className="text-sm text-gray-400">
          <Link href="/" className="hover:text-accent">
            Home
          </Link>
          <span className="mx-2">/</span>
          <span className="text-gray-300">{guide.h1}</span>
        </nav>

        <header className="mt-6">
          <p className="section-eyebrow">{BRAND} how-to</p>
          <h1 className="mt-4 font-display text-3xl font-bold leading-tight md:text-4xl">
            {guide.h1}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-gray-300 md:text-lg">
            {guide.intro}
          </p>
          <time
            dateTime={guide.dateModified}
            className="mt-4 block text-sm font-semibold text-accent"
          >
            Updated {guide.dateModified}
          </time>
        </header>

        <div className="mt-8 overflow-hidden rounded-3xl border border-accent/20 bg-black/20">
          <Image
            src={guide.heroImage}
            alt={guide.heroAlt}
            width={guide.heroWidth}
            height={guide.heroHeight}
            className="mx-auto h-auto max-h-[520px] w-auto object-contain"
            priority
          />
        </div>

        <div className="mt-8">
          <DownloadButton label={guide.ctaLabel} />
        </div>

        <div className="prose-blog mt-10 space-y-8">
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
                  <div key={item.question}>
                    <h3 className="font-display text-lg font-semibold text-white">
                      {item.question}
                    </h3>
                    <p className="mt-2">{item.answer}</p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        <div className="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
          <DownloadButton label={guide.ctaLabel} />
          <Link
            href="/"
            className="text-sm font-semibold text-accent underline-offset-4 hover:underline"
          >
            Back to BetAA Game homepage →
          </Link>
        </div>

        {related.length > 0 && (
          <aside className="mt-14 border-t border-white/10 pt-10">
            <h2 className="font-display text-2xl font-bold text-accent">
              Related {BRAND} how-to pages
            </h2>
            <ul className="mt-5 space-y-3">
              {related.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={item.path}
                    className="font-semibold text-white hover:text-accent"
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
