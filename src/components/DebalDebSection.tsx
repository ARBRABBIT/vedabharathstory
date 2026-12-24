"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type DebalSlide = {
  id: number;
  number: string;
  shortLabel: string;
  eyebrow: string;
  title: string;
  highlight: string;
  points: string[];
  bgClass: string;
  headingClass: string;
  bodyClass: string;
  eyebrowClass: string;
  badgeClass: string;
  numClass: string;
  dividerClass: string;
};

const DEBAL_SLIDES: DebalSlide[] = [
  {
    id: 0,
    number: "01",
    shortLabel: "Career Shift",
    eyebrow: "The Career Shift",
    title: "From Corporate IT to Native Agriculture",
    highlight: "United States → Odisha, India",
    points: [
      "Dr Debal Deb originally worked in the United States as an IT employee. After experiencing food-related health issues while living in the US, he decided to leave his corporate career behind and return to India to dedicate his life to natural farming and seed conservation.",
      "He established a large conservation farm in Odisha to cultivate and preserve native crop varieties through chemical-free farming methods.",
    ],
    bgClass: "bg-[#F7F5EE]",
    headingClass: "text-[#083F2D]",
    bodyClass: "text-[#2D3530]",
    eyebrowClass: "text-[#8F6523]",
    badgeClass: "bg-[#FEF3E2] text-[#8F4E00]",
    numClass: "text-[#C49746]",
    dividerClass: "border-black/[0.1]",
  },
  {
    id: 1,
    number: "02",
    shortLabel: "Farmer Patents",
    eyebrow: "Protecting Farmer Patents",
    title: "1,200+ Native Rice Varieties",
    highlight: "5 to 6 Years of Legal Work",
    points: [
      "Over decades of ground research, he collected and preserved over 1,200 native rice seed varieties, including extremely rare landraces not found anywhere else.",
      "He spent 5 to 6 years working through legal procedures to secure patent rights for native seeds. He refused to take any patent rights in his own name and ensured all legal rights and patents were registered in the names of Indian farmers across the country.",
      "He took a strict stance to prevent corporate or foreign entities from acquiring these native seeds and turning them into hybrids — guaranteeing that every rupee generated from native crops directly benefits and financially empowers local Indian farmers.",
    ],
    bgClass: "bg-[#EFEADE]",
    headingClass: "text-[#083F2D]",
    bodyClass: "text-[#2D3530]",
    eyebrowClass: "text-[#8F6523]",
    badgeClass: "bg-white/85 text-[#083F2D]",
    numClass: "text-[#8F6523]",
    dividerClass: "border-black/[0.1]",
  },
  {
    id: 2,
    number: "03",
    shortLabel: "Basudha Foundation",
    eyebrow: "Independent Non-Profit Research",
    title: "The Basudha Foundation",
    highlight: "15-Day Training Every Month",
    points: [
      "He established the Basudha Foundation in Odisha to manage ongoing agricultural research and seed preservation. A network of supportive friends and well-wishers provides non-profit funding whenever needed so research stays independent and free from commercial pressure.",
      "The foundation conducts a 15-day training program every month for individuals and teams who are genuinely committed to learning natural farming practices.",
    ],
    bgClass: "bg-[#EBF1EA]",
    headingClass: "text-[#083F2D]",
    bodyClass: "text-[#2D3530]",
    eyebrowClass: "text-[#2C5E44]",
    badgeClass: "bg-white/85 text-[#1B4332]",
    numClass: "text-[#2C5E44]",
    dividerClass: "border-[#083F2D]/12",
  },
];

const WINNING_TRUST_STEPS = [
  {
    number: "01",
    label: "A Strict Guardian",
    text: "Because he was fiercely protective of his seeds and determined to keep them out of commercial hands, Dr Debal Deb was notoriously difficult to approach and would scold or turn away casual visitors.",
  },
  {
    number: "02",
    label: "Initial Rejection",
    text: "When Vinay Sir and the Veda Bharath team first traveled to meet him, someone had given Dr Debal Deb a negative impression about Vinay Sir. Believing the report, he strictly turned them away and told them not to come back.",
  },
  {
    number: "03",
    label: "Earning His Confidence",
    text: "Undeterred, the Veda Bharath team kept visiting repeatedly to prove their sincerity. Observing their relentless ground work, field research, and genuine heart for native seed preservation, Dr Debal Deb eventually accepted them.",
  },
];

