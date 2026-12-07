"use client";

import { useEffect, useState } from "react";

const LINKS = [
  { href: "#overview", label: "Overview" },
  { href: "#villas", label: "Villas" },
  { href: "#plans", label: "Floor Plans" },
  { href: "#sustainability", label: "Zero Waste" },
  { href: "#amenities", label: "Amenities" },
  { href: "#location", label: "Location" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Underline the link of the section in the middle of the viewport
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive("#" + e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    LINKS.forEach((l) => {
      const el = document.querySelector(l.href);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  const close = () => setOpen(false);

  return (
    <>
      <div className="h-1.5 bg-maroon" />
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b bg-cream transition-[box-shadow,border-color] duration-300 ${
          scrolled ? "border-line shadow-[0_10px_30px_-20px_rgba(0,0,0,0.25)]" : "border-transparent"
        }`}
      >
        <div className="mx-auto flex h-[84px] max-w-[1600px] items-center justify-between px-[clamp(20px,3.5vw,64px)] max-[680px]:h-[72px]">
          <a href="#top" className="flex items-center gap-4" aria-label="Prana Villas home" onClick={close}>
            <div className="relative grid h-[54px] w-[54px] flex-none place-items-center overflow-hidden bg-maroon before:absolute before:-left-3.5 before:-top-3.5 before:h-11 before:w-11 before:rounded-full before:bg-sage before:content-[''] max-[680px]:h-11 max-[680px]:w-11">
              <span className="relative translate-x-[5px] translate-y-1 font-serif text-[26px] text-cream max-[680px]:text-[21px]">
                P
              </span>
            </div>
            <div>
              <div className="font-serif text-[28px] font-normal leading-none tracking-[0.2em] max-[680px]:text-[22px] max-[680px]:tracking-[0.16em]">
                PRANA
              </div>
              <div className="mt-1.5 whitespace-nowrap text-[9.5px] uppercase tracking-[0.3em] text-ink-soft min-[1181px]:max-[1360px]:hidden max-[680px]:text-[8px] max-[680px]:tracking-[0.22em]">
                Ultra-premium villas by Cadence Living
              </div>
            </div>
          </a>

          <nav className="flex items-center gap-[clamp(18px,2.4vw,40px)] min-[1181px]:max-[1360px]:gap-5">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className={`group relative whitespace-nowrap py-1.5 text-[12.5px] uppercase tracking-[0.22em] text-ink-soft transition-colors hover:text-ink max-[1180px]:hidden min-[1181px]:max-[1360px]:text-[11px] min-[1181px]:max-[1360px]:tracking-[0.16em]`}
              >
                {l.label}
                <span
                  className={`absolute bottom-0 left-0 h-px bg-maroon transition-[width] duration-300 group-hover:w-full ${
                    active === l.href ? "w-full" : "w-0"
                  }`}
                />
              </a>
            ))}
            <a href="#enquire" className="btn h-12 whitespace-nowrap bg-maroon px-7 text-cream hover:bg-maroon-2 max-[680px]:hidden">
              Enquire Now
            </a>
            <button
              type="button"
              className="relative hidden h-11 w-11 max-[1180px]:block"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((o) => !o)}
            >
              <i className={`absolute inset-x-2.5 h-[1.5px] bg-ink transition-all duration-300 ${open ? "top-[22px] rotate-45" : "top-4"}`} />
              <i className={`absolute inset-x-2.5 top-[22px] h-[1.5px] bg-ink transition-all duration-300 ${open ? "opacity-0" : ""}`} />
              <i className={`absolute inset-x-2.5 h-[1.5px] bg-ink transition-all duration-300 ${open ? "top-[22px] -rotate-45" : "top-7"}`} />
            </button>
          </nav>
        </div>
      </header>

      <div
        id="mobile-menu"
        className={`fixed inset-x-0 bottom-0 top-[84px] z-[49] flex flex-col gap-1 bg-cream px-[clamp(20px,5vw,80px)] py-[30px] transition-transform duration-[450ms] ease-out min-[1181px]:hidden max-[680px]:top-[72px] ${
          open ? "visible translate-y-0" : "invisible -translate-y-[110%]"
        }`}
      >
        {[...LINKS, { href: "#enquire", label: "Enquire Now" }].map((l) => (
          <a key={l.href} href={l.href} onClick={close} className="border-b border-line py-2.5 font-serif text-[34px]">
            {l.label}
          </a>
        ))}
      </div>
    </>
  );
}
