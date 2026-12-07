"use client";

import Reveal from "@/components/Reveal";
import { useLightbox } from "@/components/Lightbox";

// Grid placement per tile: mobile (2 cols) → desktop (6 cols, min-[901px])
const TILES = [
  { src: "/assets/img/pool.webp", alt: "Pool", cap: "Signature pool", cls: "col-span-2 row-span-2 min-[901px]:col-span-3 min-[901px]:row-span-3" },
  { src: "/assets/deck/yoga.webp", alt: "Yoga", cap: "Yoga", cls: "col-span-1 row-span-1 min-[901px]:col-span-1 min-[901px]:row-span-2" },
  { src: "/assets/img/gym-interior.webp", alt: "Gym", cap: "Gym", cls: "col-span-1 row-span-1 min-[901px]:col-span-2 min-[901px]:row-span-2" },
  { src: "/assets/deck/squash.webp", alt: "Squash", cap: "Squash", cls: "col-span-1 row-span-1 min-[901px]:col-span-1 min-[901px]:row-span-2" },
  { src: "/assets/deck/theatre.webp", alt: "Theatre", cap: "Mini theatre", cls: "col-span-1 row-span-1 min-[901px]:col-span-2 min-[901px]:row-span-2" },
];

const AMENITIES =
  "Café · Indoor games · Supermarket · Clinic · Library · Crèche · ATM · Salon · Spa · Guest suites · Co-working · Banquet hall · Meeting room · Table tennis · Badminton";

export default function Clubhouse() {
  const { open } = useLightbox();
  const images = TILES.map(({ src, alt }) => ({ src, alt }));

  const tile = (i: number) => {
    const t = TILES[i];
    return (
      <div
        key={t.src}
        className={`group relative overflow-hidden after:pointer-events-none after:absolute after:inset-0 after:bg-[linear-gradient(transparent_50%,rgba(0,0,0,.55))] after:content-[''] ${t.cls}`}
      >
        <img
          src={t.src}
          alt={t.alt}
          loading="lazy"
          onClick={() => open(images, i)}
          className="absolute inset-0 h-full w-full cursor-zoom-in object-cover transition-transform duration-[1200ms] group-hover:scale-105"
        />
        <span className="pointer-events-none absolute bottom-3 left-3.5 z-[1] text-[11px] uppercase tracking-[0.22em] text-white">
          {t.cap}
        </span>
      </div>
    );
  };

  return (
    <section id="amenities" className="bg-paper px-[clamp(20px,5vw,80px)] py-[clamp(60px,8vw,110px)]">
      <Reveal>
        <div className="grid auto-rows-[150px] grid-cols-2 gap-3 min-[901px]:auto-rows-[clamp(120px,12vw,180px)] min-[901px]:grid-cols-6">
          {/* source order: title, pool, stat, yoga, gym, squash, theatre, list */}
          <div className="col-span-2 row-span-2 flex flex-col justify-between pr-[clamp(0px,2vw,20px)] pt-[clamp(10px,2vw,24px)] min-[901px]:col-span-3">
            <div className="eyebrow text-maroon">Expansive clubhouse</div>
            <h2 className="display text-[clamp(36px,4.6vw,66px)]">
              The heart of <em>community living.</em>
            </h2>
          </div>
          {tile(0)}
          <div className="col-span-1 row-span-1 flex flex-col justify-end bg-maroon p-[22px] text-cream min-[901px]:col-span-2">
            <div className="num text-[clamp(40px,4vw,60px)]">30,000</div>
            <div className="label mt-2.5 text-sage">Sq. ft clubhouse</div>
          </div>
          {tile(1)}
          {tile(2)}
          {tile(3)}
          {tile(4)}
          <div className="col-span-2 row-span-2 flex flex-col justify-center bg-sage-2 p-6 min-[901px]:col-span-3">
            <p className="font-serif text-[clamp(19px,1.7vw,24px)] leading-normal text-forest">{AMENITIES}</p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
