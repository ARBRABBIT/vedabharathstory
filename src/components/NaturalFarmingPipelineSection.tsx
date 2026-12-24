"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type PipelineStepItem = {
  label: string;
  description: string;
};

type PipelineStep = {
  number: string;
  stepTag: string;
  title: string;
  metricBadge: string;
  items: PipelineStepItem[];
  align: "left" | "right";
};

const PIPELINE_STEPS: PipelineStep[] = [
  {
    number: "01",
    stepTag: "Step 1",
    title: "Soil Preparation",
    metricBadge: "Prior to Sowing",
    align: "left",
    items: [
      {
        label: "Ghana Jeevamrutham",
        description:
          "Applied directly to the soil prior to sowing to awaken soil microbial activity, enrich organic matter, and build baseline soil fertility.",
      },
    ],
  },
  {
    number: "02",
    stepTag: "Step 2",
    title: "Seed Treatment & Nursery",
    metricBadge: "21 Days in Nursery",
    align: "right",
    items: [
      {
        label: "Beejamrutham",
        description:
          "Native seeds are treated with Beejamrutham before planting in nursery beds. This natural seed coating protects seeds from pathogens and enhances germination rates.",
      },
      {
        label: "Nursery Duration",
        description:
          "Seedlings are nurtured in dedicated nursery beds for 21 days before field transplantation.",
      },
    ],
  },
  {
    number: "03",
    stepTag: "Step 3",
    title: "Field Transplantation & Spacing",
    metricBadge: "35 cm · 2 Seedlings / Spot",
    align: "left",
    items: [
      {
        label: "Optimized Field Spacing",
        description:
          "Rather than dense hybrid planting, seedlings are transplanted at an experimentally established spacing of 35 cm apart with 2 seedlings per spot. This spacing improves plant airflow, root expansion, water-holding capacity, and natural pest resistance.",
      },
    ],
  },
  {
    number: "04",
    stepTag: "Step 4",
    title: "Soil Rejuvenation & Preparation Process",
    metricBadge: "Every 15 Days · 10-Day Ferment",
    align: "right",
    items: [
      {
        label: "Jeevamrutham",
        description:
          "Applied to the field every 15 days throughout the growing season. It drives carbon and nitrogen fixation in the soil while continually boosting microbial populations.",
      },
      {
        label: "Fermentation",
        description:
          "Liquid inputs are fermented in large drums for around 10 days and stirred multiple times daily with a wooden stick before application.",
      },
    ],
  },
  {
    number: "05",
    stepTag: "Step 5",
    title: "Flowering & Grain Maturity",
    metricBadge: "45–50 Days · 3 Mo / 160–180 Days",
    align: "left",
    items: [
      {
        label: "Panchagavya",
        description:
          "Applied during the crop flowering stage to stimulate better tillering and maximize grain seedling quality.",
      },
      {
        label: "Maturation Timeline",
        description:
          "The grain development phase spans 45 to 50 days. Standard native rice varieties mature in 3 months, whereas deep-pigmented native varieties like black and red rice require 160 to 180 days.",
      },
    ],
  },
];

export function NaturalFarmingPipelineSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const pipelineRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Header reveal
        gsap.from("[data-nf-header]", {
          y: 22,
          opacity: 0,
          duration: 0.72,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 82%",
            once: true,
          },
        });

        // Continuous scrubbed vertical pipeline fill
        gsap.fromTo(
          "[data-pipeline-fill]",
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            transformOrigin: "top center",
            scrollTrigger: {
              trigger: pipelineRef.current,
              start: "top 68%",
              end: "bottom 72%",
              scrub: 0.6,
            },
          }
        );

        // Step cards and nodes light up as you scroll through each milestone
        const cards = gsap.utils.toArray<HTMLElement>("[data-pipeline-step]");
        cards.forEach((step) => {
          const card = step.querySelector("[data-pipeline-card]");
          const node = step.querySelector("[data-pipeline-node]");

          if (card) {
            gsap.from(card, {
              y: 28,
              opacity: 0,
              duration: 0.7,
              ease: "power3.out",
              scrollTrigger: {
                trigger: step,
                start: "top 78%",
                once: true,
              },
            });
          }

          if (node) {
            ScrollTrigger.create({
              trigger: step,
              start: "top 68%",
              onEnter: () => {
                node.setAttribute("data-active", "true");
              },
              onLeaveBack: () => {
                node.setAttribute("data-active", "false");
              },
            });
          }
        });
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set("[data-pipeline-fill]", { scaleY: 1 });
        document
          .querySelectorAll("[data-pipeline-node]")
          .forEach((el) => el.setAttribute("data-active", "true"));
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      aria-labelledby="natural-farming-heading"
      className="w-full border-t border-black/[0.05] bg-[#F7F5EE] px-6 py-20 sm:px-10 sm:py-24 lg:px-16 lg:py-28"
    >
      <div className="mx-auto max-w-[1240px]">
        {/* Section Header */}
        <div className="mx-auto max-w-[720px] text-center">
          <p
            data-nf-header
            className="text-[12px] font-semibold uppercase tracking-[0.2em] text-[#8F6523]"
          >
            Natural Farming
          </p>
          <h2
            id="natural-farming-heading"
            data-nf-header
            className="mt-3 font-serif italic font-normal leading-[1.08] tracking-[-0.015em] text-[#083F2D] text-[clamp(2.1rem,4.4vw,3.5rem)]"
          >
            Crop Lifecycle &amp; Natural Inputs
          </h2>
          <p
            data-nf-header
            className="mt-4 text-[16px] sm:text-[17px] leading-[1.7] text-[#3E4A3C]"
          >
            Follow the five-step natural farming pipeline — from preparing the
            soil to grain maturity.
          </p>
        </div>

        {/* Vertical Scroll Pipeline */}
        <div ref={pipelineRef} className="relative mt-16 lg:mt-20">
          {/* Static background track */}
          <div
            aria-hidden="true"
            className="absolute bottom-6 left-5 top-6 w-[3px] rounded-full bg-[#083F2D]/12 lg:left-1/2 lg:-translate-x-1/2"
          />

          {/* Scrubbed active fill track */}
          <div
            data-pipeline-fill
            aria-hidden="true"
            className="absolute bottom-6 left-5 top-6 w-[3px] origin-top rounded-full bg-gradient-to-b from-[#083F2D] via-[#2C5E44] to-[#C49746] lg:left-1/2 lg:-translate-x-1/2"
          />

          <ol className="relative space-y-10 lg:space-y-14">
            {PIPELINE_STEPS.map((step) => {
              const isLeft = step.align === "left";
              return (
                <li
                  key={step.number}
                  data-pipeline-step
                  className="relative grid grid-cols-1 items-start lg:grid-cols-2 lg:gap-16"
                >
                  {/* Numbered node resting on the pipeline rail */}
                  <div
                    data-pipeline-node
                    data-active="false"
                    aria-hidden="true"
                    className="group absolute left-5 top-6 z-10 flex h-11 w-11 -translate-x-1/2 items-center justify-center rounded-full border-2 border-[#083F2D]/25 bg-[#F7F5EE] text-[13px] font-semibold text-[#083F2D] tabular-nums shadow-[0_4px_14px_rgba(0,0,0,0.06)] transition-all duration-300 data-[active=true]:scale-110 data-[active=true]:border-[#083F2D] data-[active=true]:bg-[#083F2D] data-[active=true]:text-[#F9D38A] lg:left-1/2 lg:top-8 lg:h-12 lg:w-12"
                  >
                    {step.number}
                  </div>

                  {/* Step Card */}
                  <div
                    className={`pl-14 sm:pl-16 lg:pl-0 ${
                      isLeft
                        ? "lg:col-start-1 lg:pr-6"
                        : "lg:col-start-2 lg:pl-6"
                    }`}
                  >
                    <article
                      data-pipeline-card
                      className="rounded-[24px] border border-black/[0.06] bg-white p-6 shadow-[0_4px_24px_rgba(0,0,0,0.04)] sm:p-7"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2.5">
                        <span className="text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[#8F6523]">
                          {step.stepTag}
                        </span>
                        <span className="rounded-full bg-[#EBF4EC] px-3 py-1 text-[11px] font-semibold tracking-[0.04em] text-[#1B4332]">
                          {step.metricBadge}
                        </span>
                      </div>

                      <h3 className="mt-2.5 font-serif italic font-normal leading-[1.14] text-[#083F2D] text-[clamp(1.55rem,2.4vw,2rem)]">
                        {step.title}
                      </h3>

                      <div className="mt-5 space-y-4 border-t border-black/[0.06] pt-4">
                        {step.items.map((item) => (
                          <div key={item.label}>
                            <h4 className="text-[13.5px] font-semibold text-[#171D15]">
                              {item.label}
                            </h4>
                            <p className="mt-1 text-[14.5px] sm:text-[15px] leading-[1.68] text-[#3E4A3C]">
                              {item.description}
                            </p>
                          </div>
                        ))}
                      </div>
                    </article>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
