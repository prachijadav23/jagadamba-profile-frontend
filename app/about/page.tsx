import type { Metadata } from "next";
import Image from "next/image";
import * as Icons from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { Button } from "@/components/ui/Button";
import { company, whyChooseUs } from "@/data/company";
import { LegacyCredit } from "@/components/ui/LegacyCredit";
import { RegistrationShowcase } from "@/components/about/RegistrationShowcase";
import { OurCommitmentSection } from "@/components/about/OurCommitmentSection";
import { AboutRolledDivisionSection } from "@/components/sections/RolledDivisionSection";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Jagdamba Profile Pvt. Ltd. — a professionally managed steel stockholding, processing and supply company in Vadodara, Gujarat, serving the engineering industry since 2002.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Jagdamba Profile"
        title="Your Complete Steel Solution Partner"
        subtitle={company.description}
      />

      <section className="relative overflow-hidden border-b border-orange-200/70 bg-gradient-to-b from-slate-50 via-[#FFF9F4] to-white py-6 sm:py-8">
        <Container>
          <LegacyCredit />
        </Container>
      </section>

      <section className="py-20 sm:py-28">
        <Container>
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-2 lg:gap-16">
            <div>
              <SectionHeading kicker="Our Philosophy" title="What every order runs on" />
              <Reveal delay={0.1}>
                <div className="mt-8 flex flex-wrap gap-2.5">
                  {company.philosophy.map((step) => (
                    <span
                      key={step}
                      className="rounded-full border border-hairline-blue bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-900"
                    >
                      {step}
                    </span>
                  ))}
                </div>
              </Reveal>
              <Reveal delay={0.18}>
                <p className="mt-8 max-w-lg text-[15px] leading-relaxed text-ink-secondary text-justify">
                  Founded in {company.since}, {company.name} combines steel plate supply with
                  in-house CNC profile cutting, laser cutting and CNC drilling &mdash; so
                  engineering and fabrication buyers can source material and get it processed
                  without coordinating across multiple vendors.
                </p>
              </Reveal>
              <Reveal delay={0.24}>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Button href="/quote" showArrow>Request a Quote</Button>
                  <Button href="/infrastructure" variant="outline">See Infrastructure</Button>
                </div>
              </Reveal>
            </div>

            <Reveal direction="right">
              <div className="grid grid-cols-2 gap-4">
                <div className="relative col-span-2 aspect-[16/10] overflow-hidden rounded-block bg-slate-100">
                  <Image
                    src="/images/facility-exterior.jpg"
                    alt="Jagdamba Profile Pvt. Ltd. facility"
                    fill
                    sizes="(max-width: 1024px) 100vw, 640px"
                    className="object-cover object-center"
                  />
                </div>
                <div className="aspect-square overflow-hidden rounded-block">
                  <ImagePlaceholder category="steel-stock" label="Ready plate stock" className="h-full w-full" compact />
                </div>
                <div className="aspect-square overflow-hidden rounded-block">
                  <ImagePlaceholder category="components" label="Profile-cut components" className="h-full w-full" compact />
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <AboutRolledDivisionSection />

      <OurCommitmentSection />

      <section className="bg-surface-secondary py-20 sm:py-24 border-t border-slate-200">
        <Container>
          <SectionHeading
            kicker="Why Customers Choose Us"
            title="Reasons buyers keep coming back"
            subtitle="Built for consistent quality, faster execution, and complete material traceability from inquiry to dispatch."
          />
          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
            {whyChooseUs.map((item) => {
              const Icon =
                (Icons as unknown as Record<string, Icons.LucideIcon>)[item.icon] ??
                Icons.CheckCircle2;
              return (
                <div
                  key={item.title}
                  className="group flex h-full items-start gap-4 rounded-xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#FD6200]/50 hover:shadow-md"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-[#FD6200] border border-orange-200/70 transition-colors duration-200 group-hover:bg-[#FD6200] group-hover:text-white">
                    <Icon size={20} strokeWidth={2.1} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-display text-base font-bold text-[#0A222D] group-hover:text-[#FD6200] transition-colors">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                      {item.body}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="bg-slate-50 py-16 sm:py-20">
        <Container>
          <RegistrationShowcase />
        </Container>
      </section>
    </>
  );
}
