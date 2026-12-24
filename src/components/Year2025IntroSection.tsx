"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function Year2025IntroSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          "[data-y2025-reveal]",
          { y: 20 },
          {
            y: 0,
            duration: 0.7,
            stagger: 0.1,
            ease: "power2.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 88%",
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
      aria-labelledby="year-2025-heading"
      className="flex min-h-[calc(100vh-74px)] w-full flex-col items-center justify-center border-t border-black/[0.05] bg-[#F7F5EE] px-6 py-20 text-center sm:px-10 lg:px-16"
    >
      <div className="mx-auto flex max-w-[920px] flex-col items-center">
        <p
          data-y2025-reveal
          aria-label="Year 2025"
          className="select-none font-sans font-light leading-[0.9] tracking-[0.06em] text-[#D6B372] tabular-nums text-[clamp(5.5rem,18vw,13.5rem)]"
        >
          2025
        </p>

        <h2
          id="year-2025-heading"
          data-y2025-reveal
          className="mt-8 font-serif italic font-normal leading-[1.08] tracking-[-0.015em] text-[#083F2D] text-[clamp(2.1rem,4.8vw,3.75rem)]"
        >
          In the year 2025, we went to meet
          <br className="hidden sm:inline" /> a great Indian seed warrior.
        </h2>

        <p
          data-y2025-reveal
          className="mt-6 max-w-[560px] text-[16px] sm:text-[17px] leading-[1.72] text-[#7A5219]"
        >
          Our journey led us to Odisha to meet Dr Debal Deb — a dedicated seed
          conservationist safeguarding over 1,200 native rice varieties in the
          names of Indian farmers.
        </p>
      </div>
    </section>
  );
}
