import Link from "next/link";
import { HOW_TO_GUIDES } from "@/content/guides";
import { BRAND, DOWNLOAD_URL, SITE_DOMAIN } from "@/content/home";

export default function Footer() {
  return (
    <footer className="relative z-20 border-t border-accent/20 bg-[#0c0c0e] px-4 pb-8 pt-10 text-white md:px-8">
      <div className="container mx-auto grid gap-8 md:grid-cols-3">
        <div>
          <h2 className="font-display text-xl font-bold text-accent">{BRAND}</h2>
          <p className="mt-3 text-sm leading-relaxed text-gray-300">
            Dedicated Android landing page for the {BRAND} APK — download, install,
            login, register, deposit and withdrawal guides for users searching betaa
            in Pakistan.
          </p>
        </div>

        <div>
          <h2 className="mb-3 text-lg font-semibold text-accent">How-to guides</h2>
          <ul className="space-y-2 text-sm text-gray-300">
            {HOW_TO_GUIDES.map((guide) => (
              <li key={guide.slug}>
                <Link href={guide.path} className="hover:text-accent">
                  {guide.h1}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="mb-3 text-lg font-semibold text-accent">Site & legal</h2>
          <ul className="space-y-2 text-sm text-gray-300">
            <li>
              <a href="/#about" className="hover:text-accent">
                About {BRAND}
              </a>
            </li>
            <li>
              <Link href="/blog" className="hover:text-accent">
                BetAA Game Blog
              </Link>
            </li>
            <li>
              <a href="/#faq" className="hover:text-accent">
                FAQ
              </a>
            </li>
            <li>
              <Link href="/privacy" className="hover:text-accent">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/disclaimer" className="hover:text-accent">
                Disclaimer
              </Link>
            </li>
            <li>
              <a
                href={DOWNLOAD_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent"
              >
                Download {BRAND} APK
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="container mx-auto mt-10 border-t border-white/10 pt-6 text-center text-xs text-gray-400">
        <p>
          © {new Date().getFullYear()} {SITE_DOMAIN}. Independent {BRAND} download
          guide. Play responsibly. 18+ only.
        </p>
      </div>
    </footer>
  );
}
