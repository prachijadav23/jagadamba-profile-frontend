import Image from "next/image";
import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { steelMakes, globalPartners } from "@/data/products";

export const metadata: Metadata = {
  title: "Steel Makes — Domestic & Global Partners | Jagdamba Profile",
  description:
    "Prime steel plate sourced from leading Indian mills (Jindal, Tata Steel, JSW, SAIL, AM/NS, POSCO, NMDC, Evonith, Namco, China Steel, Uttam) and global partners (NISCO, Kobelco, Dillinger, Hyundai Steel, JFE Steel, Nippon Steel, Wuyang Steel, CITIC Pacific Special Steel, Benxi Steel, POSCO, NLMK, FHS, thyssenkrupp).",
};

type MillCardItem = {
  readonly name: string;
  readonly logo: string;
  readonly note: string;
};

function MillCard({
  make,
  footerLabel,
  priority = false,
}: {
  make: MillCardItem;
  footerLabel: string;
  priority?: boolean;
}) {
  return (
    <div className="group flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#FD6200]/50 hover:shadow-xl">
      <div>
        <div className="relative mb-4 flex h-14 w-full items-center justify-start border-b border-slate-100 pb-3">
          {make.logo ? (
            <Image
              src={make.logo}
              alt={make.name}
              width={160}
              height={48}
              priority={priority}
              loading="eager"
              unoptimized={make.logo.endsWith(".svg")}
              className="max-h-11 w-auto max-w-[85%] object-contain transition-transform duration-300 group-hover:scale-105"
            />
          ) : (
            <span className="grid h-11 place-items-center rounded-lg border border-orange-200 bg-orange-50 px-3 font-display text-xs font-bold uppercase tracking-wider text-[#FD6200]">
              Special Import
            </span>
          )}
        </div>
        <h3 className="font-display text-base font-bold text-[#0A222D] transition-colors group-hover:text-[#FD6200] sm:text-lg">
          {make.name}
        </h3>
        <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
          {make.note}
        </p>
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3 text-xs font-bold uppercase tracking-wider text-slate-400 transition-colors group-hover:text-[#FD6200]">
        <span>{footerLabel}</span>
        <span>&bull;</span>
      </div>
    </div>
  );
}

export default function SteelMakesPage() {
  return (
    <>
      <PageHero
        eyebrow="Products — Steel Makes"
        title="Sourced from Leading Domestic & Global Steel Mills"
        subtitle="Primary domestic makes plus certified international mills, subject to grade, size, thickness and ready stockyard inventory."
      >
        <div className="mt-8">
          <Button href="/quote" showArrow>Request a Quote</Button>
        </div>
      </PageHero>

      <section className="bg-slate-50 py-16 sm:py-24">
        <Container>
          {/* Domestic Partners */}
          <SectionHeading
            kicker="Domestic Partners"
            title="Choose your preferred mill source"
          />
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {steelMakes.map((make, i) => (
              <MillCard
                key={make.name}
                make={make}
                footerLabel="In-Stock & Process Ready"
                priority={i < 6}
              />
            ))}
          </div>

          {/* Global Partners */}
          <div className="mt-20 border-t border-slate-200 pt-16 sm:mt-24 sm:pt-20">
            <SectionHeading
              kicker="Global Partners"
              title="International steel mill partners"
              subtitle="Certified global manufacturers across Asia, Europe, and international markets — available subject to grade, size, thickness, and order specification."
            />
            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {globalPartners.map((make) => (
                <MillCard
                  key={make.name}
                  make={make}
                  footerLabel="Certified Global Mill"
                />
              ))}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
