import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { steelMakes } from "@/data/products";

export function OurResources() {
  return (
    <section className="border-y border-slate-200 bg-white py-16 sm:py-20">
      <Container>
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#FD6200] mb-2">
              <span className="font-mono text-sm tracking-tight font-black">{"//"}</span>
              <span>STEEL FROM LEADING MILLS</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0C2340] tracking-tight">
              Our Resources
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600">
              Materials from all leading Indian and international steel manufacturers, with applicable Mill Test Certificates and full heat traceability.
            </p>
          </div>

          <Link
            href="/products/steel-makes"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-wider text-[#FD6200] hover:text-[#E55500] transition-colors group shrink-0"
          >
            <span>All Material Sources</span>
            <ArrowRight size={15} className="transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Always-Visible All-Mills Logo Grid (Zero lazy-load / zero off-screen hiding) */}
        <div
          className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 sm:gap-4"
          aria-label="Steel Mill Partner Logos"
        >
          {steelMakes.map((mill, idx) => (
            <Link
              key={mill.name}
              href="/products/steel-makes"
              title={mill.name}
              className="group flex flex-col items-center justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-[#FD6200]/60 hover:shadow-lg"
            >
              <div className="relative flex h-12 sm:h-14 w-full items-center justify-center">
                <Image
                  src={mill.logo}
                  alt={mill.name}
                  width={150}
                  height={48}
                  priority={idx < 6}
                  loading="eager"
                  unoptimized={mill.logo.endsWith(".svg")}
                  className="max-h-11 sm:max-h-12 w-auto max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <span className="mt-2.5 text-center text-[11px] font-bold tracking-tight text-[#0F303F] group-hover:text-[#FD6200] transition-colors line-clamp-1">
                {mill.name}
              </span>
            </Link>
          ))}

          {/* 12th Card: Complete 6x2 Symmetrical Grid CTA */}
          <Link
            href="/products/steel-makes"
            className="group flex flex-col items-center justify-center rounded-xl border border-dashed border-[#FD6200]/50 bg-orange-50/50 p-4 text-center transition-all duration-200 hover:-translate-y-1 hover:border-[#FD6200] hover:bg-[#FD6200] hover:text-white hover:shadow-lg"
          >
            <span className="font-display text-xs sm:text-sm font-extrabold uppercase tracking-wider text-[#0A222D] group-hover:text-white">
              View All {steelMakes.length} Mills
            </span>
            <span className="mt-1 inline-flex items-center gap-1 text-[11px] font-bold text-[#FD6200] group-hover:text-white">
              <span>Details &amp; MTC</span>
              <ArrowRight size={12} className="transition-transform group-hover:translate-x-0.5" />
            </span>
          </Link>
        </div>
      </Container>
    </section>
  );
}
