"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { getSmoothScroll } from "./SmoothScroll";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const RICE_VARIETIES = ["Navara", "Rajamudi"];

export function SpoonToGrainsScrollSection() {
  const sequence = useRef<HTMLElement>(null);
  const field = useRef<HTMLOListElement>(null);

  const spoon = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const stage = sequence.current!;
      const cells = Array.from(field.current!.querySelectorAll("figure"));
      const fall = gsap.timeline({ paused: true });
      cells.forEach((cell, index) => {
        const grain = cell.querySelector("img")!;
        const label = cell.querySelector("figcaption")!;
        // Measure the untransformed figure so resizing and replay use the same bowl origin.
        const offset = (axis: "x" | "y") => {
          const bowl = spoon.current!.getBoundingClientRect();
          const target = grain.parentElement!.getBoundingClientRect();
          return axis === "x"
            ? bowl.left + bowl.width / 2 - target.left - target.width / 2
            : bowl.top + bowl.height * 0.79 - target.top - grain.offsetHeight / 2;
        };
        const release = index * 0.13;
        fall.fromTo(grain, {
          x: () => offset("x"), y: () => offset("y"), scale: 0.18, rotation: -28, autoAlpha: 0,
        }, {
          x: 0, y: 0, scale: 1, rotation: index % 2 ? 5 : -6, autoAlpha: 1,
          duration: 0.82, ease: "power1.in",
        }, release)
          .fromTo(label, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.18 }, release + 0.82);
      });

      const growth = gsap.timeline({
        scrollTrigger: {
          trigger: stage, start: "top 75px", end: "bottom bottom", scrub: 0.35,
          invalidateOnRefresh: true,
        },
      });
      growth.to("[data-kernel]", { scale: 0.26, duration: 0.5, stagger: 0.025 }, 0.12)
        .fromTo("[data-seedling]", {
          autoAlpha: 0, scaleX: 0.12, scaleY: 0.025,
        }, {
          autoAlpha: 1, scaleX: 1, scaleY: 1, duration: 1, stagger: 0.035,
          ease: "power1.inOut",
        }, 0.22)
        .to({}, { duration: 0.18 });

      let follow: gsap.core.Tween | undefined;
      ScrollTrigger.create({
        trigger: stage, start: "top bottom-=2", end: "bottom top",
        onEnter: () => {
          fall.invalidate().restart();
          if (stage.getBoundingClientRect().top > 77) {
            follow = gsap.delayedCall(0.16, () => {
              getSmoothScroll()?.scrollTo(stage, { duration: 1.85, easing: gsap.parseEase("power1.inOut") });
            });
          }
        },
        onLeaveBack: () => { follow?.kill(); fall.pause(0); },
      });
      if (stage.getBoundingClientRect().top <= 77) fall.progress(1);
      return () => { follow?.kill(); };
    });
    return () => media.revert();
  }, { scope: sequence });

  return (
    <div className="w-full bg-[#F7F5EE]">
      <section id="one-teaspoon" aria-label="One teaspoon of seeds" className="flex h-[calc(100svh-75px)] min-h-[340px] scroll-mt-[75px] flex-col items-center px-5 pb-5 pt-[clamp(1rem,4svh,3rem)] text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8F6523]">First planting</p>
        <h2 className="mt-2 font-serif text-[clamp(2rem,4vw,3.25rem)] italic leading-tight text-[#083F2D]">One Teaspoon Of Seeds.</h2>
        <div className="relative my-3 flex min-h-0 w-full flex-1 items-center justify-center">
          <div ref={spoon} className="relative h-[94%] max-h-[610px] aspect-[290/1012]">
            <Image fill src="/images/teaspoon/spoon.webp" sizes="180px" alt="A vertical silver teaspoon filled with rice seeds, its handle at the top and bowl at the bottom." className="rotate-180 object-contain drop-shadow-[5px_9px_6px_rgba(73,51,25,0.2)]" />
          </div>
        </div>
        <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#65705E]">Scroll to follow the grains ↓</p>
      </section>
      <section id="rice-varieties" ref={sequence} aria-labelledby="rice-varieties-title" className="relative scroll-mt-[75px] bg-background motion-safe:min-h-[215svh]">
        <div className="motion-safe:sticky motion-safe:top-[75px] mx-auto flex min-h-[calc(100svh-75px)] max-w-[1280px] flex-col items-center px-4 py-5 sm:px-10">
          <h2 id="rice-varieties-title" className="text-center font-serif text-[clamp(2rem,4vw,3.25rem)] italic leading-tight text-[#083F2D]">Two Rice Varieties.</h2>
          <ol ref={field} className="relative my-auto grid w-full max-w-xl grid-cols-2">
            {RICE_VARIETIES.map((name, index) => (
              <li key={name} className="flex min-h-[clamp(64px,11svh,100px)] items-center justify-center md:min-h-[clamp(120px,20svh,210px)]">
                <figure className="flex flex-col items-center">
                  <div className="relative flex h-[clamp(38px,7svh,66px)] items-end justify-center md:h-[clamp(76px,15svh,145px)]">
                    <div data-kernel className="relative motion-reduce:scale-[0.26]">
                  <Image loading="eager" src={`/images/teaspoon/${name.toLowerCase().replaceAll(" ", "-")}.webp`} alt="" width={384} height={110} sizes="(min-width: 768px) 156px, 92px" className="h-auto w-[92px] drop-shadow-sm md:w-[clamp(100px,11vw,156px)]" />
                    </div>
                    <div data-seedling className="pointer-events-none absolute bottom-[12px] h-[calc(100%-12px)] w-full origin-bottom motion-safe:invisible md:bottom-[18px] md:h-[calc(100%-18px)]">
                      <Image src="/images/teaspoon/rice-seedling.webp" alt="" fill sizes="140px" className="object-contain object-bottom" style={{ transform: index % 2 ? "scaleX(-1)" : undefined }} />
                    </div>
                  </div>
                  <figcaption className="mt-2 text-center font-serif text-[clamp(1rem,1.75vw,1.5rem)] italic leading-tight text-[#083F2D]">{name}</figcaption>
                </figure>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
}
