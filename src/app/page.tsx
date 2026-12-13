import Image from "next/image";
import Link from "next/link";
import Script from "next/script";
import type { Metadata } from "next";
import DownloadButton from "@/components/DownloadButton";
import FAQAccordion from "@/components/FAQAccordion";
import PhoneScreenshot from "@/components/PhoneScreenshot";
import ScreenshotGallery from "@/components/ScreenshotGallery";
import { BLOG_POSTS } from "@/content/blogs";
import {
  ABOUT_PARAGRAPHS,
  APK_DETAILS,
  AUTH_SCREENSHOTS,
  BRAND,
  BRAND_SHORT,
  DEPOSIT_STEPS,
  DOWNLOAD_STEPS,
  FAQS,
  FEATURES,
  GALLERY_SCREENSHOTS,
  HOME_META,
  INSTALL_NOTES,
  LOGIN_STEPS,
  PAYMENT_PROMO,
  REGISTER_STEPS,
  SITE_DOMAIN,
  SITE_URL,
  SYSTEM_REQUIREMENTS,
  WALLET_SCREENSHOTS,
  WITHDRAW_STEPS,
} from "@/content/home";

export const metadata: Metadata = {
  title: HOME_META.title,
  description: HOME_META.description,
  alternates: { canonical: SITE_URL },
  openGraph: {
    title: HOME_META.title,
    description: HOME_META.description,
    url: SITE_URL,
    images: [
      {
        url: `${SITE_URL}/feature/og-image.webp`,
        width: 1024,
        height: 1024,
        alt: "BetAA Game APK download hero branding",
      },
    ],
  },
};

