"use client";

import { useRef, useState, type FormEvent } from "react";
import Reveal from "@/components/Reveal";

const MOBILE = /^(\+?91)?[6-9]\d{9}$/;

const inputCls =
  "h-[54px] w-full border bg-white px-4 text-[16px] outline-none transition-colors focus:border-maroon";

export default function Enquire() {
  const nameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const [bad, setBad] = useState<{ name?: boolean; phone?: boolean }>({});
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const name = nameRef.current?.value.trim() ?? "";
    const phone = (phoneRef.current?.value ?? "").replace(/[\s-]/g, "");
    const next = { name: name.length <= 1, phone: !MOBILE.test(phone) };
    setBad(next);
    if (next.name) return nameRef.current?.focus();
    if (next.phone) return phoneRef.current?.focus();

    // TODO: connect to CRM / email endpoint — send { name, phone, email } here before showing the thank-you.
    setSent(true);
  };

  return (
    <section
      id="enquire"
      className="relative isolate grid min-h-[720px] place-items-center px-[clamp(20px,5vw,80px)] py-[clamp(80px,10vw,150px)]"
    >
      <div className="absolute inset-0 -z-10 after:absolute after:inset-0 after:bg-[linear-gradient(rgb(18_14_10/0.45),rgb(18_14_10/0.7))] after:content-['']">
        <img src="/assets/img/villa-dusk.webp" alt="" loading="lazy" className="h-full w-full object-cover" />
      </div>

      <Reveal className="w-full max-w-[560px]">
        <form
          noValidate
          onSubmit={onSubmit}
          className="w-full bg-[rgb(251_248_241/0.96)] p-[clamp(28px,4vw,50px)] text-center"
        >
          {!sent ? (
            <div>
              <div className="eyebrow mb-4 justify-center text-maroon">Presale open</div>
              <h3 className="display mb-2.5 text-[clamp(36px,4vw,54px)]">
                Reserve your <em>place.</em>
              </h3>
              <p className="mb-7 text-ink-soft">
                Priority allotment for early buyers. Plots of <span className="num">300–400</span> sq yd.
              </p>

              <div className="grid grid-cols-1 gap-3 min-[561px]:grid-cols-2">
                <label htmlFor="enq-name" className="sr-only">Full name</label>
                <input
                  ref={nameRef}
                  id="enq-name"
                  name="name"
                  placeholder="Full name"
                  autoComplete="name"
                  required
                  aria-invalid={bad.name || undefined}
                  className={`${inputCls} ${bad.name ? "border-[#a3321e]" : "border-line"}`}
                />
                <label htmlFor="enq-phone" className="sr-only">Mobile number</label>
                <input
                  ref={phoneRef}
                  id="enq-phone"
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  placeholder="Mobile number"
                  autoComplete="tel"
                  required
                  aria-invalid={bad.phone || undefined}
                  className={`${inputCls} ${bad.phone ? "border-[#a3321e]" : "border-line"}`}
                />
                <label htmlFor="enq-email" className="sr-only">Email (optional)</label>
                <input
                  id="enq-email"
                  name="email"
                  type="email"
                  placeholder="Email (optional)"
                  autoComplete="email"
                  className={`${inputCls} border-line col-span-full`}
                />
              </div>

              <button type="submit" className="btn btn-dark mt-3.5 w-full">
                Register EOI <span className="arrow" />
              </button>

              <div className="mt-[22px] flex flex-wrap justify-center gap-6">
                {["Priority allotment", "Presale pricing", "Private site visit"].map((b) => (
                  <span key={b} className="text-[10.5px] uppercase tracking-[0.22em] text-ink-soft">
                    {b}
                  </span>
                ))}
              </div>
            </div>
          ) : (
            <div role="status">
              <h3 className="display mb-2.5 text-[clamp(36px,4vw,54px)]">
                Thank <em>you.</em>
              </h3>
              <p className="text-ink-soft">We&apos;ll be in touch shortly.</p>
            </div>
          )}
        </form>
      </Reveal>
    </section>
  );
}
