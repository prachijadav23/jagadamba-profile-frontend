"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FlaskConical,
  Info,
  Sparkles,
  Search,
  CheckCircle2,
  Atom,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";
import { grades, type Grade } from "@/data/grades";
import { cn } from "@/lib/utils";

const elementInfo: Record<
  string,
  { name: string; role: string; whyItMatters: string; color: string }
> = {
  All: {
    name: "All Elements",
    role: "Complete Chemical Spectrum",
    whyItMatters: "Ladle and heat analysis govern mechanical strength, weldability, and corrosion resistance.",
    color: "#FD6200",
  },
  c: {
    name: "Carbon (C)",
    role: "Hardness & Strength",
    whyItMatters: "The primary hardening element. Higher carbon increases tensile yield but requires careful preheating for welding.",
    color: "#EA580C",
  },
  mn: {
    name: "Manganese (Mn)",
    role: "Toughness & Ductility",
    whyItMatters: "Deoxidizes the steel melt, increases tensile strength and improves low-temperature impact toughness.",
    color: "#0284C7",
  },
  si: {
    name: "Silicon (Si)",
    role: "Deoxidation & Density",
    whyItMatters: "Crucial deoxidizing agent during steel refining; moderately enhances strength without lowering ductility.",
    color: "#16A34A",
  },
  p: {
    name: "Phosphorus (P)",
    role: "Purity & Cold Cracking Control",
    whyItMatters: "Maintained below 0.045% / 0.025% to prevent cold shortness, embrittlement, and weld cracking.",
    color: "#9333EA",
  },
  s: {
    name: "Sulfur (S)",
    role: "Inclusion & Grain Purity",
    whyItMatters: "Restricted to ultra-low levels (≤0.045% / 0.015%) to ensure high through-thickness ductility and lamellar tear resistance.",
    color: "#D97706",
  },
  ce: {
    name: "Carbon Equivalent (CE)",
    role: "Weldability Index",
    whyItMatters: "Calculated formula CE = C + Mn/6 + (Cr+Mo+V)/5 + (Ni+Cu)/15. Governs whether preheating is mandatory prior to welding.",
    color: "#DC2626",
  },
};

