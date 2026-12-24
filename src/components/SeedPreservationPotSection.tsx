"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type PotLayer = {
  id: number;
  number: string;
  label: string;
  title: string;
  summary: string;
  detail: string;
  swatch: string;
  textAccent: string;
  badgeBg: string;
  bandTop: string;
  bandBottom: string;
};

const POT_LAYERS: PotLayer[] = [
  {
    id: 0,
    number: "01",
    label: "Bottom Layer",
    title: "Dry Sand or Wood Ash",
    summary: "Foundation inside the clay pot (kunda)",
    detail:
      "Traditional layered storage begins at the base of the clay pot (kunda) with a protective bottom layer of dry sand or wood ash.",
    swatch: "#C7B59B",
    textAccent: "#6E573B",
    badgeBg: "#F3EDE4",
    bandTop: "67%",
    bandBottom: "18%",
  },
  {
    id: 1,
    number: "02",
    label: "Core Layer",
    title: "Native Rice Seeds",
    summary: "Pure heirloom seeds placed inside",
    detail:
      "Over the dry base layer, native rice seeds are placed carefully inside the clay pot (kunda) to keep them protected for future seasons.",
    swatch: "#D6A954",
    textAccent: "#8F6523",
    badgeBg: "#FEF3E2",
    bandTop: "53%",
    bandBottom: "33%",
  },
  {
    id: 2,
    number: "03",
    label: "Top Seal",
    title: "Crushed Neem Leaves & Dense Ash Seal",
    summary: "Protective layer blocking pest entry",
    detail:
      "Native seeds are topped with crushed neem leaves and sealed with a dense layer of ash and neem leaves to block pest entry.",
    swatch: "#4F7D47",
    textAccent: "#2C5E44",
    badgeBg: "#EBF4EC",
    bandTop: "34%",
    bandBottom: "47%",
  },
];

