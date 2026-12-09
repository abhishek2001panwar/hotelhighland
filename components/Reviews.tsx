"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ArrowLeft, ArrowRight } from "lucide-react";

interface Review {
  id: string;
  quote: string;
  author: string;
  source: string;
  context: string;
}

const reviews: Review[] = [
  {
    id: "aarav",
    quote:
      "We recently celebrated our daughter’s engagement at Highland Hotel, and it was an absolutely wonderful experience. From start to finish, the staff went above and beyond to ensure that every detail was perfect. The highlight of the event was undoubtedly the food-every dish was prepared to perfection, offering a delightful culinary experience.",
    author: "Aarav",
    source: "Google Review",
    context: "Family Celebration & Banquet",
  },
  {
    id: "mahesh",
    quote:
      "I had the pleasure of staying at Highland Hotel recently, and I was thoroughly impressed by the level of customer service. From the moment I arrived, the staff went out of their way to ensure my stay was comfortable and enjoyable-attentive, courteous, and always ready to assist.",
    author: "Mahesh",
    source: "Google Review",
    context: "Executive Leisure Stay",
  },
  {
    id: "sandeep",
    quote:
      "Absolutely exceptional experience at the Highland Hotel! The rooms were immaculate, spacious, and tastefully decorated, the bed was incredibly comfortable, and the views from the hotel were breathtaking. Every staff member we interacted with was warm, friendly, and went out of their way.",
    author: "Sandeep Grover",
    source: "Google Review",
    context: "Weekend Getaway & Dining",
  },
  {
    id: "nikhil",
    quote:
      "Newly opened property. The staff is very warm and friendly. Special mention to the executive chef and the floor managers of the restaurant. Slightly on the outskirts, but the view and rooms are beautiful. Definitely worth a visit.",
    author: "Nikhil Pradhan",
    source: "Google Review",
    context: "Culinary & Suite Experience",
  },
];

const appleEase = [0.16, 1, 0.3, 1] as const;

export default function Reviews() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isInView, setIsInView] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const activeReview = reviews[currentIndex];
  const total = reviews.length;

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsInView(true);
      },
      { threshold: 0.12 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const previousReview = useCallback(() => {
    setCurrentIndex((prev) => (prev === 0 ? total - 1 : prev - 1));
  }, [total]);

  const nextReview = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % total);
  }, [total]);

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-[#FDFBF7] text-[#3A2D21] py-16 sm:py-24 px-6 sm:px-12 lg:px-20 border-t border-[#DDD4C4] overflow-hidden selection:bg-[#A1611D]/20"
    >
      <div
        className={`max-w-4xl mx-auto transition-all duration-1000 ease-out ${
          isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
        }`}
      >
        {/* Minimal Centered Top Eyebrow & Rating Summary */}
        <div className="flex flex-col items-center text-center mb-10 sm:mb-12">
          <span className="font-sans text-[11px] tracking-[0.28em] uppercase text-[#A1611D] font-bold mb-2.5">
            Guest Impressions
          </span>

          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#F4EFE6] border border-[#DDD4C4]">
            <div className="flex items-center gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className="w-3 h-3 fill-[#A1611D] text-[#A1611D]"
                />
              ))}
            </div>
            <span className="font-sans text-xs font-bold text-[#3A2D21]">
              4.7
            </span>
            <span className="text-[#A1611D] text-xs">&bull;</span>
            <span className="font-sans text-[11px] font-medium text-[#5A4A3B]">
              540+ Verified Google Reviews
            </span>
          </div>
        </div>

        {/* Apple-Minimal Centered Editorial Quote Stage */}
        <div className="min-h-[160px] sm:min-h-[145px] flex items-center justify-center text-center px-2 sm:px-6">
          <AnimatePresence mode="wait">
            <motion.blockquote
              key={activeReview.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.45, ease: appleEase }}
              className="font-serif text-xl sm:text-2xl md:text-[28px] font-normal text-[#3A2D21] leading-[1.48] tracking-wide"
            >
              &ldquo;{activeReview.quote}&rdquo;
            </motion.blockquote>
          </AnimatePresence>
        </div>

        {/* Author Attribution */}
        <div className="mt-8 sm:mt-10 flex flex-col items-center text-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={`meta-${activeReview.id}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
            >
              <p className="font-sans text-sm sm:text-base font-bold text-[#3A2D21] tracking-wide">
                {activeReview.author}
              </p>
              <p className="font-sans text-xs text-[#5A4A3B] font-medium tracking-wide mt-0.5">
                {activeReview.context}{" "}
                <span className="text-[#A1611D] mx-1">&bull;</span>{" "}
                {activeReview.source}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Clean Minimal Navigation Controls */}
        <div className="mt-8 sm:mt-10 pt-6 border-t border-[#DDD4C4]/80 flex items-center justify-between gap-4">
          {/* Guest Pill Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            {reviews.map((rev, idx) => {
              const isActive = idx === currentIndex;
              return (
                <button
                  key={rev.id}
                  type="button"
                  onClick={() => setCurrentIndex(idx)}
                  className={`px-3.5 py-1.5 rounded-full font-sans text-xs font-semibold tracking-wide transition-all duration-300 cursor-pointer ${
                    isActive
                      ? "bg-[#3A2D21] text-[#FDFBF7]"
                      : "bg-transparent text-[#5A4A3B] hover:bg-[#F4EFE6] hover:text-[#3A2D21]"
                  }`}
                >
                  {rev.author.split(" ")[0]}
                </button>
              );
            })}
          </div>

          {/* Left / Right Arrows */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={previousReview}
              aria-label="Previous review"
              className="w-9 h-9 rounded-full border border-[#DDD4C4] bg-[#FDFBF7] hover:bg-[#F4EFE6] text-[#3A2D21] flex items-center justify-center transition-colors cursor-pointer active:scale-95"
            >
              <ArrowLeft className="w-4 h-4 stroke-[1.8]" />
            </button>

            <button
              type="button"
              onClick={nextReview}
              aria-label="Next review"
              className="w-9 h-9 rounded-full bg-[#A1611D] hover:bg-[#865017] text-[#FDFBF7] flex items-center justify-center transition-colors cursor-pointer active:scale-95"
            >
              <ArrowRight className="w-4 h-4 stroke-[1.8]" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}