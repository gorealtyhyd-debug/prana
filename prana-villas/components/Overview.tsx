"use client";

import Reveal from "./Reveal";
import { useLightbox } from "./Lightbox";

const IMAGES = [
  { src: "/assets/img/villa-angle.webp", alt: "Villa corner view" },
  { src: "/assets/img/garden-path.webp", alt: "Garden path" },
];

const POINTS = [
  "Ultra low-density premium villa community",
  "Rooftop solar and zero-energy design",
  "High-growth corridor near Aerocity and the airport",
  "Exclusive 30,000 sft clubhouse",
  "40–50 ft tree-lined internal roads",
];

export default function Overview() {
  const { open } = useLightbox();

  return (
    <section id="overview">
      <Reveal className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] items-center gap-[clamp(40px,6vw,100px)] px-[clamp(18px,4vw,72px)] py-[clamp(60px,8vw,120px)] max-[900px]:grid-cols-[minmax(0,1fr)]">
        <div className="relative pb-[60px]">
          <img
            src={IMAGES[0].src}
            alt={IMAGES[0].alt}
            loading="lazy"
            onClick={() => open(IMAGES, 0)}
            className="aspect-[4/5] w-4/5 cursor-zoom-in object-cover"
          />
          <img
            src={IMAGES[1].src}
            alt={IMAGES[1].alt}
            loading="lazy"
            onClick={() => open(IMAGES, 1)}
            className="absolute bottom-0 right-0 aspect-square w-[46%] cursor-zoom-in border-[10px] border-cream object-cover"
          />
          <div className="absolute right-[8%] top-[30px] grid h-32 w-32 place-items-center rounded-full bg-sage text-center text-maroon">
            <div>
              <div className="num text-[38px]">01</div>
              <div className="label mt-1.5 text-[9px]">
                Zero waste
                <br />
                community
              </div>
            </div>
          </div>
        </div>

        <div>
          <div className="eyebrow mb-6 text-maroon">The address</div>
          <h2 className="display mb-[22px] text-[clamp(40px,4.8vw,70px)]">
            A premium address,
            <br />
            <em>made for tomorrow.</em>
          </h2>
          <p className="lede">
            An ultra low-density community where every resource is valued and nothing goes to waste.
          </p>
          <ol className="mt-[34px] border-t border-line">
            {POINTS.map((p, i) => (
              <li key={p} className="grid grid-cols-[52px_minmax(0,1fr)] border-b border-line py-4">
                <span className="num pt-1 text-[15px] text-maroon">{String(i + 1).padStart(2, "0")}</span>
                <span>{p}</span>
              </li>
            ))}
          </ol>
        </div>
      </Reveal>
    </section>
  );
}
