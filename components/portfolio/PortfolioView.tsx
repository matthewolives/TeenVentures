"use client";

import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/it";
import { EDITIONS, PROJECTS, TALENTS, type EditionId } from "@/lib/portfolio";

type Tab = "talents" | "projects";

// La descrizione compare al passaggio del cursore sopra l'immagine.
// Su telefono e tablet (niente cursore) sta sempre visibile sotto il nome.
const OVERLAY =
  "pointer-events-none absolute inset-0 hidden [@media(hover:hover)]:flex items-center bg-black/85 p-4 lg:p-5 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100";
const TOUCH_TEXT = "mt-3 font-mono text-white/60 leading-relaxed [@media(hover:hover)]:hidden";

export default function PortfolioView({ lang, t }: { lang: Locale; t: Dictionary["portfolio"] }) {
  const [tab, setTab] = useState<Tab>("talents");
  const [edition, setEdition] = useState<EditionId | "all">("all");
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const pointerType = useRef("");

  // Chiude il menu edizioni cliccando fuori.
  useEffect(() => {
    if (!menuOpen) return;
    const close = (e: MouseEvent) => {
      if (!menuRef.current?.contains(e.target as Node)) setMenuOpen(false);
    };
    document.addEventListener("click", close);
    return () => document.removeEventListener("click", close);
  }, [menuOpen]);

  const talents = edition === "all" ? TALENTS : TALENTS.filter((p) => p.edition === edition);
  const editionLabel = edition === "all" ? t.allEditions : EDITIONS.find((e) => e.id === edition)?.label;

  const tabButton = (id: Tab, label: string) => (
    <button
      type="button"
      role="tab"
      aria-selected={tab === id}
      onClick={() => setTab(id)}
      className={`font-bryndan text-4xl md:text-6xl leading-none transition-colors cursor-pointer ${
        tab === id ? "text-white underline underline-offset-[10px] decoration-2" : "text-white/30 hover:text-white/60"
      }`}
    >
      {label}
    </button>
  );

  return (
    <>
      {/* Categorie + filtro edizioni */}
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-8">
        <div role="tablist" className="flex items-end gap-8 md:gap-12">
          {tabButton("talents", t.talents)}
          {tabButton("projects", t.projects)}
        </div>

        {tab === "talents" && (
          <div
            ref={menuRef}
            className="relative"
            onMouseEnter={() => setMenuOpen(true)}
            onMouseLeave={() => setMenuOpen(false)}
          >
            <button
              type="button"
              // Col mouse il menu si apre già passandoci sopra: il clic serve solo su touch e tastiera.
              onPointerDown={(e) => (pointerType.current = e.pointerType)}
              onClick={() => {
                if (pointerType.current !== "mouse") setMenuOpen((o) => !o);
                pointerType.current = "";
              }}
              aria-expanded={menuOpen}
              aria-haspopup="listbox"
              className="flex items-center gap-2 border border-white/30 px-4 py-2.5 font-mono text-sm text-white hover:border-white transition-colors cursor-pointer"
            >
              <span className="text-white/50">{t.edition}:</span>
              {editionLabel}
              <span className="text-xs">▾</span>
            </button>
            {menuOpen && (
              <ul
                role="listbox"
                className="absolute right-0 top-full z-20 min-w-full list-none bg-black border border-white/30"
              >
                {[{ id: "all" as const, label: t.allEditions }, ...EDITIONS].map((e) => (
                  <li key={e.id}>
                    <button
                      type="button"
                      role="option"
                      aria-selected={edition === e.id}
                      onClick={() => {
                        setEdition(e.id);
                        setMenuOpen(false);
                      }}
                      className={`block w-full whitespace-nowrap px-4 py-3 text-left font-mono text-sm transition-colors cursor-pointer hover:bg-white hover:text-black ${
                        edition === e.id ? "text-white" : "text-white/60"
                      }`}
                    >
                      {e.label}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>

      <div className="section-divider mt-10 md:mt-14 mb-12 md:mb-16" />

      {tab === "talents" ? (
        <ul className="grid list-none grid-cols-2 gap-x-4 gap-y-10 md:gap-x-5 lg:grid-cols-4">
          {talents.map((p) => (
            <li key={p.name}>
              <a href={p.linkedin} target="_blank" rel="noopener noreferrer" className="group block">
                <div className="relative aspect-[4/5] overflow-hidden border border-white/15">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={p.photo}
                    alt={p.name}
                    loading="lazy"
                    className="h-full w-full object-cover grayscale transition duration-500 group-hover:scale-[1.03]"
                  />
                  <div className={OVERLAY}>
                    <p className="font-mono text-[13px] text-white/90 leading-relaxed">{p.description[lang]}</p>
                  </div>
                </div>
                <h2 className="mt-3 font-bryndan text-lg md:text-xl text-white group-hover:underline underline-offset-4">
                  {p.name}&nbsp;<span className="text-white/40">↗</span>
                </h2>
                <p className="mt-1 font-mono text-xs tracking-widest text-white/40 uppercase">
                  TeenVentures {EDITIONS.find((e) => e.id === p.edition)?.label}
                </p>
                <p className={`${TOUCH_TEXT} text-xs`}>{p.description[lang]}</p>
              </a>
            </li>
          ))}
        </ul>
      ) : (
        <ul className="grid list-none gap-x-6 gap-y-14 md:grid-cols-2">
          {PROJECTS.map((p) => (
            <li key={p.name}>
              <a href={p.url} target="_blank" rel="noopener noreferrer" className="group block">
                <div className="relative aspect-[40/21] overflow-hidden border border-white/15">
                  {p.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={p.image}
                      alt={p.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-white/[0.04] transition duration-500 group-hover:scale-[1.03]">
                      <span className="font-bryndan text-5xl md:text-6xl text-white">{p.name}</span>
                    </div>
                  )}
                  <div className={OVERLAY}>
                    <p className="font-mono text-sm lg:text-[15px] text-white/90 leading-relaxed">{p.description[lang]}</p>
                  </div>
                </div>
                <h2 className="mt-4 font-bryndan text-2xl md:text-3xl text-white group-hover:underline underline-offset-4">
                  {p.name}&nbsp;<span className="text-white/40">↗</span>
                </h2>
              </a>
              <p className="mt-2 font-mono text-sm text-white/50 leading-relaxed">
                {t.foundedBy}{" "}
                {p.founders.map((f, i) => (
                  <span key={f.name}>
                    {i > 0 && (i === p.founders.length - 1 ? ` ${t.and} ` : ", ")}
                    <a
                      href={f.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white/75 underline decoration-white/25 underline-offset-4 hover:text-white hover:decoration-white transition-colors"
                    >
                      {f.name}
                    </a>
                    {f.edition && ` (T${EDITIONS.find((e) => e.id === f.edition)?.label})`}
                  </span>
                ))}
              </p>
              <p className={`${TOUCH_TEXT} text-sm`}>{p.description[lang]}</p>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
