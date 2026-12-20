import Image from "next/image";
import Link from "next/link";
import Script from "next/script";
import type { Metadata } from "next";
import AffiliateNote from "@/components/AffiliateNote";
import DownloadButton from "@/components/DownloadButton";
import FAQAccordion from "@/components/FAQAccordion";
import PhoneScreenshot from "@/components/PhoneScreenshot";
import ScreenshotGallery from "@/components/ScreenshotGallery";
import { HOW_TO_GUIDES } from "@/content/guides";
import {
  ABOUT_PARAGRAPHS,
  APK_DETAILS,
  AUTH_SCREENSHOTS,
  BRAND,
  DEPOSIT_STEPS,
  DOWNLOAD_STEPS,
  FAQS,
  FEATURES,
  GALLERY_SCREENSHOTS,
  HOME_META,
  INSTALL_NOTES,
  LOBBY_CATEGORIES,
  LOGIN_STEPS,
  OFFER_CARDS,
  REGISTER_STEPS,
  SITE_DOMAIN,
  SITE_URL,
  SYSTEM_REQUIREMENTS,
  WALLET_SCREENSHOTS,
  WITHDRAW_STEPS,
} from "@/content/home";

export const metadata: Metadata = {
  title: { absolute: HOME_META.title },
  description: HOME_META.description,
  alternates: { canonical: SITE_URL },
  openGraph: {
    title: HOME_META.title,
    description: HOME_META.description,
    url: SITE_URL,
    images: [
      {
        url: `${SITE_URL}/feature/og-image.webp`,
        width: 1200,
        height: 630,
        alt: "VH777 APK Download Pakistan 2026",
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
      url: `${SITE_URL}/assets/vh777-logo.webp`,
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

      <section
        id="hero"
        className="px-3 pb-4 pt-3 md:px-6 md:pb-10 md:pt-6 lg:px-8"
      >
        <div className="mx-auto max-w-6xl overflow-hidden rounded-[1.6rem] border border-line bg-white shadow-card md:rounded-[2rem]">
          <div className="grid items-center gap-4 px-3.5 py-4 min-[360px]:gap-5 min-[360px]:px-4 min-[360px]:py-5 md:grid-cols-[1.1fr_0.9fr] md:gap-8 md:px-8 md:py-10 lg:px-10 lg:py-12">
            <div>
              <div className="flex items-start justify-between gap-3 md:block">
                <div className="min-w-0">
                  <p className="section-eyebrow">Pakistan guide · 18+</p>
                  <h1 className="mt-3 font-display text-[1.7rem] font-bold leading-[1.08] tracking-tight text-ink min-[360px]:text-[1.85rem] sm:text-4xl md:text-5xl">
                    VH777 APK Download
                    <span className="mt-1 block text-[1.15rem] font-semibold text-accent sm:text-2xl md:text-3xl">
                      Pakistan 2026
                    </span>
                  </h1>
                </div>
                <Image
                  src="/assets/vh777-logo.webp"
                  alt="VH777 official game logo for vh777.online"
                  width={1024}
                  height={1024}
                  priority
                  className="h-[4.6rem] w-[4.6rem] shrink-0 rounded-2xl object-contain shadow-card md:hidden"
                  sizes="74px"
                />
              </div>

              <p className="mt-3 max-w-xl text-[0.98rem] font-medium leading-relaxed tracking-tight text-muted md:mt-5 md:text-lg">
                Mobile lobby for slots, cards, fishing, mini games and sports.
                Register or log in, then use EasyPaisa QR, JazzCash or PK wallet.
                Independent guide for adults 18+.
              </p>

              <div className="mt-4 grid grid-cols-1 gap-2.5 min-[360px]:grid-cols-2 md:mt-7 md:flex md:flex-wrap">
                <DownloadButton className="w-full md:w-auto" />
                <DownloadButton
                  variant="play"
                  className="w-full md:w-auto"
                  label="Play Now"
                />
              </div>
              <AffiliateNote className="mt-3" />

              <ul className="mt-4 hidden grid-cols-3 gap-2 min-[360px]:grid md:mt-6 md:max-w-lg">
                {[
                  { n: "PKR", l: "Local wallets" },
                  { n: "APK", l: "Android" },
                  { n: "18+", l: "Adults only" },
                ].map((item) => (
                  <li
                    key={item.l}
                    className="rounded-2xl border border-line bg-primary px-1.5 py-2 text-center"
                  >
                    <div className="font-display text-base font-bold tracking-tight text-ink md:text-xl">{item.n}</div>
                    <div className="mt-0.5 text-[11px] font-medium text-muted md:text-sm">{item.l}</div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="hidden justify-center md:flex md:justify-end">
              <div className="rounded-[1.6rem] bg-primary p-3 shadow-card">
                <Image
                  src="/assets/vh777-logo.webp"
                  alt="VH777 logo used on the vh777.online homepage"
                  width={1024}
                  height={1024}
                  priority
                  className="h-56 w-56 rounded-[1.25rem] object-contain lg:h-72 lg:w-72"
                  sizes="(max-width: 1024px) 224px, 288px"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="download" className="scroll-mt-20 border-y border-line bg-white px-4 py-10 md:px-8 md:py-16">
        <div className="mx-auto max-w-4xl">
          <div className="panel-card rounded-[1.6rem] p-5 md:p-10">
            <p className="section-eyebrow">Trusted download path</p>
            <h2 className="mt-3 font-display text-2xl font-bold text-ink md:text-3xl">
              {BRAND} APK Download
            </h2>
            <p className="mt-3 text-muted">
              Get the VH777 package from the affiliate Download button on {SITE_DOMAIN}.
              Version and exact file size are shown by the download destination — this
              page does not invent those values.
            </p>

            <dl className="spec-table mt-6 overflow-hidden rounded-2xl border border-line">
              {APK_DETAILS.map((item) => (
                <div
                  key={item.label}
                  className="grid gap-1 border-b border-line px-4 py-3 last:border-b-0 sm:grid-cols-[11rem_1fr] sm:items-center sm:gap-4 sm:px-5"
                >
                  <dt className="font-display text-[0.78rem] font-semibold uppercase tracking-[0.12em] text-accent">
                    {item.label}
                  </dt>
                  <dd className="text-[0.98rem] font-semibold tracking-tight text-ink">{item.value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <DownloadButton label="Download VH777" />
              <Link
                href="/install"
                className="text-sm font-semibold text-accent underline-offset-4 hover:underline"
              >
                View installation instructions →
              </Link>
            </div>
            <AffiliateNote className="mt-3" />
            <p className="mt-3 text-sm text-muted">
              Prefer a long-form walkthrough? Read the{" "}
              <Link href="/download" className="font-semibold text-accent hover:underline">
                VH777 APK download guide
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <section id="about" className="scroll-mt-20 px-4 py-10 md:px-8 md:py-16">
        <div className="mx-auto grid max-w-6xl items-center gap-8 md:grid-cols-2">
          <div>
            <p className="section-eyebrow">About the app</p>
            <h2 className="mt-3 font-display text-2xl font-bold text-ink md:text-4xl">
              About {BRAND}
            </h2>
            <div className="mt-4 space-y-3 text-base leading-relaxed text-muted">
              {ABOUT_PARAGRAPHS.map((paragraph) => (
                <p key={paragraph.slice(0, 48)}>{paragraph}</p>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <PhoneScreenshot
              src="/assets/VH777-game-menu.webp"
              alt="VH777 home lobby with Hot, Slot, Cards, Fishing and Sports"
              title="Game Lobby"
              width={581}
              height={1024}
              className="max-w-none"
              caption
            />
            <PhoneScreenshot
              src="/assets/VH777-game-deposit.webp"
              alt="VH777 deposit screen with EasyPaisa QR, JazzCash and PK wallet"
              title="Deposit"
              width={854}
              height={1504}
              className="mt-6 max-w-none"
              caption
            />
          </div>
        </div>
      </section>

      <section id="screenshots" className="scroll-mt-20 border-y border-line bg-white py-10 md:py-16">
        <div className="mx-auto max-w-6xl px-4 md:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="section-eyebrow">Real app screens</p>
            <h2 className="mt-3 font-display text-2xl font-bold text-ink md:text-4xl">
              {BRAND} Screenshots
            </h2>
            <p className="mt-3 text-muted">
              Lobby, deposit, register, login, withdraw, lucky wheel and support
              screens from the Pakistan build.
            </p>
          </div>
          <div className="mt-8">
            <ScreenshotGallery items={GALLERY_SCREENSHOTS} />
          </div>
        </div>
      </section>

      <section id="login" className="scroll-mt-20 px-4 py-10 md:px-8 md:py-16">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="section-eyebrow">Account access</p>
            <h2 className="mt-3 font-display text-2xl font-bold text-ink md:text-4xl">
              {BRAND} Login and Registration
            </h2>
            <p className="mt-3 text-muted">
              Each guide sits beside the real VH777 auth screenshot so you can follow
              the same fields shown in the app.
            </p>
          </div>

          <div className="mt-8 space-y-6">
            <article className="panel-card grid items-center gap-6 rounded-3xl p-4 md:grid-cols-[auto_1fr] md:p-8">
              <PhoneScreenshot {...AUTH_SCREENSHOTS.login} caption />
              <div>
                <h3 className="font-display text-xl font-bold text-accent md:text-2xl">
                  {BRAND} Login Page
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted md:text-base">
                  Login uses Phone number/Profile plus password. The same card shows
                  Remember password, Forgot Password, Customer Service and Google
                  quick login.
                </p>
                <ol className="mt-5 space-y-3 text-sm text-ink">
                  {LOGIN_STEPS.map((step, i) => (
                    <li key={step} className="flex gap-3">
                      <span className="install-step__num h-8 w-8 shrink-0 text-sm">{i + 1}</span>
                      <span className="pt-1">{step}</span>
                    </li>
                  ))}
                </ol>
                <Link
                  href="/login"
                  className="mt-5 inline-block text-sm font-semibold text-accent underline-offset-4 hover:underline"
                >
                  Full VH777 login guide →
                </Link>
              </div>
            </article>

            <article className="panel-card grid items-center gap-6 rounded-3xl p-4 md:grid-cols-[1fr_auto] md:p-8">
              <div className="order-2 md:order-1">
                <h3 className="font-display text-xl font-bold text-accent md:text-2xl">
                  {BRAND} Registration Page
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted md:text-base">
                  Registration collects phone number or profile, password, password
                  confirmation, and an 18+ user-agreement confirmation.
                </p>
                <ol className="mt-5 space-y-3 text-sm text-ink">
                  {REGISTER_STEPS.map((step, i) => (
                    <li key={step} className="flex gap-3">
                      <span className="install-step__num h-8 w-8 shrink-0 text-sm">{i + 1}</span>
                      <span className="pt-1">{step}</span>
                    </li>
                  ))}
                </ol>
                <Link
                  href="/register"
                  className="mt-5 inline-block text-sm font-semibold text-accent underline-offset-4 hover:underline"
                >
                  Full VH777 register guide →
                </Link>
              </div>
              <div className="order-1 md:order-2">
                <PhoneScreenshot {...AUTH_SCREENSHOTS.register} caption />
              </div>
            </article>
          </div>
        </div>
      </section>

      <section id="wallet" className="scroll-mt-20 border-y border-line bg-white px-4 py-10 md:px-8 md:py-16">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="section-eyebrow">Wallet tools</p>
            <h2 className="mt-3 font-display text-2xl font-bold text-ink md:text-4xl">
              {BRAND} Deposit and Withdrawal
            </h2>
            <p className="mt-3 text-muted">
              Funding and cash-out screens from the Pakistan app are shown next to
              the steps they support.
            </p>
          </div>

          <div className="mt-8 space-y-6">
            <article className="panel-card grid items-start gap-6 rounded-3xl p-4 md:grid-cols-[auto_1fr] md:p-8">
              <PhoneScreenshot {...WALLET_SCREENSHOTS.deposit} caption />
              <div>
                <h3 className="font-display text-xl font-bold text-accent md:text-2xl">
                  How to Deposit in {BRAND}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted md:text-base">
                  The deposit flow lists EasyPaisa QR, JazzCash and PK wallet. Always
                  match the amount and receiving details shown on screen before you
                  send funds.
                </p>
                <ol className="mt-5 space-y-3 text-sm text-ink">
                  {DEPOSIT_STEPS.map((step, i) => (
                    <li key={step} className="flex gap-3">
                      <span className="install-step__num h-8 w-8 shrink-0 text-sm">{i + 1}</span>
                      <span className="pt-1">{step}</span>
                    </li>
                  ))}
                </ol>
                <Link
                  href="/deposit"
                  className="mt-5 inline-block text-sm font-semibold text-accent underline-offset-4 hover:underline"
                >
                  Full VH777 deposit guide →
                </Link>
              </div>
            </article>

            <article className="panel-card grid items-start gap-6 rounded-3xl p-4 md:grid-cols-[1fr_auto] md:p-8">
              <div className="order-2 md:order-1">
                <h3 className="font-display text-xl font-bold text-accent md:text-2xl">
                  How to Withdraw from {BRAND}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted md:text-base">
                  Withdrawal tools cover receiving-account binding, a 6-digit
                  withdrawal password and remaining turnover. Finish those checks
                  before you expect a cash-out.
                </p>
                <ol className="mt-5 space-y-3 text-sm text-ink">
                  {WITHDRAW_STEPS.map((step, i) => (
                    <li key={step} className="flex gap-3">
                      <span className="install-step__num h-8 w-8 shrink-0 text-sm">{i + 1}</span>
                      <span className="pt-1">{step}</span>
                    </li>
                  ))}
                </ol>
                <Link
                  href="/withdraw"
                  className="mt-5 inline-block text-sm font-semibold text-accent underline-offset-4 hover:underline"
                >
                  Full VH777 withdrawal guide →
                </Link>
              </div>
              <div className="order-1 flex flex-col gap-4 sm:flex-row md:order-2 md:flex-col">
                <PhoneScreenshot {...WALLET_SCREENSHOTS.receivingAccount} caption />
                <PhoneScreenshot {...WALLET_SCREENSHOTS.withdrawRequest} caption />
              </div>
            </article>
          </div>
        </div>
      </section>

      <section id="lobby" className="scroll-mt-20 px-4 py-10 md:px-8 md:py-16">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="section-eyebrow">Inside the menu</p>
            <h2 className="mt-3 font-display text-2xl font-bold text-ink md:text-4xl">
              {BRAND} lobby categories
            </h2>
          </div>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {LOBBY_CATEGORIES.map((item) => (
              <article key={item.title} className="feature-card rounded-2xl p-4 md:p-5">
                <h3 className="font-display text-lg font-bold text-accent">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="offers" className="scroll-mt-20 border-y border-line bg-white px-4 py-10 md:px-8 md:py-16">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="section-eyebrow">Campaign screens</p>
            <h2 className="mt-3 font-display text-2xl font-bold text-ink md:text-4xl">
              {BRAND} bonuses and invite rewards
            </h2>
            <p className="mt-3 text-muted">
              Treat every figure as a campaign display, not guaranteed cash. Turnover
              rules decide whether bonus funds can be withdrawn.
            </p>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {OFFER_CARDS.map((item) => (
              <article key={item.title} className="panel-card flex gap-3 rounded-2xl p-3 md:p-4">
                <div className="relative h-28 w-16 shrink-0 overflow-hidden rounded-xl border border-line md:h-36 md:w-20">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    width={item.width}
                    height={item.height}
                    className="h-full w-full object-cover object-top"
                    loading="lazy"
                    sizes="80px"
                  />
                </div>
                <div className="min-w-0">
                  <h3 className="font-display text-base font-bold text-ink md:text-lg">{item.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{item.text}</p>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-6 text-center">
            <Link
              href="/blog/vh777-bonus-referral-guide"
              className="text-sm font-semibold text-accent hover:underline"
            >
              VH777 bonus and referral guide →
            </Link>
          </p>
        </div>
      </section>

      <section id="features" className="scroll-mt-20 px-4 py-10 md:px-8 md:py-16">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="section-eyebrow">Verified in-app tools</p>
            <h2 className="mt-3 font-display text-2xl font-bold text-ink md:text-4xl">
              {BRAND} Features
            </h2>
            <p className="mt-3 text-muted">
              Features below are taken from actual VH777 screens, not invented gameplay claims.
            </p>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {FEATURES.map((feature) => (
              <article key={feature.title} className="feature-card rounded-2xl p-4 md:p-5">
                <h3 className="font-display text-lg font-bold text-ink">{feature.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{feature.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="install" className="scroll-mt-20 px-4 py-10 md:px-8 md:py-16">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="section-eyebrow">Android and iPhone setup</p>
            <h2 className="mt-3 font-display text-2xl font-bold text-ink md:text-4xl">
              How to Install {BRAND}
            </h2>
          </div>

          <ol className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-5">
            {DOWNLOAD_STEPS.map((step, index) => (
              <li key={step} className="panel-card rounded-2xl p-4">
                <span className="install-step__num">{index + 1}</span>
                <h3 className="mt-3 font-display text-base font-bold text-ink">
                  Step {index + 1}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{step}</p>
              </li>
            ))}
          </ol>

          <div className="mt-8 grid gap-4 lg:grid-cols-2">
            <div className="panel-card rounded-2xl p-5">
              <h3 className="font-display text-xl font-bold text-accent">Install tips</h3>
              <ul className="mt-4 space-y-3 text-sm text-muted">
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
            <div className="panel-card rounded-2xl p-5">
              <h3 className="font-display text-xl font-bold text-accent">App requirements</h3>
              <dl className="mt-4 space-y-3">
                {SYSTEM_REQUIREMENTS.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-start justify-between gap-4 border-b border-line pb-3 text-sm last:border-0"
                  >
                    <dt className="text-muted">{item.label}</dt>
                    <dd className="text-right font-medium text-ink">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      <section id="guides" className="scroll-mt-20 border-y border-line bg-white px-4 py-10 md:px-8 md:py-16">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="section-eyebrow">How-to pages</p>
            <h2 className="mt-3 font-display text-2xl font-bold text-ink md:text-4xl">
              {BRAND} How-to Guides
            </h2>
            <p className="mt-3 text-muted">
              Separate pages for the VH777 queries people search: download, install,
              register, login, deposit and withdrawal.
            </p>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {HOW_TO_GUIDES.map((guide) => (
              <Link
                key={guide.slug}
                href={guide.path}
                className="panel-card rounded-2xl p-5 transition hover:border-accent/40"
              >
                <h3 className="font-display text-lg font-bold text-ink">{guide.h1}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{guide.intro}</p>
                <span className="mt-4 inline-block text-sm font-semibold text-accent">
                  Open guide →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="scroll-mt-20 px-4 py-10 md:px-8 md:py-16">
        <div className="mx-auto max-w-3xl">
          <div className="text-center">
            <p className="section-eyebrow">Help center</p>
            <h2 className="mt-3 font-display text-2xl font-bold text-ink md:text-4xl">
              Frequently Asked Questions
            </h2>
            <p className="mt-3 text-muted">
              Straight answers about the VH777 APK, install, login, registration,
              deposit and withdrawal.
            </p>
          </div>
          <div className="mt-8">
            <FAQAccordion items={FAQS} />
          </div>
          <div className="mt-8 flex flex-col items-center gap-3">
            <DownloadButton />
            <AffiliateNote className="text-center" />
          </div>
        </div>
      </section>

      <div className="sticky-download-bar md:hidden">
        <div className="flex gap-2">
          <DownloadButton className="min-w-0 flex-1" label="Download" />
          <DownloadButton
            variant="play"
            className="min-w-0 flex-1"
            label="Play Now"
          />
        </div>
      </div>
    </>
  );
}
