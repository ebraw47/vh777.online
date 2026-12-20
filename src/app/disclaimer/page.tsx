import type { Metadata } from "next";
import { BRAND, SITE_DOMAIN, SITE_URL } from "@/content/home";

export const metadata: Metadata = {
  title: "Disclaimer",
  description: `Disclaimer for the independent ${BRAND} guide at ${SITE_DOMAIN}. Real-money gaming involves risk. 18+ only.`,
  alternates: { canonical: `${SITE_URL}/disclaimer` },
  openGraph: {
    title: `Disclaimer | ${BRAND}`,
    description: `Disclaimer for the independent ${BRAND} guide at ${SITE_DOMAIN}.`,
    url: `${SITE_URL}/disclaimer`,
  },
};

export default function DisclaimerPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 md:px-8 md:py-16">
      <h1 className="font-display text-3xl font-bold text-ink md:text-4xl">Disclaimer</h1>
      <div className="mt-6 space-y-5 text-sm leading-relaxed text-muted md:text-base">
        <p>
          {SITE_DOMAIN} is an independent informational guide for {BRAND}. It is not the
          game publisher. Download and Play buttons are affiliate partner links.
        </p>
        <p>
          Screenshots shown here are taken from the {BRAND} application interface for
          reference. Features, offers and payment options can change inside the live
          app without notice on this guide.
        </p>
        <p>
          Real-money style apps involve financial risk. Online real-money gaming in
          Pakistan is restricted, and rules can change. Only install software you
          trust, protect your login details, and follow laws that apply to you. This
          guide is for adults (18+).
        </p>
        <p>
          Never pay a tax, unlock or release fee to a private number to receive a
          withdrawal. Use in-app support only.
        </p>
      </div>
    </div>
  );
}
