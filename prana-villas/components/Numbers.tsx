import Reveal from "./Reveal";

const STATS = [
  { n: "55", l: "Acres" },
  { n: "390", l: "Villas" },
  { n: "30K", l: "Sft clubhouse" },
  { n: "3", l: "Acre park" },
  { n: "2.5", l: "Acre stadium" },
];

// Circle styles by position: 2nd is maroon, 4th is sage, odd ones drop lower (on wide screens)
const TONE = [
  "border-line",
  "border-maroon bg-maroon text-sage",
  "border-line",
  "border-sage bg-sage text-maroon",
  "border-line",
];
const OFFSET = [
  "mt-10 max-[700px]:mt-0",
  "max-[700px]:mt-5",
  "mt-10 max-[700px]:mt-0",
  "max-[700px]:mt-5",
  "mt-10 max-[700px]:mt-0",
];

export default function Numbers() {
  return (
    <section id="numbers" className="bg-paper">
      <Reveal className="grid grid-cols-5 gap-[clamp(10px,2vw,28px)] px-[clamp(18px,4vw,72px)] py-[clamp(50px,7vw,100px)] max-[700px]:grid-cols-3">
        {STATS.map((s, i) => (
          <div
            key={s.l}
            className={`grid aspect-square place-items-center rounded-full border text-center transition-transform duration-500 hover:-translate-y-1.5 ${TONE[i]} ${OFFSET[i]}`}
          >
            <div>
              <div className="num text-[clamp(28px,4vw,60px)]">{s.n}</div>
              <div className="label mt-2 px-2 text-[clamp(8px,0.8vw,10px)]">{s.l}</div>
            </div>
          </div>
        ))}
      </Reveal>
    </section>
  );
}
