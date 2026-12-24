"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

export function StoryHero() {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

        tl.from("[data-story='year']", {
          y: 28,
          opacity: 0,
          duration: 0.85,
        })
          .from(
            "[data-story='headline']",
            {
              y: 20,
              opacity: 0,
              duration: 0.7,
            },
            "-=0.45"
          )
          .from(
            "[data-story='copy']",
            {
              y: 14,
              opacity: 0,
              duration: 0.6,
              stagger: 0.12,
            },
            "-=0.4"
          );
      });
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      id="our-story"
      className="relative flex flex-1 flex-col justify-between bg-[#F7F5EE] px-6 sm:px-10 lg:px-16"
    >
      <div className="mx-auto flex w-full max-w-[960px] flex-1 flex-col items-center justify-center py-12 sm:py-16 lg:py-12 text-center">
        <p
          data-story="year"
          aria-label="Year 2017"
          className="font-sans font-light leading-[0.9] tracking-[0.06em] text-[#D6B372] select-none tabular-nums text-[clamp(6.5rem,20vw,15.5rem)]"
        >
          2017
        </p>

        <h1
          data-story="headline"
          className="mt-8 sm:mt-10 font-serif italic font-normal leading-[1.06] tracking-[-0.02em] text-[#083F2D] text-[clamp(2.25rem,5.2vw,4rem)]"
        >
          An Inspiration That
          <br />
          Became A Movement.
        </h1>

        <p
          data-story="copy"
          className="mt-6 max-w-[460px] text-[15px] sm:text-[16px] leading-[1.65] text-[#2D3530]"
        >
          In 2017, the journey began with an initial 10-acre farm at
          Tadepalligudem, Andhra Pradesh.
        </p>

        <p
          data-story="copy"
          className="mt-6 max-w-[440px] text-[15px] sm:text-[16px] leading-[1.65] text-[#7A5219]"
        >
          Inspired by an intensive 11-day training programme with Subash Palekar
          garu, Vinay Ram Garu set this journey in motion.
        </p>
      </div>
    </section>
  );
}
