"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X, ArrowRight, Check, Copy, Layers, Sparkles, Filter } from "lucide-react";
import Link from "next/link";
import { grades, gradeGroups, type GradeGroup } from "@/data/grades";
import { cn } from "@/lib/utils";

const groupColors: Record<GradeGroup, { bg: string; text: string; border: string; accent: string }> = {
  "Structural & Carbon Steel": {
    bg: "bg-orange-50",
    text: "text-orange-700",
    border: "border-orange-200",
    accent: "#FD6200",
  },
  "Pressure Vessel Plates": {
    bg: "bg-sky-50",
    text: "text-sky-700",
    border: "border-sky-200",
    accent: "#0284C7",
  },
  "Carbon / Alloy Steel": {
    bg: "bg-amber-50",
    text: "text-amber-800",
    border: "border-amber-200",
    accent: "#D97706",
  },
  "Wear Resistant / High Strength": {
    bg: "bg-purple-50",
    text: "text-purple-700",
    border: "border-purple-200",
    accent: "#9333EA",
  },
};

export function GradesExplorer() {
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState<GradeGroup | "All">("All");
  const [copiedGrade, setCopiedGrade] = useState<string | null>(null);

  const filtered = useMemo(() => {
    return grades.filter((g) => {
      const matchesGroup = group === "All" || g.group === group;
      const matchesQuery =
        query.trim() === "" ||
        g.grade.toLowerCase().includes(query.toLowerCase()) ||
        g.standard.toLowerCase().includes(query.toLowerCase()) ||
        g.group.toLowerCase().includes(query.toLowerCase());
      return matchesGroup && matchesQuery;
    });
  }, [query, group]);

  const handleCopy = (gradeName: string) => {
    if (navigator?.clipboard) {
      navigator.clipboard.writeText(gradeName);
      setCopiedGrade(gradeName);
      setTimeout(() => setCopiedGrade(null), 1800);
    }
  };

  return (
    <div className="space-y-6">
      {/* 1. Interactive Search & Filter Controls */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        {/* Search Input */}
        <div className="relative w-full lg:max-w-xs">
          <Search size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search grade or standard (e.g. S355, IS 2062, SA516)…"
            className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-9 text-xs sm:text-sm font-medium text-[#0A222D] placeholder:text-slate-400 shadow-xs focus:border-[#FD6200] focus:outline-none focus:ring-2 focus:ring-[#FD6200]/20"
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
              aria-label="Clear search"
            >
              <X size={14} />
            </button>
          )}
        </div>

        {/* Animated Filter Pills */}
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          {(["All", ...gradeGroups] as const).map((g) => {
            const count = g === "All" ? grades.length : grades.filter((x) => x.group === g).length;
            const isSelected = group === g;

            return (
              <button
                key={g}
                onClick={() => setGroup(g)}
                className={cn(
                  "relative rounded-full px-3.5 py-1.5 text-xs font-bold transition-all duration-200",
                  isSelected
                    ? "bg-[#0A222D] text-white shadow-sm ring-2 ring-[#FD6200]/30"
                    : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
                )}
              >
                <span>{g}</span>
                <span
                  className={cn(
                    "ml-1.5 text-[10px] px-1.5 py-0.2 rounded-full font-bold",
                    isSelected ? "bg-[#FD6200] text-white" : "bg-slate-100 text-slate-500"
                  )}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Match Count and Active Filter Indicator */}
      <div className="flex items-center justify-between text-xs text-slate-500 px-1">
        <span>
          Showing <strong className="text-[#0A222D] font-bold">{filtered.length}</strong> steel grades in stock
        </span>
        {group !== "All" && (
          <button
            onClick={() => {
              setGroup("All");
              setQuery("");
            }}
            className="text-[11px] font-bold text-[#FD6200] hover:underline"
          >
            Reset Filters
          </button>
        )}
      </div>

      {/* 3. Animated Grades Table */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[880px] border-collapse text-left text-xs sm:text-sm">
            <thead>
              <tr className="bg-[#0A222D] text-white">
                <th className="px-5 py-4 font-display text-xs font-extrabold uppercase tracking-wider text-slate-200 w-1/4">
                  Grade &amp; Standard
                </th>
                <th className="px-4 py-4 font-display text-xs font-extrabold uppercase tracking-wider text-slate-200">
                  Yield Strength
                </th>
                <th className="px-4 py-4 font-display text-xs font-extrabold uppercase tracking-wider text-slate-200">
                  Tensile Strength
                </th>
                <th className="px-4 py-4 font-display text-xs font-extrabold uppercase tracking-wider text-slate-200">
                  Elongation
                </th>
                <th className="px-4 py-4 font-display text-xs font-extrabold uppercase tracking-wider text-slate-200">
                  Impact / Condition
                </th>
                <th className="px-4 py-4 font-display text-xs font-extrabold uppercase tracking-wider text-[#FD6200] text-right">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <AnimatePresence>
                {filtered.map((g, i) => {
                  const style = groupColors[g.group] || groupColors["Structural & Carbon Steel"];
                  const isCopied = copiedGrade === g.grade;

                  return (
                    <motion.tr
                      key={g.grade}
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.15, delay: i * 0.015 }}
                      className="group transition-colors hover:bg-orange-50/40 relative"
                    >
                      {/* Grade & Group Badge */}
                      <td className="px-5 py-3.5">
                        <div className="flex items-start gap-2.5">
                          <div
                            className="mt-1 h-2.5 w-1 rounded-full shrink-0"
                            style={{ backgroundColor: style.accent }}
                          />
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-display font-extrabold text-[#0F303F] group-hover:text-[#FD6200] transition-colors">
                                {g.grade}
                              </span>
                              <button
                                onClick={() => handleCopy(g.grade)}
                                title="Copy grade name"
                                className="opacity-0 group-hover:opacity-100 transition-opacity p-0.5 rounded text-slate-400 hover:text-[#0A222D]"
                              >
                                {isCopied ? (
                                  <Check size={12} className="text-emerald-600" />
                                ) : (
                                  <Copy size={12} />
                                )}
                              </button>
                            </div>
                            <span className="block text-[11px] font-semibold text-slate-500">
                              {g.standard}
                            </span>
                            <span
                              className={cn(
                                "inline-block mt-1 text-[10px] font-bold px-2 py-0.2 rounded-full border",
                                style.bg,
                                style.text,
                                style.border
                              )}
                            >
                              {g.group}
                            </span>
                          </div>
                        </div>
                      </td>

                      {/* Yield Strength */}
                      <td className="px-4 py-3.5 font-mono text-xs font-semibold text-slate-700">
                        {g.yield}
                      </td>

                      {/* Tensile Strength */}
                      <td className="px-4 py-3.5 font-mono text-xs font-semibold text-slate-700">
                        {g.tensile}
                      </td>

                      {/* Elongation */}
                      <td className="px-4 py-3.5 font-mono text-xs font-semibold text-slate-700">
                        {g.elongation}
                      </td>

                      {/* Impact / Condition */}
                      <td className="px-4 py-3.5 text-xs text-slate-600 leading-snug">
                        {g.impact}
                      </td>

                      {/* Quick Action Button */}
                      <td className="px-4 py-3.5 text-right">
                        <Link
                          href={`/quote?grade=${encodeURIComponent(g.grade)}`}
                          className="inline-flex items-center gap-1 rounded-lg bg-[#0A222D] group-hover:bg-[#FD6200] text-white px-2.5 py-1.5 text-xs font-bold transition-all shadow-xs active:scale-95 shrink-0"
                        >
                          <span>Quote</span>
                          <ArrowRight size={11} strokeWidth={2.4} />
                        </Link>
                      </td>
                    </motion.tr>
                  );
                })}
              </AnimatePresence>

              {filtered.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-5 py-12 text-center">
                    <p className="font-display text-base font-bold text-slate-700">
                      No steel grades match &quot;{query}&quot;
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      Try searching with common terms like &quot;IS 2062&quot;, &quot;S355&quot;, &quot;SA516&quot;, or &quot;C45&quot;.
                    </p>
                    <button
                      onClick={() => {
                        setQuery("");
                        setGroup("All");
                      }}
                      className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-[#0A222D] px-4 py-2 text-xs font-bold text-white hover:bg-[#FD6200] transition-colors"
                    >
                      Reset Search
                    </button>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
