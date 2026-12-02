"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  ClipboardCheck,
  Clock,
  Cog,
  Layers,
  MapPin,
  MoveVertical,
  Package,
  PackageCheck,
  Phone,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { dispatchFlow, dispatchStrength, transportContacts } from "@/data/quality";

const ease = [0.16, 1, 0.3, 1] as const;

const strengthIcons = [MoveVertical, Package, Truck, MapPin, ShieldCheck, Clock];
const flowIcons = [Layers, Cog, ClipboardCheck, ShieldCheck, MoveVertical, Truck, PackageCheck];

const highlights = [
  "5 Nos. 20 Ton EOT cranes",
  "Local and outstation",
  "Regular and urgent dispatch",
];

function formatPhone(raw: string) {
  const digits = raw.replace(/\D/g, "");
  if (digits.length !== 10) return raw;
  return `+91 ${digits.slice(0, 5)} ${digits.slice(5)}`;
}

export function DispatchHighlights() {
  const reduce = useReducedMotion();

  return (
    <ul className="flex flex-wrap gap-2">
      {highlights.map((item, index) => (
        <motion.li
          key={item}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: reduce ? 0 : 0.25 + index * 0.08, ease }}
          className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-white"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#FD6200]" />
          {item}
        </motion.li>
      ))}
    </ul>
  );
}