const POINT_MARKERS = ["01", "02", "03"];

export function DebalDebSection() {
  const introRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLElement>(null);
  const trustRef = useRef<HTMLElement>(null);
  const torchRef = useRef<HTMLElement>(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const current = DEBAL_SLIDES[activeSlide];
  const progressPercent = ((activeSlide + 1) / DEBAL_SLIDES.length) * 100;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-debal-reveal]", {
          y: 26,
          opacity: 0,
          duration: 0.78,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: introRef.current,
            start: "top 80%",
            once: true,
          },
        });
      });
    },
    { scope: introRef }
  );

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
            const total = DEBAL_SLIDES.length;
            const next = Math.min(total - 1, Math.floor(p * total));
            setActiveSlide((prev) => (prev === next ? prev : next));
          },
        });
      });
    },
    { scope: trackRef }
  );

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-trust-reveal]", {
          y: 24,
          opacity: 0,
          duration: 0.75,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: trustRef.current,
            start: "top 80%",
            once: true,
          },
        });
      });
    },
    { scope: trustRef }
  );

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-torch-reveal]", {
          y: 24,
          opacity: 0,
          duration: 0.75,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: torchRef.current,
            start: "top 80%",
            once: true,
          },
        });
      });
    },
    { scope: torchRef }
  );

  function jumpToSlide(index: number) {
    setActiveSlide(index);
    const el = trackRef.current;
    if (!el || typeof window === "undefined" || window.innerWidth < 1024) {
      return;
    }

    const top = el.getBoundingClientRect().top + window.scrollY - 74;
    const scrollable = el.offsetHeight - (window.innerHeight - 74);
    const step = 1 / DEBAL_SLIDES.length;
    const targetProgress = index * step + step * 0.45;
    window.scrollTo({
      top: top + Math.max(0, scrollable) * targetProgress,
      behavior: "smooth",
    });
  }

  return (
    <div className="w-full">
      {/* Intro Split: Portrait + Overview */}
      <section
        ref={introRef}
        aria-labelledby="debal-deb-heading"
        className="w-full border-t border-black/[0.05] bg-[#F7F5EE] px-6 py-20 sm:px-10 sm:py-24 lg:px-16 lg:py-28"
      >
        <div className="mx-auto grid max-w-[1320px] grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Portrait */}
          <div data-debal-reveal className="lg:col-span-5">
            <figure className="overflow-hidden rounded-[28px] border border-black/[0.06] bg-white p-3 shadow-[0_4px_24px_rgba(0,0,0,0.04)]">
              <div className="relative aspect-[4/3] lg:aspect-[4/4.6] w-full overflow-hidden rounded-[20px] bg-[#1E241E]">
                <Image
                  src="/images/debal-deb.jpg"
                  alt="Portrait of Dr Debal Deb speaking with a microphone"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover object-top"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#081A12]/88 via-[#081A12]/40 to-transparent"
                />
                <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 text-white">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F9D38A]">
                      Seed Conservationist
                    </p>
                    <p className="mt-0.5 font-serif italic text-[24px] leading-tight">
                      Dr Debal Deb
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full bg-white/20 px-3 py-1 text-[11px] font-semibold tracking-[0.06em] text-white backdrop-blur-sm">
                    Odisha, India
                  </span>
                </figcaption>
              </div>
            </figure>
          </div>

          {/* Narrative Overview */}
          <div className="flex flex-col items-start lg:col-span-7">
            <p
              data-debal-reveal
              className="text-[12px] font-semibold uppercase tracking-[0.18em] text-[#8F6523]"
            >
              The Basudha Foundation
            </p>

            <h2
              id="debal-deb-heading"
              data-debal-reveal
              className="mt-3 font-serif italic font-normal leading-[1.1] tracking-[-0.015em] text-[#083F2D] text-[clamp(2rem,4vw,3.35rem)]"
            >
              The Story of
              <br />
              Dr Debal Deb.
            </h2>

            <p
              data-debal-reveal
              className="mt-6 max-w-[600px] text-[16px] sm:text-[17px] leading-[1.75] text-[#2D3530]"
            >
              Originally an IT employee in the United States, Dr Debal Deb
              returned to India after food-related health issues to dedicate his
              life to natural farming and native seed conservation in Odisha.
            </p>

            <dl
              data-debal-reveal
              className="mt-9 grid w-full max-w-[600px] grid-cols-1 gap-4 sm:grid-cols-2"
            >
              <div className="rounded-[20px] border border-black/[0.06] bg-white px-5 py-4 shadow-[0_4px_24px_rgba(0,0,0,0.04)]">
                <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#6E7B6A]">
                  Native Rice Varieties
                </dt>
                <dd className="mt-1.5 font-serif italic text-[30px] leading-tight text-[#083F2D] tabular-nums">
                  1,200+
                </dd>
                <p className="mt-0.5 text-[12.5px] text-[#4B5549]">
                  Patented in the names of Indian farmers
                </p>
              </div>

              <div className="rounded-[20px] border border-black/[0.06] bg-white px-5 py-4 shadow-[0_4px_24px_rgba(0,0,0,0.04)]">
                <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#6E7B6A]">
                  Basudha Training
                </dt>
                <dd className="mt-1.5 font-serif italic text-[30px] leading-tight text-[#8F6523]">
                  15 Days / Month
                </dd>
                <p className="mt-0.5 text-[12.5px] text-[#4B5549]">
                  Dedicated natural farming program
                </p>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* Full-Screen Scroll-Driven Chapters 01–03 */}
      <section
        ref={trackRef}
        aria-label="Dr Debal Deb story chapters"
        className="relative w-full lg:h-[300vh]"
      >
        {/* Desktop Full-Screen Sticky Editorial Stage */}
        <div
          className={`hidden lg:sticky lg:top-[74px] lg:flex lg:h-[calc(100vh-74px)] lg:w-full lg:flex-col lg:justify-between overflow-hidden border-t border-black/[0.05] transition-colors duration-700 ease-out motion-reduce:transition-none ${current.bgClass}`}
        >
          <div className="mx-auto grid w-full max-w-[1360px] flex-1 grid-cols-12 items-center gap-12 px-16 py-12 xl:gap-16">
            {/* Left Column: Chapter Title & Navigation */}
            <div className="col-span-5 flex h-full flex-col justify-between py-2">
              <p
                className={`text-[11.5px] font-semibold uppercase tracking-[0.2em] transition-colors duration-500 ${current.eyebrowClass}`}
              >
                The Story of Dr Debal Deb
              </p>

              <div className="relative min-h-[260px]">
                {DEBAL_SLIDES.map((slide) => {
                  const isActive = slide.id === activeSlide;
                  return (
                    <div
                      key={slide.id}
                      aria-hidden={!isActive}
                      className={`absolute inset-0 flex flex-col justify-center transition-all duration-500 ease-out motion-reduce:transition-none ${
                        isActive
                          ? "translate-y-0 opacity-100"
                          : "pointer-events-none translate-y-4 opacity-0"
                      }`}
                    >
                      <span
                        className={`font-sans text-[clamp(3.75rem,6vw,5.25rem)] font-light leading-none tracking-[0.02em] tabular-nums ${slide.numClass}`}
                      >
                        {slide.number}
                      </span>

                      <h3
                        className={`mt-4 font-serif italic font-normal leading-[1.08] tracking-[-0.015em] text-[clamp(2.1rem,3.3vw,3.15rem)] ${slide.headingClass}`}
                      >
                        {slide.title}
                      </h3>

                      <div className="mt-5">
                        <span
                          className={`inline-flex rounded-full px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] ${slide.badgeClass}`}
                        >
                          {slide.highlight}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              <nav aria-label="Chapters" className="flex flex-wrap gap-x-5 gap-y-2">
                {DEBAL_SLIDES.map((slide) => {
                  const isActive = slide.id === activeSlide;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => jumpToSlide(slide.id)}
                      aria-current={isActive ? "step" : undefined}
                      className={`group flex items-center gap-1.5 text-[12px] font-semibold transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F9A51A] rounded-sm ${
                        isActive
                          ? "text-[#083F2D]"
                          : "text-[#6E7B6A] hover:text-[#083F2D]"
                      }`}
                    >
                      <span className="tabular-nums">{slide.number}</span>
                      <span className={isActive ? "underline underline-offset-4" : ""}>
                        {slide.shortLabel}
                      </span>
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* Right Column: Open Editorial Prose */}
            <div
              className={`col-span-7 relative flex h-full items-center border-l pl-12 xl:pl-16 transition-colors duration-500 ${current.dividerClass}`}
            >
              <div className="relative w-full min-h-[340px]">
                {DEBAL_SLIDES.map((slide) => {
                  const isActive = slide.id === activeSlide;
                  return (
                    <div
                      key={slide.id}
                      aria-hidden={!isActive}
                      className={`absolute inset-0 flex flex-col justify-center transition-all duration-550 ease-out motion-reduce:transition-none ${
                        isActive
                          ? "translate-y-0 opacity-100"
                          : "pointer-events-none translate-y-6 opacity-0"
                      }`}
                    >
                      <div className="divide-y divide-black/[0.08]">
                        {slide.points.map((point, idx) => (
                          <div
                            key={idx}
                            className={`flex items-start gap-6 ${
                              idx === 0 ? "pb-6" : "py-6"
                            } ${idx === slide.points.length - 1 ? "pb-0" : ""}`}
                          >
                            <span
                              className={`mt-1 shrink-0 font-serif italic text-[18px] tabular-nums ${slide.numClass}`}
                            >
                              {POINT_MARKERS[idx]}
                            </span>
                            <p
                              className={`text-[17px] xl:text-[18px] leading-[1.72] ${slide.bodyClass}`}
                            >
                              {point}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="relative h-[3px] w-full bg-black/[0.08]">
            <div
              className="h-full bg-[#083F2D] transition-all duration-500 ease-out"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Mobile / Tablet Stacked Chapters 01–03 */}
        <div className="flex flex-col lg:hidden">
          {DEBAL_SLIDES.map((slide) => (
            <article
              key={slide.id}
              className={`border-t border-black/[0.05] px-6 py-16 sm:px-10 ${slide.bgClass}`}
            >
              <div className="mx-auto max-w-[640px]">
                <div className="flex items-baseline justify-between gap-4">
                  <span
                    className={`font-sans text-[42px] font-light leading-none tabular-nums ${slide.numClass}`}
                  >
                    {slide.number}
                  </span>
                  <span
                    className={`rounded-full px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.14em] ${slide.badgeClass}`}
                  >
                    {slide.highlight}
                  </span>
                </div>

                <h3
                  className={`mt-3 font-serif italic font-normal leading-[1.1] text-[clamp(1.85rem,5.5vw,2.6rem)] ${slide.headingClass}`}
                >
                  {slide.title}
                </h3>

                <div
                  className={`mt-8 space-y-5 border-t pt-6 ${slide.dividerClass}`}
                >
                  {slide.points.map((point, idx) => (
                    <div key={idx} className="flex items-start gap-4">
                      <span
                        className={`mt-1 shrink-0 font-serif italic text-[16px] tabular-nums ${slide.numClass}`}
                      >
                        {POINT_MARKERS[idx]}
                      </span>
                      <p
                        className={`text-[15.5px] leading-[1.7] ${slide.bodyClass}`}
                      >
                        {point}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Separate Section: Guardianship, Rejection & Winning His Trust */}
      <section
        ref={trustRef}
        aria-labelledby="winning-trust-heading"
        className="flex min-h-[calc(100vh-74px)] w-full items-center border-t border-black/[0.05] bg-[#F4ECE1] px-6 py-20 sm:px-10 lg:px-16"
      >
        <div className="mx-auto w-full max-w-[1320px]">
          <div className="max-w-[700px]">
            <p
              data-trust-reveal
              className="text-[12px] font-semibold uppercase tracking-[0.18em] text-[#9E4B3B]"
            >
              Guardianship & Rejection
            </p>
            <h2
              id="winning-trust-heading"
              data-trust-reveal
              className="mt-3 font-serif italic font-normal leading-[1.08] tracking-[-0.015em] text-[#083F2D] text-[clamp(2.1rem,4.2vw,3.4rem)]"
            >
              Rejection, Persistence &amp;
              <br />
              Winning His Trust.
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
            {WINNING_TRUST_STEPS.map((step) => (
              <article
                key={step.number}
                data-trust-reveal
                className="flex flex-col border-t-2 border-[#083F2D]/20 pt-6"
              >
                <span className="font-sans text-[32px] font-light leading-none text-[#9E4B3B] tabular-nums">
                  {step.number}
                </span>
                <h3 className="mt-3 font-serif italic text-[24px] leading-tight text-[#083F2D]">
                  {step.label}
                </h3>
                <p className="mt-3.5 text-[15.5px] leading-[1.72] text-[#2D3530]">
                  {step.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Separate Section: Passing the Torch */}
      <section
        ref={torchRef}
        aria-labelledby="passing-torch-heading"
        className="flex min-h-[calc(100vh-74px)] w-full items-center bg-[#083F2D] px-6 py-20 sm:px-10 lg:px-16 text-white"
      >
        <div className="mx-auto grid w-full max-w-[1320px] grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <p
              data-torch-reveal
              className="text-[12px] font-semibold uppercase tracking-[0.2em] text-[#F9D38A]"
            >
              Securing Legacy
            </p>
            <h2
              id="passing-torch-heading"
              data-torch-reveal
              className="mt-3 font-serif italic font-normal leading-[1.06] tracking-[-0.015em] text-white text-[clamp(2.3rem,4.6vw,3.9rem)]"
            >
              Passing the Torch.
            </h2>

            <div className="mt-8 space-y-5 text-[16.5px] sm:text-[17.5px] leading-[1.75] text-white/88">
              <p data-torch-reveal>
                Now in his 70s, Dr Debal Deb voiced concern about succession —
                specifically, who would protect and maintain his extensive seed
                bank in the future.
              </p>
              <p data-torch-reveal>
                Having developed complete trust in Veda Bharath&apos;s
                integrity, he expressed full confidence in handing over his{" "}
                <strong className="font-semibold text-[#F9D38A]">
                  entire collection of 1,200+ native seed varieties
                </strong>{" "}
                to them to carry forward the mission.
              </p>
              <p data-torch-reveal>
                Today, Veda Bharath sends its team members every month for
                training at the Basudha Foundation while supporting his ongoing
                research.
              </p>
            </div>
          </div>

          <div
            data-torch-reveal
            className="flex flex-col items-start justify-center rounded-[28px] border border-white/15 bg-white/[0.06] p-8 sm:p-10 lg:col-span-5"
          >
            <span className="text-[11.5px] font-semibold uppercase tracking-[0.18em] text-[#F9D38A]">
              Entrusted To Veda Bharath
            </span>
            <p className="mt-3 font-serif italic text-[clamp(3.6rem,6vw,5.25rem)] leading-none text-white tabular-nums">
              1,200+
            </p>
            <p className="mt-2 text-[17px] font-medium text-white/90">
              Native Rice Seed Varieties
            </p>
            <div aria-hidden="true" className="my-6 h-[1px] w-full bg-white/15" />
            <p className="text-[14.5px] leading-[1.68] text-white/75">
              Supported by monthly 15-day training sessions for Veda Bharath
              team members at the Basudha Foundation in Odisha.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
