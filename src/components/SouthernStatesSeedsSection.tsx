"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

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

export function SouthernStatesSeedsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const detailCardRef = useRef<HTMLDivElement>(null);

  const [activeStateId, setActiveStateId] = useState<StateId>("ap");

  const activeIndex = STATE_STOPS.findIndex((s) => s.id === activeStateId);
  const activeState = STATE_STOPS[activeIndex] ?? STATE_STOPS[0];
  const stateSeeds = SEED_COLLECTION.filter(
    (seed) => seed.stateId === activeState.id
  );

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-seeds-intro]", {
          y: 24,
          opacity: 0,
          duration: 0.75,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: "[data-seeds-header]",
            start: "top 82%",
            once: true,
          },
        });

        gsap.from("[data-seeds-explorer]", {
          y: 28,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: "[data-seeds-explorer]",
            start: "top 82%",
            once: true,
          },
        });
      });
    },
    { scope: sectionRef }
  );

  function selectState(nextId: StateId) {
    if (nextId === activeStateId) return;
    setActiveStateId(nextId);

    if (
      typeof window !== "undefined" &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
      detailCardRef.current
    ) {
      gsap.fromTo(
        detailCardRef.current,
        { opacity: 0.25, y: 12 },
        { opacity: 1, y: 0, duration: 0.42, ease: "power2.out" }
      );
    }
  }

  function stepState(direction: -1 | 1) {
    const nextIdx =
      (activeIndex + direction + STATE_STOPS.length) % STATE_STOPS.length;
    selectState(STATE_STOPS[nextIdx].id);
  }

  return (
    <section
      ref={sectionRef}
      aria-labelledby="southern-seeds-heading"
      className="w-full border-t border-black/[0.05] bg-[#F7F5EE]"
    >
      {/* Part 1: Narrative Transition Band */}
      <div
        data-seeds-header
        className="mx-auto max-w-[1320px] px-6 pb-12 pt-20 sm:px-10 sm:pt-24 lg:px-16 lg:pt-28"
      >
        <div className="mx-auto flex max-w-[780px] flex-col items-center text-center">
          <p
            data-seeds-intro
            className="text-[12px] font-semibold uppercase tracking-[0.18em] text-[#8F6523]"
          >
            Beyond The First Workshop
          </p>

          <h2
            id="southern-seeds-heading"
            data-seeds-intro
            className="mt-3 font-serif italic font-normal leading-[1.08] tracking-[-0.015em] text-[#083F2D] text-[clamp(2.1rem,4.4vw,3.5rem)]"
          >
            We Didn&apos;t Stop Here.
          </h2>

          <p
            data-seeds-intro
            className="mt-6 text-[16px] sm:text-[17px] leading-[1.75] text-[#2D3530]"
          >
            After this workshop, we travelled across the southern states in
            search of authentic desi seeds — meeting rural farmers, learning
            from their wisdom, and collecting native varieties straight from the
            communities that kept them alive.
          </p>

          <div
            data-seeds-intro
            className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-4"
          >
            <span className="rounded-full border border-black/[0.06] bg-white px-4 py-2 text-[13px] font-semibold text-[#083F2D] shadow-[0_2px_12px_rgba(0,0,0,0.03)]">
              5 Southern States
            </span>
            <span className="rounded-full border border-black/[0.06] bg-white px-4 py-2 text-[13px] font-semibold text-[#7A5219] shadow-[0_2px_12px_rgba(0,0,0,0.03)]">
              Desi Seed Collection
            </span>
            <span className="rounded-full border border-black/[0.06] bg-white px-4 py-2 text-[13px] font-semibold text-[#083F2D] shadow-[0_2px_12px_rgba(0,0,0,0.03)]">
              Direct From Rural Farmers
            </span>
          </div>
        </div>
      </div>

      {/* Part 2: Interactive Southern States Journey Map & Detail Card */}
      <div
        data-seeds-explorer
        className="mx-auto max-w-[1320px] px-6 pb-16 sm:px-10 lg:px-16 lg:pb-20"
      >
        {/* State selector pills */}
        <div
          role="group"
          aria-label="Select a southern state"
          className="mb-6 flex flex-wrap items-center justify-center gap-2 sm:gap-2.5"
        >
          {STATE_STOPS.map((state) => {
            const isSelected = state.id === activeStateId;
            return (
              <button
                key={state.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => selectState(state.id)}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-semibold transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F9A51A] ${
                  isSelected
                    ? "bg-[#083F2D] text-white shadow-[0_6px_18px_rgba(8,63,45,0.22)]"
                    : "border border-black/[0.08] bg-white text-[#2D3530] hover:border-[#C49746] hover:text-[#083F2D]"
                }`}
              >
                <span
                  className={`text-[11px] tabular-nums ${
                    isSelected ? "text-[#E6C98C]" : "text-[#8F6523]"
                  }`}
                >
                  {state.stop}
                </span>
                <span>{state.name}</span>
              </button>
            );
          })}
        </div>

        {/* Map + Story Card */}
        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Interactive SVG Map */}
          <div className="flex flex-col justify-between rounded-[28px] border border-black/[0.06] bg-white p-5 shadow-[0_4px_24px_rgba(0,0,0,0.04)] sm:p-7 lg:col-span-5">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8F6523]">
                  Interactive Route Map
                </p>
                <p className="mt-1 text-[13px] text-[#6E7B6A]">
                  Click a state to explore the seed journey
                </p>
              </div>
              <span className="shrink-0 rounded-full bg-[#F7F5EE] px-3 py-1 text-[11px] font-semibold text-[#083F2D] tabular-nums">
                Stop {activeState.stop} / 05
              </span>
            </div>

            <div className="relative my-4 flex flex-1 items-center justify-center">
              <svg
                viewBox="40 40 320 380"
                className="h-auto w-full max-w-[360px]"
                role="img"
                aria-label="Interactive stylized map of southern Indian states: Telangana, Andhra Pradesh, Karnataka, Tamil Nadu, and Kerala"
              >
                {/* Soft coastal backdrop circle */}
                <circle cx="195" cy="230" r="168" fill="#F7F5EE" />

                {/* Connecting dashed route */}
                <path
                  d="M256,184 Q230,146 196,120 Q156,158 132,208 Q166,268 208,312 Q174,330 142,336"
                  fill="none"
                  stroke="#C49746"
                  strokeWidth="2"
                  strokeDasharray="5 5"
                  opacity="0.65"
                />

                {/* State polygons */}
                {STATE_STOPS.map((state) => {
                  const isActive = state.id === activeStateId;
                  return (
                    <g
                      key={state.id}
                      onClick={() => selectState(state.id)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          selectState(state.id);
                        }
                      }}
                      role="button"
                      tabIndex={0}
                      aria-label={`View ${state.name} seed collection story`}
                      aria-pressed={isActive}
                      className="cursor-pointer focus:outline-none"
                    >
                      <path
                        d={state.path}
                        fill={isActive ? "#083F2D" : "#E5E2D4"}
                        stroke="#FFFFFF"
                        strokeWidth={isActive ? "3" : "2.2"}
                        className="transition-colors duration-300 hover:fill-[#2B6448]"
                      />
                      <circle
                        cx={state.marker.x}
                        cy={state.marker.y}
                        r={isActive ? 7 : 5}
                        fill={isActive ? "#F9A51A" : "#FFFFFF"}
                        stroke={isActive ? "#FFFFFF" : "#083F2D"}
                        strokeWidth="2"
                        className="transition-all duration-300"
                      />
                      <text
                        x={state.labelPos.x}
                        y={state.labelPos.y}
                        textAnchor="middle"
                        fontSize="10.5"
                        fontWeight="600"
                        fill={isActive ? "#FFFFFF" : "#2D3530"}
                        className="pointer-events-none select-none transition-colors duration-300"
                        style={{ fontFamily: "var(--font-figtree), sans-serif" }}
                      >
                        {state.id.toUpperCase()}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="flex items-center justify-between border-t border-black/[0.06] pt-4 text-[12px] text-[#6E7B6A]">
              <span>Stylized journey map</span>
              <span className="font-semibold text-[#083F2D]">
                Origin: Tadepalligudem
              </span>
            </div>
          </div>

          {/* Active State Detail Card */}
          <div
            ref={detailCardRef}
            className="flex flex-col justify-between rounded-[28px] border border-black/[0.06] bg-white p-6 shadow-[0_4px_24px_rgba(0,0,0,0.04)] sm:p-9 lg:col-span-7"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#FEF3E2] px-3.5 py-1 text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#8F4E00]">
                  <span>Stop {activeState.stop}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeState.regionLabel}</span>
                </span>
              </div>

              <h3 className="mt-5 font-serif italic font-normal leading-[1.12] text-[#083F2D] text-[clamp(1.8rem,3vw,2.6rem)]">
                {activeState.name}
              </h3>

              <p className="mt-2 text-[16px] font-semibold text-[#7A5219]">
                {activeState.headline}
              </p>

              <p className="mt-4 max-w-[600px] text-[15.5px] leading-[1.75] text-[#2D3530]">
                {activeState.story}
              </p>

              <blockquote className="mt-6 rounded-[18px] border-l-[3px] border-[#C49746] bg-[#F7F5EE] px-5 py-4 text-[14.5px] leading-[1.65] text-[#3E4A3C]">
                “{activeState.farmerInsight}”
              </blockquote>

              {/* Seeds associated with this state */}
              <div className="mt-7">
                <p className="mb-3 text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#6E7B6A]">
                  Desi Seeds Highlighted Here
                </p>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {stateSeeds.map((seed) => (
                    <div
                      key={seed.id}
                      className="flex items-start gap-3 rounded-[16px] border border-black/[0.06] bg-[#FAF9F5] p-3.5"
                    >
                      <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white shadow-[0_2px_8px_rgba(0,0,0,0.04)]">
                        <SeedGlyph color={seed.accent} />
                      </span>
                      <div>
                        <p className="text-[14px] font-semibold text-[#171D15]">
                          {seed.name}
                        </p>
                        <p className="text-[12px] text-[#6E7B6A]">
                          {seed.type}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Stepper Controls */}
            <div className="mt-8 flex items-center justify-between border-t border-black/[0.06] pt-5">
              <button
                type="button"
                onClick={() => stepState(-1)}
                className="inline-flex items-center gap-2 rounded-full border border-black/[0.1] bg-white px-4 py-2 text-[13px] font-semibold text-[#171D15] transition-colors hover:border-[#083F2D] hover:bg-[#F7F5EE] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F9A51A]"
              >
                <span aria-hidden="true">←</span>
                <span>Previous State</span>
              </button>

              <button
                type="button"
                onClick={() => stepState(1)}
                className="inline-flex items-center gap-2 rounded-full bg-[#F9A51A] px-5 py-2 text-[13px] font-semibold text-[#1A1C1D] transition-colors hover:bg-[#E6960F] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F9A51A]"
              >
                <span>Next State</span>
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
