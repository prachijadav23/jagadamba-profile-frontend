"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Target, Compass, Sparkles, ArrowUpRight, Layers } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { rolledProductsDivision } from "@/data/company";

export function AboutRolledDivisionSection() {
  const [activeProfileIdx, setActiveProfileIdx] = useState(0);
  const [isProfileHovered, setIsProfileHovered] = useState(false);

  useEffect(() => {
    if (isProfileHovered) return;
    const timer = setInterval(() => {
      setActiveProfileIdx(
        (prev) => (prev + 1) % rolledProductsDivision.barProfiles.length
      );
    }, 2200);
    return () => clearInterval(timer);
  }, [isProfileHovered]);

  const activeProfile = rolledProductsDivision.barProfiles[activeProfileIdx];

  return (
    <section className="relative overflow-hidden border-t border-[#FD6200]/30 bg-gradient-to-b from-[#FFF9F2] via-[#F6F9FB] to-white py-16 sm:py-24">
      {/* Subtle engineering grid + animated ambient highlights */}
      <div className="pointer-events-none absolute inset-0 bg-technical-grid-light opacity-70" />

      {/* Top glowing laser sweep along section divider */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#0A222D] via-[#FD6200] to-[#C89238]" />
      <motion.div
        aria-hidden="true"
        animate={{ x: ["-30%", "130%"] }}
        transition={{ duration: 3.4, repeat: Infinity, repeatDelay: 1.5, ease: "easeInOut" }}
        className="pointer-events-none absolute top-0 left-0 h-[3px] w-1/4 bg-gradient-to-r from-transparent via-amber-200 to-transparent shadow-[0_0_16px_#FD6200]"
      />

      <motion.div
        aria-hidden="true"
        animate={{ scale: [1, 1.15, 1], opacity: [0.35, 0.6, 0.35] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -right-24 top-6 h-80 w-80 rounded-full bg-[#FD6200]/15 blur-3xl"
      />
      <motion.div
        aria-hidden="true"
        animate={{ scale: [1, 1.12, 1], opacity: [0.25, 0.5, 0.25] }}
        transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="pointer-events-none absolute -left-24 bottom-12 h-72 w-72 rounded-full bg-[#C89238]/15 blur-3xl"
      />

      <Container className="relative z-10 space-y-12">
        {/* Division Header + Company Overview Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            {/* Highlighted Animated Division Badge */}
            <motion.div
              whileHover={{ scale: 1.03, y: -1 }}
              transition={{ type: "spring", stiffness: 360, damping: 22 }}
              className="relative inline-flex items-center gap-2.5 overflow-hidden rounded-full border border-[#FD6200]/50 bg-gradient-to-r from-[#0A222D] via-[#123647] to-[#0A222D] px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-wider shadow-[0_8px_22px_-8px_rgba(253,98,0,0.45)] mb-4"
            >
              <motion.span
                aria-hidden="true"
                animate={{ x: ["-130%", "260%"] }}
                transition={{ duration: 2.3, repeat: Infinity, repeatDelay: 2.6, ease: "easeInOut" }}
                className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent"
              />
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FD6200] opacity-80" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#FD6200]" />
              </span>
              <Sparkles className="w-3.5 h-3.5 text-[#FD6200]" />
              <span className="bg-gradient-to-r from-[#FFE3A3] via-[#FD6200] to-[#FFE3A3] bg-clip-text text-transparent animate-molten">
                {rolledProductsDivision.subheading}
              </span>
            </motion.div>

            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#0A222D]">
              {rolledProductsDivision.heading}
            </h2>

            {/* Animated Highlight Underline */}
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              style={{ originX: 0 }}
              className="mt-2.5 h-1 w-28 rounded-full bg-gradient-to-r from-[#FD6200] via-[#C89238] to-transparent"
            />

            {/* Highlighted Company Overview Card */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: 0.12 }}
              whileHover={{ y: -2 }}
              className="group relative mt-5 overflow-hidden rounded-2xl border border-[#FD6200]/30 bg-white/95 p-5 sm:p-6 shadow-[0_12px_30px_-14px_rgba(10,34,45,0.2)] transition-all duration-300 hover:border-[#FD6200]/65 hover:shadow-[0_16px_36px_-12px_rgba(253,98,0,0.22)]"
            >
              <div className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-[#FD6200] via-[#C89238] to-[#0A222D]" />
              <motion.div
                aria-hidden="true"
                animate={{ x: ["-130%", "240%"] }}
                transition={{ duration: 2.8, repeat: Infinity, repeatDelay: 4, ease: "easeInOut" }}
                className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-orange-100/50 to-transparent"
              />
              <h3 className="relative text-lg sm:text-xl font-extrabold text-[#0A222D] flex items-center gap-2.5">
                <span className="inline-flex h-2.5 w-2.5 rounded-full bg-[#FD6200] shadow-[0_0_8px_#FD6200]" />
                <span>{rolledProductsDivision.companyOverview.title}</span>
              </h3>
              <p className="relative mt-2.5 text-sm sm:text-base leading-relaxed text-[#425B69]">
                {rolledProductsDivision.companyOverview.body}
              </p>
            </motion.div>

            {/* Interactive Highlighted Bar Profiles */}
            <div className="mt-6">
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-wider text-[#0A222D]">
                  <span className="h-1.5 w-4 rounded-full bg-[#FD6200]" />
                  Diversified Rolled Bar Profiles
                </span>
                <span className="text-[11px] font-bold text-[#FD6200]">
                  6 Industrial Profiles
                </span>
              </div>
              <div
                className="flex flex-wrap gap-2.5"
                onMouseLeave={() => setIsProfileHovered(false)}
              >
                {rolledProductsDivision.barProfiles.map((profile, idx) => {
                  const isActive = idx === activeProfileIdx;
                  return (
                    <motion.span
                      key={profile}
                      initial={{ opacity: 0, y: 10, scale: 0.94 }}
                      whileInView={{ opacity: 1, y: 0, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: idx * 0.06 }}
                      whileHover={{ y: -3, scale: 1.05 }}
                      onMouseEnter={() => {
                        setIsProfileHovered(true);
                        setActiveProfileIdx(idx);
                      }}
                      className={`relative cursor-pointer inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-extrabold transition-all duration-300 ${
                        isActive
                          ? "border-[#FD6200] bg-gradient-to-r from-[#0A222D] to-[#13384A] text-white shadow-[0_10px_22px_-8px_rgba(253,98,0,0.65)] scale-[1.03]"
                          : "border-[#D4E0E7] bg-white text-[#0A222D] shadow-xs hover:border-[#FD6200]/70"
                      }`}
                    >
                      <span className="relative flex h-2 w-2 shrink-0">
                        {isActive && (
                          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FD6200] opacity-80" />
                        )}
                        <span
                          className={`relative inline-flex h-2 w-2 rounded-full ${
                            isActive ? "bg-[#FD6200]" : "bg-[#FD6200]/80"
                          }`}
                        />
                      </span>
                      <span>{profile}</span>
                    </motion.span>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Right Framed Industrial Visual */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:col-span-6"
          >
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ type: "spring", stiffness: 260, damping: 22 }}
              className="group relative rounded-2xl p-2.5 bg-gradient-to-br from-white via-[#FFF9F2] to-white border border-[#FD6200]/35 shadow-[0_22px_52px_-18px_rgba(10,34,45,0.34)] hover:shadow-[0_26px_60px_-16px_rgba(253,98,0,0.28)] transition-shadow duration-500"
            >
              {/* Animated 4-Corner Gold/Orange Frame Brackets */}
              <motion.span
                animate={{ opacity: [0.65, 1, 0.65] }}
                transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
                className="pointer-events-none absolute -top-1.5 -left-1.5 h-9 w-9 border-t-[3px] border-l-[3px] border-[#FD6200] rounded-tl-xl"
              />
              <motion.span
                animate={{ opacity: [0.65, 1, 0.65] }}
                transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
                className="pointer-events-none absolute -top-1.5 -right-1.5 h-9 w-9 border-t-[3px] border-r-[3px] border-[#C89238] rounded-tr-xl"
              />
              <motion.span
                animate={{ opacity: [0.65, 1, 0.65] }}
                transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut", delay: 1.2 }}
                className="pointer-events-none absolute -bottom-1.5 -left-1.5 h-9 w-9 border-b-[3px] border-l-[3px] border-[#C89238] rounded-bl-xl"
              />
              <motion.span
                animate={{ opacity: [0.65, 1, 0.65] }}
                transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut", delay: 1.8 }}
                className="pointer-events-none absolute -bottom-1.5 -right-1.5 h-9 w-9 border-b-[3px] border-r-[3px] border-[#FD6200] rounded-br-xl"
              />

              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-slate-100">
                <Image
                  src="/images/rolled-bar-profiles.jpg"
                  alt="Stainless steel rolled bar profiles — Round, Hexagonal, Square, Angle, Flat and RCS Bars"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />

                {/* Precision laser scan sweep across the steel bar showcase */}
                <div className="pointer-events-none absolute inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#FD6200]/80 to-transparent shadow-[0_0_12px_#FD6200] animate-laser-sweep" />

                {/* Periodic metallic sheen */}
                <motion.div
                  aria-hidden="true"
                  animate={{ x: ["-130%", "230%"] }}
                  transition={{ duration: 2.6, repeat: Infinity, repeatDelay: 4.2, ease: "easeInOut" }}
                  className="pointer-events-none absolute inset-y-0 left-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent"
                />

                {/* Live Active Profile Highlight Pill */}
                <div className="pointer-events-none absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
                  <motion.div
                    key={activeProfile}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25 }}
                    className="inline-flex items-center gap-2 rounded-lg border border-[#FD6200]/50 bg-[#0A222D]/90 px-3 py-1.5 text-xs font-bold text-white backdrop-blur-md shadow-lg"
                  >
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FD6200] opacity-80" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-[#FD6200]" />
                    </span>
                    <span className="text-[#E5B45B] uppercase tracking-wider text-[10px]">
                      Featured Profile:
                    </span>
                    <span>{activeProfile}</span>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Highlighted & Animated Our Vision & Our Mission Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {[
            {
              key: "vision",
              title: rolledProductsDivision.vision.title,
              body: rolledProductsDivision.vision.body,
              Icon: Compass,
              cardSurface:
                "border-[#FD6200]/35 bg-gradient-to-br from-white via-[#FFF9F2] to-white shadow-[0_14px_36px_-14px_rgba(253,98,0,0.22)]",
              topBar: "from-[#C89238] via-[#FD6200] to-[#C89238]",
              underline: "from-[#FD6200] to-[#C89238]",
              cornerGlow: "bg-[#FD6200]/10",
              iconAnimate: { rotate: [0, 6, -6, 0] },
              iconDuration: 5,
              entryDelay: 0,
              sweepDelay: 0,
            },
            {
              key: "mission",
              title: rolledProductsDivision.mission.title,
              body: rolledProductsDivision.mission.body,
              Icon: Target,
              cardSurface:
                "border-[#0A222D]/25 bg-gradient-to-br from-white via-[#F4F8FA] to-white shadow-[0_14px_36px_-14px_rgba(10,34,45,0.22)]",
              topBar: "from-[#0A222D] via-[#FD6200] to-[#0A222D]",
              underline: "from-[#0A222D] to-[#FD6200]",
              cornerGlow: "bg-[#C89238]/12",
              iconAnimate: { scale: [1, 1.07, 1] },
              iconDuration: 3.2,
              entryDelay: 0.1,
              sweepDelay: 1.2,
            },
          ].map((card) => {
            const CardIcon = card.Icon;
            return (
              <motion.div
                key={card.key}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: card.entryDelay,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -6, scale: 1.01 }}
                className={`group relative overflow-hidden rounded-2xl border p-7 sm:p-8 hover:border-[#FD6200]/80 hover:shadow-[0_22px_48px_-14px_rgba(253,98,0,0.34)] transition-all duration-300 ${card.cardSurface}`}
              >
                {/* Top accent bar + continuous animated laser beam */}
                <div
                  className={`absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r ${card.topBar}`}
                />
                <motion.div
                  aria-hidden="true"
                  animate={{ x: ["-100%", "350%"] }}
                  transition={{
                    duration: 2.5,
                    repeat: Infinity,
                    repeatDelay: 2.2,
                    delay: card.sweepDelay,
                    ease: "easeInOut",
                  }}
                  className="pointer-events-none absolute top-0 left-0 h-1.5 w-1/3 bg-gradient-to-r from-transparent via-amber-200 to-transparent shadow-[0_0_14px_#FD6200]"
                />

                {/* Periodic sheen across card */}
                <motion.div
                  aria-hidden="true"
                  animate={{ x: ["-140%", "240%"] }}
                  transition={{
                    duration: 2.4,
                    repeat: Infinity,
                    repeatDelay: 3.8,
                    delay: card.sweepDelay + 0.4,
                    ease: "easeInOut",
                  }}
                  className="pointer-events-none absolute inset-y-0 left-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-orange-100/50 to-transparent"
                />

                {/* Ambient corner glow */}
                <div
                  className={`pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full blur-2xl group-hover:bg-[#FD6200]/20 transition-colors ${card.cornerGlow}`}
                />

                <div className="relative z-10 flex items-center gap-4 mb-4">
                  <motion.div
                    animate={card.iconAnimate}
                    transition={{
                      duration: card.iconDuration,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#0A222D] to-[#13384A] text-[#FD6200] shadow-md ring-2 ring-[#FD6200]/30 group-hover:from-[#FD6200] group-hover:to-[#E05600] group-hover:text-white group-hover:ring-[#FD6200]/60 transition-all duration-300"
                  >
                    <CardIcon className="w-6 h-6" />
                  </motion.div>
                  <div>
                    <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#0A222D] group-hover:text-[#FD6200] transition-colors">
                      {card.title}
                    </h3>
                    <div
                      className={`mt-1 h-0.5 w-12 rounded-full bg-gradient-to-r ${card.underline} group-hover:w-20 transition-all duration-300`}
                    />
                  </div>
                </div>
                <p className="relative z-10 text-sm sm:text-[15px] leading-relaxed text-[#425B69]">
                  {card.body}
                </p>
              </motion.div>
            );
          })}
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
