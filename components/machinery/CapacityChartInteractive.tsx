"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Scissors,
  Zap,
  CircleDot,
  Flame,
  MoveVertical,
  Truck,
  FileCode2,
  Layers,
  ShieldCheck,
  Building2,
  CheckCircle2,
  ArrowRight,
  Maximize2,
  Filter,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import { capacityTable, valueAddedSupport } from "@/data/machinery";
import { cn } from "@/lib/utils";

const processIconMap: Record<string, React.ElementType> = {
  "CNC Profile Cutting": Scissors,
  "CNC Bed Size": Maximize2,
  "Profile Cutting Capacity": Layers,
  "Laser Cutting": Zap,
  "Laser Bed Size": Maximize2,
  "Laser Thickness Range": Layers,
  "CNC Drilling": CircleDot,
  "Drill Capacity": CircleDot,
  "Oxy / Pug Cutting": Flame,
  "EOT Cranes": MoveVertical,
  "Material Handling": Truck,
  "Input Support": FileCode2,
};

const categoryMap: Record<string, string> = {
  "CNC Profile Cutting": "Cutting",
  "CNC Bed Size": "Cutting",
  "Profile Cutting Capacity": "Cutting",
  "Laser Cutting": "Laser",
  "Laser Bed Size": "Laser",
  "Laser Thickness Range": "Laser",
  "CNC Drilling": "Drilling",
  "Drill Capacity": "Drilling",
  "Oxy / Pug Cutting": "Cutting",
  "EOT Cranes": "Handling",
  "Material Handling": "Handling",
  "Input Support": "CAD / Input",
};

const supportIcons = [
  FileCode2,
  Layers,
  ShieldCheck,
  CircleDot,
  Building2,
  Zap,
];

