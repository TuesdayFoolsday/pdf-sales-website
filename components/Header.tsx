"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/site";

const NAV = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/service-areas", label: "Service Areas" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b-2 border-verde-900 bg-cream-100/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-site items-stretch justify-between px-5 md:px-8">
        <Link
          href="/"
          className="flex items-center gap-2.5 py-3.5"
          aria-label="Verde Lawn & Landscape — home"
        >
          {/* Wordmark: a clipped square of mower stripes as the brand mark */}
          <span
            aria-hidden="true"
            className="stripes-green block h-8 w-8 rounded-sm border-2 border-verde-900"
          />
          <span className="leading-none">
            <span className="block font-display text-xl font-bold tracking-tight text-verde-900">
              Verde
            </span>
            <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-verde-600">
              Lawn &amp; Landscape
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-sm font-semibold uppercase tracking-wide transition-colors hover:text-clay-600 ${
                pathname === item.href ? "text-clay-600" : "text-verde-900"
              }`}
              aria-current={pathname === item.href ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          <a
            href={PHONE_HREF}
            className="text-sm font-bold tracking-wide text-verde-900 hover:text-clay-600"
          >
            {PHONE_DISPLAY}
          </a>
          <Link
            href="/contact"
            className="bg-clay-500 px-5 py-2.5 text-sm font-bold uppercase tracking-wide text-cream-50 transition-colors hover:bg-clay-600"
          >
            Get a Free Quote
          </Link>
        </div>

        <button
          type="button"
          className="flex flex-col justify-center gap-1.5 px-2 lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <span
            className={`block h-0.5 w-7 bg-verde-900 transition-transform ${open ? "translate-y-2 rotate-45" : ""}`}
          />
          <span className={`block h-0.5 w-7 bg-verde-900 transition-opacity ${open ? "opacity-0" : ""}`} />
          <span
            className={`block h-0.5 w-7 bg-verde-900 transition-transform ${open ? "-translate-y-2 -rotate-45" : ""}`}
          />
        </button>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Main"
          className="border-t-2 border-verde-900 bg-cream-100 px-5 pb-6 pt-2 lg:hidden"
        >
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className={`block border-b border-cream-200 py-3.5 font-display text-2xl font-semibold ${
                pathname === item.href ? "text-clay-600" : "text-verde-900"
              }`}
              aria-current={pathname === item.href ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
          <div className="mt-5 flex flex-col gap-3">
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="bg-clay-500 px-5 py-3.5 text-center text-sm font-bold uppercase tracking-wide text-cream-50"
            >
              Get a Free Quote
            </Link>
            <a
              href={PHONE_HREF}
              className="border-2 border-verde-900 px-5 py-3 text-center text-sm font-bold uppercase tracking-wide text-verde-900"
            >
              Call {PHONE_DISPLAY}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
