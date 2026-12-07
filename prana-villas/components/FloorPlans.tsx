"use client";

import { useState } from "react";
import Reveal from "@/components/Reveal";
import { useLightbox } from "@/components/Lightbox";

type Floor = [name: string, file: string, sft: number];
type Plan = { t: string; s: string; pk: number; f: Floor[] };
type Key = "e" | "w" | "b";

const PLANS: Record<Key, Plan> = {
  e: {
    t: "300 Sq.Yd East",
    s: "G+2 · 4BHK · East facing",
    pk: 163,
    f: [["Ground", "300e-g", 1392], ["First", "300e-1", 1542], ["Second", "300e-2", 657]],
  },
  w: {
    t: "300 Sq.Yd West",
    s: "G+2 · 4BHK · West facing",
    pk: 194,
    f: [["Ground", "300w-g", 1357], ["First", "300w-1", 1536], ["Second", "300w-2", 707]],
  },
  b: {
    t: "406 Sq.Yd Style B",
    s: "Lower ground + upper ground + first · with lift",
    pk: 197,
    f: [["Lower ground", "406-lg", 1628], ["Upper ground", "406-ug", 1864], ["First", "406-1", 1616]],
  },
};

const TABS: { k: Key; label: string }[] = [
  { k: "e", label: "300 Sq.Yd · East" },
  { k: "w", label: "300 Sq.Yd · West" },
  { k: "b", label: "406 Sq.Yd · Style B" },
];

const fmt = (n: number) => n.toLocaleString("en-IN");
const src = (file: string) => `/assets/plans/${file}.webp`;

export default function FloorPlans() {
  const [type, setType] = useState<Key>("e");
  const [floor, setFloor] = useState(0);
  const { open } = useLightbox();

  const plan = PLANS[type];
  const total = plan.f.reduce((s, f) => s + f[2], 0);
  const current = plan.f[floor];
  const alt = `${plan.t} ${current[0].toLowerCase()} floor plan`;

  return (
    <section id="plans" className="bg-cream-2 px-[clamp(20px,5vw,80px)] py-[clamp(60px,8vw,110px)]">
      <Reveal>
        <div className="mb-11 grid grid-cols-1 items-end gap-x-20 gap-y-[30px] min-[901px]:grid-cols-2">
          <div>
            <div className="eyebrow mb-[22px] text-maroon">Floor plans</div>
            <h2 className="display text-[clamp(38px,5vw,68px)]">
              Choose the plan
              <br />
              <em>that fits your life.</em>
            </h2>
          </div>
          <p className="lede">
            Conceptual plans by RKA Architects. Choose a villa type, then step through each floor.
          </p>
        </div>

        <div className="mb-8 flex flex-wrap gap-2.5" role="tablist">
          {TABS.map(({ k, label }) => (
            <button
              key={k}
              type="button"
              role="tab"
              aria-selected={type === k}
              onClick={() => {
                setType(k);
                setFloor(0);
              }}
              className={`h-[46px] rounded-full border px-[22px] text-[11.5px] uppercase tracking-[0.2em] transition-all duration-300 ${
                type === k
                  ? "border-ink bg-ink text-cream"
                  : "border-line text-ink-soft hover:border-ink hover:text-ink"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 items-start gap-[clamp(30px,5vw,70px)] min-[901px]:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)]">
          <div>
            <h3 className="mb-1.5 font-serif text-[clamp(32px,3.2vw,46px)] font-light leading-[1.15]">{plan.t}</h3>
            <p className="mb-6 text-ink-soft">{plan.s}</p>
            <table className="mb-7 w-full border-collapse">
              <tbody>
                {plan.f.map(([name, , sft]) => (
                  <tr key={name}>
                    <td className="border-b border-line py-3.5 text-[15.5px]">{name} floor</td>
                    <td className="num border-b border-line py-3.5 text-right text-[19px]">{fmt(sft)} sft</td>
                  </tr>
                ))}
                <tr>
                  <td className="border-b border-line py-3.5 text-[15.5px]">Parking</td>
                  <td className="num border-b border-line py-3.5 text-right text-[19px]">{plan.pk} sft</td>
                </tr>
                <tr>
                  <td className="pt-5 text-[11px] font-normal uppercase tracking-[0.26em]">Total built-up</td>
                  <td className="num pt-5 text-right text-[38px] text-maroon">{fmt(total)} sft</td>
                </tr>
              </tbody>
            </table>
            <a className="btn btn-dark" href="#enquire">
              Request brochure <span className="arrow" />
            </a>
          </div>

          <div>
            <div className="mb-3.5 grid grid-cols-3 gap-2.5">
              {plan.f.map(([name, file], i) => (
                <button
                  key={file}
                  type="button"
                  onClick={() => setFloor(i)}
                  className={`border bg-paper px-[7px] pb-[9px] pt-[7px] text-left transition-colors ${
                    floor === i ? "border-maroon shadow-[inset_0_-3px_0_var(--color-maroon)]" : "border-line"
                  }`}
                >
                  <div className="mb-[7px] h-[60px] overflow-hidden bg-white min-[901px]:h-20">
                    <img src={src(file)} alt="" className="h-full w-full object-cover object-[center_40%]" />
                  </div>
                  <span className="text-[10px] uppercase tracking-[0.18em] text-ink-soft">{name}</span>
                </button>
              ))}
            </div>
            <div className="grid place-items-center border border-line bg-paper p-2 min-[901px]:min-h-[460px] min-[901px]:p-[18px]">
              <img
                key={current[1]}
                src={src(current[1])}
                alt={alt}
                onClick={() => open([{ src: src(current[1]), alt }], 0)}
                className="max-h-[560px] w-auto cursor-zoom-in"
              />
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
