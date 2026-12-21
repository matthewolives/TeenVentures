"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { localePath, stripLocale, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/it";

// Edizioni nel menu "Programma": per aggiungerne una, aggiungi una riga qui.
const NAV_EDITIONS = [{ label: "Vol.1", href: "/competizione/vol1" }];

export default function Navbar({ lang, t }: { lang: Locale; t: Dictionary["nav"] }) {
  const pathname = usePathname();
  const path = stripLocale(pathname); // pagina corrente senza prefisso di lingua
  const to = (href: string) => localePath(lang, href);

  // Ordine del menu (dopo "Programma"). Portfolio va tra Manifesto e After Hours quando la pagina sarà pronta.
  const NAV_LINKS = [
    { label: t.manifesto, href: "/manifesto" },
    { label: t.afterHours, href: "/after-hours" },
    { label: t.media, href: "/media" },
    { label: t.donations, href: "/donazioni" },
    { label: t.contacts, href: "/contatti" },
  ];

  // Menu e tendina si chiudono da soli cambiando pagina: restano aperti solo sulla pagina in cui li hai aperti.
  const [mobileOpenOn, setMobileOpenOn] = useState<string | null>(null);
  const [dropdownOpenOn, setDropdownOpenOn] = useState<string | null>(null);
  const mobileOpen = mobileOpenOn === pathname;
  const dropdownOpen = dropdownOpenOn === pathname;
  const toggleDropdown = () => setDropdownOpenOn(dropdownOpen ? null : pathname);

  const isActive = (href: string) => path === href;
  const isProgram = path.startsWith("/competizione");
  const otherLang: Locale = lang === "it" ? "en" : "it";

  const langSwitch = (
    <div className="flex items-center gap-1.5 font-mono text-sm">
      {(["it", "en"] as const).map((l, i) => (
        <span key={l} className="flex items-center gap-1.5">
          {i > 0 && <span className="text-white/30">/</span>}
          {l === lang ? (
            <span className="text-white" aria-current="true">
              {l.toUpperCase()}
            </span>
          ) : (
            <Link
              href={localePath(otherLang, path)}
              hrefLang={otherLang}
              aria-label={t.switchTo}
              className="text-white/45 hover:text-white transition-colors"
            >
              {l.toUpperCase()}
            </Link>
          )}
        </span>
      ))}
    </div>
  );

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black border-b border-white/20">
      <nav className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
        {/* Logo */}
        <Link href={to("/")} className="hover:opacity-80 transition-opacity">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/Logo.png" alt="TeenVentures" className="h-16 object-contain" />
        </Link>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-6 list-none">
          {/* Programma dropdown */}
          <li
            className="relative"
            onMouseEnter={() => setDropdownOpenOn(pathname)}
            onMouseLeave={() => setDropdownOpenOn(null)}
          >
            <button
              onClick={toggleDropdown}
              aria-expanded={dropdownOpen}
              className={`font-mono text-sm tracking-wide transition-opacity hover:opacity-60 flex items-center gap-1 cursor-pointer ${
                isProgram ? "opacity-100 underline underline-offset-4" : "opacity-80"
              }`}
            >
              {t.program}
              <span className="text-xs">▾</span>
            </button>
            {dropdownOpen && (
              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-0 min-w-[160px] bg-black border border-white/30">
                {NAV_EDITIONS.map((edition) => (
                  <Link
                    key={edition.href}
                    href={to(edition.href)}
                    className="block px-4 py-3 font-mono text-sm text-white hover:bg-white hover:text-black transition-colors"
                  >
                    {edition.label}
                  </Link>
                ))}
              </div>
            )}
          </li>

          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={to(link.href)}
                className={`font-mono text-sm tracking-wide transition-opacity hover:opacity-60 ${
                  isActive(link.href) ? "opacity-100 underline underline-offset-4" : "opacity-80"
                }`}
              >
                {link.label}
              </Link>
            </li>
          ))}

          <li className="pl-2 border-l border-white/20">
            {langSwitch}
          </li>
        </ul>

        {/* Mobile: lingua + hamburger */}
        <div className="md:hidden flex items-center gap-4">
          {langSwitch}
          <button
            className="flex flex-col gap-1.5 p-2 cursor-pointer"
            onClick={() => setMobileOpenOn(mobileOpen ? null : pathname)}
            aria-label={t.menu}
            aria-expanded={mobileOpen}
          >
            <span
              className={`block w-6 h-0.5 bg-white transition-transform origin-center ${
                mobileOpen ? "rotate-45 translate-y-2" : ""
              }`}
            />
            <span className={`block w-6 h-0.5 bg-white transition-opacity ${mobileOpen ? "opacity-0" : ""}`} />
            <span
              className={`block w-6 h-0.5 bg-white transition-transform origin-center ${
                mobileOpen ? "-rotate-45 -translate-y-2" : ""
              }`}
            />
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-white/20 bg-black">
          <ul className="list-none px-6 py-4 flex flex-col gap-4">
            <li>
              <button
                onClick={toggleDropdown}
                aria-expanded={dropdownOpen}
                className="font-mono text-sm text-white opacity-80 w-full text-left"
              >
                {t.program} ▾
              </button>
              {dropdownOpen && (
                <ul className="list-none pl-4 mt-2 flex flex-col gap-2">
                  {NAV_EDITIONS.map((edition) => (
                    <li key={edition.href}>
                      <Link href={to(edition.href)} className="font-mono text-sm text-white/60 hover:text-white">
                        {edition.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={to(link.href)}
                  className="font-mono text-sm text-white opacity-80 hover:opacity-100"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
