import type { Metadata } from "next";
import { BRAND, SITE_DOMAIN, SITE_URL } from "@/content/home";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy policy for the independent ${BRAND} guide at ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/privacy` },
  openGraph: {
    title: `Privacy Policy | ${BRAND}`,
    description: `Privacy policy for the independent ${BRAND} guide at ${SITE_DOMAIN}.`,
    url: `${SITE_URL}/privacy`,
  },
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 md:px-8 md:py-16">
      <h1 className="font-display text-3xl font-bold text-ink md:text-4xl">Privacy Policy</h1>
      <p className="mt-4 text-muted">
        This website ({SITE_DOMAIN}) provides informational guidance about {BRAND}. We do
        not operate the game servers and do not collect account passwords through this
        guide.
      </p>
      <div className="mt-8 space-y-6 text-sm leading-relaxed text-muted md:text-base">
        <section>
          <h2 className="font-display text-xl font-semibold text-accent">Information</h2>
          <p className="mt-2">
            Standard server logs may record anonymous technical data such as browser
            type, pages visited and approximate region. Do not submit personal
            credentials on this site.
          </p>
        </section>
        <section>
          <h2 className="font-display text-xl font-semibold text-accent">
            Affiliate download
          </h2>
          <p className="mt-2">
            The Download VH777 button opens a configured affiliate partner destination
            outside this domain. That destination has its own privacy practices.
          </p>
        </section>
        <section>
          <h2 className="font-display text-xl font-semibold text-accent">Contact</h2>
          <p className="mt-2">
            For questions about this guide, email support@{SITE_DOMAIN}. Account and
            payment issues belong in the in-app Message Center, not on this website.
          </p>
        </section>
      </div>
    </div>
  );
}
