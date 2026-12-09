"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Check, Play, Pause } from "lucide-react";

interface WellnessPillar {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  video: string;
  tag: string;
}

const pillars: WellnessPillar[] = [
  {
    id: "ayurveda",
    number: "01",
    title: "Ayurveda",
    subtitle: "Dosha Balance & Herbal Rejuvenation",
    description:
      "Traditional practitioner consultations and therapeutic Panchakarma treatments using hand-pressed herbal oils and bespoke dietary balancing.",
    highlights: ["Abhyanga & Shirodhara", "Dosha Assessment", "Herbal Steam"],
    video: "https://hsrtiles.in/wp-content/uploads/2026/12/C1045-1.mp4",
    tag: "Core Heritage",
  },
  {
    id: "yoga",
    number: "02",
    title: "Yoga & Breath",
    subtitle: "Pranayama & Meditative Stillness",
    description:
      "Classical movement sessions guiding vitality through morning asanas, nervous-system calming breathwork, and mindful meditation.",
    highlights: ["Sunrise Flow", "Pranayama Alignment", "Guided Dhyana"],
    video: "https://hsrtiles.in/wp-content/uploads/2026/12/C1015-1.mp4",
    tag: "Mind & Spirit",
  },
  {
    id: "naturopathy",
    number: "03",
    title: "Naturopathy",
    subtitle: "The Healing Intelligence of Nature",
    description:
      "Non-invasive holistic treatments activating self-healing through targeted hydrotherapy, detoxifying clay packs, and pure botanical nutrition.",
    highlights: ["Therapeutic Hydrotherapy", "Clay Packs", "Nutritional Therapy"],
    video: "https://hsrtiles.in/wp-content/uploads/2026/12/C1062-1.mp4",
    tag: "Natural Vitality",
  },
  {
    id: "acupuncture",
    number: "04",
    title: "Acupuncture",
    subtitle: "Meridian Flow & Qi Energy",
    description:
      "Gentle micro-point stimulation along classical energy meridians to relieve chronic muscular tension, reduce stress, and restore energetic balance.",
    highlights: ["Classical Meridian Mapping", "Tension Relief", "Qi Circulation"],
    video: "https://hsrtiles.in/wp-content/uploads/2026/12/C1069-1.mp4",
    tag: "Restorative Flow",
  },
];

const appleEase = [0.16, 1, 0.3, 1] as const;

