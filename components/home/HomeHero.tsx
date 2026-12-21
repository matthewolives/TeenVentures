"use client";

import { useEffect, useRef } from "react";
import Bacheca from "./Bacheca";

// Prima schermata della Home: titolo sopra la bacheca, che si dissolve scorrendo verso il basso.
export default function HomeHero({ title }: { title: string[] }) {
  const board = useRef<HTMLDivElement>(null);
  const titleBox = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const p = Math.min(1, Math.max(0, window.scrollY / (window.innerHeight * 0.75)));
      if (board.current) {
        board.current.style.opacity = String(1 - p);
        board.current.style.transform = `scale(${1 + p * 0.06})`;
      }
      if (titleBox.current) {
        titleBox.current.style.opacity = String(1 - p * 0.9);
        titleBox.current.style.transform = `translateY(${p * -40}px)`;
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section className="relative h-[calc(100svh-4rem)] min-h-[520px] overflow-hidden">
      <div ref={board} className="absolute inset-0 will-change-[opacity,transform]">
        <Bacheca />
        {/* Velature per staccare il titolo dalla bacheca e fonderla col resto della pagina */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_45%_at_50%_50%,rgba(0,0,0,0.88)_0%,rgba(0,0,0,0.6)_55%,rgba(0,0,0,0.15)_100%)]" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black to-transparent" />
      </div>

      <div
        ref={titleBox}
        className="pointer-events-none relative z-10 flex h-full flex-col items-center justify-center px-6 text-center"
      >
        <h1 className="font-bryndan text-5xl leading-[1.05] text-white drop-shadow-[0_4px_30px_rgba(0,0,0,0.9)] sm:text-6xl md:text-7xl lg:text-8xl">
          {title.map((line, i) => (
            <span key={i} className="block">
              {line}
            </span>
          ))}
        </h1>
      </div>

      <div className="bacheca-hint pointer-events-none absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-2xl text-white/60" aria-hidden>
        ↓
      </div>
    </section>
  );
}
