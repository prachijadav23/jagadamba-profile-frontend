"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Layers,
  Maximize2,
  Cpu,
  MoveVertical,
  ArrowUpRight,
  Sparkles,
  CheckCircle2,
  Expand,
  X,
  ChevronLeft,
  ChevronRight,
  Factory,
  Ruler,
  Flame,
  Truck,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { capacitySpecs, stats } from "@/data/company";
import { InfrastructureRolledDivisionSection } from "@/components/sections/RolledDivisionSection";

type FacilityPhoto = {
  id: string;
  src: string;
  title: string;
  subtitle: string;
  tag: string;
  linkedUses: string[];
};

const facilityPhotos: FacilityPhoto[] = [
  {
    id: "yard",
    src: "/images/infra-plate-yard.jpg",
    title: "Open Steel Plate Storage Yard",
    subtitle: "Sorted grade stacks (3 mm to 350 mm) with wide trailer & forklift aisles",
    tag: "2,500 MT Ready Stock",
    linkedUses: ["Material Handling", "Inspection"],
  },
  {
    id: "shed",
    src: "/images/infra-processing-shed.jpg",
    title: "Covered Processing Shed",
    subtitle: "8 CNC oxy-fuel profile machines, 12 kW fiber laser & radial drilling bays",
    tag: "3000 × 12000 mm Beds",
    linkedUses: ["Steel Processing", "CNC Cutting", "Laser Cutting", "Drilling"],
  },
  {
    id: "crane",
    src: "/images/infra-eot-crane.jpg",
    title: "EOT Overhead Crane Handling",
    subtitle: "5 Nos. 20-Ton heavy overhead cranes with lifting magnets & slings",
    tag: "5 × 20 Ton EOT Cranes",
    linkedUses: ["Material Handling", "Finished Material Handling"],
  },
];

const statIcons = [Layers, Maximize2, Cpu, MoveVertical];

const specIcons = [
  Factory,
  Layers,
  Ruler,
  MoveVertical,
  Cpu,
  Maximize2,
  Flame,
  Truck,
];

const uses = [
  "Steel Processing",
  "CNC Cutting",
  "Laser Cutting",
  "Drilling",
  "Material Handling",
  "Inspection",
  "Finished Material Handling",
];

