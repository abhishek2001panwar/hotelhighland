"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const HERO_IMAGE = "/edit.png";
const BOOK_NOW_URL =
  "https://bookings.resavenue.com/resBooking/availsearch?regCode=VTGA0517";

export default function Hero() {
  const heroRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  // High-speed cinematic depth parallax on scroll
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "38%"]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "-32%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  return (
    <section
      ref={heroRef}
      className="relative w-full h-[100dvh] min-h-[600px] sm:min-h-[680px] max-h-[1100px] flex flex-col justify-end overflow-hidden px-6 sm:px-12 lg:px-16 pt-28 sm:pt-32 pb-10 sm:pb-14 lg:pb-16 text-[#FDFBF7] bg-[#1C150F]"
    >
      {/* =========================================================
          FULL-SCREEN EDGE-TO-EDGE HERO IMAGE WITH FAST PARALLAX
      ========================================================== */}
      <motion.div
        style={{ y: imageY, scale: imageScale }}
        className="absolute inset-x-0 -top-[24%] h-[148%] w-full z-0 overflow-hidden will-change-transform transform-gpu pointer-events-none"
      >
        <Image
          src={HERO_IMAGE}
          alt="Highland Hotel Exterior & Lawns"
          fill
          priority
          quality={100}
          sizes="100vw"
          className="object-cover object-center"
          style={{
            imageRendering: "-webkit-optimize-contrast",
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
          }}
        />
      </motion.div>

      {/* =========================================================
          LOCALIZED DARK OVERLAY BEHIND TEXT AREA ONLY
          (Keeps the rest of the full-screen image clean & bright)
      ========================================================== */}
      <div
        className="absolute bottom-0 left-0 w-full md:w-[72%] lg:w-[58%] h-[68%] sm:h-[62%] z-10 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 95% 90% at 15% 88%, rgba(16, 12, 9, 0.92) 0%, rgba(22, 16, 11, 0.72) 48%, rgba(22, 16, 11, 0) 82%)",
        }}
      />

      {/* =========================================================
          MAIN EDITORIAL CONTENT AREA (COUNTER-SCROLL LIFT)
      ========================================================== */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative w-full flex flex-col md:flex-row items-start md:items-end justify-between gap-8 z-20 will-change-transform transform-gpu"
      >
        <div className="w-full max-w-2xl text-left">
          {/* Location Tagline */}
          <div className="overflow-hidden mb-3">
            <div className="inline-flex items-center gap-2.5 animate-in fade-in slide-in-from-bottom-4 duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] fill-mode-both">
            
              <p className="text-[11px] sm:text-xs tracking-[0.28em] uppercase text-[#E5C99B] font-bold drop-shadow-xs">
                NORTH BANGALORE &bull; HESARAGHATTA ROAD
              </p>
            </div>
          </div>

          {/* Clean Luxury Headline */}
          <div className="overflow-hidden mb-4">
            <h1 className="font-serif text-[2.2rem] leading-[1.08] sm:text-4xl md:text-5xl lg:text-[3.6rem] font-medium sm:leading-[1.08] tracking-tight text-[#FDFBF7] drop-shadow-[0_4px_18px_rgba(16,12,9,0.85)] animate-in fade-in slide-in-from-bottom-6 duration-1000 delay-100 ease-[cubic-bezier(0.16,1,0.3,1)] fill-mode-both">
              Where Tranquility Meets <br className="hidden md:inline" />
              <span className="italic font-light text-[#F4EFE6]">
                Hospitality Excellence
              </span>
            </h1>
          </div>

          {/* Subtitle */}
          <div className="mb-7 sm:mb-8 animate-in fade-in slide-in-from-bottom-5 duration-1000 delay-200 ease-[cubic-bezier(0.16,1,0.3,1)] fill-mode-both">
            <p className="text-[#F4EFE6] text-xs sm:text-sm font-normal max-w-lg leading-relaxed tracking-wide drop-shadow-[0_2px_10px_rgba(16,12,9,0.85)]">
              A refined sanctuary crafted in the green serenity of North Bangalore.
            </p>
          </div>

          {/* Primary #A1611D CTA & Frosted Secondary CTA */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 w-full sm:w-auto animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-300 ease-[cubic-bezier(0.16,1,0.3,1)] fill-mode-both">
            <a
              href={BOOK_NOW_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex items-center justify-center gap-2 bg-[#A1611D] hover:bg-[#865017] text-[#FDFBF7] px-7 py-3.5 rounded-xs text-xs tracking-[0.2em] uppercase font-bold transition-all duration-300 shadow-lg hover:shadow-xl active:scale-[0.98] cursor-pointer"
            >
              <span>Book Your Stay</span>
              <ArrowUpRight className="w-4 h-4 stroke-[2.2] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <Link
              href="/about"
              className="inline-flex items-center justify-center gap-2 bg-[#1C150F]/70 hover:bg-[#3A2D21] border border-[#FDFBF7]/45 hover:border-[#FDFBF7] text-[#FDFBF7] backdrop-blur-md px-7 py-3.5 rounded-xs text-xs tracking-[0.2em] uppercase font-bold transition-all duration-300 active:scale-[0.98] cursor-pointer"
            >
              <span>Explore Highland</span>
            </Link>
          </div>
        </div>
      </motion.div>
    </section>
  );
}