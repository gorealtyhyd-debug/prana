"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const SLIDES = [
  { src: "/assets/img/villa-dusk.webp", alt: "Prana villa elevation at dusk" },
  { src: "/assets/img/villa-front.webp", alt: "Prana villa front elevation in daylight" },
  { src: "/assets/img/aerial-roads.webp", alt: "Aerial view of tree-lined 50 ft avenue between villa rows" },
  { src: "/assets/img/clubhouse.webp", alt: "Clubhouse at dusk" },
  { src: "/assets/img/villa-angle.webp", alt: "Corner perspective of a Prana villa" },
];

const pad = (n: number) => String(n).padStart(2, "0");

/** Counts up from 0 once mounted (used for the 390 villas stat). */
function useCountUp(end: number, start: boolean) {
  const [v, setV] = useState(end);
  useEffect(() => {
    if (!start) return;
    let raf = 0;
    const t0 = performance.now();
    const step = (t: number) => {
      const p = Math.min((t - t0) / 1600, 1);
      setV(Math.round(end * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    setV(0);
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [end, start]);
  return v;
}

export default function Hero() {
  const [cur, setCur] = useState(0);
  const [shown, setShown] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const villas = useCountUp(390, shown);

  const go = useCallback((i: number) => setCur((i + SLIDES.length) % SLIDES.length), []);

  // advance every 6s; restarting the timer whenever the slide changes (incl. thumbnail clicks)
  useEffect(() => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => go(cur + 1), 6000);
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, [cur, go]);

  useEffect(() => {
    const id = requestAnimationFrame(() => setShown(true));
    return () => cancelAnimationFrame(id);
  }, []);

  const rv = (delay: string) =>
    `transition-[opacity,transform] duration-[1300ms] ease-[cubic-bezier(.2,.7,.2,1)] ${delay} ${
      shown ? "opacity-100 translate-y-0" : "opacity-0 translate-y-[34px]"
    }`;

  return (
    <section
      id="top"
      className="relative flex min-h-svh items-center overflow-hidden bg-[#1b1712] pt-[90px] text-white max-[680px]:pt-[78px]"
    >
      {/* crossfading slides */}
      <div className="absolute inset-0 after:absolute after:inset-0 after:bg-[linear-gradient(90deg,rgba(18,14,10,.82)_0%,rgba(18,14,10,.55)_42%,rgba(18,14,10,.15)_75%,rgba(18,14,10,.08)_100%),linear-gradient(0deg,rgba(18,14,10,.55)_0%,rgba(18,14,10,0)_35%)] after:content-[''] max-[680px]:after:bg-[linear-gradient(180deg,rgba(18,14,10,.55),rgba(18,14,10,.75)_45%,rgba(18,14,10,.9))]">
        {SLIDES.map((s, i) => (
          <img
            key={s.src}
            src={s.src}
            alt={s.alt}
            fetchPriority={i === 0 ? "high" : "auto"}
            className={`absolute inset-0 h-full w-full object-cover transition-[opacity,transform] [transition-duration:1.6s,8s] [transition-timing-function:ease,ease-out] max-[680px]:object-[65%_50%] ${
              i === cur ? "scale-100 opacity-100" : "scale-[1.08] opacity-0"
            }`}
          />
        ))}
      </div>

      <div className="relative mx-auto w-full max-w-[1600px] px-[clamp(20px,4vw,80px)] pb-11 pt-[clamp(28px,5vh,70px)]">
        <div className={`eyebrow mb-[clamp(28px,4vh,44px)] text-white/85 ${rv("delay-0")}`}>
          Cadence Living · Prana Villas · Mansanpalle
        </div>
        <h1 className={`display max-w-[1100px] text-[clamp(50px,6.6vw,112px)] ${rv("delay-[120ms]")}`}>
          Made for tomorrow,
          <br />
          <em>quietly</em> green.
        </h1>
        <p
          className={`my-[clamp(18px,2.6vh,30px)] mb-[clamp(22px,3vh,34px)] max-w-[700px] text-[clamp(16px,1.35vw,20px)] leading-[1.75] text-white/90 ${rv("delay-[240ms]")}`}
        >
          Prana Villas by Cadence Living —{" "}
          <b className="font-normal text-white">390 ultra-premium G+2 4BHK villas across 55 acres</b> at Mansanpalle
          (Exit 15), Hyderabad. A zero-waste, low-density gated community with a 30,000 sft clubhouse, a 3-acre
          central park and a 2.5-acre cricket stadium.
        </p>

        <div className={`mb-7 flex max-w-[720px] max-[680px]:flex-col ${rv("delay-[240ms]")}`}>
          <div className="flex-[1.45] bg-cream px-7 py-[18px] text-ink">
            <div className="label text-ink-soft">Plot sizes</div>
            <div className="num mt-2 text-[clamp(34px,3.6vw,52px)]">
              300–400
              <small className="ml-2.5! text-[12px]! uppercase tracking-[0.22em]! text-ink-soft">Sq. Yds</small>
            </div>
          </div>
          <div className="flex-1 bg-[rgba(90,29,18,.88)] px-[26px] py-[18px] backdrop-blur-md">
            <div className="label text-sage">Presale · Now inviting EOIs</div>
            <p className="mt-2 text-[15px] leading-[1.55]">EOI open · Priority allotment for early buyers</p>
          </div>
        </div>

        <div className={`flex flex-wrap gap-4 ${rv("delay-[360ms]")}`}>
          <a href="#enquire" className="btn btn-solid max-[680px]:flex-[1_1_100%]">
            Enquire Now
          </a>
          <a href="#villas" className="btn btn-ghost max-[680px]:flex-[1_1_100%]">
            Villa Configurations
          </a>
          <a href="#plans" className="btn btn-ghost max-[680px]:flex-[1_1_100%]">
            Floor Plans
          </a>
        </div>

        <div
          className={`mt-[clamp(22px,3vh,36px)] grid max-w-[860px] grid-cols-[repeat(4,auto)] gap-[clamp(24px,4vw,70px)] border-t border-white/25 pt-[22px] max-[680px]:grid-cols-2 max-[680px]:gap-x-5 max-[680px]:gap-y-[26px] ${rv("delay-[360ms]")}`}
        >
          {[
            { n: "55 Acres", l: "Total land parcel" },
            { n: villas.toLocaleString("en-IN"), l: "G+2 villas" },
            { n: "30,000", l: "Sft clubhouse" },
            { n: "50/40 ft", l: "Internal roads" },
          ].map((s) => (
            <div key={s.l}>
              <div className="num text-[clamp(36px,3.6vw,54px)]">{s.n}</div>
              <div className="label mt-3 text-[10.5px] text-white/75">{s.l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* slide counter + thumbnails (wide screens only) */}
      <div className="absolute bottom-12 right-[clamp(20px,4vw,80px)] z-[2] hidden items-end gap-[22px] min-[1181px]:flex">
        <div className="num text-[13px] tracking-[0.2em] text-white/80">
          <b className="mr-1.5 text-[26px] font-light tracking-normal text-white">{pad(cur + 1)}</b>/ {pad(SLIDES.length)}
        </div>
        <div className="flex gap-2.5">
          {SLIDES.map((s, i) => (
            <button
              key={s.src}
              type="button"
              aria-label={`Slide ${i + 1}`}
              aria-current={i === cur}
              onClick={() => go(i)}
              className={`relative h-10 w-14 overflow-hidden outline-offset-[3px] transition-opacity duration-300 ${
                i === cur ? "opacity-100" : "opacity-55"
              }`}
            >
              <img src={s.src} alt="" className="h-full w-full object-cover" />
              {i === cur && <span key={cur} className="absolute bottom-0 left-0 h-0.5 w-0 animate-progress bg-sage" />}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
