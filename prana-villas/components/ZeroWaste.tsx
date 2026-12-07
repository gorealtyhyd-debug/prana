"use client";

import Reveal from "@/components/Reveal";
import { useLightbox } from "@/components/Lightbox";

const CARDS = [
  { src: "/assets/deck/solar-roof.webp", alt: "Rooftop solar panels", title: "Rooftop solar", text: "Every villa is fitted with solar provisions for clean energy." },
  { src: "/assets/img/wetland.webp", alt: "Wetland and lake", title: "Serene lake", text: "A water body that recharges groundwater and supports local ecology." },
  { src: "/assets/deck/compost.webp", alt: "Organic compost", title: "Organic to manure", text: "All organic waste is processed into natural manure." },
  { src: "/assets/deck/ev-charging.webp", alt: "EV charging", title: "EV charging", text: "An EV charging provision in every villa." },
  { src: "/assets/deck/lake-stream.webp", alt: "Water over rocks", title: "Rainwater harvesting", text: "Rain is captured and returned to the ground, not lost to drains." },
  { src: "/assets/img/garden-flowers.webp", alt: "Native planting", title: "Native landscape", text: "Native trees and shrubs keep the community cool and green." },
];

export default function ZeroWaste() {
  const { open } = useLightbox();
  const images = CARDS.map(({ src, alt }) => ({ src, alt }));

  return (
    <section id="sustainability" className="bg-forest px-[clamp(20px,5vw,80px)] py-[clamp(60px,8vw,110px)] text-cream">
      <Reveal>
        <div className="mb-[50px] grid grid-cols-1 items-end gap-x-20 gap-y-[30px] min-[901px]:grid-cols-2">
          <div>
            <div className="eyebrow mb-[22px] text-sage">Zero waste villa community</div>
            <h2 className="display text-[clamp(38px,5vw,66px)] [&_em]:text-sage">
              Live sustainably.
              <br />
              <em>Leave nothing behind.</em>
            </h2>
          </div>
          <p className="lede !text-cream/75">
            Closed-loop resource management, renewable energy, water-positive design and green mobility, built in from day one.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-[22px] min-[601px]:grid-cols-2 min-[901px]:grid-cols-3">
          {CARDS.map((c, i) => (
            <article
              key={c.title}
              className="group border border-white/12 bg-white/[0.04] transition-colors duration-400 hover:bg-white/[0.08]"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src={c.src}
                  alt={c.alt}
                  loading="lazy"
                  onClick={() => open(images, i)}
                  className="absolute inset-0 h-full w-full cursor-zoom-in object-cover transition-transform duration-[1200ms] group-hover:scale-[1.06]"
                />
                <span className="num absolute left-3.5 top-3 bg-[rgb(21_42_33/0.6)] px-2.5 py-1.5 text-[12px] tracking-[0.14em] text-white">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <div className="px-6 pb-7 pt-6">
                <h3 className="mb-2 font-serif text-[26px] font-normal leading-[1.15] text-white">{c.title}</h3>
                <p className="text-[15px] text-cream/72">{c.text}</p>
              </div>
            </article>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
