"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  Award,
  CheckCircle2,
  Cog,
  Handshake,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { utInspectionHighlights } from "@/data/quality";

const pillarIcons = {
  ShieldCheck,
  Handshake,
  Cog,
  Award,
  TrendingUp,
} as const;

export function UltrasonicTestingShowcase() {
  return (
    <section className="relative overflow-hidden border-y border-slate-200 bg-gradient-to-b from-[#F4F8FB] via-white to-[#F4F8FB] py-16 sm:py-24">
      {/* Subtle technical background grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-technical-grid-light opacity-60"
      />

      <Container className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="overflow-hidden rounded-3xl border border-[#0A222D]/15 bg-white shadow-[0_24px_64px_-22px_rgba(10,34,45,0.28)]"
        >
          {/* 1. Hero Banner: Ultrasonic Testing (UT) + ISO 9001:2015 Badge */}
          <div className="relative overflow-hidden bg-gradient-to-br from-[#061822] via-[#0A222D] to-[#0F3C5A] px-6 py-10 text-white sm:px-10 sm:py-12 lg:px-12">
            {/* Ambient radial highlights */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-20 h-72 w-72 rounded-full bg-[#FD6200]/20 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-sky-400/15 blur-3xl"
            />

            {/* Top glowing orange sweep */}
            <motion.div
              aria-hidden="true"
              animate={{ x: ["-40%", "140%"] }}
              transition={{
                duration: 3.4,
                repeat: Infinity,
                repeatDelay: 2.6,
                ease: "easeInOut",
              }}
              className="pointer-events-none absolute top-0 left-0 h-[3px] w-1/3 bg-gradient-to-r from-transparent via-amber-300 to-transparent shadow-[0_0_16px_#FD6200]"
            />

            <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-7">
                {/* ISO 9001:2015 Certified Badge */}
                <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-amber-400/50 bg-amber-400/15 px-3.5 py-1.5 text-[10.5px] font-extrabold uppercase tracking-[0.14em] text-amber-300 sm:text-[11px]">
                  <ShieldCheck size={14} className="shrink-0 text-amber-300" />
                  <span>{utInspectionHighlights.isoBadge}</span>
                </div>

                <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
                  Ultrasonic Testing{" "}
                  <span className="text-[#FACC15]">(UT)</span>
                </h2>

                <p className="mt-2.5 font-display text-base font-semibold italic text-sky-100/90 sm:text-xl">
                  {utInspectionHighlights.tagline}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <motion.div
                    initial={{ scale: 0.96, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: 0.12 }}
                    className="inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-[#F59E0B] to-[#FD6200] px-4 py-2.5 text-sm font-extrabold text-white shadow-[0_10px_24px_-10px_rgba(253,98,0,0.75)] sm:text-[15px]"
                  >
                    <CheckCircle2 size={18} strokeWidth={2.5} className="shrink-0" />
                    <span>{utInspectionHighlights.highlightBadge}</span>
                  </motion.div>

                  <span className="text-xs font-semibold italic text-slate-300 sm:text-sm">
                    {utInspectionHighlights.topTagline}
                  </span>
                </div>
              </div>

              {/* Right visual card */}
              <div className="lg:col-span-5">
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 280, damping: 24 }}
                  className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-white/20 shadow-2xl"
                >
                  <Image
                    src="/images/ut-testing.jpg"
                    alt="Technician performing Ultrasonic Testing (UT) inspection on heavy steel plate at Jagdamba Profile"
                    fill
                    sizes="(max-width: 1024px) 100vw, 480px"
                    className="object-cover object-center"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#061822]/75 via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-3 rounded-md border border-white/20 bg-[#061822]/85 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-amber-300 backdrop-blur-sm">
                    Non-Destructive Flaw &amp; Thickness Testing
                  </span>
                </motion.div>
              </div>
            </div>
          </div>

          {/* 2. UT Standards & Levels */}
          <div className="bg-white px-6 py-10 sm:px-10 sm:py-12 lg:px-12">
            <div className="mb-8 flex items-center justify-center gap-4">
              <span className="h-[2px] flex-1 max-w-[180px] rounded-full bg-gradient-to-r from-transparent to-[#FD6200]" />
              <h3 className="rounded-full bg-[#0A222D] px-6 py-2 font-display text-sm font-extrabold uppercase tracking-[0.12em] text-white shadow-md sm:text-base">
                {utInspectionHighlights.standardsHeading}
              </h3>
              <span className="h-[2px] flex-1 max-w-[180px] rounded-full bg-gradient-to-l from-transparent to-[#FD6200]" />
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-6">
              {utInspectionHighlights.standards.map((std, idx) => (
                <motion.div
                  key={std.code}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={{ y: -5 }}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#0A222D]/15 bg-gradient-to-b from-slate-50 to-white p-5 text-center shadow-sm transition-all duration-300 hover:border-[#FD6200]/60 hover:shadow-[0_18px_36px_-18px_rgba(253,98,0,0.3)]"
                >
                  <div>
                    <div className="rounded-xl bg-[#0A222D] px-4 py-2.5 font-display text-xl font-extrabold tracking-wide text-white shadow-xs transition-colors duration-300 group-hover:bg-[#0F3C5A] sm:text-2xl">
                      {std.code}
                    </div>
                    <p className="mt-4 min-h-[2.75rem] text-sm font-bold leading-snug text-[#0A222D]">
                      {std.description}
                    </p>
                  </div>

                  <div className="mt-5 rounded-xl bg-gradient-to-r from-[#0A222D] to-[#123B54] px-4 py-3 text-white shadow-xs">
                    <div className="font-display text-xl font-extrabold tracking-wider text-amber-300 sm:text-2xl">
                      {std.level}
                    </div>
                    <div className="mt-0.5 text-[11px] font-bold tracking-wider text-slate-200">
                      {std.levelNote}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* 3. Quality Statement Panel */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mt-10 grid grid-cols-1 items-center gap-5 rounded-2xl border border-slate-200 bg-gradient-to-r from-[#FFFDF9] via-white to-[#F7FAFC] p-6 shadow-xs md:grid-cols-12 md:gap-7 sm:p-7"
            >
              <div className="flex items-center gap-4 md:col-span-5 md:border-r md:border-[#FD6200]/50 md:pr-6">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#0A222D] text-amber-300 shadow-md">
                  <ShieldCheck size={28} strokeWidth={2.1} />
                </div>
                <h4 className="font-display text-lg font-extrabold leading-tight text-[#0A222D] sm:text-xl">
                  {utInspectionHighlights.quoteTitle}
                </h4>
              </div>

              <div className="md:col-span-7">
                <p className="text-sm leading-relaxed text-slate-700 sm:text-[15px]">
                  {utInspectionHighlights.quoteBody}
                </p>
                <p className="mt-2.5 text-[11px] font-medium text-slate-500">
                  Exact UT scope, 100% inspection, and acceptance classes (S1/E1, S2/E2, S3/E3) apply where specified by purchase order and governed by applicable MTC / TC.
                </p>
              </div>
            </motion.div>
          </div>

          {/* 4. Five Core Quality Pillars Bar */}
          <div className="border-t-4 border-[#FD6200] bg-gradient-to-r from-[#061822] via-[#0A222D] to-[#061822] px-6 py-7 text-white sm:px-10">
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 lg:gap-0 lg:divide-x lg:divide-[#FD6200]/45">
              {utInspectionHighlights.pillars.map((pillar, idx) => {
                const Icon = pillarIcons[pillar.icon];
                return (
                  <motion.div
                    key={pillar.label}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: idx * 0.06 }}
                    className="flex flex-col items-center justify-center gap-2.5 px-3 py-1 text-center"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#FD6200] bg-white/5 text-amber-300 shadow-sm">
                      <Icon size={20} strokeWidth={2} />
                    </div>
                    <span className="text-xs font-bold leading-tight text-slate-100 sm:text-[13px]">
                      {pillar.label}
                    </span>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* 5. Bottom Identity Strip */}
          <div className="flex flex-col items-center justify-between gap-2 bg-[#041017] px-6 py-3.5 text-center sm:flex-row sm:px-10">
            <span className="font-display text-sm font-extrabold tracking-wide text-white">
              Jagdamba Profile Pvt. Ltd.
            </span>
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#FD6200]">
              {utInspectionHighlights.motto}
            </span>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
