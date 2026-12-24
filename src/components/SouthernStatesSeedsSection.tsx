"use client";

import { useEffect, useRef, useState } from "react";

type SeedVariety = {
  id: string;
  name: string;
  type: string;
  stateId: StateId;
  stateName: string;
  note: string;
  accent: string;
};

type StateId = "ap" | "ts" | "ka" | "tn" | "kl";

type StateJourneyStop = {
  id: StateId;
  stop: string;
  name: string;
  regionLabel: string;
  headline: string;
  story: string;
  farmerInsight: string;
  marker: { x: number; y: number };
  path: string;
  labelPos: { x: number; y: number };
};

const STATE_STOPS: StateJourneyStop[] = [
  {
    id: "ap",
    stop: "01",
    name: "Andhra Pradesh",
    regionLabel: "Godavari & Coastal Belt",
    headline: "Where the seed journey began.",
    story:
      "Starting near Tadepalligudem, our team reached out to elder farming families across the delta villages who still guarded traditional paddy lines in earthen pots.",
    farmerInsight:
      "Every exchange began with a conversation — learning how rain cycles, soil care, and natural inputs kept these seeds resilient.",
    marker: { x: 256, y: 184 },
    path: "M214,132 L254,112 L294,104 L310,126 L282,162 L262,216 L246,262 L214,264 L190,236 L196,192 L208,162 Z",
    labelPos: { x: 250, y: 204 },
  },
  {
    id: "ts",
    stop: "02",
    name: "Telangana",
    regionLabel: "Deccan Plateau Villages",
    headline: "Resilient dryland desi varieties.",
    story:
      "Heading inland across Telangana, rural growers shared hardy native seeds adapted to warm summers, red soils, and minimal-water cultivation.",
    farmerInsight:
      "Local seed savers emphasized saving a portion of every harvest so farming families never depended on commercial hybrid packets.",
    marker: { x: 196, y: 120 },
    path: "M154,78 L210,72 L248,108 L212,134 L206,162 L182,164 L152,144 L144,108 Z",
    labelPos: { x: 194, y: 140 },
  },
  {
    id: "ka",
    stop: "03",
    name: "Karnataka",
    regionLabel: "Old Mysuru & Malnad",
    headline: "Heirloom grains from misty hills.",
    story:
      "Travelling west into Karnataka, we connected with rural farmers nurturing aromatic, red, and black traditional rice varieties passed down through generations.",
    farmerInsight:
      "Farmers generously handed over small cloth bundles of pure desi seed with careful notes on sowing timing and natural composting.",
    marker: { x: 132, y: 208 },
    path: "M110,128 L150,144 L182,166 L194,194 L188,236 L168,268 L138,284 L112,262 L92,218 L96,170 Z",
    labelPos: { x: 132, y: 230 },
  },
  {
    id: "tn",
    stop: "04",
    name: "Tamil Nadu",
    regionLabel: "Cauvery Delta & Rural Belts",
    headline: "Ancient lineages preserved by elders.",
    story:
      "In Tamil Nadu's rural farming communities, seed festivals and family granaries introduced us to centuries-old traditional rice varieties known for everyday nourishment.",
    farmerInsight:
      "Community seed keepers stressed that a living seed grows stronger only when shared and cultivated across many hands.",
    marker: { x: 208, y: 312 },
    path: "M188,238 L214,264 L246,262 L248,306 L228,348 L192,382 L172,368 L166,314 L170,270 Z",
    labelPos: { x: 206, y: 332 },
  },
  {
    id: "kl",
    stop: "05",
    name: "Kerala",
    regionLabel: "Backwaters & Highland Valleys",
    headline: "Coastal wisdom meets biodiversity.",
    story:
      "Along the western coast and highland pockets of Kerala, smallholders shared distinctive red and medicinal paddy seeds thriving alongside lush biodiverse homesteads.",
    farmerInsight:
      "Each bundle carried not just a crop, but a living relationship between farmers, water, and native soil.",
    marker: { x: 142, y: 336 },
    path: "M112,264 L138,286 L166,272 L164,316 L170,370 L156,386 L136,360 L118,312 Z",
    labelPos: { x: 138, y: 356 },
  },
];

