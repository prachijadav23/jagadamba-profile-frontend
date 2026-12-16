"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Target, Compass, Sparkles, ArrowUpRight, Layers } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { rolledProductsDivision } from "@/data/company";

export function AboutRolledDivisionSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-[#F6F9FB] to-white py-16 sm:py-24 border-t border-slate-200">
      <div className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-[#C89238]/10 blur-3xl" />

      <Container className="relative z-10 space-y-12">
        {/* Division Header + Company Overview Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D99D38]/40 bg-[#FFF9EE] px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#9A6B16] mb-3">
              <Sparkles className="w-3.5 h-3.5 text-[#FD6200]" />
              <span>{rolledProductsDivision.subheading}</span>
            </div>

            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#0A222D]">
              {rolledProductsDivision.heading}
            </h2>

            <div className="mt-5">
              <h3 className="text-lg sm:text-xl font-extrabold text-[#0A222D] flex items-center gap-2">
                <span className="h-5 w-1 rounded-full bg-[#FD6200]" />
                <span>{rolledProductsDivision.companyOverview.title}</span>
              </h3>
              <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#425B69]">
                {rolledProductsDivision.companyOverview.body}
              </p>
            </div>

            {/* Bar Profiles Bar */}
            <div className="mt-6">
              <span className="block text-[11px] font-extrabold uppercase tracking-wider text-[#687F8C] mb-2.5">
                Diversified Rolled Bar Profiles
              </span>
              <div className="flex flex-wrap gap-2">
                {rolledProductsDivision.barProfiles.map((profile, idx) => (
                  <motion.span
                    key={profile}
                    initial={{ opacity: 0, scale: 0.92 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.25, delay: idx * 0.05 }}
                    whileHover={{ y: -2, scale: 1.03 }}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#D4E0E7] bg-white px-3 py-1.5 text-xs font-bold text-[#0A222D] shadow-xs hover:border-[#FD6200]/60 transition-colors"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#FD6200]" />
                    {profile}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Framed Industrial Visual */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-6"
          >
            <div className="group relative rounded-2xl p-2 bg-white border border-[#DCE5EB] shadow-[0_18px_46px_-20px_rgba(10,34,45,0.28)]">
              {/* Gold/Orange Corner Frame Accents */}
              <span className="pointer-events-none absolute -top-1 -left-1 h-8 w-8 border-t-[3px] border-l-[3px] border-[#C89238] rounded-tl-xl" />
              <span className="pointer-events-none absolute -bottom-1 -right-1 h-8 w-8 border-b-[3px] border-r-[3px] border-[#C89238] rounded-br-xl" />

              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-slate-100">
                <Image
                  src="/images/rolled-bar-profiles.jpg"
                  alt="Stainless steel rolled bar profiles — Round, Hexagonal, Square, Angle, Flat and RCS Bars"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/25 to-transparent" />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Our Vision & Our Mission Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Vision Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            whileHover={{ y: -5 }}
            className="group relative overflow-hidden rounded-2xl border border-[#DCE5EB] bg-white p-7 sm:p-8 shadow-sm hover:shadow-xl transition-all"
          >
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#C89238] via-[#FD6200] to-[#C89238]" />
            <div className="flex items-center gap-3.5 mb-3.5">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0A222D] text-[#FD6200] group-hover:bg-[#FD6200] group-hover:text-white transition-colors">
                <Compass className="w-5 h-5" />
              </div>
              <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#0A222D]">
                {rolledProductsDivision.vision.title}
              </h3>
            </div>
            <p className="text-sm sm:text-[15px] leading-relaxed text-[#425B69]">
              {rolledProductsDivision.vision.body}
            </p>
          </motion.div>

          {/* Mission Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            whileHover={{ y: -5 }}
            className="group relative overflow-hidden rounded-2xl border border-[#DCE5EB] bg-white p-7 sm:p-8 shadow-sm hover:shadow-xl transition-all"
          >
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#0A222D] via-[#FD6200] to-[#0A222D]" />
            <div className="flex items-center gap-3.5 mb-3.5">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0A222D] text-[#FD6200] group-hover:bg-[#FD6200] group-hover:text-white transition-colors">
                <Target className="w-5 h-5" />
              </div>
              <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#0A222D]">
                {rolledProductsDivision.mission.title}
              </h3>
            </div>
            <p className="text-sm sm:text-[15px] leading-relaxed text-[#425B69]">
              {rolledProductsDivision.mission.body}
            </p>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

export function InfrastructureRolledDivisionSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#0A222D] via-[#0F303F] to-[#0A222D] py-16 sm:py-24 text-white border-t border-[#143B4E]">
      <div className="pointer-events-none absolute inset-0 bg-technical-grid opacity-15" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-[#C89238]/10 blur-3xl" />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Copy */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-6"
          >
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#E5B45B] mb-2">
              <Layers className="w-4 h-4 text-[#FD6200]" />
              <span>
                {rolledProductsDivision.heading} ·{" "}
                {rolledProductsDivision.subheading}
              </span>
            </div>

            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white">
              {rolledProductsDivision.infrastructure.title}
            </h2>

            <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-300">
              {rolledProductsDivision.infrastructure.body}
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/our-products#round-bars"
                className="inline-flex items-center gap-2 rounded-xl bg-[#FD6200] hover:bg-[#E05600] px-5 py-2.5 text-xs sm:text-sm font-bold text-white shadow-lg transition-all hover:-translate-y-0.5"
              >
                <span>View Rolled Bar Specifications</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link
                href="/quote"
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 hover:bg-white/15 px-5 py-2.5 text-xs sm:text-sm font-bold text-white transition-all"
              >
                <span>Inquire for Bar Profiles</span>
              </Link>
            </div>
          </motion.div>

          {/* Right Framed Plant Photo */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-6"
          >
            <div className="group relative rounded-2xl p-2 bg-white/5 border border-white/15 shadow-2xl">
              <span className="pointer-events-none absolute -top-1 -left-1 h-8 w-8 border-t-[3px] border-l-[3px] border-[#E5B45B] rounded-tl-xl" />
              <span className="pointer-events-none absolute -bottom-1 -right-1 h-8 w-8 border-b-[3px] border-r-[3px] border-[#E5B45B] rounded-br-xl" />

              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl">
                <Image
                  src="/images/rolled-bar-inspection.jpg"
                  alt="Rolled stainless steel bar profile manufacturing and quality inspection"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Gold-Framed Bar Profiles Banner */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: 0.15 }}
          className="mt-10 rounded-2xl border border-[#C89238]/60 bg-[#071922]/80 px-5 py-4 backdrop-blur-sm"
        >
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2.5 text-xs sm:text-sm font-bold text-white">
            {rolledProductsDivision.barProfiles.map((profile, idx) => (
              <div key={profile} className="flex items-center gap-5">
                <motion.span
                  whileHover={{ scale: 1.06, color: "#FD6200" }}
                  className="cursor-default transition-colors"
                >
                  {profile}
                </motion.span>
                {idx < rolledProductsDivision.barProfiles.length - 1 && (
                  <span className="h-1.5 w-1.5 rounded-full bg-[#E5B45B]" />
                )}
              </div>
            ))}
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
