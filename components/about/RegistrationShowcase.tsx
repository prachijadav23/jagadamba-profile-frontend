"use client";

import { motion } from "framer-motion";
import { BadgeCheck, Receipt, ShieldCheck } from "lucide-react";
import { company } from "@/data/company";

const cards = [
  {
    icon: ShieldCheck,
    kicker: "Quality system",
    label: "ISO 9001:2015",
    value: "25RN03AQ",
    detail: `Valid until ${company.registrations.isoValidUntil}`,
  },
  {
    icon: BadgeCheck,
    kicker: "MSME / Udyam",
    label: "Udyam registration",
    value: company.registrations.udyam,
    detail: `Registered ${company.registrations.udyamRegisteredOn}`,
  },
  {
    icon: Receipt,
    kicker: "GST registered",
    label: "GSTIN",
    value: company.registrations.gst,
    detail: `PAN ${company.registrations.pan} · Gujarat`,
  },
] as const;

export function RegistrationShowcase({ note = company.registeredAsNote }: { note?: string }) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-[#143B4E] bg-[#0A222D] px-5 py-8 shadow-xl sm:px-8 sm:py-10">
      <div className="pointer-events-none absolute inset-0 bg-technical-grid opacity-40" />
      <div className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-[#FD6200]/20 blur-3xl" />
      <motion.div
        className="absolute inset-x-0 top-0 h-1 origin-left bg-gradient-to-r from-[#FD6200] via-white/70 to-[#FD6200]"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      />

      <div className="relative">
        <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#FD6200]">
          {"//"} Statutory registrations
        </p>
        <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
          Certified numbers, on record
        </h2>
      </div>

      <div className="relative mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
        {cards.map((card, index) => {
          const Icon = card.icon;
          return (
            <motion.article
              key={card.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.55, delay: 0.12 + index * 0.12, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -6 }}
              className="group rounded-xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-sm transition-colors hover:border-[#FD6200]/70 hover:bg-white/[0.07]"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-lg bg-[#FD6200]/15 text-[#FD6200] transition-colors group-hover:bg-[#FD6200] group-hover:text-white">
                  <Icon size={18} strokeWidth={2.2} />
                </span>
                <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Active
                </span>
              </div>
              <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.14em] text-[#FD6200]">
                {card.kicker}
              </p>
              <p className="mt-1 text-sm font-semibold text-slate-300">{card.label}</p>
              <p className="mt-3 break-all font-display text-lg font-extrabold leading-snug tracking-tight text-white sm:text-xl">
                {card.value}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">{card.detail}</p>
            </motion.article>
          );
        })}
      </div>

      <p className="relative mt-6 max-w-3xl text-sm leading-relaxed text-slate-300">
        {note}
      </p>
    </div>
  );
}
