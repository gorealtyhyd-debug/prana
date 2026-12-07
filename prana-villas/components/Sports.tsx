"use client";

import { useState } from "react";
import Reveal from "@/components/Reveal";

const SPOTS = [
  { left: "37%", top: "42%", tip: "Cricket stadium · 2.5 acres", name: "Cricket stadium" },
  { left: "22%", top: "12%", tip: "Floodlit courts", name: "Floodlit courts" },
  { left: "70%", top: "20%", tip: "Amphitheatre", name: "Amphitheatre" },
  { left: "40%", top: "78%", tip: "Clubhouse", name: "Clubhouse" },
  { left: "8%", top: "52%", tip: "Jogging track", name: "Jogging track" },
];

export default function Sports() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section id="sports" className="bg-forest-2 px-[clamp(20px,5vw,80px)] py-[clamp(60px,8vw,110px)] text-cream">
      <Reveal>
        <div className="mb-10 grid grid-cols-1 items-end gap-x-20 gap-y-6 min-[901px]:grid-cols-2">
          <div>
            <div className="eyebrow mb-5 text-sage">Explore the arena</div>
            <h2 className="display text-[clamp(38px,5vw,66px)] [&_em]:text-sage">
              An entire park <em>for play.</em>
            </h2>
          </div>
          <p className="lede !text-cream/72">
            Tap or hover the markers to explore the cricket ground, courts, amphitheatre and clubhouse.
          </p>
        </div>

        <div className="relative aspect-[900/515]">
          <img
            src="/assets/img/arena-aerial.webp"
            alt="Aerial view of the sports arena"
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover"
          />
          {SPOTS.map((s, i) => (
            <div
              key={s.name}
              className="group absolute z-[2] -translate-x-1/2 -translate-y-1/2"
              style={{ left: s.left, top: s.top }}
            >
              <button
                type="button"
                aria-label={s.tip}
                aria-expanded={active === i}
                onClick={() => setActive(active === i ? null : i)}
                className="num relative grid h-[26px] w-[26px] place-items-center rounded-full bg-sage text-[10px] text-forest min-[901px]:h-[34px] min-[901px]:w-[34px] min-[901px]:text-[12px]"
              >
                <span
                  aria-hidden
                  className="pointer-events-none absolute -inset-2 animate-pulse-ring rounded-full border border-sage"
                />
                {i + 1}
              </button>
              <span
                className={`pointer-events-none absolute bottom-[calc(100%+12px)] left-1/2 hidden -translate-x-1/2 whitespace-nowrap bg-cream px-3.5 py-2.5 text-[11px] uppercase tracking-[0.18em] text-ink transition-all duration-300 min-[901px]:block ${
                  active === i
                    ? "translate-y-0 opacity-100"
                    : "translate-y-1.5 opacity-0 group-hover:translate-y-0 group-hover:opacity-100"
                }`}
              >
                {s.tip}
              </span>
            </div>
          ))}
        </div>

        <ul className="mt-[30px] grid grid-cols-2 border-t border-white/14 min-[901px]:grid-cols-5">
          {SPOTS.map((s, i) => (
            <li
              key={s.name}
              className={`flex items-baseline gap-2.5 pr-3.5 pt-4 text-[13.5px] transition-colors ${
                active === i ? "text-sage" : ""
              }`}
            >
              <span className="num text-[13px] text-sage">{String(i + 1).padStart(2, "0")}</span>
              {s.name}
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
