"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type TrustSlide = {
  id: string;
  number: string;
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  objectPosition?: string;
  isSvg?: boolean;
};

const SLIDES: TrustSlide[] = [
  {
    id: "trust-01",
    number: "01",
    eyebrow: "The Promise Kept",
    title: "Returning 1 kg of each variety",
    description:
      "From the single teaspoon Raman garu entrusted to us, we cultivated every variety with care — and returned to hand over 1 kg of each harvested rice variety, honouring the promise we made.",
    image: "/images/returning-harvest-sacks.jpg",
    imageAlt:
      "Neatly tied cloth and jute sacks filled with 1 kg portions of harvested heirloom paddy rice being respectfully handed over to an elder Indian farmer",
    objectPosition: "object-center",
  },
  {
    id: "trust-02",
    number: "02",
    eyebrow: "Beyond The Promise",
    title: "He trusted us with more seeds",
    description:
      "Seeing our dedication to keeping our word, Raman garu opened his treasured collection wider — entrusting us with additional traditional rice varieties to grow and protect.",
    image: "/images/trusted-seed-collection.jpg",
    imageAlt:
      "Terracotta bowls, woven bamboo trays, and hand-tied cotton pouches filled with diverse heirloom Indian paddy rice seed varieties in warm morning light",
    objectPosition: "object-center",
  },
  {
    id: "trust-03",
    number: "03",
    eyebrow: "Living Heritage",
    title: "Growing the legacy forward",
    description:
      "Every new seed shared with us took root at Veda Bharath — cultivated naturally with care so rare heirloom varieties continue thriving for generations to come.",
    image: "/images/growing-legacy-harvest.jpg",
    imageAlt:
      "Weathered Indian farmer hands gently cradling golden-amber and reddish heirloom paddy rice grains over sunlit green fields",
    objectPosition: "object-center",
  },
];

