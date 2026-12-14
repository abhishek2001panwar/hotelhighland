"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin, Phone, Navigation } from "lucide-react";

const estateLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Rooms & Suites", href: "/rooms" },
  { label: "Banquet Hall", href: "/banquet" },
  { label: "Sangam Goshala", href: "/sangam" },
  {
    label: "Reservation",
    href: "https://bookings.resavenue.com/resBooking/availsearch?regCode=VTGA0517",
    external: true,
  },
];

const diningWellnessLinks = [
  { label: "Cinnamon", href: "/cinnamon" },
  { label: "Ayurveda", href: "/ayurveda" },
  { label: "Combos", href: "/combos" },
  { label: "Culinary Menu", href: "/menu" },
  { label: "Videos", href: "/videos" },
  { label: "Gallery", href: "/gallery" },
];

const journalLegalLinks = [
  { label: "Blogs", href: "/blogs" },
  { label: "Contact", href: "/contact" },
  { label: "Careers", href: "/careers" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms and Conditions", href: "/term-condition" },
];

export default function Footer() {
  return (
    <footer className="relative w-full bg-[#F3EDE2] text-[#3A2D21] border-t border-[#DCD3C3] overflow-hidden">
      {/* 00 - ARCHITECTURAL BACKGROUND WATERMARK */}
      <div
        aria-hidden="true"
        className="absolute bottom-[-4%] right-[-2%] font-serif text-[18vw] leading-none text-[#E8DFCF]/70 font-light pointer-events-none select-none tracking-[-0.04em] z-0"
      >
        HIGHLAND
      </div>

      <div className="relative z-10 max-w-[1720px] mx-auto px-6 sm:px-12 lg:px-16 pt-20 sm:pt-28 pb-12">
        {/* =========================================================
            TOP ROW: BRAND CREST + PROPERTY STATUS
        ========================================================== */}
     

        {/* =========================================================
            MIDDLE ROW: 12-COL EDITORIAL SPREAD
        ========================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 py-16 border-b border-[#DCD3C3]">
          {/* Left Column (5 Cols): Bordered Whole Box for Location & Contact */}
          <div className="lg:col-span-5">
            <div className="p-7 sm:p-9 rounded-2xl border border-[#C9BEA8] bg-[#FAF7F0]/65 space-y-6">
              <div className="flex items-center gap-2.5">
               
                <span className="font-sans text-[11px] uppercase tracking-[0.28em] text-[#A1611D] font-bold">
                  Property Location &amp; Inquiries
                </span>
              </div>

              <div>
                <p className="font-serif text-3xl sm:text-[32px] text-[#241B14] font-semibold leading-tight tracking-tight">
                  Highland Hotel
                </p>
                <p className="font-sans text-[11px] uppercase tracking-[0.18em] text-[#A1611D] font-bold mt-1.5">
                  A Unit of Sangameshwara Hospitality Services Pvt. Ltd.
                </p>
              </div>

              {/* Clean Typographic Highlight on Address */}
              <address className="not-italic flex items-start gap-3 font-sans text-xs sm:text-[14px] text-[#4E3E2E] leading-relaxed">
                <MapPin className="w-4 h-4 text-[#A1611D] shrink-0 mt-1 stroke-[2.3]" />
                <span>
                  <strong className="font-bold text-[#1C150F]">
                    # 4 &amp; 5, MM Heights,
                  </strong>{" "}
                  Opposite Sapthagiri NPS University,{" "}
                  <strong className="font-bold text-[#1C150F] underline decoration-[#A1611D]/45 underline-offset-4">
                    Sidedahalli Chikkasandra, Hesaraghatta Main Road,
                  </strong>{" "}
                  <strong className="font-bold text-[#1C150F]">
                    Bangalore - 560073
                  </strong>{" "}
                  India.
                </span>
              </address>

              {/* Editorial Reservation & Landline Numbers */}
              <div className="pt-5 border-t border-[#DCD3C3] space-y-2.5">
                <div className="flex items-center gap-2 text-[#A1611D]">
                  <Phone className="w-3.5 h-3.5 stroke-[2.4]" />
                  <span className="font-sans text-[11px] uppercase tracking-[0.22em] font-bold">
                    For Reservations &amp; Front Desk
                  </span>
                </div>

                <div className="font-serif text-xl sm:text-2xl font-semibold text-[#1C150F] tracking-tight">
                  <a
                    href="tel:+919035034418"
                    className="hover:text-[#A1611D] transition-colors"
                  >
                    +91 90350 34418
                  </a>
                  <span className="text-[#A1611D] mx-2.5 font-light">/</span>
                  <a
                    href="tel:+917619231899"
                    className="hover:text-[#A1611D] transition-colors"
                  >
                    +91 76192 31899
                  </a>
                </div>

                <p className="font-sans text-xs sm:text-[13px] font-semibold text-[#4E3E2E] tracking-wide">
                  <a
                    href="tel:08028396918"
                    className="hover:text-[#A1611D] transition-colors"
                  >
                    080 28396918
                  </a>
                  <span className="mx-2.5 text-[#A1611D]">&bull;</span>
                  <a
                    href="tel:08028391199"
                    className="hover:text-[#A1611D] transition-colors"
                  >
                    080 28391199
                  </a>
                  <span className="mx-2.5 text-[#A1611D]">&bull;</span>
                  <a
                    href="tel:08028396927"
                    className="hover:text-[#A1611D] transition-colors"
                  >
                    080 28396927
                  </a>
                </p>
              </div>

              {/* Direction Button (#A1611D) */}
              <div className="pt-2">
                <a
                  href="https://maps.google.com/?q=Highland+Hotel+MM+Heights+Chikkasandra+Hesaraghatta+Main+Road+Bangalore"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center justify-center gap-2.5 w-full sm:w-auto bg-[#A1611D] hover:bg-[#865017] text-[#FDFBF7] px-7 py-3.5 rounded-sm font-sans text-xs uppercase tracking-[0.2em] font-bold transition-all shadow-sm hover:shadow-md active:scale-[0.98]"
                >
                  <Navigation className="w-3.5 h-3.5 text-[#FDFBF7] stroke-[2.2]" />
                  <span>Get Directions</span>
                  <ArrowUpRight className="w-4 h-4 stroke-[2.2] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Columns (7 Cols): Architectural Quick Links */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-10 sm:gap-6 lg:pl-10">
            {/* Column 1: The Estate & Stays */}
            <div className="space-y-4">
              <span className="font-sans text-[11px] uppercase tracking-[0.25em] text-[#A1611D] font-bold block pb-2.5 border-b border-[#DCD3C3]">
                The Estate &amp; Stay
              </span>
              <nav className="flex flex-col space-y-3 font-sans text-xs sm:text-[13px] font-semibold">
                {estateLinks.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noopener noreferrer" : undefined}
                    className="text-[#3A2D21] hover:text-[#A1611D] hover:translate-x-1 transition-all duration-200 w-fit flex items-center gap-1 group"
                  >
                    <span>{item.label}</span>
                    {item.external && (
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#A1611D] stroke-[2.2] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    )}
                  </Link>
                ))}
              </nav>
            </div>

            {/* Column 2: Dining & Wellness */}
            <div className="space-y-4">
              <span className="font-sans text-[11px] uppercase tracking-[0.25em] text-[#A1611D] font-bold block pb-2.5 border-b border-[#DCD3C3]">
                Gastronomy &amp; Spa
              </span>
              <nav className="flex flex-col space-y-3 font-sans text-xs sm:text-[13px] font-semibold">
                {diningWellnessLinks.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="text-[#3A2D21] hover:text-[#A1611D] hover:translate-x-1 transition-all duration-200 w-fit"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </div>

            {/* Column 3: Legal & Concierge */}
            <div className="space-y-4">
              <span className="font-sans text-[11px] uppercase tracking-[0.25em] text-[#A1611D] font-bold block pb-2.5 border-b border-[#DCD3C3]">
                Journal &amp; Policies
              </span>
              <nav className="flex flex-col space-y-3 font-sans text-xs sm:text-[13px] font-semibold">
                {journalLegalLinks.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="text-[#3A2D21] hover:text-[#A1611D] hover:translate-x-1 transition-all duration-200 w-fit"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </div>
          </div>
        </div>

        {/* =========================================================
            BOTTOM ROW: COPYRIGHT & BRAND SIGN-OFF
        ========================================================== */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-sans text-xs font-bold text-[#3A2D21]/80">
          <p>
            &copy; {new Date().getFullYear()} Highland Hotel Bengaluru. All Rights Reserved.
          </p>
          <div className="flex items-center gap-2 font-serif italic text-sm font-semibold text-[#A1611D]">
            <span>Where Quiet Luxury Meets Holistic Wellness</span>
          </div>
        </div>
      </div>
    </footer>
  );
}