function KundaCutawayVisual({ activeLayer }: { activeLayer: number }) {
  const current = POT_LAYERS[activeLayer];

  return (
    <div className="relative mx-auto w-full max-w-[420px] overflow-hidden rounded-[28px] border border-black/[0.06] bg-white p-3 shadow-[0_8px_32px_rgba(68,42,20,0.08)]">
      <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[20px] bg-[#F7F5EE]">
        <Image
          src="/images/kunda-cutaway.jpg"
          alt="Cross-section photograph of a traditional Indian terracotta clay pot (kunda) showing three stacked layers: dry sand and wood ash at the bottom, heirloom paddy rice seeds in the middle, and dense wood ash with crushed neem leaves sealing the top"
          fill
          sizes="(max-width: 1024px) 100vw, 420px"
          className="object-cover"
        />

        {/* Subtle horizontal layer spotlight band */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 border-y-2 border-white/80 bg-white/10 shadow-[0_0_0_999px_rgba(18,24,18,0.28)] transition-all duration-500 ease-out motion-reduce:transition-none"
          style={{
            top: current.bandTop,
            bottom: current.bandBottom,
          }}
        />

        {/* Active layer badge pinned cleanly inside the corner */}
        <div className="pointer-events-none absolute left-3 top-3 rounded-full bg-white/92 px-3 py-1 text-[11px] font-semibold text-[#083F2D] shadow-sm backdrop-blur-sm">
          Layer {current.number} · {current.label}
        </div>
      </div>
    </div>
  );
}

export function SeedPreservationPotSection() {
  const trackRef = useRef<HTMLElement>(null);
  const [activeLayer, setActiveLayer] = useState(0);
  const current = POT_LAYERS[activeLayer];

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
            const next = Math.min(
              POT_LAYERS.length - 1,
              Math.floor(p * POT_LAYERS.length)
            );
            setActiveLayer((prev) => (prev === next ? prev : next));
          },
        });
      });
    },
    { scope: trackRef }
  );

  function jumpToLayer(index: number) {
    setActiveLayer(index);
    const el = trackRef.current;
    if (!el || typeof window === "undefined" || window.innerWidth < 1024) {
      return;
    }
    const top = el.getBoundingClientRect().top + window.scrollY - 74;
    const scrollable = el.offsetHeight - (window.innerHeight - 74);
    const step = 1 / POT_LAYERS.length;
    window.scrollTo({
      top: top + Math.max(0, scrollable) * (index * step + step * 0.45),
      behavior: "smooth",
    });
  }

  return (
    <section
      ref={trackRef}
      aria-labelledby="seed-preservation-heading"
      className="relative w-full border-t border-black/[0.05] bg-[#F7F5EE] lg:h-[300vh]"
    >
      {/* Desktop Sticky Stage */}
      <div className="hidden lg:sticky lg:top-[74px] lg:flex lg:h-[calc(100vh-74px)] lg:w-full lg:items-center overflow-hidden px-16">
        <div className="mx-auto grid w-full max-w-[1320px] grid-cols-12 items-center gap-12 xl:gap-16">
          {/* Left: Realistic Cross-Section Clay Pot (Kunda) */}
          <div className="col-span-5 flex flex-col items-center">
            <KundaCutawayVisual activeLayer={activeLayer} />
            <p className="mt-4 text-[11.5px] font-semibold uppercase tracking-[0.18em] text-[#6E7B6A]">
              Cross-Section Clay Pot (Kunda) · Layer 0{activeLayer + 1} / 03
            </p>
          </div>

          {/* Right: Editorial Storytelling + 3 Layer Selector Pills */}
          <div className="col-span-7 flex flex-col items-start">
            <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-[#8F6523]">
              Indigenous Seed Preservation
            </p>
            <h2
              id="seed-preservation-heading"
              className="mt-3 font-serif italic font-normal leading-[1.08] tracking-[-0.015em] text-[#083F2D] text-[clamp(2.2rem,3.6vw,3.3rem)]"
            >
              Traditional Layered Storage
            </h2>

            <div className="mt-7 w-full max-w-[620px] rounded-[24px] border border-black/[0.06] bg-white p-7 shadow-[0_4px_24px_rgba(0,0,0,0.04)]">
              <div className="flex items-center justify-between gap-3">
                <span
                  className="rounded-full px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em]"
                  style={{
                    backgroundColor: current.badgeBg,
                    color: current.textAccent,
                  }}
                >
                  Layer {current.number} · {current.label}
                </span>
                <span
                  className="h-3.5 w-3.5 rounded-full"
                  style={{ backgroundColor: current.swatch }}
                  aria-hidden="true"
                />
              </div>

              <h3 className="mt-4 font-serif italic text-[28px] leading-tight text-[#083F2D]">
                {current.title}
              </h3>
              <p className="mt-1 text-[13.5px] font-semibold text-[#8F6523]">
                {current.summary}
              </p>
              <p className="mt-3.5 text-[16px] leading-[1.72] text-[#2D3530]">
                {current.detail}
              </p>
            </div>

            {/* 3 Layer Step Pills */}
            <div
              role="group"
              aria-label="Select clay pot storage layer"
              className="mt-6 grid w-full max-w-[620px] grid-cols-3 gap-3"
            >
              {POT_LAYERS.map((layer) => {
                const isFilled = layer.id <= activeLayer;
                const isCurrent = layer.id === activeLayer;
                return (
                  <button
                    key={layer.id}
                    type="button"
                    onClick={() => jumpToLayer(layer.id)}
                    aria-pressed={isCurrent}
                    className={`flex flex-col items-start rounded-[14px] border px-4 py-3 text-left transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F9A51A] ${
                      isCurrent
                        ? "border-[#083F2D] bg-[#083F2D] text-white"
                        : isFilled
                          ? "border-[#083F2D]/25 bg-white text-[#083F2D]"
                          : "border-black/[0.08] bg-white/70 text-[#6E7B6A] hover:border-[#C49746]"
                    }`}
                  >
                    <span
                      className={`text-[10.5px] font-semibold tabular-nums ${
                        isCurrent ? "text-[#F9D38A]" : "text-[#8F6523]"
                      }`}
                    >
                      {layer.number}
                    </span>
                    <span className="mt-0.5 text-[12.5px] font-semibold leading-tight">
                      {layer.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile / Tablet Interactive Cutaway View */}
      <div className="px-6 py-16 sm:px-10 lg:hidden">
        <div className="mx-auto max-w-[640px]">
          <p className="text-center text-[11.5px] font-semibold uppercase tracking-[0.2em] text-[#8F6523]">
            Indigenous Seed Preservation
          </p>
          <h2 className="mt-2 text-center font-serif italic text-[clamp(1.95rem,5.5vw,2.75rem)] leading-[1.1] text-[#083F2D]">
            Traditional Layered Storage
          </h2>

          <div className="mt-8">
            <KundaCutawayVisual activeLayer={activeLayer} />
          </div>

          <div className="mt-6 grid grid-cols-3 gap-2.5">
            {POT_LAYERS.map((layer) => {
              const isCurrent = layer.id === activeLayer;
              return (
                <button
                  key={layer.id}
                  type="button"
                  aria-pressed={isCurrent}
                  onClick={() => setActiveLayer(layer.id)}
                  className={`rounded-[14px] border px-3 py-2.5 text-left transition-colors ${
                    isCurrent
                      ? "border-[#083F2D] bg-[#083F2D] text-white"
                      : "border-black/[0.08] bg-white text-[#2D3530]"
                  }`}
                >
                  <span className="block text-[10.5px] font-semibold opacity-80">
                    Layer {layer.number}
                  </span>
                  <span className="text-[12px] font-semibold">
                    {layer.label}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-5 rounded-[22px] border border-black/[0.06] bg-white p-6">
            <h3 className="font-serif italic text-[24px] text-[#083F2D]">
              {current.title}
            </h3>
            <p className="mt-2.5 text-[15px] leading-[1.68] text-[#2D3530]">
              {current.detail}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
