import type { Metadata } from "next";
import { Figtree, Playfair_Display } from "next/font/google";
import { SmoothScroll } from "../components/SmoothScroll";
import "lenis/dist/lenis.css";
import "./globals.css";

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const playfairDisplay = Playfair_Display({
  variable: "--font-serif-editorial",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Our Story — Veda Bharath",
  description:
    "In 2017, the journey began with an initial 10-acre farm at Tadepalligudem, Andhra Pradesh.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${figtree.variable} ${playfairDisplay.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans bg-[#F7F5EE] text-[#1A1C1D] overflow-x-hidden">
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
