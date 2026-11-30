import type { Metadata } from "next";
import * as Icons from "lucide-react";
import { Download, Clock, ExternalLink, FileCheck, ShieldCheck, CheckCircle2, Building, Calendar, Hash, MapPin, Mail } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { company } from "@/data/company";
import { documents } from "@/data/gallery";

export const metadata: Metadata = {
  title: "Downloads & Certifications",
  description:
    "Official vendor onboarding documents for Jagdamba Profile Pvt. Ltd. — Government of India Udyam Registration Certificate (UDYAM-GJ-24-0255189), ISO 9001:2015, GST and brochures.",
};

export default function DownloadsPage() {
  return (
    <>
      <PageHero
        eyebrow="Downloads & Certifications"
        title="Vendor Registration & Statutory Documents"
        subtitle="Official statutory registrations, ISO 9001:2015 details, GST certificate and technical brochures. Government of India Udyam Certificate available upon direct email request."
      />

      {/* 1. Document Download Cards Grid */}
      <section className="py-20 sm:py-24">
        <Container>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {documents.map((doc, i) => {
              const Icon = (Icons as unknown as Record<string, Icons.LucideIcon>)[doc.icon] ?? Icons.FileText;
              const fileUrl = "fileUrl" in doc ? (doc as { fileUrl?: string }).fileUrl : undefined;
              const hasPdf = Boolean(fileUrl);
              const docRef =
                doc.name === "GST Registration Certificate"
                  ? `GSTIN ${company.registrations.gst}`
                  : "ref" in doc
                    ? doc.ref
                    : undefined;

              return (
                <Reveal key={doc.name} delay={(i % 3) * 0.06}>
                  <div className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs hover:border-[#FD6200]/50 hover:shadow-lg transition-all duration-200">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="grid h-12 w-12 place-items-center rounded-xl bg-orange-50 text-[#FD6200] border border-orange-200">
                          <Icon size={22} strokeWidth={2} />
                        </span>
                        {hasPdf && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-emerald-700 border border-emerald-200">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                            PDF Available
                          </span>
                        )}
                      </div>
                      <h3 className="mt-4 font-display text-base font-bold text-[#0A222D]">
                        {doc.name}
                      </h3>
                      {docRef && (
                        <p className="mt-1 font-mono text-xs text-slate-500 font-semibold">{docRef}</p>
                      )}
                    </div>

                    <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-3">
                      {hasPdf && fileUrl ? (
                        <>
                          <a
                            href={fileUrl}
                            download
                            className="inline-flex items-center gap-1.5 rounded-lg bg-[#0A222D] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#FD6200]"
                          >
                            <Download size={14} />
                            Download PDF
                          </a>
                          <a
                            href={fileUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-[#FD6200]"
                          >
                            <span>View</span>
                            <ExternalLink size={12} />
                          </a>
                        </>
                      ) : (
                        <a
                          href={`mailto:${company.email}?subject=Request for Document: ${encodeURIComponent(doc.name)}`}
                          className="flex w-fit items-center gap-2 rounded-lg bg-[#FD6200] px-4 py-2 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#E55500]"
                        >
                          <Mail size={14} />
                          Request Copy
                        </a>
                      )}
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>

          {/* 2. Official Udyam Registration Certificate Verified Spotlight */}
          <div className="mt-14 overflow-hidden rounded-2xl border-2 border-emerald-500/25 bg-gradient-to-br from-emerald-50/40 via-white to-slate-50 p-6 sm:p-9 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-emerald-500/20 pb-5">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-sm">
                  <FileCheck size={24} strokeWidth={2.2} />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-emerald-800 bg-emerald-100 px-2.5 py-0.5 rounded">
                      Government of India MSME Certificate
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700">
                      <CheckCircle2 size={13} /> Verified
                    </span>
                  </div>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-[#0A222D] mt-1">
                    Udyam Registration Details &bull; {company.registrations.udyam}
                  </h3>
                </div>
              </div>

              <a
                href={`mailto:${company.email}?subject=${encodeURIComponent("Request for Official Udyam Registration Certificate - Jagdamba Profile")}&body=${encodeURIComponent("Hello Jagdamba Profile Team,\n\nPlease share the official Government of India Udyam Registration Certificate (UDYAM-GJ-24-0255189) for vendor onboarding and supplier audit.\n\nCompany Name:\nContact Person:\nRequirement Details:")}`}
                className="inline-flex items-center gap-2 rounded-lg bg-[#FD6200] hover:bg-[#E55500] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-colors shadow-xs shrink-0"
              >
                <Mail size={14} />
                <span>Request Certificate via Email</span>
              </a>
            </div>

            {/* Grid of verified Udyam fields */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="rounded-xl border border-slate-200/80 bg-white p-4">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                  <Building size={14} className="text-emerald-600" />
                  <span>Enterprise Name</span>
                </div>
                <p className="mt-1 text-sm font-bold text-[#0A222D]">
                  {company.registeredAs} Private Limited
                </p>
                <span className="inline-block mt-1 text-[11px] font-medium text-slate-500">
                  {company.registrations.constitution}
                </span>
              </div>

              <div className="rounded-xl border border-slate-200/80 bg-white p-4">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                  <Hash size={14} className="text-emerald-600" />
                  <span>Enterprise Type &amp; Activity</span>
                </div>
                <p className="mt-1 text-sm font-bold text-[#0A222D]">
                  {company.registrations.enterpriseType}
                </p>
                <span className="inline-block mt-1 text-[11px] font-medium text-slate-500">
                  Major: {company.registrations.majorActivity}
                </span>
              </div>

              <div className="rounded-xl border border-slate-200/80 bg-white p-4">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                  <Calendar size={14} className="text-emerald-600" />
                  <span>Registration &amp; Incorporation</span>
                </div>
                <p className="mt-1 text-sm font-bold text-[#0A222D]">
                  {company.registrations.udyamRegisteredOn}
                </p>
                <span className="inline-block mt-1 text-[11px] font-medium text-slate-500">
                  Inc. Date: {company.registrations.incorporationDate}
                </span>
              </div>

              <div className="rounded-xl border border-slate-200/80 bg-white p-4">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                  <MapPin size={14} className="text-emerald-600" />
                  <span>Statutory Authority &amp; DIC</span>
                </div>
                <p className="mt-1 text-sm font-bold text-[#0A222D]">
                  DIC: {company.registrations.dic}
                </p>
                <span className="inline-block mt-1 text-[11px] font-medium text-slate-500">
                  MSME-DFO: {company.registrations.msmeDfo}
                </span>
              </div>
            </div>

            {/* Address & NIC code */}
            <div className="mt-4 rounded-xl border border-slate-200/80 bg-white p-4 text-xs text-slate-600 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <p className="font-semibold text-slate-700">Official Registered Address as per Certificate:</p>
                <p className="mt-0.5 text-slate-600">504/1/1, Jagdamba Profile Pvt Ltd, M.I. Estate, Makarpura GIDC, Vadodara, Gujarat - 390010</p>
              </div>
              <div className="shrink-0 text-right sm:border-l sm:border-slate-200 sm:pl-4">
                <p className="font-semibold text-slate-700">National Industry Classification (NIC):</p>
                <p className="font-mono text-emerald-800 font-bold">25999 (Fabricated Metal Products)</p>
              </div>
            </div>
          </div>

          {/* 3. Statutory Reference Card */}
          <div className="mt-10 rounded-card border border-hairline-orange bg-orange-100/40 p-6 sm:p-7">
            <h3 className="font-display text-sm font-bold uppercase tracking-[0.05em] text-orange-800">
              Complete Statutory Registrations
            </h3>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <p className="text-xs font-medium text-ink-muted">ISO 9001:2015</p>
                <p className="mt-1 text-sm font-semibold text-ink-primary">
                  Valid until {company.registrations.isoValidUntil}
                </p>
                <p className="mt-0.5 text-xs text-slate-500">{company.registrations.iso}</p>
              </div>
              <div>
                <p className="text-xs font-medium text-slate-500">MSME / Udyam</p>
                <p className="mt-1 text-sm font-semibold text-[#0A222D]">{company.registrations.udyam}</p>
                <p className="mt-0.5 text-xs text-slate-500">PAN: {company.registrations.pan}</p>
              </div>
              <div>
                <p className="text-xs font-medium text-slate-500">GSTIN</p>
                <p className="mt-1 text-sm font-semibold text-[#0A222D]">{company.registrations.gst}</p>
                <p className="mt-0.5 text-xs text-slate-500">State: 24 (Gujarat)</p>
              </div>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-slate-500">
              Official certified documentation including ISO certifications, MSME registration records, and GST certificates are released upon request during formal vendor registration or RFQ evaluation. ISO validity is governed by periodic surveillance audit terms.
            </p>
          </div>
        </Container>
      </section>

      {/* 4. Vendor Support Desk */}
      <section className="bg-slate-50 py-16 border-t border-slate-200">
        <Container>
          <SectionHeading kicker="Vendor Support" title="Need custom compliance or documentation?" />
          <Reveal delay={0.1}>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-slate-600">
              Direct all vendor registration questionnaires and audit requests to{" "}
              <a href={`mailto:${company.email}`} className="font-semibold text-[#FD6200] underline">
                {company.email}
              </a>
              . Our compliance desk responds within 24 business hours.
            </p>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
