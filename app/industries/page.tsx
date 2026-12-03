import type { Metadata } from "next";
import Image from "next/image";
import * as Icons from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { industries, applications, applicationImages } from "@/data/industries";

export const metadata: Metadata = {
  title: "Industries We Serve",
  description:
    "Pressure vessel & boiler, heavy engineering, power & energy, oil & gas, cement & mining, structural, material handling and OEM manufacturing — steel plate and profile-cut parts for every sector.",
};

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries"
        title="Where Our Stock, Cutting and Processing Support Adds Value"
        subtitle="Ready stock and drawing-based cutting for industries that can't compromise on material quality or delivery."
      >
        <div className="mt-8">
          <Button href="/quote" showArrow>Talk About Your Project</Button>
        </div>
      </PageHero>

      <section className="py-20 sm:py-28">
        <Container>
          <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-4">
            {industries.map((ind, i) => {
              const Icon = (Icons as unknown as Record<string, Icons.LucideIcon>)[ind.icon] ?? Icons.Factory;
              return (
                <Reveal key={ind.name} delay={(i % 4) * 0.05}>
                  <div className="hover-lift group relative aspect-[4/5] overflow-hidden rounded-card bg-[#0A1D33] shadow-sm hover:shadow-xl">
                    <Image
                      src={ind.image}
                      alt={ind.name}
                      fill
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                      className={`object-cover ${"focus" in ind ? ind.focus : "object-center"} transition duration-700 ease-out group-hover:scale-105`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#061018]/95 via-[#061018]/20 to-transparent" />
                    <div className="relative flex h-full flex-col justify-between p-4">
                      <span className="grid h-9 w-9 place-items-center rounded-lg bg-[#061018] text-orange-400 transition-colors duration-300 group-hover:bg-[#FD6200] group-hover:text-white">
                        <Icon size={18} strokeWidth={1.7} />
                      </span>
                      <div>
                        <h3 className="text-[13.5px] font-semibold leading-snug text-white">{ind.name}</h3>
                        <p className="mt-1.5 text-[11.5px] leading-snug text-white/75">{ind.note}</p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="bg-surface-secondary py-20 sm:py-28">
        <Container>
          <SectionHeading kicker="Common Applications" title="What we cut, for what it's used" />
          <div className="mt-10 grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-6">
            {applications.map((app) => (
              <div key={app} className="hover-lift group relative aspect-square overflow-hidden rounded-card bg-slate-200 shadow-sm hover:shadow-lg">
                <Image
                  src={applicationImages[app]}
                  alt={app}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
                  className="object-cover transition duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#061018]/90 to-transparent p-3 pt-8 transition-transform duration-300 group-hover:-translate-y-1">
                  <span className="text-[12px] font-semibold text-white">{app}</span>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
