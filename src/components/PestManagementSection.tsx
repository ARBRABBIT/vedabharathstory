"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type ProtectionCard = {
  id: string;
  number: string;
  stage: string;
  timing: string;
  title: string;
  inputs: string;
  description: string;
  accentColor: string;
  softBg: string;
  pillText: string;
  icon: "shield" | "leaf" | "drop";
};

const PROTECTION_CARDS: ProtectionCard[] = [
  {
    id: "neemastram",
    number: "01",
    stage: "Preventive Pest Control",
    timing: "25–30 Days Post-Transplantation",
    title: "Neemastram",
    inputs: "Crushed neem leaves",
    description:
      "Made from crushed neem leaves, Neemastram is sprayed around 25 to 30 days post-transplantation as a pre-emergence or early preventive shield against insects.",
    accentColor: "#2C5E44",
    softBg: "#EBF4EC",
    pillText: "#1B4332",
    icon: "shield",
  },
  {
    id: "active-pest",
    number: "02",
    stage: "Active Pest Control",
    timing: "During Pest Outbreaks",
    title: "Dashaparni Kashayam & Brahmaastram",
    inputs: "Multi-botanical extracts",
    description:
      "If pest infestations break out on the field, multi-botanical extracts like Dashaparni Kashayam and Brahmaastram are sprayed for natural pest control.",
    accentColor: "#8F6523",
    softBg: "#FEF3E2",
    pillText: "#8F4E00",
    icon: "leaf",
  },
  {
    id: "sour-buttermilk",
    number: "03",
    stage: "Air & Soil-Borne Disease Control",
    timing: "పుల్లటి మజ్జిగ",
    title: "Sour Buttermilk",
    inputs: "Fermented sour buttermilk",
    description:
      "Fermented sour buttermilk (పుల్లటి మజ్జిగ) is sprayed to eradicate fungal infections and soil/air-borne crop diseases.",
    accentColor: "#9E4B3B",
    softBg: "#F9ECE9",
    pillText: "#7C3629",
    icon: "drop",
  },
];

function ProtectionIcon({
  icon,
  color,
}: {
  icon: ProtectionCard["icon"];
  color: string;
}) {
  if (icon === "shield") {
    return (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 3l7 3v5c0 5-3.2 8.7-7 10-3.8-1.3-7-5-7-10V6l7-3Z" />
        <path d="M9.5 12l1.8 1.8 3.5-3.6" />
      </svg>
    );
  }

  if (icon === "leaf") {
    return (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M19 4C11 4 5 9 5 17c0 1.2.2 2.2.5 3" />
        <path d="M5 20c8 0 14-6 14-14V4" />
        <path d="M9 15l6-6" />
      </svg>
    );
  }

  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 3c-3.5 4.8-6 8-6 11a6 6 0 0 0 12 0c0-3-2.5-6.2-6-11Z" />
      <path d="M9.5 14.5a2.5 2.5 0 0 0 2.5 2.5" />
    </svg>
  );
}

export function PestManagementSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          "[data-pest-reveal]",
          { y: 18 },
          {
            y: 0,
            duration: 0.6,
            stagger: 0.08,
            ease: "power2.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 92%",
              once: true,
            },
          }
        );
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      aria-labelledby="pest-management-heading"
      className="w-full border-t border-black/[0.05] bg-white px-6 py-20 sm:px-10 sm:py-24 lg:px-16 lg:py-28"
    >
      <div className="mx-auto max-w-[1320px]">
        {/* Header */}
        <div className="flex flex-col items-start justify-between gap-5 md:flex-row md:items-end">
          <div className="max-w-[680px]">
            <p
              data-pest-reveal
              className="text-[12px] font-semibold uppercase tracking-[0.2em] text-[#8F6523]"
            >
              Natural Crop Protection
            </p>
            <h2
              id="pest-management-heading"
              data-pest-reveal
              className="mt-3 font-serif italic font-normal leading-[1.08] tracking-[-0.015em] text-[#083F2D] text-[clamp(2.1rem,4.2vw,3.4rem)]"
            >
              Pest &amp; Disease Management
            </h2>
          </div>

          <p
            data-pest-reveal
            className="max-w-[380px] text-[15px] leading-[1.68] text-[#4B5549]"
          >
            Three chemical-free botanical formulations safeguarding crops from
            early insects, active infestations, and fungal disease.
          </p>
        </div>

        {/* Clean 3-Column Modern Card Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {PROTECTION_CARDS.map((card) => (
            <article
              key={card.id}
              data-pest-reveal
              className="group relative flex flex-col justify-between overflow-hidden rounded-[26px] border border-black/[0.06] bg-[#FAF9F5] p-7 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_34px_rgba(0,0,0,0.06)]"
            >
              {/* Subtle top accent bar */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-[3px]"
                style={{ backgroundColor: card.accentColor }}
              />

              <div>
                <div className="flex items-center justify-between gap-3">
                  <span
                    className="flex h-12 w-12 items-center justify-center rounded-2xl"
                    style={{ backgroundColor: card.softBg }}
                  >
                    <ProtectionIcon icon={card.icon} color={card.accentColor} />
                  </span>
                  <span className="font-sans text-[13px] font-semibold text-[#6E7B6A] tabular-nums">
                    {card.number}
                  </span>
                </div>

                <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.15em] text-[#6E7B6A]">
                  {card.stage}
                </p>

                <h3 className="mt-2 font-serif italic font-normal leading-[1.16] text-[#083F2D] text-[25px]">
                  {card.title}
                </h3>

                <p className="mt-3.5 text-[15px] leading-[1.7] text-[#2D3530]">
                  {card.description}
                </p>
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-2 border-t border-black/[0.07] pt-4">
                <span className="text-[12px] font-medium text-[#6E7B6A]">
                  {card.inputs}
                </span>
                <span
                  className="rounded-full px-3 py-1 text-[11px] font-semibold"
                  style={{
                    backgroundColor: card.softBg,
                    color: card.pillText,
                  }}
                >
                  {card.timing}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
