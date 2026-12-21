"use client";

import { useEffect, useRef } from "react";
import ITEMS from "@/lib/bacheca.json";

// La bacheca della Home: colonne di screenshot e video che scorrono dall'alto verso il basso.
// I materiali arrivano da lib/bacheca.json, generato da scripts/prepara-bacheca.mjs.

type Item = { type: "image" | "video"; src: string; w: number; h: number; poster?: string };

// Variazioni di dimensione, allineamento e inclinazione: si ripetono in ciclo, così la bacheca
// sembra composta a mano ma resta identica a ogni caricamento.
const SIZES = ["100%", "84%", "92%", "76%", "100%", "88%"];
const ALIGN = ["center", "flex-start", "flex-end", "center", "flex-end", "flex-start"];
const TILT = [-1.4, 0.8, -0.5, 1.6, 0, -1, 1.1];

// Ogni colonna ha la sua larghezza e la sua velocità (secondi per un giro completo).
const DESKTOP = { columns: 5, flex: [1, 1.25, 0.95, 1.2, 1.05], speed: [95, 120, 80, 110, 90] };
const MOBILE = { columns: 3, flex: [1, 1.2, 1], speed: [80, 100, 70] };

// Alterna i video agli screenshot, così ogni colonna ha un po' di movimento.
function interleave(items: Item[]): Item[] {
  const videos = items.filter((i) => i.type === "video");
  const images = items.filter((i) => i.type === "image");
  const every = Math.max(1, Math.round(images.length / Math.max(1, videos.length)));
  const out: Item[] = [];
  images.forEach((img, i) => {
    if (i % every === 0 && videos.length) out.push(videos.shift()!);
    out.push(img);
  });
  return [...out, ...videos];
}

// Distribuisce gli elementi mettendo ciascuno nella colonna più corta finora.
function toColumns(items: Item[], flex: number[]) {
  const cols: Item[][] = flex.map(() => []);
  const heights = flex.map(() => 0);
  for (const item of items) {
    const i = heights.indexOf(Math.min(...heights));
    cols[i].push(item);
    heights[i] += item.h / item.w / flex[i];
  }
  return cols;
}

const ORDERED = interleave(ITEMS as Item[]);

function Tile({ item, index }: { item: Item; index: number }) {
  const style = {
    width: SIZES[index % SIZES.length],
    alignSelf: ALIGN[index % ALIGN.length],
    transform: `rotate(${TILT[index % TILT.length]}deg)`,
    aspectRatio: `${item.w} / ${item.h}`,
  };
  const cls =
    "block overflow-hidden rounded-md bg-white/5 shadow-[0_10px_30px_rgba(0,0,0,0.6)] ring-1 ring-white/10";

  if (item.type === "video") {
    return (
      <video
        className={`${cls} object-cover`}
        style={style}
        src={item.src}
        poster={item.poster}
        muted
        loop
        playsInline
        preload="none"
        data-bacheca-video
      />
    );
  }
  // eslint-disable-next-line @next/next/no-img-element
  return <img className={`${cls} object-cover`} style={style} src={item.src} alt="" loading="lazy" decoding="async" />;
}

function Layout({ config, className }: { config: typeof DESKTOP; className: string }) {
  const columns = toColumns(ORDERED, config.flex);
  return (
    <div className={`h-full gap-4 md:gap-6 ${className}`}>
      {columns.map((col, c) => (
        <div key={c} className="bacheca-column relative h-full min-w-0 overflow-hidden" style={{ flex: config.flex[c] }}>
          <div
            className="bacheca-track flex flex-col"
            style={{
              animationDuration: `${config.speed[c]}s`,
              // Ogni colonna parte da un punto diverso del giro.
              animationDelay: `-${(c * 37) % config.speed[c]}s`,
            }}
          >
            {/* Il contenuto è ripetuto due volte per far girare la colonna all'infinito. */}
            {[0, 1].map((copy) =>
              col.map((item, i) => (
                <div key={`${copy}-${i}`} className="flex flex-col pb-4 md:pb-6" aria-hidden={copy === 1}>
                  <Tile item={item} index={c * 3 + i} />
                </div>
              ))
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

export default function Bacheca() {
  const root = useRef<HTMLDivElement>(null);

  // I video partono solo quando sono visibili, per non pesare sul telefono.
  useEffect(() => {
    const videos = root.current?.querySelectorAll<HTMLVideoElement>("[data-bacheca-video]");
    if (!videos?.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const v = e.target as HTMLVideoElement;
          if (e.isIntersecting) v.play().catch(() => {});
          else v.pause();
        }
      },
      { rootMargin: "100px" }
    );
    videos.forEach((v) => observer.observe(v));
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={root} className="bacheca h-full px-3 md:px-6" aria-hidden>
      <Layout config={MOBILE} className="flex md:hidden" />
      <Layout config={DESKTOP} className="hidden md:flex" />
    </div>
  );
}