export function EarningTrustStickySection() {
  const trackRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px)", () => {
        ScrollTrigger.create({
          trigger: trackRef.current,
          start: "top 74px",
          end: "bottom bottom",
          scrub: true,
          onUpdate: (self) => {
            const p = self.progress;
            const next = p < 0.34 ? 0 : p < 0.67 ? 1 : 2;
            setActiveIndex((prev) => (prev === next ? prev : next));
          },
        });
      });
    },
    { scope: trackRef }
  );

  function jumpToSlide(index: number) {
    setActiveIndex(index);
    const el = trackRef.current;
    if (!el || typeof window === "undefined") return;
    if (window.innerWidth < 1024) return;

    const top = el.getBoundingClientRect().top + window.scrollY - 74;
    const scrollable = el.offsetHeight - (window.innerHeight - 74);
    const targetProgress = index === 0 ? 0.05 : index === 1 ? 0.5 : 0.95;
    window.scrollTo({
      top: top + Math.max(0, scrollable) * targetProgress,
      behavior: "smooth",
    });
  }

  return (
    <section
      ref={trackRef}
      aria-label="Earning Cheruvayal K. Raman garu's trust"
      className="relative w-full border-t border-black/[0.05] bg-[#F7F5EE] lg:h-[300vh]"
    >
      {/* Desktop Sticky Split-Screen */}
      <div className="hidden lg:sticky lg:top-[74px] lg:grid lg:h-[calc(100vh-74px)] lg:w-full lg:grid-cols-2">
        {/* Left: Editorial Content */}
        <div className="relative flex flex-col justify-between bg-[#F7F5EE] px-14 py-12 xl:px-24">
          <div className="flex items-center gap-3">
            <span className="text-[12px] font-semibold tracking-[0.18em] text-[#8F6523] uppercase tabular-nums">
              Slide {SLIDES[activeIndex].number} / 03
            </span>
          </div>

          {/* Stacked directional vertical slide copy */}
          <div className="relative my-auto min-h-[260px] w-full max-w-[500px]">
            {SLIDES.map((slide, idx) => {
              const isActive = idx === activeIndex;
              const isBefore = idx < activeIndex;
              return (
                <div
                  key={slide.id}
                  aria-hidden={!isActive}
                  className={`absolute inset-0 flex flex-col justify-center transition-all duration-550 ease-out motion-reduce:transition-none ${
                    isActive
                      ? "translate-y-0 opacity-100"
                      : isBefore
                        ? "pointer-events-none -translate-y-10 opacity-0"
                        : "pointer-events-none translate-y-10 opacity-0"
                  }`}
                >
                  <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-[#8F6523]">
                    {slide.eyebrow}
                  </p>
                  <h2 className="mt-3 font-serif italic font-normal leading-[1.08] tracking-[-0.015em] text-[#083F2D] text-[clamp(2.35rem,3.6vw,3.4rem)]">
                    {slide.title}
                  </h2>
                  <p className="mt-5 text-[16px] xl:text-[17px] leading-[1.72] text-[#2D3530]">
                    {slide.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Bottom interactive progress indicator */}
          <div className="flex items-center gap-3">
            {SLIDES.map((slide, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => jumpToSlide(idx)}
                  aria-label={`Show slide ${slide.number}: ${slide.title}`}
                  aria-current={isActive ? "step" : undefined}
                  className="group flex items-center gap-2 py-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F9A51A] rounded-sm"
                >
                  <span
                    className={`h-[3px] rounded-full transition-all duration-300 ${
                      isActive
                        ? "w-12 bg-[#083F2D]"
                        : "w-6 bg-[#083F2D]/20 group-hover:bg-[#8F6523]"
                    }`}
                  />
                  <span
                    className={`text-[11px] font-semibold tabular-nums transition-colors ${
                      isActive ? "text-[#083F2D]" : "text-[#6E7B6A]"
                    }`}
                  >
                    {slide.number}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Sticky Full-Bleed Vertically Sliding Images */}
        <div className="relative h-full w-full overflow-hidden bg-[#DCE3DA]">
          {SLIDES.map((slide, idx) => {
            const isActive = idx === activeIndex;
            const isBefore = idx < activeIndex;
            return (
              <div
                key={slide.id}
                aria-hidden={!isActive}
                className={`absolute inset-0 transition-all duration-700 ease-out motion-reduce:transition-none ${
                  isActive
                    ? "translate-y-0 scale-100 opacity-100"
                    : isBefore
                      ? "pointer-events-none -translate-y-12 scale-[1.02] opacity-0"
                      : "pointer-events-none translate-y-12 scale-[1.02] opacity-0"
                }`}
              >
                <Image
                  src={slide.image}
                  alt={slide.imageAlt}
                  fill
                  unoptimized={slide.isSvg}
                  sizes="50vw"
                  className={`object-cover ${slide.objectPosition ?? "object-center"}`}
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* Mobile / Tablet Stacked Fallback */}
      <div className="flex flex-col lg:hidden">
        {SLIDES.map((slide) => (
          <article
            key={slide.id}
            className="flex flex-col border-b border-black/[0.05] last:border-b-0"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#DCE3DA]">
              <Image
                src={slide.image}
                alt={slide.imageAlt}
                fill
                unoptimized={slide.isSvg}
                sizes="100vw"
                className={`object-cover ${slide.objectPosition ?? "object-center"}`}
              />
            </div>
            <div className="px-6 py-12 sm:px-10">
              <p className="text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[#8F6523]">
                {slide.number} · {slide.eyebrow}
              </p>
              <h2 className="mt-2 font-serif italic font-normal leading-[1.1] text-[#083F2D] text-[clamp(1.9rem,5vw,2.6rem)]">
                {slide.title}
              </h2>
              <p className="mt-4 max-w-[540px] text-[15.5px] leading-[1.7] text-[#2D3530]">
                {slide.description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
