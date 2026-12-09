import type { Metadata } from "next";
import Link from "next/link";
import * as Icons from "lucide-react";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { services } from "@/data/services";

export const metadata: Metadata = {
  title: "Services — Cutting, Drilling, Testing & Handling",
  description:
    "CNC profile cutting, laser cutting, CNC drilling, heavy plate cutting, UT testing, thickness measurement, inspection & traceability and handling & delivery — under one roof.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Complete Steel Processing Solutions"
        subtitle="Material, cutting, testing and delivery — coordinated at a single facility so your order moves without handoffs between vendors."
      />

      <section className="py-20 sm:py-28">
        <Container>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service, i) => {
              const Icon = (Icons as unknown as Record<string, Icons.LucideIcon>)[service.icon] ?? Icons.Wrench;
              return (
                <Reveal key={service.slug} delay={(i % 4) * 0.06}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="group flex h-full flex-col overflow-hidden rounded-card border border-hairline-light bg-white transition-all duration-300 ease-engineered hover:-translate-y-1.5 hover:border-[#FD6200]/50 hover:shadow-xl hover:shadow-orange-500/10"
                  >
                    <div className="zoom-frame aspect-[4/3] w-full overflow-hidden bg-slate-100">
                      <ImagePlaceholder
                        category={service.imageCategory}
                        label={service.name}
                        className="h-full w-full"
                        compact
                        priority={i < 4}
                        loading="eager"
                      />
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                      <div>
                        <span className="grid h-10 w-10 place-items-center rounded-lg bg-blue-50 text-blue-900 transition-colors duration-300 group-hover:bg-[#FD6200] group-hover:text-white">
                          <Icon size={19} strokeWidth={1.8} />
                        </span>
                        <h3 className="mt-4 font-display text-lg font-bold text-ink-primary transition-colors group-hover:text-[#FD6200]">
                          {service.name}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-ink-muted">{service.short}</p>
                      </div>
                      <span className="mt-5 flex items-center gap-1.5 border-t border-slate-100 pt-4 text-sm font-semibold text-blue-900 transition-colors group-hover:text-[#FD6200]">
                        Learn more
                        <ArrowUpRight size={14} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>
    </>
  );
}
