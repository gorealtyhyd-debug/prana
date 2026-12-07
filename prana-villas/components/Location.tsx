"use client";

import Reveal from "@/components/Reveal";
import { useLightbox } from "@/components/Lightbox";

const MAP = { src: "/assets/deck/location-map.webp", alt: "Location map" };

const LEGEND = [
  { t: "ORR Exit 15", s: "Direct ring-road access" },
  { t: "Rajiv Gandhi Int'l Airport", s: "Airport corridor" },
  { t: "GMR Aerocity", s: "1,500-acre business & leisure hub" },
  { t: "Fab City & E-City", s: "Industrial and electronics hubs" },
  { t: "Gachibowli", s: "Via the Outer Ring Road" },
];

// Pin position on the map image (percent of the map box), placed on the PRANA marker.
const PIN = { left: "18%", top: "75%" };

export default function Location() {
  const { open } = useLightbox();

  return (
    <section id="location" className="bg-paper px-[clamp(20px,5vw,80px)] py-[clamp(60px,8vw,110px)]">
      <Reveal>
        <div className="mb-[46px] text-center">
          <div className="eyebrow mb-[18px] justify-center text-maroon">Location</div>
          <h3 className="display text-[clamp(40px,5vw,68px)]">
            Everything <em>within reach.</em>
          </h3>
        </div>

        <div className="grid grid-cols-1 border border-line min-[861px]:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
          <div className="relative border-b border-line bg-white p-5 min-[861px]:border-b-0 min-[861px]:border-r">
            <img
              src={MAP.src}
              alt={MAP.alt}
              loading="lazy"
              onClick={() => open([MAP], 0)}
              className="w-full cursor-zoom-in"
            />
            <div className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2" style={PIN}>
              <i className="relative block h-[22px] w-[22px] rounded-full border-4 border-sage bg-maroon">
                <span className="absolute -inset-[14px] animate-pulse-ring rounded-full border border-maroon" />
              </i>
              <span className="absolute left-[30px] top-[-4px] whitespace-nowrap bg-maroon px-2.5 py-1.5 text-[10px] uppercase tracking-[0.22em] text-cream">
                Prana
              </span>
            </div>
          </div>

          <ol className="p-7">
            {LEGEND.map((l, i) => (
              <li
                key={l.t}
                className="grid grid-cols-[44px_minmax(0,1fr)] items-baseline gap-2.5 border-b border-line py-3.5 last:border-b-0"
              >
                <span className="num text-[22px] text-maroon">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <b className="block text-[15px] font-normal">{l.t}</b>
                  <small className="text-[13px] text-ink-soft">{l.s}</small>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Reveal>
    </section>
  );
}
