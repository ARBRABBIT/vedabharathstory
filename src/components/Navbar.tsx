"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

function VedaBharathLogo() {
  return (
    <svg
      width="108"
      height="40"
      viewBox="0 0 120 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-9 sm:h-10 w-auto shrink-0"
      aria-hidden="true"
    >
      {/* V */}
      <path
        d="M3 4L11.5 23.5L20 4"
        stroke="#F59E0B"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* E as three stacked rounded horizontal bars */}
      <rect x="29" y="4.5" width="18" height="3.8" rx="1.9" fill="#F59E0B" />
      <rect x="27.5" y="12" width="21" height="3.8" rx="1.9" fill="#F59E0B" />
      <rect x="29" y="19.5" width="18" height="3.8" rx="1.9" fill="#F59E0B" />
      {/* D */}
      <path
        d="M57 5H64.5C71.2 5 75.5 8.6 75.5 14C75.5 19.4 71.2 23 64.5 23H57V5Z"
        stroke="#F59E0B"
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      {/* A */}
      <path
        d="M84 23L92.5 4.5L101 23"
        stroke="#F59E0B"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* BHARATH */}
      <text
        x="52"
        y="40"
        textAnchor="middle"
        fill="#268335"
        fontSize="13.5"
        fontWeight="600"
        letterSpacing="3.1"
        fontFamily="var(--font-figtree), sans-serif"
      >
        BHARATH
      </text>
    </svg>
  );
}

export function Navbar() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let previousY = window.scrollY;
    function handleScroll() {
      const y = Math.max(0, window.scrollY);
      if (y > 0 && Math.abs(y - previousY) < 5) return;
      setHidden(y > 0 && y > previousY);
      previousY = y;
    }
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`sticky top-0 z-40 w-full border-b border-black/[0.04] bg-white focus-within:translate-y-0 motion-safe:transition-transform motion-safe:duration-200 ${hidden ? "-translate-y-full" : "translate-y-0"}`}>
      <div className="mx-auto grid h-[74px] max-w-[1440px] grid-cols-3 items-center px-5 sm:px-10 lg:px-16">
        <div className="flex items-center justify-start">
          <Link
            href="/"
            className="inline-flex items-center select-none rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F9A51A]"
            aria-label="Veda Bharath Home"
          >
            <VedaBharathLogo />
          </Link>
        </div>

        <div className="flex items-center justify-center">
          <span
            aria-current="page"
            className="relative whitespace-nowrap py-1.5 text-[12.5px] sm:text-[13px] font-medium uppercase tracking-[0.08em] text-[#171D15]"
          >
            Our Story
            <span
              aria-hidden="true"
              className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#A77B2D]"
            />
          </span>
        </div>

        <div aria-hidden="true" />
      </div>
    </header>
  );
}
