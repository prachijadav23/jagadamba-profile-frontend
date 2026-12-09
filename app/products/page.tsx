import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { DataTable } from "@/components/ui/Primitives";
import { stockRange, steelMakes } from "@/data/products";

export const metadata: Metadata = {
  title: "Products — Steel Plates, Steel Makes & Material Categories",
  description:
    "Ready stock steel plates from 3 mm to 350 mm, sourced from Jindal, SAIL, JSW, Tata Steel and AM/NS India, across carbon, structural, boiler and wear-resistant grades.",
};

const productLinks = [
  {
    title: "Steel Plates",
    href: "/products/steel-plates",
    desc: "3 mm to 350 mm ready stock, full plates or profile-cut parts, with Mill Test Certificate support.",
    category: "steel-stock",
  },
  {
    title: "Steel Makes",
    href: "/products/steel-makes",
    desc: "Jindal Steel, SAIL, JSW Steel, Tata Steel, AM/NS India, and imported / China-origin material.",
    category: "steel-yard",
  },
  {
    title: "Material Categories",
    href: "/products/material-categories",
    desc: "Carbon, structural, boiler & pressure vessel, alloy, wear-resistant and special grade plate.",
    category: "components",
  },
];

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Products"
        title="Steel plate stock, ready to process"
        subtitle="Approx. 2,500 MT of ready steel stock across a 3 mm to 350 mm thickness range, from leading domestic mills and select imported sources."
      />

      <section className="py-20 sm:py-28">
        <Container>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {productLinks.map((p) => (
              <Reveal key={p.title}>
                <Link href={p.href} className="group block h-full">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-card">
                    <ImagePlaceholder category={p.category} label={p.title} className="h-full w-full" />
                    <span className="absolute right-4 top-4 grid h-9 w-9 -translate-x-2 place-items-center rounded-full bg-white/90 text-blue-950 opacity-0 transition-all duration-300 ease-engineered group-hover:translate-x-0 group-hover:opacity-100">
                      <ArrowUpRight size={16} />
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold text-ink-primary group-hover:text-blue-900">
                    {p.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">{p.desc}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-surface-secondary py-20 sm:py-28">
        <Container>
          <SectionHeading kicker="Ready Stock Summary" title="Standard stock range" />
          <div className="mt-10">
            <DataTable
              columns={["Parameter", "Details"]}
              rows={stockRange.map((r) => [r.label, r.value])}
            />
          </div>
        </Container>
      </section>

      <section className="border-t border-slate-200 bg-white py-16 sm:py-20">
        <Container>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between mb-8">
            <SectionHeading
              kicker="Mill Partners"
              title="Steel Makes Stocked"
              subtitle="Eager-loaded prime domestic and international steel mill sources with MTC traceability."
            />
            <Link
              href="/products/steel-makes"
              className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#FD6200] hover:underline shrink-0"
            >
              <span>Detailed Mill Specs</span>
              <ArrowUpRight size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-4 lg:grid-cols-6">
            {steelMakes.map((make, idx) => (
              <Link
                key={make.name}
                href="/products/steel-makes"
                className="group flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-white p-4 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-[#FD6200]/60 hover:shadow-md"
              >
                <div className="relative flex h-11 w-full items-center justify-center">
                  <Image
                    src={make.logo}
                    alt={make.name}
                    width={140}
                    height={44}
                    priority={idx < 6}
                    loading="eager"
                    unoptimized={make.logo.endsWith(".svg")}
                    className="max-h-10 w-auto max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <span className="mt-2 text-center text-[11px] font-bold text-[#0F303F] group-hover:text-[#FD6200] line-clamp-1">
                  {make.name}
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
