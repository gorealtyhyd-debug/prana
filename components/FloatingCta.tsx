"use client";

import { useEffect, useState } from "react";

/** Fixed "Register EOI" pill: appears after the first screen, hides once the enquiry form is on screen. */
export default function FloatingCta() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const update = () => {
      const enquire = document.getElementById("enquire");
      const enquireBelow = !enquire || enquire.getBoundingClientRect().top > window.innerHeight;
      setShow(window.scrollY > window.innerHeight * 0.8 && enquireBelow);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <a
      href="#enquire"
      aria-hidden={!show}
      tabIndex={show ? 0 : -1}
      className={`fixed bottom-[22px] right-[22px] z-40 flex h-[54px] items-center gap-2.5 rounded-full bg-maroon px-[26px] text-[12px] uppercase tracking-[0.22em] text-cream shadow-[0_14px_30px_-10px_rgb(63_20_12/0.6)] transition-transform duration-[400ms] max-[680px]:bottom-4 max-[680px]:left-4 max-[680px]:right-4 max-[680px]:justify-center ${
        show ? "translate-y-0" : "translate-y-[120px]"
      }`}
    >
      <span className="relative h-2 w-2 rounded-full bg-sage">
        <span className="absolute inset-0 animate-pulse-ring rounded-full bg-sage" />
      </span>
      Register EOI
    </a>
  );
}
