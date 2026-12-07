"use client";

import { useState } from "react";
import Reveal from "@/components/Reveal";
import { useLightbox } from "@/components/Lightbox";

type Cat = "villa" | "club" | "land" | "sport";

const FILTERS: { key: "all" | Cat; label: string }[] = [
  { key: "all", label: "All" },
  { key: "villa", label: "Villas" },
  { key: "club", label: "Clubhouse" },
  { key: "land", label: "Landscape" },
  { key: "sport", label: "Sports" },
];

const ITEMS: { c: Cat; src: string; alt: string; cap: string }[] = [
  { c: "villa", src: "/assets/img/villa-front.webp", alt: "Villa front", cap: "Villa" },
  { c: "club", src: "/assets/img/pool.webp", alt: "Pool", cap: "Pool" },
  { c: "land", src: "/assets/img/garden-path.webp", alt: "Garden path", cap: "Gardens" },
  { c: "sport", src: "/assets/deck/tennis.webp", alt: "Tennis court", cap: "Tennis" },
  { c: "villa", src: "/assets/img/villa-angle.webp", alt: "Villa corner", cap: "Villa" },
  { c: "club", src: "/assets/deck/yoga.webp", alt: "Yoga hall", cap: "Yoga hall" },
  { c: "land", src: "/assets/img/wetland.webp", alt: "Wetland", cap: "Wetland" },
  { c: "sport", src: "/assets/deck/track.webp", alt: "Running track", cap: "Track" },
  { c: "villa", src: "/assets/deck/villa-render-a.webp", alt: "Garden façade", cap: "Villa" },
  { c: "club", src: "/assets/deck/theatre.webp", alt: "Mini theatre", cap: "Theatre" },
  { c: "land", src: "/assets/img/garden-flowers.webp", alt: "Flowering shrubs", cap: "Native plants" },
  { c: "sport", src: "/assets/deck/cricket.webp", alt: "Cricket", cap: "Cricket" },
];

const pad = (n: number) => String(n).padStart(2, "0");

export default function Gallery() {
  const [filter, setFilter] = useState<"all" | Cat>("all");
  const { open } = useLightbox();
  const visible = ITEMS.filter((it) => filter === "all" || it.c === filter);

  return (
    <section id="gallery" className="bg-paper px-[clamp(20px,5vw,80px)] py-[clamp(60px,8vw,110px)] text-center">
      <Reveal>
        <div className="eyebrow mb-5 justify-center text-maroon">Gallery</div>
        <h3 className="display mb-[34px] text-[clamp(40px,5vw,68px)]">
          See life <em>at Prana.</em>
        </h3>

        <div className="mb-10 flex flex-wrap justify-center gap-2" role="tablist" aria-label="Filter gallery">
          {FILTERS.map((f) => {
            const on = filter === f.key;
            const count = f.key === "all" ? ITEMS.length : ITEMS.filter((i) => i.c === f.key).length;
            return (
              <button
                key={f.key}
                type="button"
                role="tab"
                aria-selected={on}
                onClick={() => setFilter(f.key)}
                className={`h-11 rounded-full border px-[22px] text-[11.5px] uppercase tracking-[0.2em] transition-all duration-300 ${
                  on ? "border-ink bg-ink text-cream" : "border-line text-ink-soft hover:border-ink hover:text-ink"
                }`}
              >
                {f.label}
                <span className="num ml-1.5 text-[11px] opacity-70">{pad(count)}</span>
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-2 gap-3 text-left min-[761px]:grid-cols-4">
          {visible.map((it, i) => (
            <figure key={it.src} className="group relative aspect-[4/5] overflow-hidden">
              <img
                src={it.src}
                alt={it.alt}
                loading="lazy"
                onClick={() => open(visible.map(({ src, alt }) => ({ src, alt })), i)}
                className="h-full w-full cursor-zoom-in object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              <figcaption className="absolute bottom-3 left-3 bg-cream px-3 py-1.5 text-[10px] uppercase tracking-[0.2em]">
                {it.cap}
              </figcaption>
            </figure>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
