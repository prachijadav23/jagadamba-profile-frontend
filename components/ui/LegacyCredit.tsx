"use client";

import { motion } from "framer-motion";
import { Award, Sparkles } from "lucide-react";
import { company } from "@/data/company";

export function LegacyCredit() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className="group relative overflow-hidden rounded-2xl border border-[#FD6200]/35 bg-gradient-to-r from-white via-[#FFF8F2] to-white p-4 sm:p-5 lg:px-7 lg:py-5 shadow-[0_10px_32px_-10px_rgba(253,98,0,0.22)] transition-all duration-300 hover:border-[#FD6200]/75 hover:shadow-[0_14px_38px_-10px_rgba(253,98,0,0.32)]"
    >
      {/* Top static accent border + animated laser sweep */}
      <div className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#0A222D] via-[#FD6200] to-[#0A222D]" />
      <motion.div
        aria-hidden="true"
        animate={{ x: ["-100%", "350%"] }}
        transition={{ duration: 2.6, repeat: Infinity, repeatDelay: 2.2, ease: "easeInOut" }}
        className="pointer-events-none absolute top-0 left-0 h-[3px] w-1/3 bg-gradient-to-r from-transparent via-amber-200 to-transparent shadow-[0_0_12px_#FD6200]"
      />

      {/* Continuous subtle metallic sheen across card */}
      <motion.div
        aria-hidden="true"
        animate={{ x: ["-140%", "240%"] }}
        transition={{ duration: 2.4, repeat: Infinity, repeatDelay: 3.6, ease: "easeInOut" }}
        className="pointer-events-none absolute inset-y-0 left-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-orange-100/50 to-transparent"
      />

      {/* Ambient corner glow */}
      <div className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-[#FD6200]/10 blur-2xl transition-opacity duration-300 group-hover:bg-[#FD6200]/20" />

      <div className="relative z-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between md:gap-6">
        {/* Left: Official Corporate Identity */}
        <motion.div
          whileHover={{ x: 3 }}
          transition={{ type: "spring", stiffness: 360, damping: 24 }}
          className="flex items-center gap-3.5"
        >
          <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0A222D] text-[#FD6200] shadow-md ring-2 ring-[#FD6200]/25 transition-all duration-300 group-hover:bg-[#FD6200] group-hover:text-white group-hover:ring-[#FD6200]/50">
            <Award size={20} strokeWidth={2.2} />
          </div>
          <div>
            <span className="block text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#FD6200]">
              Registered Corporate Entity
            </span>
            <p className="font-display text-base font-extrabold leading-snug tracking-tight text-[#0A222D] sm:text-lg">
              {company.legacyCopyright}
            </p>
          </div>
        </motion.div>

        {/* Right: Highlighted Heritage Badge */}
        <motion.div
          whileHover={{ y: -2, scale: 1.02 }}
          transition={{ type: "spring", stiffness: 380, damping: 24 }}
          className="relative inline-flex w-fit items-center gap-2.5 overflow-hidden rounded-xl border border-[#FD6200]/45 bg-gradient-to-r from-[#0A222D] via-[#0F303F] to-[#0A222D] px-4 py-2.5 shadow-md shadow-[#0A222D]/20"
        >
          <motion.span
            aria-hidden="true"
            animate={{ x: ["-120%", "240%"] }}
            transition={{ duration: 2.2, repeat: Infinity, repeatDelay: 3.2, ease: "easeInOut" }}
            className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/15 to-transparent"
          />

          <span className="relative flex h-2.5 w-2.5 shrink-0">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FD6200] opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#FD6200]" />
          </span>

          <Sparkles size={15} className="shrink-0 text-[#FD6200]" />

          <p className="relative font-display text-sm font-bold leading-snug tracking-wide text-white sm:text-[15px]">
            {company.legacyLine.includes("·") ? (
              <>
                <span>{company.legacyLine.split("·")[0].trim()}</span>
                <span className="mx-1.5 text-[#FD6200]">&middot;</span>
                <span className="bg-gradient-to-r from-[#FD6200] via-amber-400 to-[#FD6200] bg-clip-text font-extrabold text-transparent animate-molten">
                  {company.legacyLine.split("·")[1].trim()}
                </span>
              </>
            ) : (
              company.legacyLine
            )}
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
}