export default function Home() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.a,
      },
    })),
  };

  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${SITE_URL}/#webpage`,
    url: SITE_URL,
    name: HOME_META.title,
    description: HOME_META.description,
    isPartOf: {
      "@type": "WebSite",
      name: BRAND,
      url: SITE_URL,
    },
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: `${SITE_URL}/assets/betaa-game-hero-logo.webp`,
    },
  };

  return (
    <>
      <Script
        id="faq-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Script
        id="webpage-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
      />

      {/* A. Hero */}
      <section
        id="hero"
        className="relative overflow-hidden border-b border-accent/10 pb-24 pt-8 md:pb-20 md:pt-12"
      >
        <div className="container mx-auto grid items-center gap-10 px-4 md:grid-cols-2 md:gap-12 md:px-8">
          <div className="order-1 text-center md:text-left">
            <p className="section-eyebrow mb-4">BetAA Android Game · Pakistan</p>

            <h1 className="font-display text-4xl font-extrabold tracking-tight md:text-5xl lg:text-6xl">
              <span className="betaa-wordmark">
                <span className="betaa-wordmark__bet">Bet</span>
                <span className="betaa-wordmark__aa">AA</span>
              </span>
              <span className="mt-2 block text-2xl font-bold text-white md:text-3xl lg:text-4xl">
                Game APK Download
              </span>
            </h1>

            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-gray-200 md:mx-0 md:text-lg">
              Download the BetAA Game APK and open a mobile game hub built around Hot,
              slots, fishing, cards and invite rewards — with login, registration,
              deposit and withdrawal tools ready on Android.
            </p>

            <div className="mt-7 flex flex-col items-center gap-4 sm:flex-row md:justify-start">
              <DownloadButton />
              <a
                href="#install"
                className="rounded-xl border border-accent/30 bg-secondary/70 px-5 py-3 text-sm font-semibold text-accent transition hover:bg-card"
              >
                Installation guide
              </a>
            </div>

            <ul className="mt-7 flex flex-wrap justify-center gap-3 md:justify-start">
              {APK_DETAILS.slice(0, 4).map((item) => (
                <li
                  key={item.label}
                  className="rounded-full border border-white/10 bg-black/20 px-3.5 py-1.5 text-xs text-gray-200"
                >
                  <span className="text-accent">{item.label}:</span> {item.value}
                </li>
              ))}
            </ul>
          </div>

          <div className="order-2 flex justify-center">
            <div className="betaa-float relative w-full max-w-[240px] sm:max-w-[280px] md:max-w-[300px]">
              <div className="overflow-hidden rounded-[2rem] border-[3px] border-accent/45 bg-secondary/40 p-1.5 shadow-[0_18px_40px_rgba(0,0,0,0.4)] ring-1 ring-white/10">
                <Image
                  src="/assets/betaa-game-hero-logo.webp"
                  alt={`${BRAND} logo for ${SITE_DOMAIN}`}
                  title={`${BRAND} Logo`}
                  width={1024}
                  height={1024}
                  priority
                  className="h-auto w-full rounded-[1.55rem] object-cover"
                  sizes="(max-width: 640px) 240px, (max-width: 768px) 280px, 300px"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* B. About */}
      <section id="about" className="scroll-mt-24 py-16 md:py-20">
        <div className="container mx-auto grid items-center gap-10 px-4 md:grid-cols-2 md:px-8">
          <div>
            <p className="section-eyebrow">About the app</p>
            <h2 className="mt-4 font-display text-3xl font-bold md:text-4xl">
              About {BRAND}
            </h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-gray-300">
              {ABOUT_PARAGRAPHS.map((paragraph) => (
                <p key={paragraph.slice(0, 48)}>{paragraph}</p>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <PhoneScreenshot
              {...{
                src: "/assets/betaa-game-home-lobby.webp",
                alt: "BetAA Game home lobby with Hot, Slot, Fishing and Cards categories",
                title: "Game Lobby",
                width: 595,
                height: 1024,
              }}
              className="max-w-none"
              caption
            />
            <PhoneScreenshot
              {...{
                src: "/assets/betaa-game-free-draw-bonus.webp",
                alt: "BetAA Game free draw bonus promotional screen",
                title: "Free Draw Bonus",
                width: 608,
                height: 1024,
              }}
              className="mt-8 max-w-none"
              caption
            />
          </div>
        </div>
      </section>

      {/* C. Screenshots */}
      <section
        id="screenshots"
        className="scroll-mt-24 border-y border-accent/10 bg-black/10 py-16 md:py-20"
      >
        <div className="container mx-auto px-4 md:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="section-eyebrow">Real app screens</p>
            <h2 className="mt-4 font-display text-3xl font-bold md:text-4xl">
              {BRAND} Screenshots
            </h2>
            <p className="mt-3 text-gray-300">
              Browse lobby, free-draw bonus, message center and registration-success
              screens from the BetAA Android app. Deposit, withdrawal, login and
              register screens appear with their matching guides below.
            </p>
          </div>
          <div className="mt-10">
            <ScreenshotGallery items={GALLERY_SCREENSHOTS} />
          </div>
        </div>
      </section>

      {/* D. Login & Registration */}
      <section id="login" className="scroll-mt-24 py-16 md:py-20">
        <div className="container mx-auto px-4 md:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="section-eyebrow">Account access</p>
            <h2 className="mt-4 font-display text-3xl font-bold md:text-4xl">
              {BRAND} Login and Registration
            </h2>
            <p className="mt-3 text-gray-300">
              Each guide sits beside the real BetAA auth screenshot so you can follow
              the same fields shown in the app.
            </p>
          </div>

          <div className="mt-12 space-y-10">
            <article
              id="login-page"
              className="panel-card grid items-center gap-8 rounded-3xl p-6 md:grid-cols-[auto_1fr] md:p-8"
            >
              <PhoneScreenshot {...AUTH_SCREENSHOTS.login} caption />
              <div>
                <h3 className="font-display text-2xl font-bold text-accent">
                  {BRAND} Login Page
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-gray-300 md:text-base">
                  The login screen lets you sign in with the phone number used at
                  registration, enter your password, and open recovery or support help
                  when access fails.
                </p>
                <ol className="mt-6 space-y-3 text-sm text-gray-200">
                  {LOGIN_STEPS.map((step, i) => (
                    <li key={step} className="flex gap-3">
                      <span className="install-step__num h-8 w-8 shrink-0 text-sm">
                        {i + 1}
                      </span>
                      <span className="pt-1">{step}</span>
                    </li>
                  ))}
                </ol>
                <Link
                  href="/blog/how-to-login-betaa-game"
                  className="mt-5 inline-block text-sm font-semibold text-accent underline-offset-4 hover:underline"
                >
                  Full BetAA login guide →
                </Link>
              </div>
            </article>

            <article
              id="register"
              className="panel-card grid items-center gap-8 rounded-3xl p-6 md:grid-cols-[1fr_auto] md:p-8"
            >
              <div className="order-2 md:order-1">
                <h3 className="font-display text-2xl font-bold text-accent">
                  {BRAND} Registration Page
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-gray-300 md:text-base">
                  Registration collects a phone number, password, optional referral
                  code, and an 18+ user-agreement confirmation before creating the
                  account.
                </p>
                <ol className="mt-6 space-y-3 text-sm text-gray-200">
                  {REGISTER_STEPS.map((step, i) => (
                    <li key={step} className="flex gap-3">
                      <span className="install-step__num h-8 w-8 shrink-0 text-sm">
                        {i + 1}
                      </span>
                      <span className="pt-1">{step}</span>
                    </li>
                  ))}
                </ol>
                <Link
                  href="/blog/how-to-register-on-betaa-game"
                  className="mt-5 inline-block text-sm font-semibold text-accent underline-offset-4 hover:underline"
                >
                  Full BetAA register guide →
                </Link>
              </div>
              <div className="order-1 md:order-2">
                <PhoneScreenshot {...AUTH_SCREENSHOTS.register} caption />
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Deposit & Withdrawal */}
      <section
        id="wallet"
        className="scroll-mt-24 border-y border-accent/10 bg-black/10 py-16 md:py-20"
      >
        <div className="container mx-auto px-4 md:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="section-eyebrow">Wallet tools</p>
            <h2 className="mt-4 font-display text-3xl font-bold md:text-4xl">
              {BRAND} Deposit and Withdrawal
            </h2>
            <p className="mt-3 text-gray-300">
              Funding and cash-out screens from the app are shown next to the steps
              they support — the same intents users search when looking for betaa
              deposit and withdrawal help.
            </p>
          </div>

          <div className="mt-12 space-y-10">
            <article
              id="deposit"
              className="panel-card grid items-start gap-8 rounded-3xl p-6 md:grid-cols-[auto_1fr] md:p-8"
            >
              <div className="flex flex-col gap-5 sm:flex-row md:flex-col">
                <PhoneScreenshot {...WALLET_SCREENSHOTS.depositOnline} caption />
                <PhoneScreenshot {...WALLET_SCREENSHOTS.depositCrypto} caption />
              </div>
              <div>
                <h3 className="font-display text-2xl font-bold text-accent">
                  How to Deposit in {BRAND}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-gray-300 md:text-base">
                  The deposit flow shows online funding routes and crypto-style top-up
                  options inside BetAA Game. Always match the amount and receiving
                  details shown on screen before you send funds.
                </p>
                <ol className="mt-6 space-y-3 text-sm text-gray-200">
                  {DEPOSIT_STEPS.map((step, i) => (
                    <li key={step} className="flex gap-3">
                      <span className="install-step__num h-8 w-8 shrink-0 text-sm">
                        {i + 1}
                      </span>
                      <span className="pt-1">{step}</span>
                    </li>
                  ))}
                </ol>
                <Link
                  href="/blog/how-to-deposit-betaa-game"
                  className="mt-5 inline-block text-sm font-semibold text-accent underline-offset-4 hover:underline"
                >
                  Full BetAA deposit guide →
                </Link>
              </div>
            </article>

            <article
              id="withdraw"
              className="panel-card grid items-start gap-8 rounded-3xl p-6 md:grid-cols-[1fr_auto] md:p-8"
            >
              <div className="order-2 md:order-1">
                <h3 className="font-display text-2xl font-bold text-accent">
                  How to Withdraw from {BRAND}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-gray-300 md:text-base">
                  Withdrawal tools cover receiving-account binding, withdrawal password
                  setup and the request-withdrawal form. Finish security details first
                  so cash-out requests are less likely to stall.
                </p>
                <ol className="mt-6 space-y-3 text-sm text-gray-200">
                  {WITHDRAW_STEPS.map((step, i) => (
                    <li key={step} className="flex gap-3">
                      <span className="install-step__num h-8 w-8 shrink-0 text-sm">
                        {i + 1}
                      </span>
                      <span className="pt-1">{step}</span>
                    </li>
                  ))}
                </ol>
                <Link
                  href="/blog/betaa-game-withdrawal-guide"
                  className="mt-5 inline-block text-sm font-semibold text-accent underline-offset-4 hover:underline"
                >
                  Full BetAA withdrawal guide →
                </Link>
              </div>
              <div className="order-1 flex flex-col gap-5 sm:flex-row sm:flex-wrap md:order-2 md:flex-col">
                <PhoneScreenshot {...WALLET_SCREENSHOTS.receivingAccount} caption />
                <PhoneScreenshot {...WALLET_SCREENSHOTS.withdrawPassword} caption />
                <PhoneScreenshot {...WALLET_SCREENSHOTS.withdrawRequest} caption />
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Premium payment promo */}
      <section id="payment-promo" className="scroll-mt-24 py-16 md:py-20">
        <div className="container mx-auto px-4 md:px-8">
          <article className="panel-card mx-auto grid max-w-5xl items-center gap-8 rounded-[2rem] p-6 md:grid-cols-[auto_1fr] md:p-10">
            <PhoneScreenshot
              src={PAYMENT_PROMO.src}
              alt={PAYMENT_PROMO.alt}
              title={PAYMENT_PROMO.title}
              width={PAYMENT_PROMO.width}
              height={PAYMENT_PROMO.height}
              caption
            />
            <div>
              <p className="section-eyebrow">{PAYMENT_PROMO.eyebrow}</p>
              <h2 className="mt-4 font-display text-3xl font-bold md:text-4xl">
                {PAYMENT_PROMO.heading}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-gray-300 md:text-base">
                {PAYMENT_PROMO.intro}
              </p>
              <ul className="mt-6 space-y-3 text-sm text-gray-200 md:text-base">
                {PAYMENT_PROMO.benefits.map((benefit) => (
                  <li key={benefit} className="flex gap-3">
                    <span className="text-accent" aria-hidden="true">
                      ✓
                    </span>
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-sm leading-relaxed text-gray-400">
                {PAYMENT_PROMO.note}
              </p>
              <div className="mt-7">
                <DownloadButton label={`Download ${BRAND_SHORT} APK`} />
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* E. Features */}
      <section id="features" className="scroll-mt-24 border-y border-accent/10 bg-black/10 py-16 md:py-20">
        <div className="container mx-auto px-4 md:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="section-eyebrow">Verified in-app tools</p>
            <h2 className="mt-4 font-display text-3xl font-bold md:text-4xl">
              {BRAND} Features
            </h2>
            <p className="mt-3 text-gray-300">
              Features below are taken from actual BetAA screens — not invented
              gameplay claims.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {FEATURES.map((feature) => (
              <article key={feature.title} className="feature-card rounded-2xl p-5">
                <div
                  className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-accent/15 text-accent"
                  aria-hidden="true"
                >
                  <FeatureIcon name={feature.icon} />
                </div>
                <h3 className="font-display text-lg font-bold text-white">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-300">
                  {feature.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* F. Download */}
      <section
        id="download"
        className="scroll-mt-24 border-y border-accent/10 bg-black/10 py-16 md:py-20"
      >
        <div className="container mx-auto px-4 md:px-8">
          <div className="panel-card mx-auto max-w-4xl rounded-[2rem] p-6 md:p-10">
            <div className="text-center md:text-left">
              <p className="section-eyebrow">Trusted download</p>
              <h2 className="mt-3 font-display text-3xl font-bold">
                {BRAND} APK Download
              </h2>
              <p className="mt-3 text-gray-300">
                Get the BetAA Android package from the configured referral link on{" "}
                {SITE_DOMAIN}. Version and exact file size are shown by the download
                destination — this page does not invent those values.
              </p>
            </div>

            <dl className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {APK_DETAILS.map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-white/10 bg-black/20 px-4 py-3"
                >
                  <dt className="text-xs uppercase tracking-wide text-accent">
                    {item.label}
                  </dt>
                  <dd className="mt-1 font-semibold text-white">{item.value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <DownloadButton label={`Download ${BRAND_SHORT} APK`} />
              <a
                href="#install"
                className="text-sm font-semibold text-accent underline-offset-4 hover:underline"
              >
                View installation instructions →
              </a>
            </div>
            <p className="mt-4 text-center text-sm text-gray-400 md:text-left">
              Prefer a long-form walkthrough? Read the{" "}
              <Link
                href="/blog/betaa-game-apk-download"
                className="font-semibold text-accent underline-offset-4 hover:underline"
              >
                BetAA Game APK download guide
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      {/* G. Install */}
      <section id="install" className="scroll-mt-24 py-16 md:py-20">
        <div className="container mx-auto px-4 md:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="section-eyebrow">Android setup</p>
            <h2 className="mt-4 font-display text-3xl font-bold md:text-4xl">
              How to Install {BRAND}
            </h2>
            <p className="mt-3 text-gray-300">
              Follow these steps to install the BetAA Game APK safely on Android.
            </p>
          </div>

          <ol className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-5">
            {DOWNLOAD_STEPS.map((step, index) => (
              <li key={step} className="install-step panel-card rounded-2xl p-5">
                <div className="mb-4 flex items-center justify-between">
                  <span className="install-step__num">{index + 1}</span>
                  <InstallIllustration step={index} />
                </div>
                <h3 className="font-display text-base font-bold text-white">
                  Step {index + 1}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-300">{step}</p>
              </li>
            ))}
          </ol>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <div className="panel-card rounded-2xl p-6">
              <h3 className="font-display text-xl font-bold text-accent">Install tips</h3>
              <ul className="mt-4 space-y-3 text-sm text-gray-300">
                {INSTALL_NOTES.map((note) => (
                  <li key={note} className="flex gap-2">
                    <span className="text-accent" aria-hidden="true">
                      ✓
                    </span>
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="panel-card rounded-2xl p-6">
              <h3 className="font-display text-xl font-bold text-accent">
                App requirements
              </h3>
              <dl className="mt-4 space-y-3">
                {SYSTEM_REQUIREMENTS.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-start justify-between gap-4 border-b border-white/10 pb-3 text-sm last:border-0"
                  >
                    <dt className="text-gray-400">{item.label}</dt>
                    <dd className="text-right font-medium text-white">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <div className="mt-8 text-center">
            <Link
              href="/blog/how-to-install-betaa-game"
              className="text-sm font-semibold text-accent underline-offset-4 hover:underline"
            >
              Full how-to-install BetAA Game guide →
            </Link>
          </div>
        </div>
      </section>

      {/* Blog teaser */}
      <section
        id="guides"
        className="scroll-mt-24 border-y border-accent/10 bg-black/10 py-16 md:py-20"
      >
        <div className="container mx-auto px-4 md:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="section-eyebrow">SERP-matched guides</p>
            <h2 className="mt-4 font-display text-3xl font-bold md:text-4xl">
              {BRAND} Blog
            </h2>
            <p className="mt-3 text-gray-300">
              Deep guides for the betaa queries people actually search: download,
              install, register, login, deposit and withdrawal.
            </p>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {BLOG_POSTS.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="panel-card group rounded-2xl p-5 transition hover:border-accent/40"
              >
                <h3 className="font-display text-lg font-bold text-white group-hover:text-accent">
                  {post.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-300">
                  {post.excerpt}
                </p>
                <span className="mt-4 inline-block text-sm font-semibold text-accent">
                  Read guide →
                </span>
              </Link>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link
              href="/blog"
              className="rounded-xl border border-accent/30 bg-secondary/70 px-5 py-3 text-sm font-semibold text-accent transition hover:bg-card"
            >
              View all BetAA guides
            </Link>
          </div>
        </div>
      </section>

      {/* H. FAQ */}
      <section id="faq" className="scroll-mt-24 py-16 md:py-20">
        <div className="container mx-auto max-w-3xl px-4 md:px-8">
          <div className="text-center">
            <p className="section-eyebrow">Help center</p>
            <h2 className="mt-4 font-display text-3xl font-bold md:text-4xl">
              Frequently Asked Questions
            </h2>
            <p className="mt-3 text-gray-300">
              Straight answers about the BetAA Game APK, install, login, registration,
              deposit and withdrawal.
            </p>
          </div>
          <div className="mt-10">
            <FAQAccordion items={FAQS} />
          </div>
          <div className="mt-10 flex justify-center">
            <DownloadButton />
          </div>
        </div>
      </section>

      {/* Mobile sticky CTA */}
      <div className="sticky-download-bar">
        <div className="flex gap-1.5">
          <DownloadButton
            className="min-w-0 flex-1 justify-between"
            label="Download"
            meta="Get APK"
          />
          <DownloadButton
            variant="play"
            className="min-w-0 flex-1 justify-between"
            label="Play Now"
            meta="Open app"
          />
        </div>
      </div>
    </>
  );
}

function FeatureIcon({ name }: { name: string }) {
  const common = {
    className: "h-6 w-6",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    viewBox: "0 0 24 24",
  };

  switch (name) {
    case "lobby":
      return (
        <svg {...common}>
          <rect x="3" y="3" width="7" height="7" rx="1.5" />
          <rect x="14" y="3" width="7" height="7" rx="1.5" />
          <rect x="3" y="14" width="7" height="7" rx="1.5" />
          <rect x="14" y="14" width="7" height="7" rx="1.5" />
        </svg>
      );
    case "auth":
      return (
        <svg {...common}>
          <rect x="5" y="11" width="14" height="10" rx="2" />
          <path d="M8 11V8a4 4 0 018 0v3" />
        </svg>
      );
    case "mission":
      return (
        <svg {...common}>
          <path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01" />
        </svg>
      );
    case "invite":
      return (
        <svg {...common}>
          <path d="M17 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />
        </svg>
      );
    case "deposit":
      return (
        <svg {...common}>
          <rect x="2" y="5" width="20" height="14" rx="2" />
          <path d="M2 10h20" />
        </svg>
      );
    case "withdraw":
      return (
        <svg {...common}>
          <path d="M12 3v12M8 11l4 4 4-4M4 21h16" />
        </svg>
      );
    case "bonus":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 3v18M3 12h18" />
        </svg>
      );
    case "support":
      return (
        <svg {...common}>
          <path d="M21 15a4 4 0 01-4 4H8l-5 3V7a4 4 0 014-4h10a4 4 0 014 4z" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
        </svg>
      );
  }
}

function InstallIllustration({ step }: { step: number }) {
  const icons = [
    <svg key="0" viewBox="0 0 48 48" className="h-10 w-10 text-accent" fill="none" aria-hidden="true">
      <rect x="6" y="8" width="36" height="28" rx="4" stroke="currentColor" strokeWidth="2.5" />
      <path d="M6 16h36" stroke="currentColor" strokeWidth="2.5" />
      <circle cx="12" cy="12" r="1.5" fill="currentColor" />
      <circle cx="17" cy="12" r="1.5" fill="currentColor" />
    </svg>,
    <svg key="1" viewBox="0 0 48 48" className="h-10 w-10 text-accent" fill="none" aria-hidden="true">
      <path d="M24 10v20" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M16 24l8 8 8-8" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12 36h24" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </svg>,
    <svg key="2" viewBox="0 0 48 48" className="h-10 w-10 text-accent" fill="none" aria-hidden="true">
      <circle cx="24" cy="24" r="6" stroke="currentColor" strokeWidth="2.5" />
      <path
        d="M24 8v4M24 36v4M8 24h4M36 24h4M12.5 12.5l2.8 2.8M32.7 32.7l2.8 2.8M12.5 35.5l2.8-2.8M32.7 15.3l2.8-2.8"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>,
    <svg key="3" viewBox="0 0 48 48" className="h-10 w-10 text-accent" fill="none" aria-hidden="true">
      <rect x="12" y="6" width="24" height="36" rx="4" stroke="currentColor" strokeWidth="2.5" />
      <path d="M18 24l4 4 8-8" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>,
    <svg key="4" viewBox="0 0 48 48" className="h-10 w-10 text-accent" fill="none" aria-hidden="true">
      <rect x="14" y="8" width="20" height="32" rx="4" stroke="currentColor" strokeWidth="2.5" />
      <circle cx="24" cy="34" r="2" fill="currentColor" />
      <path d="M20 16h8" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </svg>,
  ];

  return icons[step] ?? null;
}