export function InfrastructureShowcase() {
  const [activeUse, setActiveUse] = useState<string | null>(null);
  const [hoveredSpec, setHoveredSpec] = useState<number | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  return (
    <>
      {/* 1. Animated Industrial KPI Strip */}
      <section className="relative py-14 sm:py-20 bg-white overflow-hidden">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#FD6200]/25 to-transparent" />
        <Container>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {stats.map((stat, idx) => {
              const Icon = statIcons[idx] || Layers;
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 24, scale: 0.97 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={{ y: -6, scale: 1.015 }}
                  className="group relative overflow-hidden rounded-2xl border border-[#DCE5EB] bg-gradient-to-br from-white via-[#FBFDFE] to-[#F3F7FA] p-5 sm:p-6 shadow-[0_10px_30px_-18px_rgba(10,34,45,0.2)] hover:border-[#FD6200]/50 hover:shadow-[0_20px_42px_-16px_rgba(253,98,0,0.22)] transition-all"
                >
                  {/* Animated Top Accent Bar */}
                  <div className="absolute inset-x-0 top-0 h-1 bg-[#E5EDF2] overflow-hidden">
                    <div className="h-full w-1/3 bg-[#FD6200] group-hover:w-full transition-all duration-500 ease-out" />
                  </div>

                  {/* Subtle Metallic Sweep */}
                  <div className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/40 to-transparent" />

                  <div className="relative flex items-start justify-between gap-3">
                    <div>
                      <div className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold tabular-nums text-[#0A222D] tracking-tight">
                        <AnimatedCounter
                          value={stat.value}
                          suffix={stat.suffix}
                        />
                      </div>
                      <p className="mt-1.5 text-xs sm:text-[13px] font-semibold leading-snug text-[#4E6573]">
                        {stat.label}
                      </p>
                    </div>
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0A222D]/5 text-[#FD6200] group-hover:bg-[#FD6200] group-hover:text-white transition-colors duration-300">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* 2. Facility Overview: Animated Specs + Interactive Plant Zones */}
      <section className="relative bg-[#F3F7FA] py-16 sm:py-24 border-t border-[#DCE5EB] overflow-hidden">
        <div className="pointer-events-none absolute -left-24 top-16 h-72 w-72 rounded-full bg-[#FD6200]/5 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 bottom-16 h-80 w-80 rounded-full bg-[#0A222D]/5 blur-3xl" />

        <Container className="relative z-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 items-start">
            {/* Left Column: Animated Heading, Capacity Table & Interactive Use Pills */}
            <div className="lg:col-span-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45 }}
              >
                <SectionHeading
                  kicker="Facility Overview"
                  title="A single site for stock, cutting and dispatch"
                />
              </motion.div>

              {/* Animated Specifications List Card */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.45, delay: 0.08 }}
                className="mt-7 rounded-2xl border border-[#DCE5EB] bg-white shadow-[0_14px_38px_-18px_rgba(10,34,45,0.2)] overflow-hidden"
              >
                <div className="flex items-center justify-between px-5 py-3 bg-[#0A222D] text-white">
                  <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider">
                    <span className="h-2 w-2 rounded-full bg-[#FD6200] animate-pulse" />
                    Plant Infrastructure &amp; Capacity
                  </span>
                  <span className="text-[11px] font-semibold text-slate-300">
                    Vadodara · GIDC
                  </span>
                </div>

                <div className="divide-y divide-[#ECF1F5]">
                  {capacitySpecs.map((item, idx) => {
                    const Icon = specIcons[idx] || CheckCircle2;
                    const isHovered = hoveredSpec === idx;
                    return (
                      <motion.div
                        key={item.label}
                        initial={{ opacity: 0, x: -12 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.3, delay: idx * 0.045 }}
                        onMouseEnter={() => setHoveredSpec(idx)}
                        onMouseLeave={() => setHoveredSpec(null)}
                        className={`relative flex items-center justify-between gap-4 px-5 py-3.5 transition-colors ${
                          isHovered ? "bg-[#FFF7F2]" : "hover:bg-[#FAFBFD]"
                        }`}
                      >
                        <motion.span
                          initial={false}
                          animate={{
                            scaleY: isHovered ? 1 : 0,
                            opacity: isHovered ? 1 : 0,
                          }}
                          transition={{ duration: 0.18 }}
                          className="absolute left-0 top-1.5 bottom-1.5 w-1 rounded-r-full bg-[#FD6200]"
                        />

                        <span className="flex items-center gap-2.5 text-xs sm:text-sm font-medium text-[#526977]">
                          <Icon
                            className={`w-4 h-4 shrink-0 transition-colors ${
                              isHovered ? "text-[#FD6200]" : "text-[#839AA7]"
                            }`}
                          />
                          <span>{item.label}</span>
                        </span>

                        <span className="text-xs sm:text-sm font-bold text-[#0A222D] text-right">
                          {item.value}
                        </span>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>

              {/* Interactive Operations Pills (click to spotlight matching zone photo) */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.15 }}
                className="mt-6"
              >
                <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-[#5A7280] mb-2.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#FD6200]" />
                  <span>Filter Facility Zone Highlights:</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {uses.map((u, i) => {
                    const isSelected = activeUse === u;
                    return (
                      <motion.button
                        key={u}
                        type="button"
                        initial={{ opacity: 0, scale: 0.92 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.25, delay: i * 0.04 }}
                        whileHover={{ y: -2, scale: 1.03 }}
                        whileTap={{ scale: 0.96 }}
                        onClick={() => setActiveUse(isSelected ? null : u)}
                        className={`relative rounded-full px-3.5 py-1.5 text-xs font-bold border transition-colors ${
                          isSelected
                            ? "bg-[#FD6200] border-[#FD6200] text-white shadow-md shadow-orange-500/20"
                            : "border-[#C9DCF0] bg-white text-[#0A222D] hover:border-[#FD6200]/60 hover:bg-[#FFF5EE]"
                        }`}
                      >
                        {u}
                      </motion.button>
                    );
                  })}
                </div>
              </motion.div>
            </div>

            {/* Right Column: Interactive 3-Photo Facility Mosaic */}
            <div className="lg:col-span-6">
              <div className="grid grid-cols-2 gap-4">
                {facilityPhotos.map((photo, idx) => {
                  const isWide = idx === 0;
                  const isHighlighted =
                    activeUse !== null && photo.linkedUses.includes(activeUse);
                  const isDimmed = activeUse !== null && !isHighlighted;

                  return (
                    <motion.div
                      key={photo.id}
                      initial={{ opacity: 0, y: 26, scale: 0.96 }}
                      whileInView={{ opacity: 1, y: 0, scale: 1 }}
                      viewport={{ once: true, amount: 0.15 }}
                      transition={{
                        duration: 0.5,
                        delay: idx * 0.1,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      whileHover={{ y: -4 }}
                      onClick={() => setLightboxIndex(idx)}
                      className={`group relative cursor-pointer overflow-hidden rounded-2xl bg-[#0A222D] shadow-lg transition-all duration-300 ${
                        isWide ? "col-span-2 aspect-[16/9]" : "aspect-square"
                      } ${
                        isHighlighted
                          ? "ring-4 ring-[#FD6200] shadow-[0_20px_48px_-14px_rgba(253,98,0,0.45)]"
                          : isDimmed
                            ? "opacity-45 grayscale-[35%]"
                            : "border border-[#D5E1E9] hover:border-[#FD6200]/60"
                      }`}
                    >
                      <Image
                        src={photo.src}
                        alt={photo.title}
                        fill
                        sizes={
                          isWide
                            ? "(max-width: 1024px) 100vw, 50vw"
                            : "(max-width: 1024px) 50vw, 25vw"
                        }
                        priority={idx === 0}
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />

                      {/* Animated Metallic Light Sweep on Hover */}
                      <div className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out bg-gradient-to-r from-transparent via-white/25 to-transparent" />

                      {/* Gradient Overlay */}
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A222D]/90 via-[#0A222D]/20 to-transparent" />

                      {/* Corner Reticle Accents */}
                      <span className="pointer-events-none absolute top-3 left-3 h-3.5 w-3.5 border-t-2 border-l-2 border-[#FD6200]/80 rounded-tl transition-all duration-300 group-hover:h-5 group-hover:w-5" />
                      <span className="pointer-events-none absolute top-3 right-3 h-3.5 w-3.5 border-t-2 border-r-2 border-[#FD6200]/80 rounded-tr transition-all duration-300 group-hover:h-5 group-hover:w-5" />

                      {/* Top Badges */}
                      <div className="absolute top-3.5 left-4 right-4 flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-md bg-[#0A222D]/80 backdrop-blur-sm px-2.5 py-1 text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-white border border-white/15">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#FD6200]" />
                          {photo.tag}
                        </span>
                        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity">
                          <Expand className="w-3.5 h-3.5" />
                        </span>
                      </div>

                      {/* Bottom Caption */}
                      <div className="absolute bottom-3.5 left-4 right-4">
                        <h3 className="text-sm sm:text-base font-extrabold text-white tracking-tight leading-snug">
                          {photo.title}
                        </h3>
                        <p className="text-[11px] sm:text-xs text-slate-200/90 mt-0.5 line-clamp-1 opacity-85 group-hover:opacity-100 transition-opacity">
                          {photo.subtitle}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* Bottom Animated Action Strip */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.2 }}
                className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-white border border-[#DCE5EB] px-4 py-3 shadow-xs"
              >
                <span className="text-xs font-semibold text-[#4A6270]">
                  Click any facility image to inspect in full screen.
                </span>
                <Link
                  href="/machinery"
                  className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#FD6200] hover:text-[#D85200] transition-colors"
                >
                  <span>Explore CNC &amp; Laser Fleet</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </motion.div>
            </div>
          </div>
        </Container>
      </section>

      <InfrastructureRolledDivisionSection />

      {/* Interactive Lightbox Modal */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-[120] bg-[#06151C]/90 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ type: "spring", stiffness: 320, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl rounded-2xl overflow-hidden bg-[#0A222D] border border-white/15 shadow-2xl"
            >
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src={facilityPhotos[lightboxIndex].src}
                  alt={facilityPhotos[lightboxIndex].title}
                  fill
                  className="object-cover"
                />
              </div>

              <button
                type="button"
                aria-label="Close lightbox"
                onClick={() => setLightboxIndex(null)}
                className="absolute top-3 right-3 h-10 w-10 rounded-full bg-black/60 hover:bg-[#FD6200] text-white flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <button
                type="button"
                aria-label="Previous photo"
                onClick={() =>
                  setLightboxIndex(
                    (lightboxIndex - 1 + facilityPhotos.length) %
                      facilityPhotos.length
                  )
                }
                className="absolute left-3 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-black/60 hover:bg-[#FD6200] text-white flex items-center justify-center transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                type="button"
                aria-label="Next photo"
                onClick={() =>
                  setLightboxIndex((lightboxIndex + 1) % facilityPhotos.length)
                }
                className="absolute right-3 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-black/60 hover:bg-[#FD6200] text-white flex items-center justify-center transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>

              <div className="p-4 sm:p-5 bg-[#0A222D] text-white flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#FD6200]">
                    {facilityPhotos[lightboxIndex].tag}
                  </span>
                  <h3 className="text-base sm:text-lg font-extrabold">
                    {facilityPhotos[lightboxIndex].title}
                  </h3>
                  <p className="text-xs text-slate-300">
                    {facilityPhotos[lightboxIndex].subtitle}
                  </p>
                </div>
                <span className="text-xs font-mono text-slate-400">
                  {lightboxIndex + 1} / {facilityPhotos.length}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
