"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Reveal from "./Reveal";

const SLIDES = [
  { src: "/assets/img/villa-dusk.webp", alt: "Villa at dusk" },
  { src: "/assets/img/villa-front.webp", alt: "Villa by day" },
  { src: "/assets/img/villa-angle.webp", alt: "Corner view" },
  { src: "/assets/deck/villa-render-a.webp", alt: "Garden façade" },
];

const SPECS = [
  { n: "4BHK", l: "G+2 triplex" },
  { n: "12 ft", l: "Ground floor" },
  { n: "300–400", l: "Sq. yd plots" },
];

const pad = (n: number) => String(n).padStart(2, "0");

export default function Villas() {
  const [cur, setCur] = useState(0);
  const [paused, setPaused] = useState(false);
  const show = useCallback((k: number) => setCur((k + SLIDES.length) % SLIDES.length), []);
  const curRef = useRef(cur);
  curRef.current = cur;

  // auto-advance every 6.5s until the visitor points at the slider
  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => show(curRef.current + 1), 6500);
    return () => clearInterval(id);
  }, [paused, show]);

  return (
    <section id="villas">
      <Reveal
        className="relative min-h-[720px] overflow-hidden bg-[#111] text-white after:pointer-events-none after:absolute after:inset-0 after:bg-[linear-gradient(0deg,rgba(15,12,10,.8),rgba(15,12,10,0)_55%)] after:content-['']"
      >
        <div onPointerEnter={() => setPaused(true)} className="absolute inset-0">
          {SLIDES.map((s, i) => (
            <img
              key={s.src}
              src={s.src}
              alt={s.alt}
              loading="lazy"
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${
                i === cur ? "opacity-100" : "opacity-0"
              }`}
            />
          ))}
        </div>

        <div className="absolute left-[clamp(18px,4vw,72px)] top-10 z-[2]">
          <div className="eyebrow mb-[18px]">The villas</div>
          <h2 className="display text-[clamp(40px,4.8vw,72px)] [text-shadow:0_2px_30px_rgba(0,0,0,.4)]">
            Room to <em>breathe.</em>
          </h2>
        </div>

        <div
          onPointerEnter={() => setPaused(true)}
          className="absolute inset-x-0 bottom-0 z-[2] flex flex-wrap items-end justify-between gap-6 px-[clamp(18px,4vw,72px)] pb-9"
        >
          <div>
            <div className="flex flex-wrap gap-x-11 gap-y-[18px]">
              {SPECS.map((s) => (
                <div key={s.l}>
                  <div className="num text-[clamp(30px,3vw,44px)]">{s.n}</div>
                  <div className="label mt-2 text-[10px] opacity-75">{s.l}</div>
                </div>
              ))}
            </div>
            <div className="mt-2.5 text-[11px] uppercase tracking-[0.24em] opacity-85" aria-live="polite">
              {SLIDES[cur].alt}
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button
              type="button"
              aria-label="Previous villa image"
              onClick={() => show(cur - 1)}
              className="grid h-[52px] w-[52px] place-items-center rounded-full border border-white/50 transition-colors hover:bg-white hover:text-ink"
            >
              <span className="arrow rotate-180" />
            </button>
            <span className="num text-[15px] tracking-[0.1em]">
              <b>{pad(cur + 1)}</b> / {pad(SLIDES.length)}
            </span>
            <button
              type="button"
              aria-label="Next villa image"
              onClick={() => show(cur + 1)}
              className="grid h-[52px] w-[52px] place-items-center rounded-full border border-white/50 transition-colors hover:bg-white hover:text-ink"
            >
              <span className="arrow" />
            </button>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
