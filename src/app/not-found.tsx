import Link from "next/link";
import DownloadButton from "@/components/DownloadButton";
import { BRAND } from "@/content/home";

export default function NotFound() {
  return (
    <div className="container mx-auto flex max-w-2xl flex-col items-center px-4 py-24 text-center md:px-8">
      <p className="section-eyebrow">404</p>
      <h1 className="mt-4 font-display text-3xl font-bold md:text-4xl">Page not found</h1>
      <p className="mt-4 text-gray-300">
        The page you requested is not part of the {BRAND} APK guide. Return home or
        open a BetAA Game blog guide instead.
      </p>
      <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row">
        <Link
          href="/"
          className="rounded-xl border border-accent/30 bg-secondary/70 px-5 py-3 text-sm font-semibold text-accent transition hover:bg-card"
        >
          Back to home
        </Link>
        <Link
          href="/blog"
          className="rounded-xl border border-white/15 px-5 py-3 text-sm font-semibold text-white transition hover:border-accent/40 hover:text-accent"
        >
          Browse blog
        </Link>
        <DownloadButton />
      </div>
    </div>
  );
}
