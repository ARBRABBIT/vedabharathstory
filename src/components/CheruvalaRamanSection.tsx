"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function CheruvalaRamanSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-raman-reveal]", {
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
      aria-labelledby="cheruvala-raman-heading"
      className="w-full border-t border-black/[0.05] bg-[#F1EDE2] px-6 py-20 sm:px-10 sm:py-24 lg:px-16 lg:py-28"
    >
      <div className="mx-auto grid max-w-[1320px] grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
        {/* Story narrative column */}
        <div className="flex flex-col items-start lg:col-span-6">
          <p
            data-raman-reveal
            className="text-[12px] font-semibold uppercase tracking-[0.18em] text-[#8F6523]"
          >
            A Test Of Trust
          </p>

          <h2
            id="cheruvala-raman-heading"
            data-raman-reveal
            className="mt-3 font-serif italic font-normal leading-[1.1] tracking-[-0.015em] text-[#083F2D] text-[clamp(2rem,4vw,3.25rem)]"
          >
            Meeting Cheruvayal
            <br />
            K. Raman Garu.
          </h2>

          <p
            data-raman-reveal
            className="mt-6 max-w-[540px] text-[16px] sm:text-[17px] leading-[1.75] text-[#2D3530]"
          >
            Next, we came to know about Cheruvayal K. Raman garu and went to
            meet him. Deeply protective of the seeds he had preserved, he did
            not trust anyone easily.
          </p>

          <p
            data-raman-reveal
            className="mt-4 max-w-[540px] text-[15.5px] sm:text-[16px] leading-[1.72] text-[#7A5219]"
          >
            He gave us only{" "}
            <strong className="font-semibold text-[#5C3B0D]">
              one teaspoon
            </strong>{" "}
            of multiple rice varieties — and told us to cultivate them and
            bring back{" "}
            <strong className="font-semibold text-[#083F2D]">
              1 kg of each variety
            </strong>
            .
          </p>

          {/* Summary promise strip */}
          <div
            data-raman-reveal
            className="mt-9 grid w-full max-w-[540px] grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4"
          >
            <div className="rounded-[20px] border border-black/[0.06] bg-white px-5 py-4 shadow-[0_4px_24px_rgba(0,0,0,0.04)]">
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#6E7B6A]">
                Given To Us
              </p>
              <p className="mt-1.5 font-serif italic text-[26px] leading-tight text-[#8F6523]">
                1 Teaspoon
              </p>
              <p className="mt-0.5 text-[12.5px] text-[#4B5549]">
                Across multiple rice varieties
              </p>
            </div>

            <div className="rounded-[20px] border border-black/[0.06] bg-white px-5 py-4 shadow-[0_4px_24px_rgba(0,0,0,0.04)]">
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#6E7B6A]">
                Asked In Return
              </p>
              <p className="mt-1.5 font-serif italic text-[26px] leading-tight text-[#083F2D]">
                1 kg Each
              </p>
              <p className="mt-0.5 text-[12.5px] text-[#4B5549]">
                Cultivated and brought back
              </p>
            </div>
          </div>
        </div>

        {/* Portrait card */}
        <div data-raman-reveal className="lg:col-span-6">
          <figure className="overflow-hidden rounded-[28px] border border-black/[0.06] bg-white p-3 shadow-[0_4px_24px_rgba(0,0,0,0.04)]">
            <div className="relative aspect-[4/3] sm:aspect-[16/11] w-full overflow-hidden rounded-[20px] bg-[#DCE3DA]">
              <Image
                src="/images/cheruvayal-raman.jpg"
                alt="Portrait of Cheruvayal K. Raman garu, traditional rice seed guardian"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-top"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#082418]/80 via-[#082418]/35 to-transparent"
              />
              <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 text-white">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/80">
                    Traditional Seed Guardian
                  </p>
                  <p className="mt-0.5 font-serif italic text-[22px] sm:text-[24px] leading-tight">
                    Cheruvayal K. Raman
                  </p>
                </div>
                <span className="shrink-0 rounded-full bg-white/20 px-3 py-1 text-[11px] font-semibold tracking-[0.06em] text-white backdrop-blur-sm">
                  Wayanad, Kerala
                </span>
              </figcaption>
            </div>
          </figure>
        </div>
      </div>
    </section>
  );
}
