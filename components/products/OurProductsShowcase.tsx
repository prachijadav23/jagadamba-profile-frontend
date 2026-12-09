"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  X,
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  Layers,
  ShieldCheck,
  Sparkles,
  FileCheck2,
  CheckCircle2,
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

  return (
    <div className="rounded-xl border border-[#DCE5EB] bg-white shadow-sm overflow-hidden">
      <div className="flex items-center justify-between gap-3 px-4 py-2.5 bg-gradient-to-r from-[#F4F7F9] to-white border-b border-[#DCE5EB]">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#FD6200]" />
          <h4 className="text-xs sm:text-sm font-bold tracking-wide text-[#0A222D] uppercase">
            {table.title}
          </h4>
        </div>
        <span className="text-[11px] font-semibold text-[#5B727F] hidden sm:inline">
          MTC Verified Standard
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
                    className="px-3 py-2 font-bold text-center border-r border-white/15 last:border-r-0 tracking-wide text-[11px] sm:text-xs"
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
                  className="px-3 py-2.5 font-semibold whitespace-nowrap border-r border-white/10 last:border-r-0 text-center first:text-left"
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

              return (
                <tr
                  key={rIdx}
                  className={
                    isMatch
                      ? "bg-[#FFF3EB] font-semibold transition-colors"
                      : "odd:bg-white even:bg-[#F9FBFC] hover:bg-[#FFF7F2] transition-colors"
                  }
                >
                  {row.cells.map((cell, cIdx) => (
                    <td
                      key={cIdx}
                      className={`px-3 py-2 border-r border-[#EEF3F6] last:border-r-0 whitespace-nowrap ${
                        cIdx === 0
                          ? "font-bold text-[#0A222D] text-left"
                          : "text-[#354E5C] text-center"
                      }`}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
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
  return (
    <motion.article
      id={product.slug}
      layout
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.04, 0.2) }}
      className="scroll-mt-36 rounded-2xl border border-[#DCE5EB] bg-white shadow-[0_12px_36px_-18px_rgba(10,34,45,0.22)] hover:shadow-[0_20px_48px_-16px_rgba(10,34,45,0.28)] transition-shadow overflow-hidden group"
    >
      {/* Top Split Showcase Header inspired by PDF Brochure */}
      <div className="grid lg:grid-cols-12 relative bg-gradient-to-br from-[#FBFDFE] via-white to-[#F4F7FA] border-b border-[#E3EBF0]">
        {/* Left Info Panel */}
        <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between relative z-10">
          <div>
            <div className="flex flex-wrap items-center gap-2.5 mb-4">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0A222D] text-white text-xs font-extrabold tracking-wider">
                <span className="text-[#FD6200]">#{product.number}</span>
                <span>{product.familyLabel}</span>
              </span>
              {product.highlights.map((hl) => (
                <span
                  key={hl}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FFF4EC] text-[#C84A00] border border-[#FFD6BC] text-[11px] font-semibold"
                >
                  <CheckCircle2 className="w-3 h-3 text-[#FD6200]" />
                  {hl}
                </span>
              ))}
            </div>

            {/* Diagonal Brochure Accent Heading */}
            <div className="relative inline-block mb-3">
              <div className="inline-flex items-center gap-3 px-4 py-2 rounded-lg bg-gradient-to-r from-[#C89238] via-[#D99D38] to-[#FD6200] shadow-sm">
                <h2 className="text-xl sm:text-2xl lg:text-[26px] font-black tracking-tight text-white uppercase drop-shadow-sm">
                  {product.name}
                </h2>
              </div>
            </div>

            <p className="text-sm sm:text-[15px] font-semibold text-[#0F303F] mb-2">
              {product.tagline}
            </p>
            <p className="text-sm text-[#4A6270] leading-relaxed max-w-2xl">
              {product.description}
            </p>

            {/* Grades & Standards Cards */}
            <div className="mt-5">
              <div className="flex items-center gap-1.5 text-[11px] font-extrabold tracking-widest text-[#C89238] uppercase mb-2">
                <Sparkles className="w-3.5 h-3.5 text-[#FD6200]" />
                <span>Available Grades & Standards</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.gradeGroups.map((gg, i) => (
                  <motion.div
                    key={i}
                    whileHover={{ y: -2, scale: 1.01 }}
                    transition={{ type: "spring", stiffness: 360, damping: 24 }}
                    className="rounded-lg border border-[#DCE5EB] bg-white px-3.5 py-2 shadow-xs hover:border-[#FD6200]/50 transition-colors"
                  >
                    <span className="block text-[10px] font-extrabold uppercase tracking-wider text-[#FD6200]">
                      {gg.standard}
                    </span>
                    <span className="text-xs sm:text-[13px] font-bold text-[#0A222D]">
                      {gg.grades}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-[#E6EDF2] flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={onToggleExpand}
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#0A222D] hover:text-[#FD6200] transition-colors px-3 py-1.5 rounded-lg bg-[#F1F5F8] hover:bg-[#FFF2E8]"
            >
              {isExpanded ? (
                <>
                  <ChevronUp className="w-4 h-4 text-[#FD6200]" />
                  Hide Technical Specifications
                </>
              ) : (
                <>
                  <ChevronDown className="w-4 h-4 text-[#FD6200]" />
                  View Technical Specifications ({product.tables.length})
                </>
              )}
            </button>

            <Link
              href={`/quote?product=${encodeURIComponent(product.name)}`}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#FD6200] hover:bg-[#E05600] text-white text-xs sm:text-sm font-bold shadow-sm transition-all hover:shadow-md hover:-translate-y-0.5"
            >
              <span>Request Quote</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Right Product Photo Panel with Diagonal Accent Edge */}
        <div className="lg:col-span-5 relative min-h-[240px] sm:min-h-[290px] lg:min-h-full overflow-hidden bg-[#0A222D]">
          <img
            src={product.image}
            alt={product.name}
            loading="eager"
            decoding="async"
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          {/* Subtle industrial corner accents & gradient overlay */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A222D]/60 via-transparent to-[#0A222D]/15" />
          <div className="pointer-events-none absolute bottom-3 left-3 right-3 flex items-center justify-between text-white/95">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider bg-[#0A222D]/80 backdrop-blur-sm px-2.5 py-1 rounded border border-white/15">
              <FileCheck2 className="w-3.5 h-3.5 text-[#FD6200]" />
              MTC & Lab Verified
            </span>
            <span className="text-[11px] font-black tracking-widest bg-[#FD6200] text-white px-2.5 py-1 rounded shadow">
              {product.shortName}
            </span>
          </div>
        </div>
      </div>

      {/* Expandable Animated Specifications Tables */}
      <AnimatePresence initial={false}>
        {isExpanded && (
          <motion.div
            key="specs-panel"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="p-5 sm:p-8 bg-[#F8FAFC] space-y-5">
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
  const [collapsedIds, setCollapsedIds] = useState<Record<string, boolean>>({});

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
        p.tagline.toLowerCase().includes(q) ||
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

  const toggleProduct = (id: string) => {
    setCollapsedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const allExpanded = filteredProducts.every((p) => !collapsedIds[p.id]);

  const handleToggleAll = () => {
    if (allExpanded) {
      const next: Record<string, boolean> = {};
      filteredProducts.forEach((p) => {
        next[p.id] = true;
      });
      setCollapsedIds(next);
    } else {
      setCollapsedIds({});
    }
  };

  return (
    <div className="bg-[#F4F7FA] pb-16 sm:pb-24">
      {/* Sticky Filter & Navigation Bar */}
      <div className="sticky top-[96px] sm:top-[108px] lg:top-[114px] z-30 bg-white/95 backdrop-blur-md border-b border-[#DCE5EB] shadow-xs">
        <Container className="py-3.5 space-y-3">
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
                          stiffness: 420,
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

            {/* Search Input & Expand/Collapse Control */}
            <div className="flex items-center gap-2">
              <div className="relative flex-1 sm:w-72">
                <Search className="w-4 h-4 text-[#6B828E] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search grade (SA 516, S355J2, QUARD, E250...)"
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
                <span className="hidden sm:inline">
                  {allExpanded ? "Compact View" : "Expand All Specs"}
                </span>
              </button>
            </div>
          </div>

          {/* Horizontal Quick Jump Strip */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-thin">
            {filteredProducts.map((p) => (
              <a
                key={p.id}
                href={`#${p.slug}`}
                className="shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#F8FAFC] hover:bg-[#FFF3EB] border border-[#E2EBF0] hover:border-[#FD6200]/60 text-[11px] font-bold text-[#0F303F] hover:text-[#FD6200] transition-colors"
              >
                <span className="text-[#FD6200]">{p.number}</span>
                <span>{p.shortName}</span>
              </a>
            ))}
          </div>
        </Container>
      </div>

      {/* Product Catalog Grid */}
      <Container className="pt-8 sm:pt-10 space-y-8 sm:space-y-10">
        {filteredProducts.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="rounded-2xl border border-[#DCE5EB] bg-white p-10 text-center"
          >
            <p className="text-lg font-bold text-[#0A222D]">
              No matching grades or products found for &ldquo;{searchQuery}&rdquo;
            </p>
            <p className="text-sm text-[#546B78] mt-1">
              Try searching for standard grades like IS 2062, E250, S355, SA 516, QUARD, IS 3502, C45, or EN8.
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
              isExpanded={!collapsedIds[product.id]}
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
          className="rounded-2xl bg-gradient-to-r from-[#0A222D] via-[#0F303F] to-[#143D50] p-7 sm:p-10 text-white shadow-xl flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 border border-white/10"
        >
          <div className="max-w-2xl">
            <span className="inline-block text-xs font-extrabold tracking-widest uppercase text-[#FD6200] mb-2">
              CUSTOM SIZING & MILL TEST CERTIFICATES
            </span>
            <h3 className="text-2xl sm:text-3xl font-black tracking-tight">
              Need Cut-to-Size Profiles or Bulk Stock Pricing?
            </h3>
            <p className="text-sm sm:text-base text-[#C4D3DC] mt-2 leading-relaxed">
              Send your required grade, plate thickness (up to 350 mm), structural section, or coil specifications with DXF/CAD drawings for fast quotation from our Vadodara plant.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/quote"
              className="px-5 py-3 rounded-xl bg-[#FD6200] hover:bg-[#E05600] text-white font-bold text-sm shadow-lg transition-all hover:-translate-y-0.5"
            >
              Request Product Quote
            </Link>
            <Link
              href="/contact"
              className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-sm border border-white/20 transition-all"
            >
              Contact Sales Desk
            </Link>
          </div>
        </motion.div>
      </Container>
    </div>
  );
}