const SEED_COLLECTION: SeedVariety[] = [
  {
    id: "navara",
    name: "Navara",
    type: "Traditional Red Rice",
    stateId: "kl",
    stateName: "Kerala",
    note: "Prized heirloom variety shared by smallholder farmers across Kerala's lush homestead farms.",
    accent: "#9E4B3B",
  },
  {
    id: "rajamudi",
    name: "Rajamudi",
    type: "Heirloom Unpolished Rice",
    stateId: "ka",
    stateName: "Karnataka",
    note: "Collected from rural communities in Old Mysuru keeping traditional grain heritage alive.",
    accent: "#7A5219",
  },
  {
    id: "mapillai-samba",
    name: "Mapillai Samba",
    type: "Ancient Red Paddy",
    stateId: "tn",
    stateName: "Tamil Nadu",
    note: "Known across Tamil Nadu's rural belts for its deep colour and resilient growth.",
    accent: "#8A3E36",
  },
  {
    id: "chitti-muthyalu",
    name: "Chitti Muthyalu",
    type: "Short-Grain Aromatic",
    stateId: "ap",
    stateName: "Andhra Pradesh",
    note: "Pearl-like aromatic grains cherished by delta families in Andhra Pradesh.",
    accent: "#B08938",
  },
  {
    id: "mysore-mallige",
    name: "Mysore Mallige",
    type: "Heritage Aromatic Rice",
    stateId: "ka",
    stateName: "Karnataka",
    note: "Delicate fragrant rice saved by generations of natural farmers in Karnataka.",
    accent: "#3E6B48",
  },
  {
    id: "telangana-sona",
    name: "Desi Dryland Line",
    type: "Hardy Native Paddy",
    stateId: "ts",
    stateName: "Telangana",
    note: "Traditional seed stock gathered from plateau growers cultivating with minimal water.",
    accent: "#9C7327",
  },
  {
    id: "kattuyanam",
    name: "Kattuyanam",
    type: "Tall Heritage Variety",
    stateId: "tn",
    stateName: "Tamil Nadu",
    note: "Tall-growing native paddy preserved by elders in Tamil Nadu's farming villages.",
    accent: "#2D5E40",
  },
  {
    id: "godavari-heirloom",
    name: "Godavari Desi Stock",
    type: "Coastal Native Paddy",
    stateId: "ap",
    stateName: "Andhra Pradesh",
    note: "Traditional village rice bundles collected through direct farmer-to-farmer exchange.",
    accent: "#8F6523",
  },
];

function SeedGlyph({ color }: { color: string }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 21c-4.5-3.2-7-7.4-7-11.4C5 5.4 8.1 3 12 3s7 2.4 7 6.6c0 4-2.5 8.2-7 11.4Z" />
      <path d="M12 7v11" />
    </svg>
  );
}

