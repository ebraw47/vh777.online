import type { Metadata } from "next";
import Link from "next/link";
import DownloadButton from "@/components/DownloadButton";
import { BRAND, SITE_DOMAIN } from "@/content/home";

export const metadata: Metadata = {
  title: "Page not found",
  description: `The page you requested is not part of the ${BRAND} guide on ${SITE_DOMAIN}.`,
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center px-4 py-16 text-center md:px-8">
      <p className="section-eyebrow">404</p>
      <h1 className="mt-4 font-display text-3xl font-bold text-ink md:text-4xl">
        Page not found
      </h1>
      <p className="mt-4 text-muted">
        The page you requested is not part of the {BRAND} guide. Return home or open a
        how-to page instead.
      </p>
      <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row">
        <Link
          href="/"
          className="rounded-xl border border-line bg-white px-5 py-3 text-sm font-semibold text-ink"
        >
          Back to home
        </Link>
        <Link
          href="/download"
          className="rounded-xl border border-line bg-white px-5 py-3 text-sm font-semibold text-accent"
        >
          VH777 download guide
        </Link>
        <DownloadButton />
      </div>
    </div>
  );
}
