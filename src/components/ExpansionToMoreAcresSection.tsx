"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const GROWTH_STEPS = [
  { label: "Entrusted", value: "1 Teaspoon", tone: "text-[#F9D38A]" },
  { label: "Promise Kept", value: "1 kg Returned", tone: "text-white" },
  { label: "First Cultivation", value: "7 Acres", tone: "text-[#B8E6BF]" },
  { label: "Cultivated Today", value: "600 Acres", tone: "text-[#F9A51A]" },
];

const EXPANSION_PILLARS = [
  {
    number: "01",
    title: "Scaling Naturally",
    description:
      "As our seed stock multiplied, we expanded cultivation across wider acres — staying committed to natural farming practices learned from day one.",
  },
  {
    number: "02",
    title: "More Heirloom Varieties",
    description:
      "Every additional variety Raman garu shared moved from small trial plots into dedicated paddy fields, carefully grown and preserved each season.",
  },
  {
    number: "03",
    title: "A Living Legacy",
    description:
      "Expanding across 600 acres means rare traditional rice is no longer fragile or scarce — it is actively grown, shared, and brought back to Indian tables.",
  },
];

export function ExpansionToMoreAcresSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-expand-reveal]", {
          y: 26,
          opacity: 0,
          duration: 0.78,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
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
      aria-labelledby="expansion-heading"
      className="w-full border-t border-black/[0.05] bg-[#F1EDE2] px-6 py-20 sm:px-10 sm:py-24 lg:px-16 lg:py-28"
    >
      <div className="mx-auto max-w-[1320px]">
        {/* Section Header */}
        <div className="mx-auto max-w-[760px] text-center">
          <p
            data-expand-reveal
            className="text-[12px] font-semibold uppercase tracking-[0.18em] text-[#8F6523]"
          >
            From Trust To Scale
          </p>

          <h2
            id="expansion-heading"
            data-expand-reveal
            className="mt-3 font-serif italic font-normal leading-[1.08] tracking-[-0.015em] text-[#083F2D] text-[clamp(2.1rem,4.4vw,3.5rem)]"
          >
            Cultivating Across 600 Acres.
          </h2>

          <p
            data-expand-reveal
            className="mt-5 text-[16px] sm:text-[17px] leading-[1.75] text-[#2D3530]"
          >
            With Raman garu&apos;s trust and the rare desi seeds he shared, our
            journey grew far beyond its beginnings. From our initial 7 acres, we
            expanded cultivation across 600 acres — turning precious handfuls of
            seed into thriving natural paddy fields.
          </p>
        </div>

        {/* Wide Aerial Banner with Journey Progression Strip */}
        <div
          data-expand-reveal
          className="mt-12 overflow-hidden rounded-[28px] border border-black/[0.06] bg-white p-3 shadow-[0_4px_24px_rgba(0,0,0,0.04)]"
        >
          <div className="relative aspect-[16/10] sm:aspect-[16/7.5] w-full overflow-hidden rounded-[20px] bg-[#DCE3DA]">
            <Image
              src="/images/natural-paddy-aerial.png"
              alt="Aerial drone view of expanding green natural rice paddy fields across multiple acres"
              fill
              sizes="(max-width: 1280px) 100vw, 1320px"
              className="object-cover"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#082418]/85 via-[#082418]/30 to-transparent"
            />

            {/* Bottom growth milestones overlay */}
            <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8">
              <dl className="grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6">
                {GROWTH_STEPS.map((step) => (
                  <div
                    key={step.label}
                    className="rounded-2xl border border-white/15 bg-black/25 px-4 py-3 backdrop-blur-sm"
                  >
                    <dt className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-white/75">
                      {step.label}
                    </dt>
                    <dd
                      className={`mt-1 font-serif italic text-[20px] sm:text-[24px] leading-tight ${step.tone}`}
                    >
                      {step.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>

        {/* Three Growth Pillars */}
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3 sm:gap-6">
          {EXPANSION_PILLARS.map((pillar) => (
            <article
              key={pillar.number}
              data-expand-reveal
              className="flex flex-col justify-between rounded-[24px] border border-black/[0.06] bg-white p-6 sm:p-7 shadow-[0_4px_24px_rgba(0,0,0,0.04)]"
            >
              <div>
                <span className="text-[12px] font-semibold tracking-[0.12em] text-[#8F6523] tabular-nums">
                  {pillar.number}
                </span>
                <h3 className="mt-2 font-serif italic text-[25px] leading-tight text-[#083F2D]">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-[15px] leading-[1.7] text-[#2D3530]">
                  {pillar.description}
                </p>
              </div>
              <div
                aria-hidden="true"
                className="mt-6 h-[2px] w-10 rounded-full bg-[#C49746]"
              />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