export default function Wellness() {
  const [activePillarId, setActivePillarId] = useState<string>("ayurveda");
  const [playingId, setPlayingId] = useState<string | null>(null);
  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({});

  const selectedPillar =
    pillars.find((p) => p.id === activePillarId) || pillars[0];

  // Sync video playback: only play the card whose button is toggled on
  useEffect(() => {
    pillars.forEach((pillar) => {
      const video = videoRefs.current[pillar.id];
      if (!video) return;

      if (playingId === pillar.id) {
        video.muted = true;
        video.defaultMuted = true;
        video.play().catch(() => {
          setPlayingId(null);
        });
      } else {
        video.pause();
      }
    });
  }, [playingId]);

  const handleTogglePlay = (
    e: React.MouseEvent<HTMLButtonElement>,
    id: string
  ) => {
    e.stopPropagation();
    setActivePillarId(id);
    setPlayingId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="relative w-full max-w-full bg-[#FDFBF7] text-[#3A2D21] py-16 sm:py-24 lg:py-28 px-4 sm:px-8 lg:px-14 border-t border-[#E5E0D5] overflow-hidden box-border">
      <div className="max-w-7xl mx-auto w-full">
        {/* ================= SECTION HEADER ================= */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: appleEase }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 pb-6 sm:pb-8 border-b border-[#DDD4C4] gap-6"
        >
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 mb-2.5">
              <span className="w-5 h-[1.5px] bg-[#A1611D]" />
              <p className="font-mono text-[10px] sm:text-xs tracking-[0.28em] uppercase text-[#A1611D] font-bold">
                Sanctuary of Healing &bull; KEVA Ayurveda
              </p>
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-[#3A2D21] font-semibold tracking-tight leading-[1.12]">
              Restore. Rebalance. Reconnect.
            </h2>
          </div>

          <p className="font-sans text-[#5A4A3B] text-xs sm:text-sm font-normal max-w-md leading-relaxed">
            <strong className="font-bold text-[#3A2D21]">
              Four ancient pathways of restorative care
            </strong>
            , guided by{" "}
            <strong className="font-bold text-[#3A2D21]">
              certified wellness doctors
            </strong>{" "}
            to return your body and mind to natural equilibrium.
          </p>
        </motion.div>

        {/* ================= 4 INTERACTIVE PORTRAIT VIDEO PILLARS GRID ================= */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 mb-10">
          {pillars.map((pillar, idx) => {
            const isSelected = pillar.id === activePillarId;
            const isPlaying = playingId === pillar.id;

            return (
              <motion.div
                key={pillar.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{
                  duration: 0.65,
                  delay: idx * 0.08,
                  ease: appleEase,
                }}
                onClick={() => setActivePillarId(pillar.id)}
                className={`group relative aspect-[9/16] rounded-2xl overflow-hidden cursor-pointer border transition-all duration-500 shadow-sm bg-[#241B14] ${
                  isSelected
                    ? "ring-2 ring-[#A1611D] ring-offset-2 ring-offset-[#FDFBF7] border-transparent shadow-xl scale-[1.01]"
                    : "border-[#DDD4C4] opacity-90 hover:opacity-100"
                }`}
              >
                {/* Video Extracts Its Own First Frame (#t=0.1 + preload="metadata") as Poster */}
                <video
                  ref={(el) => {
                    videoRefs.current[pillar.id] = el;
                  }}
                  src={`${pillar.video}#t=0.1`}
                  loop
                  muted
                  playsInline
                  preload="metadata"
                  onLoadedMetadata={(e) => {
                    if (playingId !== pillar.id && e.currentTarget.currentTime < 0.1) {
                      e.currentTarget.currentTime = 0.1;
                    }
                  }}
                  className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out pointer-events-none"
                />

                {/* Top Bar: Play/Pause Toggle Button (Left) + Category Pill (Right) */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between text-[#FDFBF7] z-20">
                  <button
                    type="button"
                    onClick={(e) => handleTogglePlay(e, pillar.id)}
                    aria-label={
                      isPlaying
                        ? `Pause ${pillar.title} video`
                        : `Play ${pillar.title} video`
                    }
                    className={`w-10 h-10 rounded-full backdrop-blur-md border flex items-center justify-center transition-all duration-300 shadow-md cursor-pointer active:scale-95 ${
                      isPlaying
                        ? "bg-[#A1611D] border-[#E5C99B] text-[#FDFBF7]"
                        : "bg-[#241B14]/70 hover:bg-[#A1611D] border-[#FDFBF7]/30 text-[#FDFBF7]"
                    }`}
                  >
                    {isPlaying ? (
                      <Pause className="w-4 h-4 fill-current" />
                    ) : (
                      <Play className="w-4 h-4 fill-current translate-x-[1px]" />
                    )}
                  </button>

                  <span className="font-mono text-[9px] font-bold uppercase tracking-widest bg-[#241B14]/65 backdrop-blur-md px-3 py-1 rounded-full border border-[#FDFBF7]/20 text-[#F4EFE6] pointer-events-none">
                    {pillar.tag}
                  </span>
                </div>

                {/* Localized Bottom Scrim Behind Title Only (Keeps Video Frame Bright & Clear) */}
                <div
                  className="absolute bottom-0 inset-x-0 h-[38%] pointer-events-none z-0"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(20, 15, 11, 0.88) 0%, rgba(20, 15, 11, 0.45) 55%, rgba(20, 15, 11, 0) 100%)",
                  }}
                />

                {/* Bottom Title & Active Gold Bar */}
                <div className="absolute bottom-5 left-5 right-5 text-[#FDFBF7] z-10 pointer-events-none">
                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold leading-snug drop-shadow-[0_2px_10px_rgba(16,12,9,0.85)]">
                    {pillar.title}
                  </h3>

                  <div
                    className={`mt-3 h-[2px] transition-all duration-500 ${
                      isSelected
                        ? "w-full bg-[#E5C99B]"
                        : "w-6 bg-[#FDFBF7]/50 group-hover:w-12 group-hover:bg-[#FDFBF7]"
                    }`}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* ================= SELECTED PILLAR DOSSIER STRIP ================= */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.7, ease: appleEase }}
          className="bg-[#F4EFE6] rounded-2xl border border-[#DDD4C4] p-6 sm:p-10 shadow-2xs"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedPillar.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: appleEase }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              {/* Left Details */}
              <div className="lg:col-span-8">
                <h3 className="font-serif text-2xl sm:text-3xl text-[#3A2D21] font-bold mb-3">
                  {selectedPillar.title} -{" "}
                  <span className="italic text-[#A1611D] font-semibold">
                    {selectedPillar.subtitle}
                  </span>
                </h3>

                <p className="font-sans text-xs sm:text-sm text-[#5A4A3B] font-medium leading-relaxed max-w-3xl mb-6">
                  {selectedPillar.description}
                </p>

                {/* Bold Therapy Highlights Pills */}
                <div className="flex flex-wrap gap-2.5">
                  {selectedPillar.highlights.map((h, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-2 bg-[#FDFBF7] border border-[#DDD4C4] px-4 py-2 rounded-full text-xs font-sans font-bold text-[#3A2D21] shadow-2xs"
                    >
                      <Check className="w-3.5 h-3.5 text-[#A1611D] stroke-[2.5] shrink-0" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right CTA (Brushed Antique Gold Button) */}
              <div className="lg:col-span-4 lg:border-l border-[#DDD4C4] lg:pl-8 flex flex-col justify-center gap-4">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#A1611D] font-bold block mb-1">
                    Practitioner Consultation
                  </span>
                  <p className="font-serif text-base sm:text-lg font-bold text-[#3A2D21]">
                    Bespoke Sessions on Request
                  </p>
                </div>

                <Link
                  href="/ayurveda"
                  className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#A1611D] hover:bg-[#73582D] text-[#FDFBF7] font-sans text-xs uppercase tracking-[0.2em] font-bold px-6 py-3.5 rounded-md transition-all duration-300 shadow-sm hover:shadow-md active:scale-[0.98] cursor-pointer text-center"
                >
                  <span>Explore Therapies</span>
                  <ArrowUpRight className="w-4 h-4 stroke-[2.2] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}