function StateImageStrip({ stateName }: { stateName: string }) {
  const [page, setPage] = useState(0);

  const cards = [
    {
      slot: "01",
      bg: "bg-[#E6E2D3]",
      accent: "#8F6523",
      caption: `${stateName} · Field Visit`,
    },
    {
      slot: "02",
      bg: "bg-[#DCE3DA]",
      accent: "#2C5E44",
      caption: "Meeting Rural Farmers",
    },
    {
      slot: "03",
      bg: "bg-[#ECE4D4]",
      accent: "#7A5219",
      caption: "Desi Seed Exchange",
    },
    {
      slot: "04",
      bg: "bg-[#E0E4DC]",
      accent: "#3D5B47",
      caption: `${stateName} · Seed Saving`,
    },
    {
      slot: "05",
      bg: "bg-[#EAE0CE]",
      accent: "#9B7131",
      caption: "Local Paddy Varieties",
    },
    {
      slot: "06",
      bg: "bg-[#DFE4DE]",
      accent: "#2C5E44",
      caption: "Community Stories",
    },
  ];

  const totalPages = 2;

  return (
    <div className="relative flex min-h-[140px] flex-1 items-stretch">
      {/* Left Arrow Button */}
      <button
        type="button"
        onClick={() => setPage((p) => Math.max(0, p - 1))}
        disabled={page === 0}
        aria-label={`Previous ${stateName} images`}
        className="absolute left-2 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-black/[0.08] bg-white/95 text-[#083F2D] shadow-[0_6px_18px_rgba(0,0,0,0.12)] backdrop-blur-sm transition-all duration-200 hover:bg-[#083F2D] hover:text-white disabled:pointer-events-none disabled:opacity-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F9A51A]"
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M15 18l-6-6 6-6" />
        </svg>
      </button>

      {/* Overflow Mask + Sliding Track */}
      <div className="h-full w-full overflow-hidden">
        <div
          className="flex h-full w-[200%] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
          style={{ transform: `translate3d(-${page * 50}%, 0, 0)` }}
        >
          {[cards.slice(0, 3), cards.slice(3, 6)].map((group, groupIdx) => (
            <div
              key={groupIdx}
              className="grid h-full w-1/2 shrink-0 grid-cols-1 gap-3.5 sm:grid-cols-3"
            >
              {group.map((card, cardIdx) => (
                <figure
                  key={`${stateName}-${card.slot}`}
                  style={{ animationDelay: `${90 + cardIdx * 75}ms` }}
                  className="animate-slide-up flex min-h-0 flex-col overflow-hidden rounded-[20px] border border-black/[0.06] bg-white p-2 shadow-[0_4px_20px_rgba(0,0,0,0.04)]"
                >
                  <div
                    className={`relative flex min-h-[84px] flex-1 flex-col items-center justify-center rounded-[14px] ${card.bg}`}
                  >
                    <svg
                      width="28"
                      height="28"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke={card.accent}
                      strokeWidth="1.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="opacity-70"
                      aria-hidden="true"
                    >
                      <rect x="3" y="4" width="18" height="16" rx="3" />
                      <circle cx="8.5" cy="9.5" r="1.5" />
                      <path d="M21 15l-4.5-4.5L7 20" />
                    </svg>
                    <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#3E4A3C]/75">
                      Image {card.slot}
                    </span>
                  </div>
                  <figcaption className="truncate px-2 pb-0.5 pt-2 text-[12px] font-semibold text-[#171D15]">
                    {card.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Right Arrow Button */}
      <button
        type="button"
        onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
        disabled={page === totalPages - 1}
        aria-label={`View more ${stateName} images`}
        className="absolute right-2 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-black/[0.08] bg-white/95 text-[#083F2D] shadow-[0_6px_18px_rgba(0,0,0,0.12)] backdrop-blur-sm transition-all duration-200 hover:bg-[#083F2D] hover:text-white disabled:pointer-events-none disabled:opacity-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F9A51A]"
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M9 18l6-6-6-6" />
        </svg>
      </button>
    </div>
  );
}

export function SouthernStatesSeedsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  const [activeStateId, setActiveStateId] = useState<StateId>("ap");
  const activeState =
    STATE_STOPS.find((s) => s.id === activeStateId) ?? STATE_STOPS[0];
  const seedsForState = SEED_COLLECTION.filter(
    (seed) => seed.stateId === activeState.id
  );

  useEffect(() => {
    let rafId = 0;

    const updateFromScroll = () => {
      rafId = 0;
      const el = sectionRef.current;
      if (!el || window.innerWidth < 1024) return;

      const stickyTop = 74;
      const rect = el.getBoundingClientRect();
      const scrollable = Math.max(
        1,
        el.offsetHeight - (window.innerHeight - stickyTop)
      );
      const scrolled = Math.min(scrollable, Math.max(0, stickyTop - rect.top));
      const progress = scrolled / scrollable;
      const total = STATE_STOPS.length;

      if (progressBarRef.current) {
        progressBarRef.current.style.width = `${progress * 100}%`;
      }

      const nextIdx = Math.min(total - 1, Math.floor(progress * total));
      const nextId = STATE_STOPS[nextIdx].id;
      setActiveStateId((prev) => (prev === nextId ? prev : nextId));
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateFromScroll);
      }
    };

    updateFromScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  function selectState(nextId: StateId) {
    const nextIdx = STATE_STOPS.findIndex((s) => s.id === nextId);
    setActiveStateId(nextId);

    const el = sectionRef.current;
    if (
      el &&
      nextIdx >= 0 &&
      typeof window !== "undefined" &&
      window.innerWidth >= 1024
    ) {
      const top = el.getBoundingClientRect().top + window.scrollY - 74;
      const scrollable = el.offsetHeight - (window.innerHeight - 74);
      const step = 1 / STATE_STOPS.length;
      window.scrollTo({
        top: top + Math.max(0, scrollable) * (nextIdx * step + step * 0.45),
        behavior: "smooth",
      });
    }
  }

  return (
    <section
      ref={sectionRef}
      aria-labelledby="southern-seeds-heading"
      className="relative w-full border-t border-black/[0.05] bg-[#F7F5EE] lg:h-[420vh]"
    >
      <div className="flex w-full flex-col justify-center px-6 py-12 sm:px-10 lg:sticky lg:top-[74px] lg:h-[calc(100vh-74px)] lg:overflow-hidden lg:px-12 lg:py-6 xl:px-16">
      <div className="mx-auto flex w-full max-w-[1360px] flex-col gap-5 lg:h-full lg:max-h-[680px] lg:justify-between">
        {/* Compact Header Row */}
        <div
          data-seeds-header
          className="flex flex-col justify-between gap-2 lg:flex-row lg:items-end"
        >
          <div>
            <p
              data-seeds-intro
              className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8F6523]"
            >
              Beyond The First Workshop · 5 Southern States
            </p>
            <h2
              id="southern-seeds-heading"
              data-seeds-intro
              className="mt-1 font-serif italic font-normal leading-[1.06] tracking-[-0.015em] text-[#083F2D] text-[clamp(1.9rem,3.2vw,2.75rem)]"
            >
              We Didn&apos;t Stop Here.
            </h2>
          </div>

          <p
            data-seeds-intro
            className="max-w-[500px] text-[14px] sm:text-[14.5px] leading-[1.55] text-[#2D3530] lg:text-right"
          >
            After this workshop, we travelled across the southern states to
            collect authentic desi seeds straight from rural farmers.
          </p>
        </div>

        {/* Single-Viewport Explorer: States Rail (Left) + Map (Center) + Story Card (Right) */}
        <div
          data-seeds-explorer
          className="grid min-h-0 flex-1 grid-cols-1 items-stretch gap-4 lg:grid-cols-12 lg:gap-5"
        >
          {/* Left Side: Vertical State Selector Rail */}
          <div
            role="group"
            aria-label="Select a southern state"
            className="flex flex-row flex-wrap gap-2 lg:col-span-4 lg:flex-col lg:justify-between lg:gap-2.5 xl:col-span-3"
          >
            {STATE_STOPS.map((state) => {
              const isSelected = state.id === activeStateId;
              return (
                <button
                  key={state.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => selectState(state.id)}
                  className={`flex flex-1 items-center gap-3 rounded-[16px] border px-3.5 py-2.5 text-left transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F9A51A] lg:flex-1 lg:px-4 ${
                    isSelected
                      ? "border-[#083F2D] bg-[#083F2D] text-white shadow-[0_6px_18px_rgba(8,63,45,0.2)]"
                      : "border-black/[0.07] bg-white text-[#2D3530] hover:border-[#C49746] hover:text-[#083F2D]"
                  }`}
                >
                  <span
                    className={`shrink-0 text-[11px] font-semibold tabular-nums ${
                      isSelected ? "text-[#F9D38A]" : "text-[#8F6523]"
                    }`}
                  >
                    {state.stop}
                  </span>
                  <div className="min-w-0">
                    <span className="block truncate text-[13.5px] font-semibold leading-tight">
                      {state.name}
                    </span>
                    <span
                      className={`hidden truncate text-[10.5px] lg:block ${
                        isSelected ? "text-white/75" : "text-[#6E7B6A]"
                      }`}
                    >
                      {state.regionLabel}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Column: Staggered Down-to-Up Animated Story Card + Image Cards */}
          <div className="flex min-h-[460px] flex-col gap-3.5 lg:col-span-8 lg:min-h-0 xl:col-span-9">
            {/* State Story Card */}
            <div
              key={activeState.id}
              className="animate-slide-up flex min-h-0 flex-[1.5] flex-col justify-center rounded-[24px] border border-black/[0.06] bg-white p-5 shadow-[0_4px_24px_rgba(0,0,0,0.04)] sm:p-6 lg:px-8 lg:py-5"
            >
              <div>
                <span className="inline-flex items-center gap-2 rounded-full bg-[#FEF3E2] px-3 py-0.5 text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#8F4E00]">
                  <span>Stop {activeState.stop}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeState.regionLabel}</span>
                </span>

                <h3 className="mt-2 font-serif italic font-normal leading-[1.08] text-[#083F2D] text-[clamp(1.6rem,2.4vw,2.15rem)]">
                  {activeState.name}
                </h3>

                <p className="mt-0.5 text-[13.5px] font-semibold text-[#7A5219]">
                  {activeState.headline}
                </p>

                <p className="mt-2 max-w-[700px] text-[13.5px] leading-[1.58] text-[#2D3530]">
                  {activeState.story}
                </p>

                <blockquote className="mt-2.5 max-w-[700px] rounded-[12px] border-l-[3px] border-[#C49746] bg-[#F7F5EE] px-3.5 py-2 text-[12.5px] leading-[1.5] text-[#3E4A3C]">
                  “{activeState.farmerInsight}”
                </blockquote>

                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#6E7B6A]">
                    Seeds:
                  </span>
                  {seedsForState.map((seed) => (
                    <div
                      key={seed.id}
                      className="inline-flex items-center gap-2 rounded-full border border-black/[0.06] bg-[#FAF9F5] py-1 pl-1.5 pr-3"
                    >
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white shadow-[0_1px_4px_rgba(0,0,0,0.05)]">
                        <SeedGlyph color={seed.accent} />
                      </span>
                      <span className="text-[12px] font-semibold text-[#171D15]">
                        {seed.name}
                      </span>
                      <span className="hidden text-[11px] text-[#6E7B6A] sm:inline">
                        · {seed.type}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* 3 Image Cards Below State Story with Arrow Navigation & Staggered Slide-Up */}
            <StateImageStrip
              key={`images-${activeState.id}`}
              stateName={activeState.name}
            />
          </div>
        </div>
      </div>

      {/* Bottom Scroll Progress Hairline (desktop) */}
      <div
        aria-hidden="true"
        className="hidden lg:block lg:absolute lg:inset-x-0 lg:bottom-0 lg:h-[3px] lg:bg-black/[0.06]"
      >
        <div
          ref={progressBarRef}
          className="h-full bg-[#083F2D]"
          style={{ width: "0%" }}
        />
      </div>
      </div>
    </section>
  );
}
