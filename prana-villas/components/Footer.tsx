import Reveal from "@/components/Reveal";

export default function Footer() {
  return (
    <footer id="footer" className="bg-ink text-cream">
      <div className="relative overflow-hidden px-[clamp(20px,5vw,80px)] py-[clamp(70px,9vw,130px)]">
        <div className="absolute inset-0 opacity-30">
          <img src="/assets/img/aerial-roads.webp" alt="" loading="lazy" className="h-full w-full object-cover" />
        </div>
        <Reveal className="relative flex flex-wrap items-end justify-between gap-[30px]">
          <h3 className="display max-w-[900px] text-[clamp(46px,6.4vw,104px)]">
            Let&apos;s grow together <em className="text-sage">and create more success stories.</em>
          </h3>
          <a className="btn btn-solid" href="#enquire">
            Register EOI
          </a>
        </Reveal>
      </div>

      <div className="grid grid-cols-1 gap-[30px] border-t border-white/12 px-[clamp(20px,5vw,80px)] pb-7 pt-10 min-[761px]:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <div className="font-serif text-[26px] tracking-[0.2em]">PRANA</div>
          <p className="py-[3px] text-[14px] text-cream/65">Villas by Cadence Living</p>
        </div>
        <div>
          <h5 className="mb-2.5 text-[11px] font-normal uppercase tracking-[0.26em] text-sage">Site</h5>
          <p className="py-[3px] text-[14px] text-cream/65">Mansanpalle, ORR Exit 15, Hyderabad</p>
        </div>
        <div>
          <h5 className="mb-2.5 text-[11px] font-normal uppercase tracking-[0.26em] text-sage">Legal</h5>
          <p className="py-[3px] text-[14px] text-cream/65">
            RERA No: to be added · © <span className="num">2026</span> Cadence Living
          </p>
        </div>
      </div>
    </footer>
  );
}
