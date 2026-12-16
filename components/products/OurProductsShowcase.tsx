"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  X,
  ArrowUpRight,
  ChevronDown,
  Layers,
  ShieldCheck,
  Table2,
  MousePointerClick,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import {
  ourProductsData,
  PRODUCT_FAMILY_TABS,
  type OurProductItem,
  type ProductFamily,
  type ProductSpecTable,
} from "@/data/our-products";

function SpecDataTable({
  table,
  searchQuery,
}: {
  table: ProductSpecTable;
  searchQuery: string;
}) {
  const q = searchQuery.trim().toLowerCase();
  const [pinnedRow, setPinnedRow] = useState<number | null>(null);

  return (
    <div className="rounded-xl border border-[#DCE5EB] bg-white shadow-xs overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 bg-[#F6F9FB] border-b border-[#DCE5EB]">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#FD6200]" />
          <h4 className="text-xs sm:text-sm font-bold tracking-wide text-[#0A222D]">
            {table.title}
          </h4>
        </div>
        <span className="hidden sm:inline-flex items-center gap-1.5 text-[11px] font-medium text-[#5B727F]">
          <MousePointerClick className="w-3.5 h-3.5 text-[#FD6200]" />
          Click any row to pin-highlight
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs sm:text-[13px]">
          <thead>
            {table.groupHeaders && table.groupHeaders.length > 0 && (
              <tr className="bg-[#0A222D] text-white">
                {table.groupHeaders.map((gh, idx) => (
                  <th
                    key={idx}
                    colSpan={gh.colSpan ?? 1}
                    rowSpan={gh.rowSpan ?? 1}
                    className={`px-3 py-2 font-bold border-r border-white/15 last:border-r-0 tracking-wide text-[11px] sm:text-xs ${
                      idx === 0 && (gh.colSpan ?? 1) === 1
                        ? "sticky left-0 z-20 bg-[#0A222D] text-left"
                        : "text-center"
                    }`}
                  >
                    {gh.label}
                  </th>
                ))}
              </tr>
            )}
            <tr className="bg-[#123647] text-white border-t border-white/10">
              {table.columns.map((col, idx) => (
                <th
                  key={idx}
                  className={`px-3 py-2.5 font-semibold whitespace-nowrap border-r border-white/10 last:border-r-0 ${
                    idx === 0
                      ? "sticky left-0 z-20 bg-[#123647] text-left shadow-[2px_0_6px_-2px_rgba(0,0,0,0.25)]"
                      : "text-center"
                  }`}
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5ECF0]">
            {table.rows.map((row, rIdx) => {
              if (row.sectionHeader) {
                return (
                  <tr
                    key={`sec-${rIdx}`}
                    className="bg-[#EBF2F6] text-[#0A222D] font-bold"
                  >
                    <td
                      colSpan={table.columns.length}
                      className="px-3 py-2 text-xs uppercase tracking-wider border-l-4 border-[#FD6200]"
                    >
                      {row.sectionHeader}
                    </td>
                  </tr>
                );
              }

              const isMatch =
                q.length > 1 &&
                row.cells.some((c) => c.toLowerCase().includes(q));
              const isPinned = pinnedRow === rIdx;

              return (
                <motion.tr
                  key={rIdx}
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.2,
                    delay: Math.min(rIdx * 0.025, 0.25),
                  }}
                  onClick={() => setPinnedRow(isPinned ? null : rIdx)}
                  className={`cursor-pointer transition-colors ${
                    isPinned
                      ? "bg-[#FFEFE4] font-semibold"
                      : isMatch
                        ? "bg-[#FFF5EC] font-semibold"
                        : "odd:bg-white even:bg-[#FAFBFD] hover:bg-[#FFF8F3]"
                  }`}
                >
                  {row.cells.map((cell, cIdx) => (
                    <td
                      key={cIdx}
                      className={`px-3 py-2.5 border-r border-[#EEF3F6] last:border-r-0 whitespace-nowrap ${
                        cIdx === 0
                          ? `sticky left-0 z-10 font-bold text-[#0A222D] text-left shadow-[2px_0_6px_-4px_rgba(10,34,45,0.22)] ${
                              isPinned
                                ? "bg-[#FFEFE4] border-l-4 border-l-[#FD6200]"
                                : isMatch
                                  ? "bg-[#FFF5EC] border-l-4 border-l-[#FD6200]"
                                  : rIdx % 2 === 0
                                    ? "bg-white"
                                    : "bg-[#FAFBFD]"
                            }`
                          : "text-[#354E5C] text-center"
                      }`}
                    >
                      {cell}
                    </td>
                  ))}
                </motion.tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function ProductShowcaseCard({
  product,
  index,
  searchQuery,
  isExpanded,
  onToggleExpand,
}: {
  product: OurProductItem;
  index: number;
  searchQuery: string;
  isExpanded: boolean;
  onToggleExpand: () => void;
}) {
  const totalDataRows = product.tables.reduce(
    (sum, t) => sum + t.rows.filter((r) => !r.sectionHeader).length,
    0
  );

  return (
    <motion.article
      id={product.slug}
      layout="position"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{
        duration: 0.42,
        delay: Math.min(index * 0.03, 0.15),
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`scroll-mt-48 rounded-2xl border bg-white transition-all duration-300 overflow-hidden group ${
        isExpanded
          ? "border-[#FD6200]/45 shadow-[0_18px_46px_-18px_rgba(10,34,45,0.25)]"
          : "border-[#DCE5EB] shadow-[0_8px_24px_-16px_rgba(10,34,45,0.16)] hover:border-[#0A222D]/30 hover:shadow-[0_16px_38px_-16px_rgba(10,34,45,0.22)]"
      }`}
    >
      {/* Top Clean Split Header */}
      <div className="grid md:grid-cols-12 bg-white">
        {/* Left Info Column */}
        <div className="md:col-span-7 p-6 sm:p-7 flex flex-col justify-between">
          <div>
            {/* Clean Single Eyebrow */}
            <div className="flex items-center justify-between gap-3 mb-2.5">
              <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#FD6200]">
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-[#0A222D] text-[11px] font-black text-white">
                  {product.number}
                </span>
                <span>{product.familyLabel}</span>
              </span>

              <span className="text-[11px] font-semibold text-[#5B727F] bg-[#F2F6F9] px-2.5 py-0.5 rounded-full">
                {totalDataRows} Spec Entries
              </span>
            </div>

            {/* Product Title with Animated Underline Accent */}
            <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#0A222D]">
              {product.name}
            </h2>
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: 52 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: 0.1 }}
              className="h-1 rounded-full bg-gradient-to-r from-[#FD6200] to-[#F59E0B] mt-2 mb-3.5"
            />

            {/* Single Concise Description */}
            <p className="text-sm text-[#4A6270] leading-relaxed">
              {product.description}
            </p>

            {/* Clean Structured Grades Matrix */}
            <div className="mt-5 rounded-xl bg-[#F8FAFC] border border-[#E5ECF0] p-3.5 sm:p-4">
              <span className="block text-[10px] font-extrabold uppercase tracking-widest text-[#687F8C] mb-2">
                Available Standards &amp; Grades
              </span>
              <div className="grid sm:grid-cols-2 gap-x-4 gap-y-2">
                {product.gradeGroups.map((gg, i) => (
                  <div
                    key={i}
                    className={`flex flex-col ${
                      product.gradeGroups.length === 1 ? "sm:col-span-2" : ""
                    }`}
                  >
                    <span className="text-[11px] font-extrabold text-[#FD6200] uppercase tracking-wide">
                      {gg.standard}
                    </span>
                    <span className="text-xs sm:text-[13px] font-bold text-[#0A222D] leading-snug">
                      {gg.grades}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Action Row */}
          <div className="mt-5 pt-4 border-t border-[#EBF0F4] flex flex-wrap items-center justify-between gap-3">
            <motion.button
              type="button"
              whileTap={{ scale: 0.98 }}
              onClick={onToggleExpand}
              className={`inline-flex items-center gap-2 text-xs sm:text-sm font-bold px-3.5 py-2 rounded-lg transition-colors ${
                isExpanded
                  ? "bg-[#0A222D] text-white hover:bg-[#133849]"
                  : "bg-[#FFF3EB] text-[#C84A00] hover:bg-[#FD6200] hover:text-white"
              }`}
            >
              <Table2 className="w-4 h-4" />
              <span>
                {isExpanded
                  ? "Hide Specifications Table"
                  : `View Specifications (${totalDataRows} rows)`}
              </span>
              <motion.span
                animate={{ rotate: isExpanded ? 180 : 0 }}
                transition={{ duration: 0.25 }}
              >
                <ChevronDown className="w-4 h-4" />
              </motion.span>
            </motion.button>

            <Link
              href={`/quote?product=${encodeURIComponent(product.name)}`}
              className="group/btn inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#FD6200] hover:bg-[#E05600] text-white text-xs sm:text-sm font-bold shadow-xs transition-all hover:shadow-md hover:-translate-y-0.5"
            >
              <span>Request Quote</span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
            </Link>
          </div>
        </div>

        {/* Right Clean Image Column with Metallic Sheen Hover Effect */}
        <div className="md:col-span-5 relative min-h-[220px] sm:min-h-[260px] md:min-h-full overflow-hidden bg-[#0A222D]">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 100vw, 40vw"
            priority={index < 2}
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          {/* Subtle Diagonal Brochure Accent Strip */}
          <div className="pointer-events-none hidden md:block absolute inset-y-0 left-0 w-2 bg-gradient-to-b from-[#D99D38] via-[#FD6200] to-[#0A222D]" />
          {/* Smooth Metallic Light Sheen Sweep on Hover */}
          <div className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out bg-gradient-to-r from-transparent via-white/20 to-transparent" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A222D]/55 via-transparent to-transparent" />
          <div className="pointer-events-none absolute bottom-3 right-3">
            <span className="inline-block text-[11px] font-extrabold tracking-wider bg-[#0A222D]/85 backdrop-blur-sm text-white px-2.5 py-1 rounded-md border border-white/15">
              {product.shortName}
            </span>
          </div>
        </div>
      </div>

      {/* Animated Technical Specifications Drawer */}
      <AnimatePresence initial={false}>
        {isExpanded && (
          <motion.div
            key="specs-panel"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-[#E3EBF0]"
          >
            <div className="p-4 sm:p-6 bg-[#F6F9FC] space-y-4">
              {product.tables.map((table, tIdx) => (
                <SpecDataTable
                  key={tIdx}
                  table={table}
                  searchQuery={searchQuery}
                />
              ))}

              {product.footnote && (
                <p className="text-xs text-[#546B78] leading-relaxed bg-white border border-[#E3EBF0] rounded-lg px-4 py-2.5 flex items-start gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#FD6200] shrink-0 mt-0.5" />
                  <span>{product.footnote}</span>
                </p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.article>
  );
}

export function OurProductsShowcase() {
  const [selectedFamily, setSelectedFamily] = useState<"all" | ProductFamily>(
    "all"
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    "hot-rolled-coils": true,
  });
  const [activeProductId, setActiveProductId] =
    useState<string>("hot-rolled-coils");

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ourProductsData.filter((p) => {
      if (selectedFamily !== "all" && p.family !== selectedFamily) {
        return false;
      }
      if (!q) return true;
      const inMeta =
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.gradeGroups.some(
          (g) =>
            g.standard.toLowerCase().includes(q) ||
            g.grades.toLowerCase().includes(q)
        );
      if (inMeta) return true;
      return p.tables.some(
        (t) =>
          t.title.toLowerCase().includes(q) ||
          t.rows.some(
            (r) =>
              (r.sectionHeader && r.sectionHeader.toLowerCase().includes(q)) ||
              r.cells.some((c) => c.toLowerCase().includes(q))
          )
      );
    });
  }, [selectedFamily, searchQuery]);

  // Scroll-spy for the desktop quick directory
  useEffect(() => {
    if (filteredProducts.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) {
          const slug = visible[0].target.id;
          const match = filteredProducts.find((p) => p.slug === slug);
          if (match) setActiveProductId(match.id);
        }
      },
      { rootMargin: "-180px 0px -55% 0px", threshold: 0.05 }
    );

    filteredProducts.forEach((p) => {
      const el = document.getElementById(p.slug);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [filteredProducts]);

  const toggleProduct = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const jumpToProduct = (product: OurProductItem) => {
    setActiveProductId(product.id);
    setExpandedIds((prev) => ({ ...prev, [product.id]: true }));
    const el = document.getElementById(product.slug);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const allExpanded =
    filteredProducts.length > 0 &&
    filteredProducts.every((p) => Boolean(expandedIds[p.id]));

  const handleToggleAll = () => {
    if (allExpanded) {
      setExpandedIds({});
    } else {
      const next: Record<string, boolean> = {};
      filteredProducts.forEach((p) => {
        next[p.id] = true;
      });
      setExpandedIds(next);
    }
  };

  const hasSearch = searchQuery.trim().length > 1;

  return (
    <div className="bg-[#F4F7FA] pb-16 sm:pb-24">
      {/* Single Clean Sticky Control Bar */}
      <div className="sticky top-[96px] sm:top-[108px] lg:top-[114px] z-30 bg-white/95 backdrop-blur-md border-b border-[#DCE5EB] shadow-xs">
        <Container className="py-3">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            {/* Family Filter Pills with Framer Motion layoutId */}
            <div className="flex flex-wrap items-center gap-1.5">
              {PRODUCT_FAMILY_TABS.map((tab) => {
                const active = selectedFamily === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setSelectedFamily(tab.id)}
                    className={`relative px-3.5 py-1.5 rounded-full text-xs sm:text-[13px] font-bold transition-colors ${
                      active
                        ? "text-white"
                        : "text-[#0F303F] bg-[#F1F5F8] hover:bg-[#E4ECF2]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="activeFamilyPill"
                        transition={{
                          type: "spring",
                          stiffness: 440,
                          damping: 32,
                        }}
                        className="absolute inset-0 rounded-full bg-[#0A222D] shadow-sm"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Search + Expand All Specs */}
            <div className="flex items-center gap-2">
              <div className="relative flex-1 sm:w-64 md:w-72">
                <Search className="w-4 h-4 text-[#6B828E] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter by grade (SA 516, QUARD, EN8...)"
                  className="w-full pl-9 pr-8 py-1.5 text-xs sm:text-sm rounded-lg border border-[#D4E0E7] bg-[#F8FAFC] text-[#0A222D] placeholder:text-[#6B828E] focus:outline-none focus:border-[#FD6200] focus:bg-white transition-colors"
                />
                {searchQuery && (
                  <button
                    type="button"
                    aria-label="Clear search"
                    onClick={() => setSearchQuery("")}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#6B828E] hover:text-[#0A222D]"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={handleToggleAll}
                className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#D4E0E7] bg-white hover:border-[#FD6200] text-xs font-bold text-[#0A222D] transition-colors"
              >
                <Layers className="w-3.5 h-3.5 text-[#FD6200]" />
                <span>{allExpanded ? "Collapse All" : "Expand All Specs"}</span>
              </button>
            </div>
          </div>

          {/* Mobile/Tablet Quick Jump Pills */}
          <div className="flex lg:hidden items-center gap-1.5 overflow-x-auto pt-2.5 pb-0.5 scrollbar-thin">
            {filteredProducts.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => jumpToProduct(p)}
                className={`shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-bold border transition-colors ${
                  activeProductId === p.id
                    ? "bg-[#0A222D] text-white border-[#0A222D]"
                    : "bg-[#F8FAFC] text-[#0F303F] border-[#E2EBF0]"
                }`}
              >
                <span className="text-[#FD6200]">{p.number}</span>
                <span>{p.shortName}</span>
              </button>
            ))}
          </div>
        </Container>
      </div>

      {/* Main Layout: Sticky Left Index + Clean Product Cards */}
      <Container className="pt-8 sm:pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* Desktop Sticky Directory Sidebar */}
          <aside className="hidden lg:block lg:col-span-3 sticky top-[192px]">
            <div className="rounded-2xl border border-[#DCE5EB] bg-white p-3.5 shadow-xs">
              <div className="flex items-center justify-between px-2 pb-2.5 mb-2 border-b border-[#EDF2F5]">
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#0A222D]">
                  Product Directory
                </span>
                <span className="text-[11px] font-bold text-[#FD6200]">
                  {filteredProducts.length} / {ourProductsData.length}
                </span>
              </div>

              <div className="space-y-0.5 max-h-[calc(100vh-270px)] overflow-y-auto pr-1">
                {filteredProducts.map((p) => {
                  const isActive = activeProductId === p.id;
                  const isOpen = hasSearch || Boolean(expandedIds[p.id]);
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => jumpToProduct(p)}
                      className={`relative w-full flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-left text-xs font-bold transition-colors ${
                        isActive
                          ? "text-[#0A222D] bg-[#FFF5EE]"
                          : "text-[#425B69] hover:text-[#0A222D] hover:bg-[#F5F8FA]"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="sidebarActiveIndicator"
                          transition={{
                            type: "spring",
                            stiffness: 420,
                            damping: 32,
                          }}
                          className="absolute left-0 top-1.5 bottom-1.5 w-1 rounded-r-full bg-[#FD6200]"
                        />
                      )}
                      <span className="flex items-center gap-2 min-w-0">
                        <span
                          className={`text-[10px] font-black shrink-0 ${
                            isActive ? "text-[#FD6200]" : "text-[#8399A6]"
                          }`}
                        >
                          {p.number}
                        </span>
                        <span className="truncate">{p.shortName}</span>
                      </span>
                      {isOpen && (
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#FD6200]" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </aside>

          {/* Product Cards Stack */}
          <div className="lg:col-span-9 space-y-6">
            {filteredProducts.length === 0 ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="rounded-2xl border border-[#DCE5EB] bg-white p-10 text-center"
              >
                <p className="text-lg font-bold text-[#0A222D]">
                  No matching grades or products found for &ldquo;{searchQuery}
                  &rdquo;
                </p>
                <p className="text-sm text-[#546B78] mt-1">
                  Try searching for standard grades like IS 2062, E250, S355, SA
                  516, QUARD, IS 3502, C45, or EN8.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedFamily("all");
                    setSearchQuery("");
                  }}
                  className="mt-4 px-4 py-2 rounded-lg bg-[#FD6200] text-white text-sm font-bold hover:bg-[#E05600] transition-colors"
                >
                  Reset Filters
                </button>
              </motion.div>
            ) : (
              filteredProducts.map((product, idx) => (
                <ProductShowcaseCard
                  key={product.id}
                  product={product}
                  index={idx}
                  searchQuery={searchQuery}
                  isExpanded={hasSearch || Boolean(expandedIds[product.id])}
                  onToggleExpand={() => toggleProduct(product.id)}
                />
              ))
            )}

            {/* Bottom Custom Inquiry CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45 }}
              className="rounded-2xl bg-gradient-to-r from-[#0A222D] via-[#0F303F] to-[#143D50] p-7 sm:p-9 text-white shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 border border-white/10"
            >
              <div className="max-w-xl">
                <span className="inline-block text-xs font-extrabold tracking-widest uppercase text-[#FD6200] mb-1.5">
                  CUSTOM SIZING &amp; MILL TEST CERTIFICATES
                </span>
                <h3 className="text-xl sm:text-2xl font-black tracking-tight">
                  Need Cut-to-Size Profiles or Bulk Stock Pricing?
                </h3>
                <p className="text-sm text-[#C4D3DC] mt-1.5 leading-relaxed">
                  Share your required grade, thickness (up to 350 mm),
                  structural section, or coil spec with DXF/CAD drawings for
                  rapid quotation.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 shrink-0">
                <Link
                  href="/quote"
                  className="px-5 py-2.5 rounded-xl bg-[#FD6200] hover:bg-[#E05600] text-white font-bold text-sm shadow-lg transition-all hover:-translate-y-0.5"
                >
                  Request Product Quote
                </Link>
                <Link
                  href="/contact"
                  className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-sm border border-white/20 transition-all"
                >
                  Contact Sales Desk
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </Container>
    </div>
  );
}
