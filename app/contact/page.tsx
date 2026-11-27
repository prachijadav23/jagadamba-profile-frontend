import type { Metadata } from "next";
import {
  Mail,
  Phone,
  MapPin,
  MessageCircle,
  Truck,
  Cog,
  TrendingUp,
  Receipt,
  ShieldCheck,
  Coins,
  Users,
  IndianRupee,
  Clock,
  User,
  ArrowUpRight,
  Shield,
  Award,
  Crown,
} from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/ui/Container";
import { ContactForm } from "@/components/forms/ContactForm";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { company, departmentContacts, owners } from "@/data/company";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Direct contact lines for Jagdamba Profile Pvt. Ltd. Owners (Dilipbhai Patel & Ansh Patel) and department heads in Dispatch, Production, Sales, Billing, TC, and Accounts.",
};

const iconMap = {
  Truck,
  Cog,
  TrendingUp,
  Receipt,
  ShieldCheck,
  Coins,
  Users,
  IndianRupee,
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
              Direct Contact with the <span className="text-[#FD6200]">Owners</span>
            </h2>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              For executive inquiries, strategic steel procurement, corporate agreements, and high-volume project partnerships.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl">
            {owners.map((owner, idx) => (
              <Reveal key={owner.name} delay={idx * 0.08}>
                <div className="relative overflow-hidden rounded-2xl border-2 border-[#0A222D]/15 bg-white p-6 sm:p-7 shadow-md transition-all duration-300 hover:border-[#FD6200] hover:shadow-xl">
                  {/* Subtle top industrial accent strip */}
                  <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#0A222D] via-[#FD6200] to-[#0A222D]" />
                  
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0A222D] text-[#FD6200] shadow-sm">
                        <Award size={22} strokeWidth={2.2} />
                      </div>
                      <div>
                        <span className="inline-block rounded bg-orange-50 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#FD6200] border border-orange-200">
                          {owner.role}
                        </span>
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

                  <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                    <div>
                      <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        Owner Direct Mobile
                      </span>
                      <span className="font-mono text-base font-extrabold text-[#0A222D]">
                        {owner.phoneDisplay}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <a
                        href={`tel:+91${owner.phone}`}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#0A222D] px-3.5 py-2 text-xs font-bold text-white transition-all hover:bg-[#FD6200] shadow-xs active:scale-95"
                      >
                        <Phone size={13} strokeWidth={2.4} />
                        <span>Call</span>
                      </a>
                      <a
                        href={`https://wa.me/91${owner.phone}?text=${encodeURIComponent(`Hello ${owner.name}, I am reaching out to discuss a steel project requirement.`)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-300 bg-emerald-50 px-3.5 py-2 text-xs font-bold text-emerald-700 transition-all hover:bg-emerald-600 hover:text-white shadow-xs active:scale-95"
                      >
                        <MessageCircle size={13} strokeWidth={2.4} />
                        <span>WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* 3. Direct Department Contacts Directory (Matches Contact Card) */}
      <section className="py-16 sm:py-20 bg-white">
        <Container>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10 pb-6 border-b border-slate-200">
            <SectionHeading
              kicker="PLEASE CONTACT"
              title={
                <span>
                  Key Department <span className="text-[#FD6200]">Contacts</span>
                </span>
              }
              subtitle="Right people for a stronger tomorrow. Connect directly with our team members for fastest assistance on dispatch, production, billing and accounts."
            />
            <div className="hidden sm:inline-flex items-center gap-2 rounded-lg bg-[#0A222D] text-white px-3.5 py-2 text-xs font-bold tracking-wider uppercase">
              <span className="w-2 h-2 rounded-full bg-[#FD6200] animate-pulse" />
              <span>Operational Lines</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {departmentContacts.map((contact, idx) => {
              const IconComponent = iconMap[contact.icon as keyof typeof iconMap] || Phone;
              const waText = encodeURIComponent(
                `Hello ${contact.name}, I am reaching out regarding Jagdamba Profile ${contact.department}.`
              );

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

                    {/* Bottom Action Buttons: Call & WhatsApp */}
                    <div className="mt-5 grid grid-cols-2 gap-2 pt-3 border-t border-slate-100">
                      <a
                        href={`tel:+91${contact.phone}`}
                        className="flex items-center justify-center gap-1.5 rounded-lg bg-[#0A222D] px-2.5 py-2 text-xs font-bold text-white transition-colors hover:bg-[#FD6200]"
                      >
                        <Phone size={12} strokeWidth={2.4} />
                        <span>Call</span>
                      </a>
                      <a
                        href={`https://wa.me/91${contact.phone}?text=${waText}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-2 text-xs font-bold text-emerald-700 transition-colors hover:bg-emerald-600 hover:text-white"
                      >
                        <MessageCircle size={12} strokeWidth={2.4} />
                        <span>WhatsApp</span>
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

                  {/* Google Map Embed */}
                  <div className="mt-5 aspect-video overflow-hidden rounded-xl border border-slate-200">
                    <iframe
                      title="Jagdamba Profile location map"
                      src={`https://www.google.com/maps?q=${encodeURIComponent(company.address.mapQuery)}&output=embed`}
                      className="h-full w-full"
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Right Column: Contact & RFQ Form */}
            <div className="lg:col-span-7">
              <div className="mb-4">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#FD6200]">
                  {"//"} ONLINE REQUIREMENT
                </span>
                <h3 className="font-display text-2xl font-extrabold text-[#0F303F] mt-1">
                  Send Your Requirement
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  Fill in your details or inquiry below. Our sales and engineering desk will respond promptly.
                </p>
              </div>
              <ContactForm />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