export function TransportExperience() {
  const reduce = useReducedMotion();

  return (
    <>
      <section className="relative overflow-hidden py-16 sm:py-24">
        <div className="pointer-events-none absolute -left-24 top-10 h-64 w-64 rounded-full bg-[#FD6200]/10 blur-3xl" />
        <Container>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-14">
            <div>
              <SectionHeading kicker="Dispatch Strength" title="What keeps material moving" />
              <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {dispatchStrength.map((item, index) => {
                  const Icon = strengthIcons[index] ?? Truck;
                  return (
                    <motion.div
                      key={item}
                      initial={{ opacity: 0, y: 18 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{ duration: 0.5, delay: reduce ? 0 : index * 0.07, ease }}
                      whileHover={reduce ? undefined : { y: -4 }}
                      className="group flex h-full items-start gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition-colors hover:border-[#FD6200]/60 hover:shadow-md"
                    >
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-orange-50 text-[#FD6200] transition-colors group-hover:bg-[#FD6200] group-hover:text-white">
                        <Icon size={16} strokeWidth={2.2} />
                      </span>
                      <span className="text-sm font-medium leading-snug text-[#243B53]">{item}</span>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            <motion.figure
              initial={{ opacity: 0, x: reduce ? 0 : 28 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.7, ease }}
              className="relative"
            >
              <div className="pointer-events-none absolute -inset-3 -z-10 rounded-[1.6rem] bg-gradient-to-br from-[#FD6200]/25 via-transparent to-[#0A222D]/20 blur-sm" />
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-xl">
                <div className="relative aspect-[16/11] overflow-hidden">
                  <motion.div
                    className="absolute inset-0"
                    animate={reduce ? undefined : { scale: [1, 1.07] }}
                    transition={{ duration: 16, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
                  >
                    <Image
                      src="/images/transport-dispatch.jpg"
                      alt="Steel plates being loaded onto a flatbed trailer at sunset"
                      fill
                      sizes="(max-width: 1024px) 100vw, 560px"
                      className="object-cover object-center"
                      priority
                    />
                  </motion.div>
                  <motion.div
                    aria-hidden
                    className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                    animate={reduce ? undefined : { x: ["-140%", "420%"] }}
                    transition={{ duration: 2.8, repeat: Infinity, repeatDelay: 4.5, ease: "easeInOut" }}
                  />
                  <div className="absolute left-3 top-3 inline-flex items-center gap-2 rounded-full bg-[#0A222D]/85 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-white backdrop-blur-sm">
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FD6200] opacity-75" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-[#FD6200]" />
                    </span>
                    Dispatch yard
                  </div>
                </div>
                <figcaption className="flex items-center justify-between gap-3 border-t border-slate-200 bg-white px-4 py-3">
                  <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0A222D]">
                    <Truck size={14} className="text-[#FD6200]" />
                    Flatbed loading for dispatch
                  </span>
                  <span className="hidden text-[11px] font-medium text-slate-500 sm:inline">Vadodara yard</span>
                </figcaption>
              </div>
            </motion.figure>
          </div>
        </Container>
      </section>

      <section className="relative overflow-hidden border-y border-[#E7E4DC] bg-[#F4F3EE] py-16 sm:py-24">
        <Container>
          <SectionHeading kicker="Dispatch Flow" title="From supply to delivery" />

          <div className="relative mt-12 hidden lg:block">
            <div className="absolute left-6 right-6 top-4 h-[2px] bg-[#E7E4DC]" />
            <motion.div
              className="absolute left-6 right-6 top-4 h-[2px] origin-left bg-gradient-to-r from-[#FD6200] to-[#FD6200]/30"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 1.3, ease }}
            />
            {!reduce && (
              <motion.div
                aria-hidden
                className="absolute top-0 z-10"
                initial={{ left: "1.25rem" }}
                animate={{ left: ["1.25rem", "calc(100% - 2.75rem)"] }}
                transition={{ duration: 7, repeat: Infinity, ease: "linear", repeatDelay: 0.8 }}
              >
                <span className="grid h-8 w-8 place-items-center rounded-full bg-white text-[#FD6200] shadow-md ring-2 ring-[#FD6200]">
                  <Truck size={15} />
                </span>
              </motion.div>
            )}
            <ol className="relative grid grid-cols-7 gap-3 pt-14">
              {dispatchFlow.map((step, index) => {
                const Icon = flowIcons[index] ?? Truck;
                return (
                  <motion.li
                    key={step}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.45, delay: reduce ? 0 : 0.15 + index * 0.08, ease }}
                    whileHover={reduce ? undefined : { y: -5 }}
                    className="rounded-xl border border-[#E7E4DC] bg-white px-2 py-4 text-center shadow-sm"
                  >
                    <span className="mx-auto grid h-9 w-9 place-items-center rounded-full bg-[#0A222D] text-white">
                      <Icon size={15} />
                    </span>
                    <p className="mt-1 font-mono text-[10px] font-bold text-[#FD6200]">0{index + 1}</p>
                    <p className="mt-1 text-sm font-semibold leading-snug text-[#0A222D]">{step}</p>
                  </motion.li>
                );
              })}
            </ol>
          </div>

          <ol className="relative mt-8 space-y-3 lg:hidden">
            <motion.div
              aria-hidden
              className="absolute bottom-4 left-[1.35rem] top-4 w-[2px] origin-top bg-[#FD6200]"
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 1.1, ease }}
            />
            {dispatchFlow.map((step, index) => {
              const Icon = flowIcons[index] ?? Truck;
              return (
                <motion.li
                  key={step}
                  initial={{ opacity: 0, x: reduce ? 0 : 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.6 }}
                  transition={{ duration: 0.4, delay: reduce ? 0 : index * 0.05, ease }}
                  className="relative flex items-center gap-3 rounded-xl border border-[#E7E4DC] bg-white py-3 pl-3 pr-4 shadow-sm"
                >
                  <span className="relative z-10 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#0A222D] text-white">
                    <Icon size={14} />
                  </span>
                  <span className="font-mono text-[11px] font-bold text-[#FD6200]">0{index + 1}</span>
                  <span className="text-sm font-semibold text-[#0A222D]">{step}</span>
                </motion.li>
              );
            })}
          </ol>
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease }}
            className="relative overflow-hidden rounded-2xl border border-[#143B4E] bg-[#0A222D] px-5 py-8 shadow-xl sm:px-8 sm:py-10"
          >
            <div className="pointer-events-none absolute inset-0 bg-technical-grid opacity-40" />
            <div className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-[#FD6200]/20 blur-3xl" />
            <motion.div
              className="absolute inset-x-0 top-0 h-1 origin-left bg-gradient-to-r from-[#FD6200] via-white/70 to-[#FD6200]"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.9, ease }}
            />

            <div className="relative grid grid-cols-1 gap-8 lg:grid-cols-[1fr_1.4fr] lg:items-start">
              <div>
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#FD6200]">
                  {"//"} Transport desk
                </p>
                <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                  Transport contacts
                </h2>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-300">
                  For vehicle arrangement, loading schedules or urgent dispatch support, reach out
                  directly. Accounts and inquiry lines are staffed separately for a faster response.
                </p>
                <div className="mt-6">
                  <Button href="/contact" variant="outline-light" className="w-fit">
                    Contact Transport Team
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {transportContacts.map((contact, index) => {
                  const numbers = contact.value.split("/").map((part) => part.trim());
                  return (
                    <motion.div
                      key={contact.label}
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{ duration: 0.45, delay: reduce ? 0 : 0.08 + index * 0.06, ease }}
                      whileHover={reduce ? undefined : { y: -4 }}
                      className="rounded-xl border border-white/10 bg-white/[0.04] p-4 transition-colors hover:border-[#FD6200]/70 hover:bg-white/[0.07]"
                    >
                      <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                        {contact.label}
                      </p>
                      <div className="mt-2 flex flex-col gap-1">
                        {numbers.map((number) => {
                          const digits = number.replace(/\D/g, "");
                          const href = digits.length === 10 ? `tel:+91${digits}` : undefined;
                          const label = formatPhone(number);
                          return href ? (
                            <a
                              key={number}
                              href={href}
                              className="inline-flex items-center gap-2 text-sm font-bold text-white hover:text-[#FD6200]"
                            >
                              <Phone size={13} className="text-[#FD6200]" />
                              {label}
                            </a>
                          ) : (
                            <span key={number} className="text-sm font-bold text-white">
                              {label}
                            </span>
                          );
                        })}
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </Container>
      </section>
    </>
  );
}
