"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Sparkles } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ourCommitment } from "@/data/company";

export function OurCommitmentSection() {
  return (
    <section className="relative overflow-hidden border-t border-slate-200 bg-white py-16 sm:py-22">
      {/* Subtle ambient glows */}
      <motion.div
        aria-hidden="true"
        animate={{ scale: [1, 1.12, 1], opacity: [0.25, 0.45, 0.25] }}
        transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -left-20 top-1/2 h-64 w-64 -translate-y-1/2 rounded-full bg-[#C89238]/12 blur-3xl"
      />
      <motion.div
        aria-hidden="true"
        animate={{ scale: [1, 1.15, 1], opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="pointer-events-none absolute -right-20 top-1/2 h-64 w-64 -translate-y-1/2 rounded-full bg-[#FD6200]/10 blur-3xl"
      />

      <Container className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="group relative overflow-hidden rounded-2xl border border-[#C89238]/35 bg-gradient-to-br from-white via-[#FFFDF9] to-[#F7FAFC] p-7 sm:p-10 lg:p-12 shadow-[0_18px_46px_-18px_rgba(10,34,45,0.2)] transition-all duration-300 hover:border-[#FD6200]/60 hover:shadow-[0_24px_56px_-18px_rgba(253,98,0,0.24)]"
        >
          {/* Top accent bar + animated laser sweep */}
          <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#0A222D] via-[#E5B45B] to-[#FD6200]" />
          <motion.div
            aria-hidden="true"
            animate={{ x: ["-40%", "140%"] }}
            transition={{ duration: 2.8, repeat: Infinity, repeatDelay: 2.4, ease: "easeInOut" }}
            className="pointer-events-none absolute top-0 left-0 h-1 w-1/3 bg-gradient-to-r from-transparent via-amber-200 to-transparent shadow-[0_0_14px_#FD6200]"
          />

          {/* Periodic subtle metallic sheen */}
          <motion.div
            aria-hidden="true"
            animate={{ x: ["-130%", "230%"] }}
            transition={{ duration: 2.6, repeat: Infinity, repeatDelay: 4.5, ease: "easeInOut" }}
            className="pointer-events-none absolute inset-y-0 left-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-amber-100/35 to-transparent"
          />

          {/* Corner brackets matching industrial framing */}
          <span className="pointer-events-none absolute top-3 left-3 h-5 w-5 border-t-2 border-l-2 border-[#C89238]/60 rounded-tl-md" />
          <span className="pointer-events-none absolute bottom-3 right-3 h-5 w-5 border-b-2 border-r-2 border-[#FD6200]/60 rounded-br-md" />

          <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left Column: Heading + Animated Gold/Orange Bar */}
            <motion.div
              initial={{ opacity: 0, x: -18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-4"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-[#C89238]/40 bg-[#FFF9EE] px-3 py-1 text-[10.5px] font-extrabold uppercase tracking-[0.16em] text-[#9A6B16] mb-3.5">
                <ShieldCheck className="h-3.5 w-3.5 text-[#FD6200]" />
                <span>Quality &amp; Service Promise</span>
              </div>

              <h2 className="font-display text-3xl font-extrabold tracking-tight text-[#0A222D] sm:text-4xl">
                {ourCommitment.title}
              </h2>

              {/* Animated Gold Underline Bar (matching reference visual) */}
              <div className="relative mt-3.5 h-1.5 w-28 overflow-hidden rounded-full bg-slate-200/70">
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                  style={{ originX: 0 }}
                  className="h-full w-full rounded-full bg-gradient-to-r from-[#EAB308] via-[#F59E0B] to-[#FD6200]"
                />
              </div>
            </motion.div>

            {/* Vertical Animated Divider (Desktop) */}
            <div className="hidden lg:col-span-1 lg:flex lg:justify-center">
              <motion.div
                initial={{ scaleY: 0, opacity: 0 }}
                whileInView={{ scaleY: 1, opacity: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                style={{ originY: 0.5 }}
                className="h-44 w-px bg-gradient-to-b from-transparent via-[#CBD5E1] to-transparent"
              />
            </div>

            {/* Right Column: Commitment Statement + Animated Core Pillars */}
            <motion.div
              initial={{ opacity: 0, x: 18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7"
            >
              <p className="text-[15px] leading-[1.8] text-[#1E3542] sm:text-[16.5px] text-justify">
                {ourCommitment.body}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {ourCommitment.pillars.map((pillar, idx) => (
                  <motion.span
                    key={pillar}
                    initial={{ opacity: 0, y: 8, scale: 0.94 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: 0.2 + idx * 0.06 }}
                    whileHover={{ y: -2, scale: 1.04 }}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#DCE5EB] bg-white px-3 py-1.5 text-xs font-bold text-[#0A222D] shadow-xs transition-colors hover:border-[#FD6200]/60 hover:text-[#FD6200]"
                  >
                    <Sparkles className="h-3 w-3 text-[#FD6200]" />
                    <span>{pillar}</span>
                  </motion.span>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
