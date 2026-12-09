"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const banquetSlides = [
  {
    id: 1,
    image:
      "https://hsrtiles.in/wp-content/uploads/2026/12/Gemini_Generated_Image_eae8mleae8mleae8-2.png",
    alt: "Utsava Banquet Hall Grand Interior",
  },
  {
    id: 2,
    image:
      "https://hsrtiles.in/wp-content/uploads/2026/12/Gemini_Generated_Image_eae8mleae8mleae8-1.png",
    alt: "Utsava Banquet Hall Celebratory Setup",
  },
  {
    id: 3,
    image:
      "https://hsrtiles.in/wp-content/uploads/2026/12/Gemini_Generated_Image_eae8mleae8mleae8.png",
    alt: "Utsava Banquet Hall Seating and Lighting",
  },
  {
    id: 4,
    image:
      "https://hsrtiles.in/wp-content/uploads/2026/12/Gemini_Generated_Image_yfd16lyfd16lyfd1.png",
    alt: "Utsava Banquet Hall Evening Ambiance",
  },
];

export default function Banquet() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % banquetSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "center center"],
  });

  const frameScale = useTransform(scrollYProgress, [0, 1], [0.94, 1]);
  const frameRadius = useTransform(scrollYProgress, [0, 1], ["24px", "0px"]);

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-[#FDFBF7] flex flex-col justify-center items-center overflow-hidden"
    >
      {/* Apple Scroll-Expanding Frame Sized to Image Aspect Ratio (Zero Cropping, Zero Overlays) */}
      <motion.div
        style={{
          scale: frameScale,
          borderRadius: frameRadius,
        }}
        className="relative w-full aspect-[4/3] sm:aspect-[16/10] lg:aspect-[16/9] max-h-[92dvh] overflow-hidden shadow-2xl border border-[#DDD4C4] bg-[#241B14] flex flex-col justify-between p-5 sm:p-10 lg:p-14 will-change-transform transform-gpu"
      >
        {/* Full Uncropped Background Image Slides (No Overlay, No Zoom Crop) */}
        <div className="absolute inset-0 w-full h-full z-0 overflow-hidden bg-[#241B14]">
          {banquetSlides.map((slide, idx) => {
            const isActive = idx === currentSlide;
            return (
              <div
                key={slide.id}
                className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${
                  isActive ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
                }`}
              >
                <Image
                  src={slide.image}
                  alt={slide.alt}
                  fill
                  unoptimized
                  priority={idx === 0}
                  quality={95}
                  className="object-contain sm:object-cover object-center"
                  sizes="100vw"
                />
              </div>
            );
          })}
        </div>

        {/* Top Header / Bold Eyebrow Badge */}
        <div className="relative z-20 flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#3A2D21]/75 backdrop-blur-md border border-[#FDFBF7]/25 shadow-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-[#E5C99B]" />
            <p className="font-sans text-[11px] sm:text-xs tracking-[0.24em] uppercase text-[#FDFBF7] font-bold">
              Utsava Banquet Hall &bull; 1,904 Sq. Ft.
            </p>
          </div>

          <div className="hidden sm:inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#3A2D21]/75 backdrop-blur-md border border-[#FDFBF7]/20 text-[11px] font-sans font-bold uppercase tracking-wider text-[#E5C99B]">
            <span>200 Seated</span>
            <span>&bull;</span>
            <span>600 Floating Capacity</span>
          </div>
        </div>

        {/* Bottom Content Area: Bold Title, Facilities & Matching Gold/Ivory CTAs */}
        <div className="relative z-20 flex flex-col lg:flex-row lg:items-end justify-between gap-6 pt-6">
          {/* Left: Heading & Bolded Event Facilities */}
          <div className="max-w-xl text-left">
            <h2 className="font-serif text-2xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#FDFBF7] leading-[1.08] mb-2.5 drop-shadow-[0_2px_12px_rgba(24,18,13,0.85)]">
              Celebrate Something <br className="hidden sm:inline" />
              <span className="italic font-light text-[#F4EFE6]">Extraordinary</span>
            </h2>

            <p className="font-sans text-[#F4EFE6] text-xs sm:text-sm font-medium max-w-lg leading-relaxed drop-shadow-[0_2px_10px_rgba(24,18,13,0.85)]">
              A premier pillarless venue in North Bangalore crafted for{" "}
              <strong className="font-bold text-[#E5C99B]">
                Weddings, Receptions, Corporate Conferences &amp; Milestone Celebrations
              </strong>{" "}
              with up to <strong className="font-bold text-[#FDFBF7]">600 guests</strong>.
            </p>
          </div>

          {/* Right: Slide Indicators & Matching Gold/Ivory Buttons */}
          <div className="flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end gap-4">
            {/* Slide Indicators */}
            <div className="flex items-center gap-2">
              {banquetSlides.map((slide, index) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setCurrentSlide(index)}
                  aria-label={`Slide ${index + 1}: ${slide.alt}`}
                  className="md:py-1.5 cursor-pointer focus:outline-none group"
                >
                  <span
                    className={`block h-[2.5px] rounded-full transition-all duration-500 ${
                      index === currentSlide
                        ? "w-9 bg-[#E5C99B]"
                        : "w-3.5 bg-[#FDFBF7]/50 group-hover:bg-[#FDFBF7]/85"
                    }`}
                  />
                </button>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
              <Link
                href="/banquet"
                className="group relative inline-flex items-center justify-center gap-2 bg-[#A1611D] hover:bg-[#865017] text-[#FDFBF7] font-sans text-xs uppercase tracking-[0.18em] font-bold px-6 py-3.5 rounded-md shadow-md transition-all duration-300 hover:shadow-lg active:scale-[0.98]"
              >
                <span>Explore Utsava</span>
                <ArrowUpRight className="w-4 h-4 stroke-[2.2] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 bg-[#FDFBF7] hover:bg-[#F4EFE6] text-[#3A2D21] font-sans text-xs uppercase tracking-[0.18em] font-bold px-6 py-3.5 rounded-md transition-all duration-300 active:scale-[0.98] shadow-md"
              >
                <span>Enquire Now</span>
              </Link>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}