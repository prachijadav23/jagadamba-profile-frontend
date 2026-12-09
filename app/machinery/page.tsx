import type { Metadata } from "next";
import * as Icons from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { Button } from "@/components/ui/Button";
import { machineryList } from "@/data/machinery";
import { CapacityChartInteractive } from "@/components/machinery/CapacityChartInteractive";

export const metadata: Metadata = {
  title: "Machinery — CNC Profile Cutting, Laser Cutting & CNC Drilling",
  description:
    "8 CNC profile cutting machines, a high-power laser cutting system, CNC drilling and 5 Nos. 20 Ton EOT cranes — the machinery behind Jagdamba Profile's processing capability.",
};

export default function MachineryPage() {
  return (
    <>
      <PageHero
        eyebrow="Machinery"
        title="Precision Cutting Solutions for Heavy and Customized Profiles"
        subtitle="Eight CNC profile cutting machines, a high-power laser system, CNC drilling and heavy-duty crane support — built for bigger possibilities."
      >
        <div className="mt-8">
          <Button href="/quote" showArrow>Request a Quote</Button>
        </div>
      </PageHero>

      <section className="py-20 sm:py-28">
        <Container>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {machineryList.map((m, i) => {
              const Icon = (Icons as unknown as Record<string, Icons.LucideIcon>)[m.icon] ?? Icons.Wrench;
              return (
                <Reveal key={m.name} delay={(i % 3) * 0.06}>
                  <div className="hover-lift h-full overflow-hidden rounded-card border border-hairline-light bg-white hover:shadow-lg">
                    <div className="zoom-frame aspect-[4/3] overflow-hidden">
                      <ImagePlaceholder
                        category={m.imageCategory}
                        label={m.name}
                        className="h-full w-full"
                        compact
                        priority={i < 3}
                        loading="eager"
                      />
                    </div>
                    <div className="p-5">
                      <div className="flex items-center gap-2.5">
                        <span className="grid h-9 w-9 place-items-center rounded-xs bg-blue-50 text-blue-900">
                          <Icon size={17} strokeWidth={1.75} />
                        </span>
                        <span className="text-xs font-semibold uppercase tracking-[0.06em] text-orange-600">
                          {m.count}
                        </span>
                      </div>
                      <h3 className="mt-3.5 font-display text-base font-bold text-ink-primary">{m.name}</h3>
                      <p className="mt-1.5 text-[13px] leading-relaxed text-ink-muted">{m.spec}</p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="bg-slate-50 py-20 sm:py-28 border-t border-slate-200">
        <Container>
          <div className="mb-10">
            <SectionHeading
              kicker="Capacity Overview"
              title={
                <span>
                  Machine Capacity <span className="text-[#FD6200]">Chart</span>
                </span>
              }
              subtitle="Verified operational boundaries for heavy oxy-fuel cutting, laser cutting, drilling, and crane handling at our Makarpura facility."
            />
          </div>

          <CapacityChartInteractive />

          <p className="mt-8 max-w-2xl text-xs leading-relaxed text-slate-500">
            Machine capacity and achievable thickness vary with process, material grade,
            drawing complexity and production planning. Final confirmation is provided at
            quotation stage.
          </p>
        </Container>
      </section>
    </>
  );
}
