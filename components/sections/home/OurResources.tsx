"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Globe2 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { steelMakes, globalPartners } from "@/data/products";

type PartnerItem = {
  readonly name: string;
  readonly logo: string;
  readonly note: string;
};

function PartnerHeading({
  title,
  delay = 0.08,
}: {
  title: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.55, delay, ease: [0.16, 1, 0.3, 1] }}
      className="mb-7 flex flex-col items-center text-center sm:mb-9"
    >
      <div className="flex w-full max-w-xl items-center gap-4 sm:gap-6">
        <motion.span
          aria-hidden="true"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: delay + 0.07, ease: [0.22, 1, 0.36, 1] }}
          style={{ originX: 1 }}
          className="h-px flex-1 bg-gradient-to-r from-transparent via-slate-300 to-[#FD6200]/50"
        />
        <h3 className="font-display text-xl font-extrabold tracking-tight text-[#0C2340] sm:text-2xl lg:text-[28px]">
          {title}
        </h3>
        <motion.span
          aria-hidden="true"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: delay + 0.07, ease: [0.22, 1, 0.36, 1] }}
          style={{ originX: 0 }}
          className="h-px flex-1 bg-gradient-to-l from-transparent via-slate-300 to-[#FD6200]/50"
        />
      </div>

      <motion.span
        aria-hidden="true"
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.65, delay: delay + 0.14, ease: [0.22, 1, 0.36, 1] }}
        className="mt-2.5 h-1 w-16 rounded-full bg-gradient-to-r from-[#0A222D] via-[#FD6200] to-[#E5B45B]"
      />
    </motion.div>
  );
}

