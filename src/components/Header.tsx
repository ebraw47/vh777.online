"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { BRAND, DOWNLOAD_URL } from "@/content/home";

const navLinks = [
  { href: "/#about", label: "About" },
  { href: "/#screenshots", label: "Screenshots" },
  { href: "/#login", label: "Login" },
  { href: "/#wallet", label: "Deposit" },
  { href: "/#withdraw", label: "Withdraw" },
  { href: "/#payment-promo", label: "Rewards" },
  { href: "/#features", label: "Features" },
  { href: "/#download", label: "Download" },
  { href: "/blog", label: "Blog" },
  { href: "/#faq", label: "FAQ" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-accent/20 bg-primary/95 backdrop-blur-md">
      <div className="container mx-auto flex min-h-14 items-center justify-between px-4 py-2.5 md:min-h-16 md:px-8">
        <Link href="/" className="flex items-center" onClick={() => setOpen(false)}>
          <Image
            src="/assets/betaa-game-header-logo.webp"
            alt={`${BRAND} logo`}
            width={640}
            height={246}
            className="h-10 w-auto object-contain drop-shadow-[0_2px_8px_rgba(255,122,0,0.35)] md:h-12"
            priority
          />
          <span className="sr-only">{BRAND}</span>
        </Link>

        <nav className="hidden items-center gap-5 xl:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-semibold text-white/90 transition hover:text-accent"
            >
              {link.label}
            </Link>
          ))}
          <a
            href={DOWNLOAD_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl bg-cta px-4 py-2 text-sm font-bold text-white shadow-lg shadow-cta/30 transition hover:brightness-110"
          >
            Download
          </a>
        </nav>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-accent/25 bg-secondary text-accent xl:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="text-xl leading-none">{open ? "×" : "☰"}</span>
        </button>
      </div>

      {open && (
        <nav className="border-t border-accent/15 bg-secondary/98 px-4 py-4 xl:hidden">
          <ul className="space-y-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="block rounded-xl px-3 py-3 font-semibold text-white hover:bg-card hover:text-accent"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="pt-2">
              <a
                href={DOWNLOAD_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-xl bg-cta px-3 py-3 text-center font-bold text-white"
                onClick={() => setOpen(false)}
              >
                Download APK
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
