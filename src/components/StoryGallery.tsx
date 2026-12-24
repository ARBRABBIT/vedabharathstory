"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type DummyImageItem = {
  id: string;
  label: string;
  title: string;
  dimensions: string;
  bgClass: string;
  accentColor: string;
  layoutClass: string;
  aspectClass: string;
};

const DUMMY_IMAGES: DummyImageItem[] = [
  {
    id: "01",
    label: "Dummy Image 01",
    title: "Tadepalligudem 10-Acre Farm",
    dimensions: "1200 × 675",
    bgClass: "bg-[#E6E2D3]",
    accentColor: "#9E8453",
    layoutClass: "md:col-span-2",
    aspectClass: "aspect-[16/9] md:aspect-[16/8.5]",
  },
  {
    id: "02",
    label: "Dummy Image 02",
    title: "11-Day Training Programme",
    dimensions: "800 × 850",
    bgClass: "bg-[#DCE3DA]",
    accentColor: "#2C5E44",
    layoutClass: "md:col-span-1",
    aspectClass: "aspect-[4/3] md:aspect-auto md:h-full",
  },
  {
    id: "03",
    label: "Dummy Image 03",
    title: "Soil Preparation & Composting",
    dimensions: "800 × 600",
    bgClass: "bg-[#ECE4D4]",
    accentColor: "#8A6329",
    layoutClass: "md:col-span-1",
    aspectClass: "aspect-[4/3]",
  },
  {
    id: "04",
    label: "Dummy Image 04",
    title: "Traditional Seed Selection",
    dimensions: "800 × 600",
    bgClass: "bg-[#E0E4DC]",
    accentColor: "#3D5B47",
    layoutClass: "md:col-span-1",
    aspectClass: "aspect-[4/3]",
  },
  {
    id: "05",
    label: "Dummy Image 05",
    title: "Early Harvest & Community",
    dimensions: "800 × 600",
    bgClass: "bg-[#EAE0CE]",
    accentColor: "#9B7131",
    layoutClass: "md:col-span-1",
    aspectClass: "aspect-[4/3]",
  },
];

function PlaceholderIcon({ color }: { color: string }) {
  return (
    <svg
      width="44"
      height="44"
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="opacity-70 transition-transform duration-500 group-hover:scale-105"
      aria-hidden="true"
    >
      <rect x="3" y="4" width="18" height="16" rx="3" />
      <circle cx="8.5" cy="9.5" r="1.5" />
      <path d="M21 15l-4.5-4.5L7 20" />
    </svg>
  );
}

export function StoryGallery() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-gallery-header]", {
          y: 20,
          opacity: 0,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 82%",
            once: true,
          },
        });

        gsap.from("[data-gallery-card]", {
          y: 28,
          opacity: 0,
          duration: 0.75,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: "[data-gallery-grid]",
            start: "top 84%",
            once: true,
          },
        });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      aria-label="Story photo gallery"
      className="w-full bg-[#F7F5EE] px-6 pb-20 pt-10 sm:px-10 sm:pb-24 sm:pt-14 lg:px-16"
    >
      <div className="mx-auto max-w-[1320px]">
        <div
          data-gallery-header
          className="mb-10 flex flex-col items-center text-center sm:mb-12"
        >
          <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-[#8F6523]">
            2017 Archive
          </p>
          <h2 className="mt-2 font-serif italic text-[clamp(1.85rem,3.6vw,2.75rem)] leading-[1.15] text-[#083F2D]">
            Moments From The Beginning
          </h2>
        </div>

        <div
          data-gallery-grid
          className="grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-3"
        >
          {DUMMY_IMAGES.map((item) => (
            <figure
              key={item.id}
              data-gallery-card
              className={`group flex flex-col overflow-hidden rounded-[24px] border border-black/[0.06] bg-white p-2.5 shadow-[0_4px_24px_rgba(0,0,0,0.04)] transition-shadow duration-300 hover:shadow-[0_12px_32px_rgba(0,0,0,0.07)] ${item.layoutClass}`}
            >
              <div
                className={`relative flex w-full flex-col items-center justify-center gap-3 overflow-hidden rounded-[18px] ${item.bgClass} ${item.aspectClass}`}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.45),transparent_60%)]"
                />
                <div className="relative flex flex-col items-center gap-2 px-6 text-center">
                  <PlaceholderIcon color={item.accentColor} />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#3E4A3C]/80">
                    {item.label}
                  </span>
                  <span className="text-[12px] font-medium tabular-nums text-[#3E4A3C]/60">
                    {item.dimensions}
                  </span>
                </div>
              </div>

              <figcaption className="flex items-center justify-between gap-3 px-2.5 pb-1.5 pt-3.5">
                <span className="text-[14px] font-semibold text-[#171D15]">
                  {item.title}
                </span>
                <span className="shrink-0 rounded-full bg-[#F5F5F7] px-2.5 py-0.5 text-[11px] font-semibold text-[#6E7B6A] tabular-nums">
                  {item.id}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
