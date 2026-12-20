import Link from "next/link";
import { HOW_TO_GUIDES } from "@/content/guides";
import { BRAND, DOWNLOAD_URL, SITE_DOMAIN } from "@/content/home";

export default function Footer() {
  return (
    <footer className="relative z-20 border-t border-line bg-white px-4 pb-24 pt-10 text-ink md:px-8 md:pb-8">
      <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-3">
        <div>
          <h2 className="font-display text-xl font-bold text-accent">{BRAND}</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Independent Android and iPhone guide for VH777 in Pakistan — download,
            install, login, register, EasyPaisa and JazzCash deposit, and PKR
            withdrawal. 18+ only.
          </p>
        </div>

        <div>
          <h2 className="mb-3 text-lg font-semibold text-ink">How-to guides</h2>
          <ul className="space-y-2 text-sm text-muted">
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
          <h2 className="mb-3 text-lg font-semibold text-ink">Site & legal</h2>
          <ul className="space-y-2 text-sm text-muted">
            <li>
              <Link href="/#about" className="hover:text-accent">
                About {BRAND}
              </Link>
            </li>
            <li>
              <Link href="/blog" className="hover:text-accent">
                VH777 Blog
              </Link>
            </li>
            <li>
              <Link href="/#faq" className="hover:text-accent">
                FAQ
              </Link>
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
                rel="sponsored noopener noreferrer"
                className="hover:text-accent"
              >
                Download {BRAND} (affiliate)
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-10 max-w-6xl border-t border-line pt-6 text-center text-xs text-muted">
        <p>
          © {new Date().getFullYear()} {SITE_DOMAIN}. Independent {BRAND} guide.
          Affiliate links are labelled. Play responsibly. 18+ only.
        </p>
      </div>
    </footer>
  );
}
