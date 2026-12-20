"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

type Shot = {
  src: string;
  alt: string;
  title: string;
  width: number;
  height: number;
};

export default function ScreenshotGallery({ items }: { items: readonly Shot[] }) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const goTo = useCallback((index: number) => {
    const el = scrollerRef.current;
    if (!el) return;
    const slides = el.querySelectorAll<HTMLElement>("[data-slide]");
    const target = slides[index];
    if (!target) return;
    target.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    setActive(index);
  }, []);

  const scrollByDir = useCallback(
    (dir: -1 | 1) => {
      const next = (active + dir + items.length) % items.length;
      goTo(next);
    },
    [active, goTo, items.length],
  );

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;

    const onScroll = () => {
      const slides = [...el.querySelectorAll<HTMLElement>("[data-slide]")];
      if (!slides.length) return;
      const mid = el.scrollLeft + el.clientWidth / 2;
      let best = 0;
      let bestDist = Infinity;
      slides.forEach((slide, i) => {
        const center = slide.offsetLeft + slide.offsetWidth / 2;
        const dist = Math.abs(center - mid);
        if (dist < bestDist) {
          bestDist = dist;
          best = i;
        }
      });
      setActive(best);
    };

    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="relative">
      <div
        ref={scrollerRef}
        className="screenshot-scroller -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-8 pb-3 md:mx-0 md:gap-5 md:px-2"
      >
        {items.map((shot, index) => (
          <figure
            key={shot.src}
            data-slide
            className={`w-[62vw] max-w-[210px] shrink-0 snap-center transition duration-300 md:w-[200px] ${
              active === index ? "scale-100 opacity-100" : "scale-[0.96] opacity-75"
            }`}
          >
            <div className="phone-frame mx-auto max-w-[210px]">
              <div aria-hidden="true" className="phone-frame__notch" />
              <div className="phone-frame__screen">
                <Image
                  src={shot.src}
                  alt={shot.alt}
                  title={shot.title}
                  width={shot.width}
                  height={shot.height}
                  className="h-auto w-full object-cover object-top"
                  loading={index === 0 ? "eager" : "lazy"}
                  sizes="(max-width: 640px) 62vw, 210px"
                />
              </div>
            </div>
            <figcaption className="mt-3 text-center text-xs font-semibold text-ink sm:text-sm">
              {shot.title}
            </figcaption>
          </figure>
        ))}
      </div>

      <div className="mt-3 flex items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => scrollByDir(-1)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white text-ink"
          aria-label="Previous screenshot"
        >
          ←
        </button>
        <div className="flex items-center gap-2">
          {items.map((shot, index) => (
            <button
              key={shot.src}
              type="button"
              aria-label={`Go to ${shot.title}`}
              aria-current={active === index}
              onClick={() => goTo(index)}
              className={`h-2.5 rounded-full transition-all ${
                active === index ? "w-6 bg-accent" : "w-2.5 bg-accent/30"
              }`}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={() => scrollByDir(1)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white text-ink"
          aria-label="Next screenshot"
        >
          →
        </button>
      </div>
    </div>
  );
}
