import type { Metadata } from "next";
import Image from "next/image";
import {
  Mail,
  Phone,
  MapPin,
  MessageCircle,
  Truck,
  Cog,
  TrendingUp,
  ShieldCheck,
  Clock,
  User,
  ArrowUpRight,
  Award,
  Crown,
  QrCode,
} from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/ui/Container";
import { ContactForm } from "@/components/forms/ContactForm";
import { PlantQr } from "@/components/contact/PlantQr";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { company, departmentContacts, owners } from "@/data/company";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Direct lines for Jagdamba Profile Pvt. Ltd. — Sales & New Inquiries, Technical & TC Support, Production Floor, and Dispatch & Logistics.",
};

const iconMap = {
  Truck,
  Cog,
  TrendingUp,
  ShieldCheck,
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact Directory"
        title="Direct Department Access & Leadership"
        subtitle="Call or WhatsApp our owners and department heads directly for swift turnaround on steel orders, cutting jobs, and certifications."
      />

      {/* 1. Quick Corporate Reach Bar */}
      <section className="border-b border-slate-200 bg-slate-50/70 py-10">
        <Container>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {/* Address */}
            <Reveal>
              <div className="flex h-full items-start gap-3.5 rounded-xl border border-slate-200 bg-white p-5 shadow-xs transition-shadow hover:shadow-md">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#FD6200]/10 text-[#FD6200]">
                  <MapPin size={20} strokeWidth={2.2} />
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Facility Yard &amp; Office
                  </p>
                  <p className="mt-1 text-sm font-bold text-[#0F303F]">
                    {company.address.line1}
                  </p>
                  <p className="text-xs text-slate-500">
                    {company.address.line2}
                  </p>
                  <a
                    href={`https://www.google.com/maps?q=${encodeURIComponent(company.address.mapQuery)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#FD6200] hover:underline"
                  >
                    <span>Open in Google Maps</span>
                    <ArrowUpRight size={12} />
                  </a>
                </div>
              </div>
            </Reveal>

            {/* Email */}
            <Reveal delay={0.06}>
              <div className="flex h-full items-start gap-3.5 rounded-xl border border-slate-200 bg-white p-5 shadow-xs transition-shadow hover:shadow-md">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#0A222D]/10 text-[#0A222D]">
                  <Mail size={20} strokeWidth={2.2} />
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Central Email Desk
                  </p>
                  <a
                    href={`mailto:${company.email}`}
                    className="mt-1 block text-sm font-bold text-[#0F303F] hover:text-[#FD6200] transition-colors"
                  >
                    {company.email}
                  </a>
                  <p className="mt-1 text-xs text-slate-500">
                    Direct RFQ, drawings (DXF/DWG/PDF) &amp; vendor documentation
                  </p>
                </div>
              </div>
            </Reveal>

            {/* Working Hours & WhatsApp */}
            <Reveal delay={0.12}>
              <div className="flex h-full items-start gap-3.5 rounded-xl border border-slate-200 bg-white p-5 shadow-xs transition-shadow hover:shadow-md sm:col-span-2 lg:col-span-1">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-600">
                  <Clock size={20} strokeWidth={2.2} />
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Plant Operating Hours
                  </p>
                  <p className="mt-1 text-sm font-bold text-[#0F303F]">
                    Mon &ndash; Sat: 8:00 AM &ndash; 8:00 PM
                  </p>
                  <a
                    href={`https://wa.me/${company.whatsapp}?text=${encodeURIComponent("Hello Jagdamba Profile, I have an inquiry.")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 hover:text-emerald-700"
                  >
                    <MessageCircle size={13} />
                    <span>WhatsApp Desk: {company.whatsappDisplay}</span>
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* 2. DEDICATED OWNERSHIP & LEADERSHIP SECTION */}
      <section className="py-14 sm:py-16 bg-gradient-to-b from-white to-slate-50/70 border-b border-slate-200">
        <Container>
          <div className="max-w-2xl mb-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#0A222D] text-[#FD6200] text-xs font-mono font-bold uppercase tracking-wider mb-2.5">
              <Crown size={14} className="text-[#FD6200]" />
              <span>Company Ownership &amp; Executive Leadership</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0F303F]">
              Company <span className="text-[#FD6200]">Leadership</span>
            </h2>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              Founding vision, strategic steel procurement, corporate governance, and high-volume project partnerships.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl">
            {owners.map((owner, idx) => (
              <Reveal key={owner.name} delay={idx * 0.08}>
                <div className="hover-lift relative overflow-hidden rounded-2xl border-2 border-[#0A222D]/15 bg-white p-6 shadow-md hover:border-[#FD6200] hover:shadow-xl sm:p-7">
                  {/* Subtle top industrial accent strip */}
                  <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#0A222D] via-[#FD6200] to-[#0A222D]" />
                  
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0A222D] text-[#FD6200] shadow-sm">
                        <Award size={22} strokeWidth={2.2} />
                      </div>
                      <div>
                        <h3 className="font-display text-xl font-bold text-[#0F303F] mt-0.5">
                          {owner.name}
                        </h3>
                      </div>
                    </div>
                  </div>

                  <p className="mt-2 text-xs font-semibold text-slate-500">
                    {owner.title}
                  </p>

                  <p className="mt-2.5 text-xs text-slate-600 leading-relaxed">
                    {owner.bio}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Direct Line: Sales & New Inquiries Desk + Faster Quotation Checklist */}
          <div className="mt-12 border-t border-slate-200/90 pt-10">
            <Reveal>
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#FD6200]">
                DIRECT LINE
              </span>
              <h3 className="mt-1 font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0A222D]">
                Sales &amp; New Inquiries <span className="text-[#FD6200]">Desk</span>
              </h3>
              <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                Call our Sales &amp; New Inquiries desk directly for new orders, steel plates, CNC cutting, and quotations.
              </p>
            </Reveal>

            {/* Featured Sales Desk Horizontal Card */}
            <Reveal delay={0.08}>
              <div className="mt-6 overflow-hidden rounded-2xl border-2 border-[#FD6200]/55 bg-gradient-to-r from-[#FFFDF9] via-white to-[#FFF8F1] shadow-md transition-all duration-300 hover:border-[#FD6200] hover:shadow-xl">
                <div className="h-1.5 w-full bg-gradient-to-r from-[#FD6200] via-orange-500 to-[#FD6200]" />
                <div className="flex flex-col gap-5 p-5 sm:p-7 md:flex-row md:items-center md:justify-between">
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#FD6200] text-white shadow-sm">
                      <TrendingUp size={22} strokeWidth={2.3} />
                    </div>
                    <div>
                      <p className="font-display text-sm sm:text-base font-extrabold uppercase tracking-wide text-[#0A222D]">
                        SALES &amp; NEW INQUIRIES
                      </p>
                      <p className="mt-0.5 text-xs sm:text-sm font-medium text-slate-500">
                        New Orders, Plates &amp; Quotes
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5 md:border-l md:border-slate-200 md:pl-8">
                    <User size={18} className="mt-1 shrink-0 text-[#FD6200]" />
                    <div>
                      <p className="font-display text-lg sm:text-xl font-bold text-[#0A222D]">
                        Kunj Darji
                      </p>
                      <a
                        href="tel:+918799617254"
                        className="font-mono text-base sm:text-lg font-extrabold text-[#FD6200] hover:underline"
                      >
                        +91 87996 17254
                      </a>
                    </div>
                  </div>

                  <a
                    href="tel:+918799617254"
                    className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#FD6200] px-7 py-3.5 text-sm font-bold text-white shadow-md shadow-orange-500/20 transition-all hover:bg-[#E55500] hover:-translate-y-0.5 active:scale-95"
                  >
                    <Phone size={16} strokeWidth={2.4} />
                    <span>Call Now</span>
                  </a>
                </div>
              </div>
            </Reveal>

            {/* Faster Quotation Checklist Strip */}
            <Reveal delay={0.14}>
              <div className="mt-5 rounded-xl border border-slate-200 border-t-[3px] border-t-[#FD6200] bg-slate-50/90 p-5 shadow-xs sm:px-6">
                <p className="font-mono text-xs font-extrabold uppercase tracking-wider text-[#0A222D]">
                  FOR FASTER QUOTATION, SHARE:
                </p>
                <p className="mt-2 text-xs font-medium leading-relaxed text-slate-600 sm:text-sm">
                  Material Grade &amp; Standard &nbsp;&middot;&nbsp; Thickness &amp; Size or DXF/CAD File &nbsp;&middot;&nbsp; Piece Quantity &amp; Weight &nbsp;&middot;&nbsp; Supply Mode (Material + Cut / Job Work) &nbsp;&middot;&nbsp; MTC / UT / NABL / TPI Scope
                </p>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* 3. Direct Department Contacts Directory (Matches Contact Card) */}
      <section className="py-16 sm:py-20 bg-white">
        <Container>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10 pb-6 border-b border-slate-200">
            <SectionHeading
              kicker="DIRECT LINES"
              title={
                <span>
                  Client Inquiry &amp; Operations <span className="text-[#FD6200]">Desk</span>
                </span>
              }
              subtitle="Call the right desk directly for new orders, technical and TC support, production status, and dispatch."
            />
            <div className="hidden sm:inline-flex items-center gap-2 rounded-lg bg-[#0A222D] text-white px-3.5 py-2 text-xs font-bold tracking-wider uppercase">
              <span className="w-2 h-2 rounded-full bg-[#FD6200] animate-pulse" />
              <span>Operational Lines</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {departmentContacts.map((contact, idx) => {
              const IconComponent = iconMap[contact.icon as keyof typeof iconMap] || Phone;

              return (
                <Reveal key={contact.department} delay={idx * 0.04}>
                  <div className="group relative flex h-full flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-[#FD6200]/40 hover:shadow-lg">
                    {/* Top: Department Header & Icon */}
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-50 text-[#FD6200] transition-colors group-hover:bg-[#FD6200] group-hover:text-white">
                            <IconComponent size={16} strokeWidth={2.2} />
                          </div>
                          <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#0A222D]">
                            {contact.department}
                          </span>
                        </div>
                      </div>

                      {/* Contact Person Name */}
                      <div className="mt-3.5 flex items-center gap-2 border-t border-slate-100 pt-3">
                        <User size={14} className="shrink-0 text-slate-400" />
                        <h3 className="font-display text-base font-bold text-[#0F303F]">
                          {contact.name}
                        </h3>
                      </div>

                      {/* Phone Number Display */}
                      <p className="mt-1 font-mono text-xs font-bold text-slate-600 pl-5">
                        {contact.phoneDisplay}
                      </p>
                    </div>

                    {/* Bottom Action Button: Direct Call Only */}
                    <div className="mt-5 pt-3 border-t border-slate-100">
                      <a
                        href={`tel:+91${contact.phone}`}
                        className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#0A222D] px-3 py-2.5 text-xs font-bold text-white transition-all hover:bg-[#FD6200] shadow-xs active:scale-98"
                      >
                        <Phone size={13} strokeWidth={2.4} />
                        <span>Call</span>
                      </a>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      {/* 4. Inquiry Form & Facility Map */}
      <section className="bg-slate-50 py-16 sm:py-20 border-t border-slate-200">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Left Column: Location, Map & Access */}
            <div className="lg:col-span-5">
              <Reveal>
                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
                  <h3 className="font-display text-lg font-bold text-[#0F303F]">
                    Factory Location &amp; Dispatch Yard
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">
                    Situated in the core engineering industrial zone of GIDC Makarpura, Vadodara. Direct access for heavy multi-axle trailers, with 5 Nos. 20-ton overhead cranes for continuous loading.
                  </p>

                  <div className="mt-4 flex flex-col gap-2.5 text-xs text-slate-600 border-t border-slate-100 pt-3.5">
                    <div className="flex items-start gap-2">
                      <MapPin size={14} className="shrink-0 text-[#FD6200] mt-0.5" />
                      <span><strong>Address:</strong> {company.address.full}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Mail size={14} className="shrink-0 text-[#FD6200]" />
                      <a href={`mailto:${company.email}`} className="font-semibold text-[#0A222D] hover:underline">
                        {company.email}
                      </a>
                    </div>
                  </div>

                  {/* Map and compact plant QR */}
                  <div className="mt-5 overflow-hidden rounded-xl border border-slate-200 bg-white">
                    <div className="grid grid-cols-1 min-[480px]:grid-cols-[1fr_118px]">
                      <div className="relative h-48 min-[480px]:h-full min-[480px]:min-h-[168px] bg-slate-100">
                        <iframe
                          title="Jagdamba Profile plant on Google Maps"
                          src={`https://maps.google.com/maps?q=${encodeURIComponent(company.address.mapQuery)}&z=15&output=embed`}
                          className="absolute inset-0 h-full w-full border-0"
                          loading="lazy"
                          referrerPolicy="no-referrer-when-downgrade"
                        />
                      </div>
                      <div className="flex flex-row min-[480px]:flex-col items-center justify-center gap-3 border-t min-[480px]:border-l min-[480px]:border-t-0 border-slate-200 bg-gradient-to-b from-white to-orange-50/40 p-3">
                        <PlantQr />
                        <div className="min-w-0 text-left min-[480px]:text-center">
                          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#0A222D]">
                            <QrCode size={13} className="shrink-0 text-[#FD6200]" />
                            <span>Scan to navigate</span>
                          </span>
                          <a
                            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(company.address.mapQuery)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-2 inline-flex items-center gap-1 rounded-md bg-[#0A222D] px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#FD6200]"
                          >
                            <MapPin size={11} />
                            <span>Open Maps</span>
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Right Column: Contact & RFQ Form */}
            <div className="lg:col-span-7">
              <div className="relative mb-5 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
                <div className="pointer-events-none absolute -left-10 -top-12 h-32 w-32 rounded-full bg-[#FD6200]/15 blur-2xl" />
                <div className="pointer-events-none absolute -right-8 bottom-0 h-24 w-24 rounded-full bg-[#0A222D]/5 blur-2xl" />
                <div className="relative flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:gap-5 sm:p-5">
                  <div className="relative flex h-[76px] w-full max-w-[220px] shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-200/80 bg-gradient-to-br from-white via-white to-orange-50/80 px-4 shadow-sm">
                    <span className="absolute inset-y-3 left-0 w-1 rounded-r-full bg-gradient-to-b from-[#0A222D] via-[#FD6200] to-[#0A222D]" />
                    <Image
                      src="/images/logo-tight.png"
                      alt="Jagdamba Profile Pvt. Ltd."
                      width={280}
                      height={64}
                      className="h-12 w-auto object-contain"
                    />
                  </div>
                  <div className="min-w-0">
                    <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#FD6200]">
                      {"//"} ONLINE REQUIREMENT
                    </span>
                    <h3 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-[#0F303F]">
                      Send Your Requirement
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-500 sm:text-sm">
                      Fill in your details or inquiry below. Our sales and engineering desk will respond promptly.
                    </p>
                  </div>
                </div>
                <div className="h-1 bg-gradient-to-r from-[#0A222D] via-[#FD6200] to-[#0A222D]" />
              </div>
              <ContactForm />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