export function ChemicalCompositionExplorer() {
  const [selectedElement, setSelectedElement] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");

  const chemistryRows = useMemo(() => {
    return grades
      .filter((g) => g.chemistry)
      .filter((g) => {
        return (
          searchQuery === "" ||
          g.grade.toLowerCase().includes(searchQuery.toLowerCase()) ||
          g.standard.toLowerCase().includes(searchQuery.toLowerCase())
        );
      });
  }, [searchQuery]);

  const activeElementInfo = elementInfo[selectedElement] || elementInfo["All"];

  return (
    <div className="space-y-8">
      {/* 1. Metallurgical Element Guide Selector */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-100 pb-5">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-orange-50 text-[#FD6200]">
                <Atom size={16} strokeWidth={2.4} />
              </span>
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400">
                Metallurgical Breakdown
              </span>
            </div>
            <h3 className="font-display text-lg font-bold text-[#0F303F] mt-1">
              Select Element to Inspect Its Role in Steel Performance
            </h3>
          </div>

          {/* Element Pills */}
          <div className="flex flex-wrap items-center gap-1.5">
            {Object.keys(elementInfo).map((key) => {
              const info = elementInfo[key];
              const isSelected = selectedElement === key;
              return (
                <button
                  key={key}
                  onClick={() => setSelectedElement(key)}
                  className={cn(
                    "rounded-lg px-3 py-1.5 text-xs font-bold transition-all duration-150 flex items-center gap-1.5",
                    isSelected
                      ? "bg-[#0A222D] text-white shadow-sm ring-2 ring-[#FD6200]/30"
                      : "bg-slate-100/80 text-slate-600 hover:bg-slate-200"
                  )}
                >
                  <span>{key === "All" ? "All Elements" : key.toUpperCase()}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Element Insight Banner */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedElement}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.15 }}
            className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl bg-slate-50 p-4 border border-slate-200/80"
          >
            <div className="flex items-start gap-3">
              <div
                className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-white text-[11px] font-black"
                style={{ backgroundColor: activeElementInfo.color }}
              >
                {selectedElement === "All" ? "★" : selectedElement.toUpperCase()}
              </div>
              <div>
                <p className="text-xs font-bold text-[#0A222D]">
                  {activeElementInfo.name} &bull;{" "}
                  <span className="text-[#FD6200]">{activeElementInfo.role}</span>
                </p>
                <p className="mt-0.5 text-xs text-slate-600 leading-relaxed">
                  {activeElementInfo.whyItMatters}
                </p>
              </div>
            </div>

            {selectedElement !== "All" && (
              <span className="shrink-0 text-[11px] font-mono font-bold text-slate-500 bg-white px-2.5 py-1 rounded border border-slate-200">
                Column Highlighted Below
              </span>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* 2. Interactive Search & Count Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="relative w-full sm:max-w-xs">
          <Search size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter grades by name or standard…"
            className="w-full rounded-xl border border-slate-200 bg-white py-2 pl-9 pr-4 text-xs font-medium text-slate-800 placeholder:text-slate-400 focus:border-[#FD6200] focus:outline-none focus:ring-2 focus:ring-[#FD6200]/20"
          />
        </div>

        <p className="text-xs font-semibold text-slate-500">
          Showing <span className="text-[#0A222D] font-bold">{chemistryRows.length}</span> analyzed grades
        </p>
      </div>

      {/* 3. Animated Chemical Analysis Table */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] border-collapse text-left text-xs sm:text-sm">
            <thead>
              <tr className="bg-[#0A222D] text-white">
                <th className="px-5 py-4 font-display text-xs font-extrabold uppercase tracking-wider text-slate-200">
                  Grade
                </th>
                <th
                  className={cn(
                    "px-4 py-4 font-display text-xs font-extrabold uppercase tracking-wider transition-colors",
                    selectedElement === "c"
                      ? "bg-[#EA580C] text-white"
                      : "text-slate-200"
                  )}
                >
                  C Max
                </th>
                <th
                  className={cn(
                    "px-4 py-4 font-display text-xs font-extrabold uppercase tracking-wider transition-colors",
                    selectedElement === "mn"
                      ? "bg-[#0284C7] text-white"
                      : "text-slate-200"
                  )}
                >
                  Mn Max
                </th>
                <th
                  className={cn(
                    "px-4 py-4 font-display text-xs font-extrabold uppercase tracking-wider transition-colors",
                    selectedElement === "si"
                      ? "bg-[#16A34A] text-white"
                      : "text-slate-200"
                  )}
                >
                  Si Max
                </th>
                <th
                  className={cn(
                    "px-4 py-4 font-display text-xs font-extrabold uppercase tracking-wider transition-colors",
                    selectedElement === "p"
                      ? "bg-[#9333EA] text-white"
                      : "text-slate-200"
                  )}
                >
                  P Max
                </th>
                <th
                  className={cn(
                    "px-4 py-4 font-display text-xs font-extrabold uppercase tracking-wider transition-colors",
                    selectedElement === "s"
                      ? "bg-[#D97706] text-white"
                      : "text-slate-200"
                  )}
                >
                  S Max
                </th>
                <th
                  className={cn(
                    "px-4 py-4 font-display text-xs font-extrabold uppercase tracking-wider transition-colors",
                    selectedElement === "ce"
                      ? "bg-[#DC2626] text-white"
                      : "text-[#FD6200]"
                  )}
                >
                  CE Max
                </th>
                <th className="px-4 py-4 font-display text-xs font-extrabold uppercase tracking-wider text-slate-200 text-right">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <AnimatePresence>
                {chemistryRows.map((g, idx) => (
                  <motion.tr
                    key={g.grade}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.14, delay: idx * 0.015 }}
                    className="group transition-colors hover:bg-orange-50/40"
                  >
                    {/* Grade */}
                    <td className="px-5 py-3.5">
                      <span className="font-display font-bold text-[#0F303F] group-hover:text-[#FD6200] transition-colors">
                        {g.grade}
                      </span>
                      <span className="block text-[11px] font-medium text-slate-400">
                        {g.standard}
                      </span>
                    </td>

                    {/* C Max */}
                    <td
                      className={cn(
                        "px-4 py-3.5 font-mono text-xs font-semibold text-slate-700 transition-colors",
                        selectedElement === "c" && "bg-orange-50/70 font-bold text-orange-950"
                      )}
                    >
                      {g.chemistry!.c}
                    </td>

                    {/* Mn Max */}
                    <td
                      className={cn(
                        "px-4 py-3.5 font-mono text-xs font-semibold text-slate-700 transition-colors",
                        selectedElement === "mn" && "bg-sky-50/70 font-bold text-sky-950"
                      )}
                    >
                      {g.chemistry!.mn}
                    </td>

                    {/* Si Max */}
                    <td
                      className={cn(
                        "px-4 py-3.5 font-mono text-xs font-semibold text-slate-700 transition-colors",
                        selectedElement === "si" && "bg-emerald-50/70 font-bold text-emerald-950"
                      )}
                    >
                      {g.chemistry!.si}
                    </td>

                    {/* P Max */}
                    <td
                      className={cn(
                        "px-4 py-3.5 font-mono text-xs font-semibold text-slate-700 transition-colors",
                        selectedElement === "p" && "bg-purple-50/70 font-bold text-purple-950"
                      )}
                    >
                      {g.chemistry!.p}
                    </td>

                    {/* S Max */}
                    <td
                      className={cn(
                        "px-4 py-3.5 font-mono text-xs font-semibold text-slate-700 transition-colors",
                        selectedElement === "s" && "bg-amber-50/70 font-bold text-amber-950"
                      )}
                    >
                      {g.chemistry!.s}
                    </td>

                    {/* CE Max */}
                    <td
                      className={cn(
                        "px-4 py-3.5 font-mono text-xs font-semibold text-slate-700 transition-colors",
                        selectedElement === "ce" && "bg-red-50/70 font-bold text-red-950"
                      )}
                    >
                      {g.chemistry!.ce ?? "—"}
                    </td>

                    {/* Action */}
                    <td className="px-4 py-3.5 text-right">
                      <Link
                        href={`/quote?grade=${encodeURIComponent(g.grade)}`}
                        className="inline-flex items-center gap-1 rounded-md bg-slate-100 group-hover:bg-[#FD6200] group-hover:text-white px-2.5 py-1 text-[11px] font-bold text-slate-600 transition-all shadow-xs"
                      >
                        <span>Quote</span>
                        <ArrowRight size={11} />
                      </Link>
                    </td>
                  </motion.tr>
                ))}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

