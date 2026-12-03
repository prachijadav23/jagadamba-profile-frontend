import type { Metadata } from "next";
import { FileText, ShieldAlert, Sparkles, CheckCircle2, ArrowRight } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { GradesExplorer } from "@/components/grades/GradesExplorer";
import { ChemicalCompositionExplorer } from "@/components/grades/ChemicalCompositionExplorer";
import { gradeNotes } from "@/data/grades";

export const metadata: Metadata = {
  title: "Grades & Technical Data",
  description:
    "Interactive mechanical properties, chemical composition ladle analysis, yield strength and tensile data for IS 2062, S355, SA516, and wear plates stocked by Jagdamba Profile Pvt. Ltd.",
};

export default function GradesPage() {
  return (
    <>
      <PageHero
        eyebrow="Grades & Technical Data"
        title="Mechanical Properties & Chemical Composition"
        subtitle="Grade-wise engineering reference values reproduced from certified mill test sheets. Always verify against latest ASTM / EN / IS standards and the order's MTC / TC."
      >
        <div className="mt-8">
          <Button href="/quote" showArrow>Request Material for a Grade</Button>
        </div>
      </PageHero>

      {/* 1. Mechanical Properties & Grade Finder */}
      <section className="py-20 sm:py-24 bg-white">
        <Container>
          <div className="mb-8">
            <SectionHeading
              kicker="SEARCH & FILTER"
              title={
                <span>
                  Find a Steel <span className="text-[#FD6200]">Grade</span>
                </span>
              }
              subtitle="Filter by application category or search by standard code to compare yield strength, tensile limits, elongation and impact values."
            />
          </div>

          <GradesExplorer />
        </Container>
      </section>

      {/* 2. Interactive Chemical Composition / Ladle Analysis */}
      <section className="bg-slate-50 py-20 sm:py-24 border-t border-slate-200">
        <Container>
          <div className="mb-10">
            <SectionHeading
              kicker="CHEMICAL COMPOSITION"
              title={
                <span>
                  Ladle / Heat Analysis <span className="text-[#FD6200]">Reference</span>
                </span>
              }
              subtitle="All values represent maximum percentage (%) by mass unless otherwise specified. Select individual elements above to explore their metallurgical function."
            />
          </div>

          <ChemicalCompositionExplorer />
        </Container>
      </section>

      {/* 3. Reference & Usage Notes */}
      <section className="py-16 bg-white border-t border-slate-200">
        <Container>
          <Reveal>
            <div className="rounded-2xl border border-slate-200 bg-gradient-to-br from-slate-50 to-white p-7 sm:p-9 shadow-xs">
              <div className="flex items-center gap-2.5 mb-5 pb-3 border-b border-slate-200">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-50 text-[#FD6200]">
                  <FileText size={17} strokeWidth={2.2} />
                </div>
                <h3 className="font-display text-lg font-bold text-[#0F303F]">
                  Reference &amp; Standards Compliance Notes
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {gradeNotes.map((note, i) => (
                  <div
                    key={note}
                    className="hover-lift flex items-start gap-3 rounded-xl border border-slate-200/70 bg-white p-4 shadow-xs hover:border-[#FD6200]/40"
                  >
                    <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-orange-100 text-[#FD6200] text-xs font-bold">
                      {i + 1}
                    </div>
                    <p className="text-xs sm:text-[13px] leading-relaxed text-slate-600">
                      {note}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-slate-100 pt-5 text-xs text-slate-500">
                <p>
                  Need ultrasonic testing (UT), charpy V-notch impact testing, or NABL accredited third-party inspection (TPI)?
                </p>
                <Button href="/quality" variant="outline" size="sm" className="shrink-0">
                  <span>View Quality &amp; UT Specs</span>
                  <ArrowRight size={12} />
                </Button>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
