import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone, MessageCircle } from "lucide-react";
import { company } from "@/data/company";
import { footerColumns } from "@/data/navigation";
import { Container } from "@/components/ui/Container";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#0A222D] pt-10 sm:pt-14 lg:pt-16 border-t-2 border-[#FD6200] text-white">
      {/* Background Technical Grid */}
      <div className="pointer-events-none absolute inset-0 bg-technical-grid opacity-20" />
      {/* Subtle Ambient Radial Glow */}
      <div className="pointer-events-none absolute -top-40 right-0 w-96 h-96 bg-[#FD6200]/10 rounded-full blur-3xl" />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-12 pb-8 sm:pb-10 lg:pb-12 border-b border-white/10">
          {/* Brand & Direct Contact: lg:col-span-5 */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <Link
                href="/"
                className="inline-block bg-white rounded-xl p-3 sm:p-4 shadow-sm max-w-[280px] sm:max-w-[320px] mb-4 hover:shadow-md transition-shadow group"
              >
                <Image
                  src="/images/logo-tight.png"
                  alt="Jagdamba Profile Pvt. Ltd."
                  width={280}
                  height={64}
                  className="h-12 sm:h-14 lg:h-16 w-auto object-contain transition-transform duration-200 group-hover:scale-102"
                />
              </Link>

              <p className="max-w-md text-xs sm:text-[13px] lg:text-sm leading-relaxed text-slate-300 text-justify">
                {company.description}
              </p>
            </div>

            {/* Quick Contact Cards: 2-column grid with glass effect */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-[13px] text-slate-300">
              <a
                href="tel:+919824025001"
                className="flex items-center gap-2.5 p-2 rounded-lg bg-white/[0.04] border border-white/10 hover:border-[#FD6200]/50 hover:bg-white/[0.08] transition-all group"
              >
                <div className="w-7 h-7 rounded-md bg-[#FD6200]/15 flex items-center justify-center text-[#FD6200] shrink-0 group-hover:bg-[#FD6200] group-hover:text-white transition-colors">
                  <Phone size={13} strokeWidth={2.2} />
                </div>
                <div className="truncate">
                  <span className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider">Inquiry Number</span>
                  <span className="text-slate-200 group-hover:text-white font-medium">+91 98240 25001</span>
                </div>
              </a>

              <a
                href={`mailto:${company.email}`}
                className="flex items-center gap-2.5 p-2 rounded-lg bg-white/[0.04] border border-white/10 hover:border-[#FD6200]/50 hover:bg-white/[0.08] transition-all group"
              >
                <div className="w-7 h-7 rounded-md bg-[#FD6200]/15 flex items-center justify-center text-[#FD6200] shrink-0 group-hover:bg-[#FD6200] group-hover:text-white transition-colors">
                  <Mail size={13} strokeWidth={2.2} />
                </div>
                <div className="truncate">
                  <span className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider">Email Inquiry</span>
                  <span className="text-slate-200 group-hover:text-white font-medium truncate block">{company.email}</span>
                </div>
              </a>

              <a
                href="https://wa.me/919824025001"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 p-2 rounded-lg bg-white/[0.04] border border-white/10 hover:border-[#FD6200]/50 hover:bg-white/[0.08] transition-all group"
              >
                <div className="w-7 h-7 rounded-md bg-emerald-500/15 flex items-center justify-center text-emerald-400 shrink-0 group-hover:bg-emerald-500 group-hover:text-white transition-colors">
                  <MessageCircle size={13} strokeWidth={2.2} />
                </div>
                <div className="truncate">
                  <span className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider">WhatsApp Desk</span>
                  <span className="text-slate-200 group-hover:text-white font-medium">+91 98240 25001</span>
                </div>
              </a>

              <div className="flex items-center gap-2.5 p-2 rounded-lg bg-white/[0.04] border border-white/10 text-slate-300">
                <div className="w-7 h-7 rounded-md bg-[#FD6200]/15 flex items-center justify-center text-[#FD6200] shrink-0">
                  <MapPin size={13} strokeWidth={2.2} />
                </div>
                <div className="truncate">
                  <span className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider">Facility Yard</span>
                  <span className="text-slate-200 font-medium truncate block">Makarpura, Vadodara</span>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Columns: 2 cols on mobile, 4 cols on tablet & desktop */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-6 lg:gap-8">
            {footerColumns.map((col) => (
              <div key={col.title}>
                <h4 className="font-display text-xs sm:text-[13px] lg:text-sm font-bold uppercase tracking-wider text-[#FD6200] mb-3 sm:mb-4 border-b border-white/10 pb-2">
                  {col.title}
                </h4>
                <ul className="flex flex-col gap-1.5 sm:gap-2">
                  {col.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="link-sweep inline-flex items-center py-0.5 text-xs leading-snug text-slate-300 hover:translate-x-1 hover:text-[#FD6200] sm:text-[13px] lg:text-sm"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Bar: Copyright & Certification */}
        <div className="flex flex-col items-center justify-between gap-2.5 py-4 text-center text-xs text-slate-400 sm:flex-row sm:flex-wrap sm:py-5 sm:text-left sm:text-[13px] lg:pr-[19.5rem]">
          <p>&copy; {new Date().getFullYear()} Jagdamba Profile Pvt. Ltd. All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-end">
            <span className="inline-flex max-w-full flex-wrap items-center justify-center gap-1.5 rounded-md border border-amber-400/30 bg-amber-400/10 px-2.5 py-1 text-center text-xs font-bold uppercase tracking-wider text-amber-300">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span>AN ISO 9001:2015 CERTIFIED COMPANY</span>
            </span>
            <span className="inline-flex max-w-full flex-wrap items-center justify-center gap-1.5 rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-center text-xs font-medium text-slate-300">
              <span>{company.registrations.iso}</span>
            </span>
          </div>
        </div>
      </Container>

      {/* Signature Industrial Bottom Strip with clearance for mobile bottom dock */}
      <div className="border-t border-[#143B4E] bg-[#06151D] px-3 py-2.5 pb-[calc(7rem+env(safe-area-inset-bottom))] font-sans text-xs font-semibold text-white sm:px-4 sm:py-3 sm:text-[13px] lg:pb-3">
        <Container>
          <div className="flex flex-col items-center justify-between gap-1.5 text-center sm:flex-row sm:flex-wrap sm:gap-2.5 sm:text-left lg:pr-[19.5rem]">
            <div className="flex max-w-full flex-wrap items-center justify-center gap-x-3 gap-y-1 text-slate-300 sm:gap-x-4">
              <span className="font-bold text-white hover:text-[#FD6200] transition-colors">
                www.jagdambaprofile.com
              </span>
              <span className="opacity-40">&bull;</span>
              <a href="tel:+919824025001" className="font-bold text-[#FD6200] hover:underline">
                +91 98240 25001
              </a>
            </div>
            <div className="flex max-w-full flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-xs font-bold tracking-wider text-slate-300 sm:text-[13px]">
              <span className="text-white">JAGDAMBA PROFILE PVT. LTD.</span>
              <span className="opacity-40">&bull;</span>
              <span className="text-[#FD6200]">VADODARA, GUJARAT</span>
            </div>
          </div>
        </Container>
      </div>
    </footer>
  );
}