function MillLogoCard({
  mill,
  priority = false,
}: {
  mill: PartnerItem;
  priority?: boolean;
}) {
  return (
    <motion.div
      whileHover={{ y: -6, scale: 1.035 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 360, damping: 24 }}
      className="h-full"
    >
      <Link
        href="/products/steel-makes"
        title={mill.name}
        className="group relative flex h-full flex-col items-center justify-between overflow-hidden rounded-xl border border-slate-200/90 bg-white px-4 py-4 shadow-[0_6px_20px_-14px_rgba(12,35,64,0.28)] transition-colors duration-300 hover:border-[#FD6200]/65 hover:shadow-[0_18px_38px_-16px_rgba(253,98,0,0.32)] sm:px-5 sm:py-5"
      >
        {/* Top orange/gold highlight bar revealed on hover */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[2.5px] origin-left scale-x-0 bg-gradient-to-r from-[#0A222D] via-[#FD6200] to-[#E5B45B] transition-transform duration-300 ease-out group-hover:scale-x-100"
        />

        {/* Metallic light sheen sweep on hover */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-amber-100/50 to-transparent opacity-0 transition-all duration-700 ease-out group-hover:left-[125%] group-hover:opacity-100"
        />

        <div className="relative z-10 flex h-12 w-full items-center justify-center sm:h-14">
          <Image
            src={mill.logo}
            alt={mill.name}
            width={160}
            height={52}
            priority={priority}
            loading="eager"
            unoptimized={mill.logo.endsWith(".svg")}
            className="max-h-10 w-auto max-w-[92%] object-contain transition-transform duration-300 ease-out group-hover:scale-105 sm:max-h-11"
          />
        </div>

        <span className="relative z-10 mt-2.5 line-clamp-1 text-center text-[11px] font-bold tracking-tight text-[#0F303F] transition-colors duration-200 group-hover:text-[#FD6200]">
          {mill.name}
        </span>
      </Link>
    </motion.div>
  );
}

export function OurResources() {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const glowLeftY = useTransform(scrollYProgress, [0, 1], [-24, 30]);
  const glowRightY = useTransform(scrollYProgress, [0, 1], [30, -24]);

  const totalMills = steelMakes.length + globalPartners.length;

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden border-y border-slate-200 bg-gradient-to-b from-white via-[#F9FBFD] to-white py-16 sm:py-24"
    >
      {/* Subtle engineering grid + parallax ambient glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-technical-grid-light opacity-55"
      />
      <motion.div
        aria-hidden="true"
        style={{ y: glowLeftY }}
        className="pointer-events-none absolute -left-24 top-12 h-72 w-72 rounded-full bg-[#C89238]/12 blur-3xl"
      />
      <motion.div
        aria-hidden="true"
        style={{ y: glowRightY }}
        className="pointer-events-none absolute -right-24 bottom-8 h-80 w-80 rounded-full bg-[#FD6200]/10 blur-3xl"
      />

      {/* Top accent divider with animated laser sweep */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[2.5px] bg-gradient-to-r from-transparent via-[#FD6200]/50 to-transparent"
      />
      <motion.div
        aria-hidden="true"
        animate={{ x: ["-40%", "140%"] }}
        transition={{
          duration: 3.4,
          repeat: Infinity,
          repeatDelay: 2.2,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute top-0 left-0 h-[2.5px] w-1/3 bg-gradient-to-r from-transparent via-[#FD6200] to-transparent shadow-[0_0_14px_rgba(253,98,0,0.65)]"
      />

      <Container className="relative z-10">
        {/* Balanced 2-Column Header */}
        <div className="mb-12 grid grid-cols-1 items-end gap-8 lg:mb-14 lg:grid-cols-12 lg:gap-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <motion.div
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="mb-2 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#FD6200]"
            >
              <span className="font-mono text-sm font-black tracking-tight">
                {"//"}
              </span>
              <span>STEEL FROM LEADING MILLS</span>
            </motion.div>

            <h2 className="font-display text-3xl font-extrabold tracking-tight text-[#0C2340] sm:text-4xl lg:text-5xl">
              Our <span className="text-[#FD6200]">Resources</span>
            </h2>

            <p className="mt-3 max-w-lg text-sm leading-relaxed text-slate-600 sm:text-base">
              Materials from all leading Indian and international steel
              manufacturers, with applicable Mill Test Certificates and full heat
              traceability.
            </p>

            <Link
              href="/products/steel-makes"
              className="group mt-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#FD6200] transition-colors hover:text-[#E55500] sm:text-sm"
            >
              <span>All Material Sources</span>
              <ArrowRight
                size={15}
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </Link>
          </motion.div>

          {/* Right Column: Integrated Global Supply Card */}
          <motion.div
            initial={{ opacity: 0, x: 18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div className="relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white/95 p-6 shadow-[0_14px_34px_-20px_rgba(12,35,64,0.28)] backdrop-blur-sm sm:p-7">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-[#0A222D] via-[#FD6200] to-[#E5B45B]"
              />
              <div className="flex items-start gap-4">
                <div className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0A222D] text-[#FD6200] shadow-xs sm:flex">
                  <Globe2 size={20} strokeWidth={2.1} />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#FD6200]">
                    Integrated Supply Chain
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700 sm:text-[15px]">
                    With a strong domestic base in India, global partnerships,
                    and exports to countries across Asia, Europe, and the Middle
                    East, our integrated supply chain enables us to provide
                    reliable, on-time deliveries to industries everywhere.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {[
                      "Domestic Base · India",
                      "Asia · Europe · Middle East",
                      "On-Time Deliveries",
                    ].map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[11px] font-bold tracking-tight text-[#0F303F]"
                      >
                        <span className="mr-1.5 h-1.5 w-1.5 rounded-full bg-[#FD6200]" />
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Domestic Partners Grid */}
        <PartnerHeading title="Domestic Partners" />
        <div
          className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 sm:gap-4"
          aria-label="Domestic Steel Mill Partner Logos"
        >
          {steelMakes.map((mill, idx) => (
            <motion.div
              key={mill.name}
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.42,
                delay: idx * 0.035,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <MillLogoCard mill={mill} priority={idx < 6} />
            </motion.div>
          ))}

          {/* 12th Card: Symmetrical 6x2 Grid CTA */}
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: 0.42,
              delay: steelMakes.length * 0.035,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <Link
              href="/products/steel-makes"
              className="group flex h-full min-h-[116px] flex-col items-center justify-center rounded-xl border border-dashed border-[#FD6200]/55 bg-orange-50/60 p-4 text-center transition-all duration-200 hover:-translate-y-1 hover:border-[#FD6200] hover:bg-[#FD6200] hover:text-white hover:shadow-lg"
            >
              <span className="font-display text-xs font-extrabold uppercase tracking-wider text-[#0A222D] group-hover:text-white sm:text-sm">
                View All {totalMills} Mills
              </span>
              <span className="mt-1 inline-flex items-center gap-1 text-[11px] font-bold text-[#FD6200] group-hover:text-white">
                <span>Details &amp; MTC</span>
                <ArrowRight
                  size={12}
                  className="transition-transform group-hover:translate-x-0.5"
                />
              </span>
            </Link>
          </motion.div>
        </div>

        {/* Global Partners Grid */}
        <div className="mt-14 sm:mt-16">
          <PartnerHeading title="Global Partners" delay={0.05} />
          <div
            className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 sm:gap-4"
            aria-label="Global Steel Mill Partner Logos"
          >
            {globalPartners.map((mill, idx) => (
              <motion.div
                key={mill.name}
                initial={{ opacity: 0, y: 18, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.42,
                  delay: idx * 0.03,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <MillLogoCard mill={mill} />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 flex justify-center sm:mt-12"
        >
          <motion.div
            whileHover={{ scale: 1.03, y: -1 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
          >
            <Link
              href="/products/steel-makes"
              className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-full border border-[#FD6200]/45 bg-[#0A222D] px-6 py-3 text-xs font-extrabold uppercase tracking-[0.14em] text-white shadow-[0_12px_28px_-12px_rgba(10,34,45,0.55)] transition-colors duration-300 hover:border-[#FD6200] hover:bg-[#FD6200]"
            >
              <span>View All {totalMills} Mills</span>
              <span className="h-3.5 w-px bg-white/25" />
              <span className="font-semibold normal-case tracking-normal text-orange-300 transition-colors group-hover:text-white">
                Details &amp; MTC
              </span>
              <ArrowRight
                size={14}
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </Link>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}