export function CapacityChartInteractive() {
  const [activeTab, setActiveTab] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");

  const categories = ["All", "Cutting", "Laser", "Drilling", "Handling", "CAD / Input"];

  const filteredRows = useMemo(() => {
    return capacityTable.filter((row) => {
      const category = categoryMap[row.process] || "Other";
      const matchesTab = activeTab === "All" || category === activeTab;
      const matchesSearch =
        searchQuery === "" ||
        row.process.toLowerCase().includes(searchQuery.toLowerCase()) ||
        row.capacity.toLowerCase().includes(searchQuery.toLowerCase()) ||
        row.remarks.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesTab && matchesSearch;
    });
  }, [activeTab, searchQuery]);

  return (
    <div className="space-y-10">
      {/* 1. Metric Overview Quick Bar with Interactive Hovering Effects */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-5">
        <motion.div
          whileHover={{ y: -6, scale: 1.02 }}
          transition={{ type: "spring", stiffness: 400, damping: 25 }}
          className="group relative overflow-hidden rounded-xl border border-slate-200 bg-white p-4 shadow-xs transition-all duration-300 hover:border-[#FD6200] hover:shadow-xl hover:shadow-orange-500/10 hover:bg-gradient-to-b hover:from-white hover:to-orange-50/40 cursor-default"
        >
          <div className="absolute top-0 left-0 right-0 h-1 bg-transparent transition-all duration-300 group-hover:bg-[#FD6200]" />
          <div className="pointer-events-none absolute -right-6 -bottom-6 w-16 h-16 rounded-full bg-[#FD6200]/0 transition-all duration-300 group-hover:bg-[#FD6200]/10 blur-xl" />
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 transition-colors group-hover:text-[#FD6200]">
            Bed Length
          </span>
          <p className="mt-1 font-display text-2xl font-black text-[#0A222D] transition-transform duration-300 group-hover:translate-x-1">
            12,000 <span className="text-xs font-semibold text-[#FD6200]">mm</span>
          </p>
          <p className="text-[11px] text-slate-500 transition-colors group-hover:text-slate-700">CNC &amp; Laser capacity</p>
        </motion.div>

        <motion.div
          whileHover={{ y: -6, scale: 1.02 }}
          transition={{ type: "spring", stiffness: 400, damping: 25 }}
          className="group relative overflow-hidden rounded-xl border border-slate-200 bg-white p-4 shadow-xs transition-all duration-300 hover:border-[#FD6200] hover:shadow-xl hover:shadow-orange-500/10 hover:bg-gradient-to-b hover:from-white hover:to-orange-50/40 cursor-default"
        >
          <div className="absolute top-0 left-0 right-0 h-1 bg-transparent transition-all duration-300 group-hover:bg-[#FD6200]" />
          <div className="pointer-events-none absolute -right-6 -bottom-6 w-16 h-16 rounded-full bg-[#FD6200]/0 transition-all duration-300 group-hover:bg-[#FD6200]/10 blur-xl" />
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 transition-colors group-hover:text-[#FD6200]">
            Profile Cutting
          </span>
          <p className="mt-1 font-display text-2xl font-black text-[#0A222D] transition-transform duration-300 group-hover:translate-x-1">
            Up to 350 <span className="text-xs font-semibold text-[#FD6200]">mm</span>
          </p>
          <p className="text-[11px] text-slate-500 transition-colors group-hover:text-slate-700">Heavy plate oxy-fuel</p>
        </motion.div>

        <motion.div
          whileHover={{ y: -6, scale: 1.02 }}
          transition={{ type: "spring", stiffness: 400, damping: 25 }}
          className="group relative overflow-hidden rounded-xl border border-slate-200 bg-white p-4 shadow-xs transition-all duration-300 hover:border-[#FD6200] hover:shadow-xl hover:shadow-orange-500/10 hover:bg-gradient-to-b hover:from-white hover:to-orange-50/40 cursor-default"
        >
          <div className="absolute top-0 left-0 right-0 h-1 bg-transparent transition-all duration-300 group-hover:bg-[#FD6200]" />
          <div className="pointer-events-none absolute -right-6 -bottom-6 w-16 h-16 rounded-full bg-[#FD6200]/0 transition-all duration-300 group-hover:bg-[#FD6200]/10 blur-xl" />
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 transition-colors group-hover:text-[#FD6200]">
            CNC Fleet
          </span>
          <p className="mt-1 font-display text-2xl font-black text-[#0A222D] transition-transform duration-300 group-hover:translate-x-1">
            8 <span className="text-xs font-semibold text-[#FD6200]">Nos.</span>
          </p>
          <p className="text-[11px] text-slate-500 transition-colors group-hover:text-slate-700">Continuous cutting</p>
        </motion.div>

        <motion.div
          whileHover={{ y: -6, scale: 1.02 }}
          transition={{ type: "spring", stiffness: 400, damping: 25 }}
          className="group relative overflow-hidden rounded-xl border border-slate-200 bg-white p-4 shadow-xs transition-all duration-300 hover:border-[#FD6200] hover:shadow-xl hover:shadow-orange-500/10 hover:bg-gradient-to-b hover:from-white hover:to-orange-50/40 cursor-default"
        >
          <div className="absolute top-0 left-0 right-0 h-1 bg-transparent transition-all duration-300 group-hover:bg-[#FD6200]" />
          <div className="pointer-events-none absolute -right-6 -bottom-6 w-16 h-16 rounded-full bg-[#FD6200]/0 transition-all duration-300 group-hover:bg-[#FD6200]/10 blur-xl" />
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 transition-colors group-hover:text-[#FD6200]">
            EOT Cranes
          </span>
          <p className="mt-1 font-display text-2xl font-black text-[#0A222D] transition-transform duration-300 group-hover:translate-x-1">
            5 &times; 20 <span className="text-xs font-semibold text-[#FD6200]">Ton</span>
          </p>
          <p className="text-[11px] text-slate-500 transition-colors group-hover:text-slate-700">Safe heavy lifting</p>
        </motion.div>

        <motion.div
          whileHover={{ y: -6, scale: 1.02 }}
          transition={{ type: "spring", stiffness: 400, damping: 25 }}
          className="hidden lg:block group relative overflow-hidden rounded-xl border border-slate-200 bg-white p-4 shadow-xs transition-all duration-300 hover:border-[#FD6200] hover:shadow-xl hover:shadow-orange-500/10 hover:bg-gradient-to-b hover:from-white hover:to-orange-50/40 cursor-default"
        >
          <div className="absolute top-0 left-0 right-0 h-1 bg-transparent transition-all duration-300 group-hover:bg-[#FD6200]" />
          <div className="pointer-events-none absolute -right-6 -bottom-6 w-16 h-16 rounded-full bg-[#FD6200]/0 transition-all duration-300 group-hover:bg-[#FD6200]/10 blur-xl" />
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 transition-colors group-hover:text-[#FD6200]">
            Drill Capacity
          </span>
          <p className="mt-1 font-display text-2xl font-black text-[#0A222D] transition-transform duration-300 group-hover:translate-x-1">
            60 <span className="text-xs font-semibold text-[#FD6200]">mm &Oslash;</span>
          </p>
          <p className="text-[11px] text-slate-500 transition-colors group-hover:text-slate-700">Radial drilling setup</p>
        </motion.div>
      </div>

      {/* 2. Interactive Category Filter Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-slate-200 pb-4">
        <div className="flex flex-wrap items-center gap-2">
          {categories.map((cat) => {
            const count =
              cat === "All"
                ? capacityTable.length
                : capacityTable.filter((r) => categoryMap[r.process] === cat).length;
            const isActive = activeTab === cat;

            return (
              <button
                key={cat}
                onClick={() => setActiveTab(cat)}
                className={cn(
                  "relative rounded-full px-3.5 py-1.5 text-xs font-bold transition-all duration-200",
                  isActive
                    ? "bg-[#0A222D] text-white shadow-sm"
                    : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
                )}
              >
                <span>{cat}</span>
                <span
                  className={cn(
                    "ml-1.5 text-[10px] px-1.5 py-0.2 rounded-full",
                    isActive ? "bg-[#FD6200] text-white" : "bg-slate-100 text-slate-500"
                  )}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="text-xs font-semibold text-slate-500">
          Showing <span className="text-[#0A222D] font-bold">{filteredRows.length}</span> capabilities
        </div>
      </div>

      {/* 3. Animated Capacity Table */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] border-collapse text-left text-sm">
            <thead>
              <tr className="bg-[#0A222D] text-white">
                <th className="px-5 py-4 font-display text-xs font-extrabold uppercase tracking-wider text-slate-200 w-1/3">
                  Process / Facility
                </th>
                <th className="px-5 py-4 font-display text-xs font-extrabold uppercase tracking-wider text-[#FD6200] w-1/3">
                  Capacity / Quantity
                </th>
                <th className="px-5 py-4 font-display text-xs font-extrabold uppercase tracking-wider text-slate-200 w-1/3">
                  Remarks &amp; Applications
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <AnimatePresence>
                {filteredRows.map((row, idx) => {
                  const Icon = processIconMap[row.process] || Sparkles;
                  return (
                    <motion.tr
                      key={row.process}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.15, delay: idx * 0.02 }}
                      className="group transition-colors hover:bg-orange-50/40"
                    >
                      {/* Process */}
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-[#0A222D] transition-colors group-hover:bg-[#FD6200] group-hover:text-white">
                            <Icon size={16} strokeWidth={2.2} />
                          </div>
                          <div>
                            <span className="font-display font-bold text-[#0F303F] group-hover:text-[#FD6200] transition-colors">
                              {row.process}
                            </span>
                            <span className="block text-[11px] font-medium text-slate-400">
                              {categoryMap[row.process] || "Industrial"}
                            </span>
                          </div>
                        </div>
                      </td>

                      {/* Capacity */}
                      <td className="px-5 py-4">
                        <span className="inline-flex items-center rounded-md bg-slate-100/80 px-2.5 py-1 font-mono text-xs font-bold text-[#0A222D] border border-slate-200 group-hover:bg-white group-hover:border-[#FD6200]/40 transition-colors">
                          {row.capacity}
                        </span>
                      </td>

                      {/* Remarks */}
                      <td className="px-5 py-4 text-xs text-slate-600 leading-relaxed">
                        <div className="flex items-center justify-between gap-3">
                          <span>{row.remarks}</span>
                          <Link
                            href="/quote"
                            className="opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center gap-1 text-[11px] font-bold text-[#FD6200] hover:underline shrink-0"
                          >
                            <span>Quote</span>
                            <ArrowRight size={11} />
                          </Link>
                        </div>
                      </td>
                    </motion.tr>
                  );
                })}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
      </div>

      {/* 4. Animated Value-Added Support Feature Cards */}
      <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-4 mb-6">
          <div>
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#FD6200]">
              {"//"} FULL SERVICE PROCESSING
            </span>
            <h3 className="font-display text-xl font-bold text-[#0F303F] mt-0.5">
              Value-Added Engineering Support
            </h3>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
            <CheckCircle2 size={13} /> Integrated Shop-Floor Support
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {valueAddedSupport.map((item, idx) => {
            const Icon = supportIcons[idx % supportIcons.length];
            return (
              <motion.div
                key={item}
                whileHover={{ y: -3, scale: 1.01 }}
                className="group relative flex items-start gap-3.5 rounded-xl border border-slate-200/90 bg-slate-50/50 p-4 transition-all duration-200 hover:border-[#FD6200]/50 hover:bg-white hover:shadow-md"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0A222D] text-[#FD6200] transition-colors group-hover:bg-[#FD6200] group-hover:text-white shadow-xs">
                  <Icon size={17} strokeWidth={2.2} />
                </div>
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-[#0F303F] group-hover:text-[#FD6200] transition-colors">
                    {item}
                  </h4>
                  <p className="mt-1 text-[11px] text-slate-500 leading-snug">
                    Standard protocol executed on every customer order.
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

