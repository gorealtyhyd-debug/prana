"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";

export type LightboxImage = { src: string; alt: string };

type Ctx = { open: (images: LightboxImage[], index?: number) => void };

const LightboxContext = createContext<Ctx>({ open: () => {} });

/** Call `open(images, index)` from any section to show images full screen. */
export const useLightbox = () => useContext(LightboxContext);

const pad = (n: number) => String(n).padStart(2, "0");

export function LightboxProvider({ children }: { children: React.ReactNode }) {
  const [images, setImages] = useState<LightboxImage[]>([]);
  const [index, setIndex] = useState(0);
  const isOpen = images.length > 0;

  const open = useCallback((list: LightboxImage[], i = 0) => {
    setImages(list);
    setIndex(i);
  }, []);
  const close = useCallback(() => setImages([]), []);
  const step = useCallback(
    (d: number) => setIndex((i) => (i + d + images.length) % images.length),
    [images.length],
  );

  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, close, step]);

  const current = images[index];

  return (
    <LightboxContext.Provider value={{ open }}>
      {children}
      {isOpen && current && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Image viewer"
          onClick={(e) => e.target === e.currentTarget && close()}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[rgb(15_12_10/0.94)] px-2.5 py-[60px] sm:px-[70px] sm:pb-[60px] sm:pt-[70px]"
        >
          <button
            type="button"
            onClick={close}
            className="absolute right-[22px] top-[18px] p-2.5 text-[12px] uppercase tracking-[0.24em] text-white"
          >
            Close ✕
          </button>
          {images.length > 1 && (
            <>
              <button
                type="button"
                aria-label="Previous image"
                onClick={() => step(-1)}
                className="absolute bottom-2 left-3.5 grid h-[52px] w-[52px] place-items-center rounded-full border border-white/30 text-white sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2"
              >
                <span className="arrow rotate-180" />
              </button>
              <button
                type="button"
                aria-label="Next image"
                onClick={() => step(1)}
                className="absolute bottom-2 right-3.5 grid h-[52px] w-[52px] place-items-center rounded-full border border-white/30 text-white sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2"
              >
                <span className="arrow" />
              </button>
            </>
          )}
          <img src={current.src} alt={current.alt} className="max-h-full max-w-full object-contain" />
          <div className="absolute inset-x-0 bottom-[18px] hidden text-center text-[12px] uppercase tracking-[0.22em] text-white/75 sm:block">
            {pad(index + 1)} / {pad(images.length)}
            {current.alt ? ` · ${current.alt}` : ""}
          </div>
        </div>
      )}
    </LightboxContext.Provider>
  );
}
