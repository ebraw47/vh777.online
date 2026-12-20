"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useState } from "react";
import { BRAND, DOWNLOAD_URL } from "@/content/home";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/download", label: "Download" },
  { href: "/install", label: "Install" },
  { href: "/register", label: "Register" },
  { href: "/login", label: "Login" },
  { href: "/deposit", label: "Deposit" },
  { href: "/withdraw", label: "Withdraw" },
  { href: "/blog", label: "Blog" },
  { href: "/#faq", label: "FAQ" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const menuId = useId();

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex min-h-14 max-w-6xl items-center justify-between px-4 py-2 md:min-h-16 md:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-2"
          onClick={() => setOpen(false)}
        >
          <Image
            src="/assets/vh777-header-logo.png"
            alt={`${BRAND} logo`}
            width={330}
            height={100}
            className="h-8 w-auto object-contain md:h-9"
            priority
            sizes="120px"
          />
          <span className="sr-only">{BRAND}</span>
        </Link>

        <nav className="hidden items-center gap-4 lg:flex" aria-label="Primary">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[0.92rem] font-semibold tracking-tight text-ink/80 transition hover:text-accent"
            >
              {link.label}
            </Link>
          ))}
          <a
            href={DOWNLOAD_URL}
            target="_blank"
            rel="sponsored noopener noreferrer"
            className="rounded-xl bg-accent px-4 py-2 font-display text-sm font-semibold tracking-tight text-white shadow-sm transition hover:bg-accent-dark"
          >
            Download
          </a>
        </nav>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-primary text-ink lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls={menuId}
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          {open ? (
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          )}
        </button>
      </div>

      {open && (
        <>
          <button
            type="button"
            className="fixed inset-0 top-14 z-40 bg-ink/35 lg:hidden"
            aria-label="Close menu overlay"
            onClick={() => setOpen(false)}
          />
          <nav
            id={menuId}
            className="absolute left-0 right-0 top-full z-50 min-h-[calc(100svh-3.5rem)] overflow-y-auto border-t border-line bg-white px-4 py-4 shadow-lift lg:hidden"
            aria-label="Mobile"
          >
            <ul className="space-y-1">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="block rounded-2xl px-4 py-3.5 font-display text-base font-semibold tracking-tight text-ink hover:bg-primary hover:text-accent"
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
                  rel="sponsored noopener noreferrer"
                  className="block rounded-2xl bg-accent px-4 py-3.5 text-center text-base font-bold text-white"
                  onClick={() => setOpen(false)}
                >
                  Download VH777
                </a>
              </li>
            </ul>
          </nav>
        </>
      )}
    </header>
  );
}
