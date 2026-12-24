"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function FirstCultivationSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-cultivation-reveal]", {
          y: 24,
          opacity: 0,
          duration: 0.75,
          stagger: 0.12,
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
      aria-labelledby="first-cultivation-heading"
      className="w-full bg-[#F1EDE2] px-6 py-20 sm:px-10 sm:py-24 lg:px-16 lg:py-28 border-t border-black/[0.05]"
    >
      <div className="mx-auto grid max-w-[1320px] grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="flex flex-col items-start lg:col-span-7">
          <p
            data-cultivation-reveal
            className="text-[12px] font-semibold uppercase tracking-[0.18em] text-[#8F6523]"
          >
            First Workshop · First Harvest
          </p>

          <h2
            id="first-cultivation-heading"
            data-cultivation-reveal
            className="mt-3 font-serif italic font-normal leading-[1.1] tracking-[-0.015em] text-[#083F2D] text-[clamp(2rem,4vw,3.25rem)]"
          >
            From Those First Seeds
            <br />
            To Ten Acres.
          </h2>

          <p
            data-cultivation-reveal
            className="mt-6 max-w-[580px] text-[16px] sm:text-[17px] leading-[1.75] text-[#2D3530]"
          >
            From this first workshop, Veda Bharath took the seeds given by
            Subash Palekar garu and cultivated them across 10 acres of land.
          </p>

          <p
            data-cultivation-reveal
            className="mt-4 max-w-[560px] text-[15px] sm:text-[16px] leading-[1.7] text-[#7A5219]"
          >
            What began as inspiration during the workshop took root in the soil,
            turning knowledge into the very first living chapter of our natural
            farming journey.
          </p>

          <dl
            data-cultivation-reveal
            className="mt-10 grid w-full max-w-[580px] grid-cols-1 gap-4 sm:grid-cols-3"
          >
            <div className="rounded-[20px] border border-black/[0.06] bg-white px-5 py-4 shadow-[0_4px_24px_rgba(0,0,0,0.04)]">
              <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#6E7B6A]">
                Cultivated Area
              </dt>
              <dd className="mt-1.5 text-[24px] font-semibold leading-tight text-[#083F2D] tabular-nums">
                10 Acres
              </dd>
            </div>

            <div className="rounded-[20px] border border-black/[0.06] bg-white px-5 py-4 shadow-[0_4px_24px_rgba(0,0,0,0.04)]">
              <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#6E7B6A]">
                Seed Source
              </dt>
              <dd className="mt-1.5 text-[18px] font-semibold leading-tight text-[#083F2D]">
                1st Workshop
              </dd>
            </div>

            <div className="rounded-[20px] border border-black/[0.06] bg-white px-5 py-4 shadow-[0_4px_24px_rgba(0,0,0,0.04)]">
              <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#6E7B6A]">
                Guided By
              </dt>
              <dd className="mt-1.5 text-[16px] font-semibold leading-snug text-[#7A5219]">
                Subash Palekar garu
              </dd>
            </div>
          </dl>
        </div>

        <div data-cultivation-reveal className="lg:col-span-5">
          <figure className="overflow-hidden rounded-[28px] border border-black/[0.06] bg-white p-3 shadow-[0_4px_24px_rgba(0,0,0,0.04)]">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[20px] bg-[#DCE3DA]">
              <Image
                src="/images/natural-paddy-aerial.png"
                alt="Aerial drone view of lush green Indian rice paddy fields divided by earthen bunds, an irrigation canal, and coconut palms"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#082418]/75 via-[#082418]/30 to-transparent"
              />
              <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 text-white">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/80">
                    Aerial View · First Cultivation
                  </p>
                  <p className="mt-0.5 font-serif italic text-[20px] leading-tight">
                    10 Acres of Natural Paddy
                  </p>
                </div>
                <span className="shrink-0 rounded-full bg-white/20 px-3 py-1 text-[11px] font-semibold tracking-[0.06em] text-white backdrop-blur-sm">
                  10 Acres
                </span>
              </figcaption>
            </div>
          </figure>
        </div>
      </div>
    </section>
  );
}
