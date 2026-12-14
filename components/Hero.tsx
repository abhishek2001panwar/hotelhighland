"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const HERO_IMAGE = "/edit.png";
const BOOK_NOW_URL =
  "https://bookings.resavenue.com/resBooking/availsearch?regCode=VTGA0517";

const liquidEase = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  const heroRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  // Critically-damped spring smoothing on scroll progress for 60fps silkiness
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 28,
    mass: 0.8,
    restDelta: 0.0005,
  });

  // Gentle, un-zoomed landscape parallax
  const imageY = useTransform(smoothProgress, [0, 1], ["0%", "12%"]);
  const contentY = useTransform(smoothProgress, [0, 1], ["0%", "-20%"]);
  const contentOpacity = useTransform(smoothProgress, [0, 0.85], [1, 0]);

  return (
    <section
      ref={heroRef}
      className="relative w-full aspect-[16/10] sm:aspect-auto sm:h-[100dvh] min-h-[540px] sm:min-h-[660px] max-h-[1080px] flex flex-col justify-end overflow-hidden px-6 sm:px-12 lg:px-16 pt-28 sm:pt-32 pb-10 sm:pb-14 lg:pb-16 text-[#FDFBF7] bg-[#14100C]"
    >
      {/* =========================================================
          1. SILKY CENTER-OPENING CURTAIN + FULL LANDSCAPE HERO IMAGE
      ========================================================== */}
      <motion.div
        initial={{
          clipPath: "inset(49.9% 50% 49.9% 50%)",
          scale: 1.03,
        }}
        animate={{
          clipPath: "inset(0% 0% 0% 0%)",
          scale: 1,
        }}
        transition={{
          clipPath: { duration: 1.65, ease: liquidEase },
          scale: { duration: 2.2, ease: liquidEase },
        }}
        className="absolute inset-0 w-full h-full z-0 overflow-hidden pointer-events-none will-change-[clip-path,transform] transform-gpu"
      >
        <motion.div
          style={{ y: imageY }}
          className="relative w-full h-[108%] -top-[4%] will-change-transform transform-gpu"
        >
          <Image
            src={HERO_IMAGE}
            alt="Highland Hotel Exterior & Lawns"
            fill
            priority
            unoptimized
            sizes="100vw"
            className="object-cover object-center"
            style={{
              imageRendering: "-webkit-optimize-contrast",
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
            }}
          />
        </motion.div>
      </motion.div>

      {/* =========================================================
          2. CENTER HORIZON LOADER LINE (LIQUID CENTER EXPANSION)
      ========================================================== */}
      <motion.div
        initial={{ scaleX: 0, opacity: 0.9 }}
        animate={{ scaleX: 1, opacity: [0.9, 1, 0] }}
        transition={{
          scaleX: { duration: 1.15, ease: liquidEase },
          opacity: { duration: 1.7, times: [0, 0.72, 1], ease: "easeInOut" },
        }}
        style={{ transformOrigin: "50% 50%" }}
        className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[1px] bg-gradient-to-r from-transparent via-[#E5C99B] to-transparent z-30 pointer-events-none"
      />

      {/* =========================================================
          3. LOCALIZED DARK OVERLAY BEHIND TEXT AREA ONLY
      ========================================================== */}
      <div
        className="absolute bottom-0 left-0 w-full md:w-[70%] lg:w-[56%] h-[65%] sm:h-[60%] z-10 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 95% 90% at 15% 88%, rgba(12, 9, 7, 0.92) 0%, rgba(18, 14, 10, 0.7) 48%, rgba(18, 14, 10, 0) 82%)",
        }}
      />

      {/* =========================================================
          4. MAIN EDITORIAL CONTENT (ORIGINAL FONT & CRISP RENDERING)
      ========================================================== */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.15, delay: 0.75, ease: liquidEase }}
        className="relative w-full flex flex-col md:flex-row items-start md:items-end justify-between gap-8 z-20"
      >
        <div className="w-full max-w-2xl text-left">
          {/* Highlighted Location Badge with Frosted Espresso Background & Gold Border */}
          <div className="overflow-hidden mb-4">
            <motion.div
              animate={{
                opacity: [0.88, 1, 0.88],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#1C150F]/80 backdrop-blur-md border border-[#E5C99B]/45 shadow-[0_4px_16px_rgba(12,9,7,0.65)]"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#E5C99B]" />
              <p className="text-[10.5px] sm:text-xs tracking-[0.26em] uppercase text-[#F4DFB6] font-bold">
                NORTH BANGALORE &bull; HESARAGHATTA ROAD
              </p>
            </motion.div>
          </div>

          {/* Clean Luxury Headline (Exact Original Structure & Font Weight) */}
          <div className="mb-4">
            <motion.h1
              animate={{ y: [0, -2.5, 0] }}
              transition={{
                duration: 7,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="font-serif text-[2.2rem] leading-[1.08] sm:text-4xl md:text-5xl lg:text-[3.6rem] font-medium sm:leading-[1.08] tracking-tight text-[#FDFBF7] drop-shadow-[0_4px_18px_rgba(16,12,9,0.85)]"
            >
              Where Tranquility Meets <br className="hidden md:inline" />
              <span className="italic font-light text-[#F4EFE6]">
                Hospitality Excellence
              </span>
            </motion.h1>
          </div>

          {/* Subtitle: Gentle Ambient Float */}
          <div className="mb-7 sm:mb-8">
            <motion.p
              animate={{
                y: [0, -2, 0],
                opacity: [0.88, 1, 0.88],
              }}
              transition={{
                duration: 7.5,
                delay: 1.1,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="text-[#F4EFE6] text-xs sm:text-sm font-normal max-w-lg leading-relaxed tracking-wide drop-shadow-[0_2px_10px_rgba(16,12,9,0.85)]"
            >
              A refined sanctuary crafted in the green serenity of North Bangalore.
            </motion.p>
          </div>

          {/* Primary #A1611D CTA & Frosted Secondary CTA */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 w-full sm:w-auto">
            <a
              href={BOOK_NOW_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex items-center justify-center gap-2 bg-[#A1611D] hover:bg-[#865017] text-[#FDFBF7] px-7 py-3.5 rounded-xs text-xs tracking-[0.2em] uppercase font-bold transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] shadow-lg hover:shadow-xl active:scale-[0.98] cursor-pointer"
            >
              <span>Book Your Stay</span>
              <ArrowUpRight className="w-4 h-4 stroke-[2.2] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <Link
              href="/about"
              className="inline-flex items-center justify-center gap-2 bg-[#1C150F]/70 hover:bg-[#3A2D21] border border-[#FDFBF7]/45 hover:border-[#FDFBF7] text-[#FDFBF7] backdrop-blur-md px-7 py-3.5 rounded-xs text-xs tracking-[0.2em] uppercase font-bold transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98] cursor-pointer"
            >
              <span>Explore Highland</span>
            </Link>
          </div>
        </div>
      </motion.div>
    </section>
  );
}