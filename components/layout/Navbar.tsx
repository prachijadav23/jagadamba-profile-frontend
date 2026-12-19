"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, MapPin, Phone, Mail } from "lucide-react";
import Image from "next/image";
import { primaryNav } from "@/data/navigation";
import { Container } from "@/components/ui/Container";
import { MobileDrawer } from "./MobileDrawer";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setDrawerOpen(false);
    setOpenMenu(null);
  }, [pathname]);

  const navItems = primaryNav;

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Top Information Bar: Deep Petrol Navy (#0A222D) with Vibrant Orange Accents (#FD6200) */}
      <div className="bg-[#0A222D] text-white text-[11px] sm:text-xs py-2 border-b border-[#143B4E]">
        <Container className="max-w-[1440px] px-4 sm:px-6 lg:px-6 xl:px-8 2xl:px-10">
          <div className="flex items-center justify-between gap-3">
            {/* Left: Industrial Tag & Location */}
            <div className="flex min-w-0 items-center gap-2.5 sm:gap-6">
              <span className="flex min-w-0 items-center gap-1.5 font-extrabold uppercase tracking-wider text-[#FD6200]">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#FD6200] animate-pulse" />
                <span className="truncate">STEEL PROCESSING &middot; VADODARA</span>
              </span>
              <span className="hidden md:flex items-center gap-1.5 text-slate-300">
                <MapPin size={12} className="text-[#FD6200] shrink-0" />
                <span>Vadodara, Gujarat, India</span>
              </span>
              <span className="hidden xl:inline-flex items-center gap-1.5 rounded-full border border-amber-400/40 bg-amber-400/10 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-[0.12em] text-amber-300 whitespace-nowrap">
                AN ISO 9001:2015 CERTIFIED COMPANY
              </span>
            </div>

            {/* Right: Working Hours / Direct Email / Quick Mobile Phone */}
            <div className="flex shrink-0 items-center gap-3 sm:gap-6">
              <span className="hidden lg:inline text-slate-400 font-medium">
                Mon - Sat: 8:00 AM - 8:00 PM
              </span>
              <span className="hidden lg:inline text-white/20">|</span>
              <a
                href="mailto:jagdambaprofile@gmail.com"
                className="hidden sm:flex items-center gap-1.5 text-white/90 hover:text-[#FD6200] transition-colors"
              >
                <Mail size={12} className="text-[#FD6200] shrink-0" />
                <span>jagdambaprofile@gmail.com</span>
              </a>
              <div className="sm:hidden flex items-center gap-1.5 text-[#FD6200] font-bold text-[11px]">
                <Phone size={11} className="shrink-0" />
                <a href="tel:+919824025001" className="hover:underline">+91 98240 25001</a>
              </div>
            </div>
          </div>
        </Container>
      </div>

      {/* Main Solid White Navbar */}
      <div className="bg-white text-[#0F303F] shadow-xs border-b border-slate-200">
        <Container className="max-w-[1440px] px-4 sm:px-6 lg:px-6 xl:px-8 2xl:px-10">
          <div className="flex min-h-[64px] flex-nowrap items-center justify-between gap-3 py-1.5 sm:min-h-[76px] sm:gap-4 sm:py-2 lg:min-h-[82px] xl:gap-6">
            {/* Official Horizontal Logo */}
            <Link href="/" className="group flex shrink-0 items-center select-none py-0.5">
              <Image
                src="/images/logo-tight.png"
                alt="Jagdamba Profile Pvt. Ltd."
                width={280}
                height={64}
                priority
                className="h-9 w-auto max-w-[156px] object-contain object-left transition-transform duration-200 group-hover:scale-102 sm:h-11 sm:max-w-[200px] lg:h-10 lg:max-w-none xl:h-11 2xl:h-[52px]"
              />
            </Link>

            {/* Clean Horizontal Navigation for Desktop */}
            <nav className="hidden shrink-0 lg:flex items-center gap-2.5 xl:gap-3.5 2xl:gap-5">
              {navItems.map((item) => {
                const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
                return (
                  <div
                    key={item.label}
                    className="relative py-2"
                    onMouseEnter={() => item.children && setOpenMenu(item.label)}
                    onMouseLeave={() => item.children && setOpenMenu(null)}
                  >
                    <Link
                      href={item.href}
                      data-active={isActive ? "true" : "false"}
                      className={cn(
                        "nav-underline relative flex items-center gap-1 whitespace-nowrap text-[12px] font-bold tracking-tight transition-colors xl:text-[13px] 2xl:text-sm",
                        isActive
                          ? "text-[#FD6200]"
                          : "text-[#0F303F] hover:text-[#FD6200]"
                      )}
                    >
                      <span>{item.label}</span>
                      {item.children && (
                        <ChevronDown
                          size={13}
                          strokeWidth={2.4}
                          className={`transition-transform duration-200 ${
                            openMenu === item.label ? "rotate-180 text-[#FD6200]" : "opacity-60"
                          }`}
                        />
                      )}
                    </Link>

                    {/* Dropdown Menu */}
                    <AnimatePresence>
                      {item.children && openMenu === item.label && (
                        <motion.div
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 4 }}
                          transition={{ duration: 0.18 }}
                          className="absolute left-0 top-full pt-2 w-64 z-50"
                        >
                          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white p-2 shadow-xl">
                            {item.children.map((child) => (
                              <Link
                                key={child.href}
                                href={child.href}
                                className="block rounded-lg px-3.5 py-2.5 text-xs font-semibold text-slate-700 transition-[background-color,color,transform] duration-200 hover:translate-x-1 hover:bg-orange-50 hover:text-[#FD6200]"
                              >
                                {child.label}
                              </Link>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </nav>

            {/* Signature Right Side for Desktop: Call Anytime Widget + Quote Button */}
            <div className="hidden shrink-0 items-center gap-2.5 xl:gap-3.5 2xl:gap-5 lg:flex">
              <a
                href="tel:+919824025001"
                aria-label="Call +91 98240 25001"
                className="inline-flex xl:hidden items-center justify-center w-9 h-9 rounded-lg bg-orange-50 text-[#FD6200] border border-orange-200 hover:bg-[#FD6200] hover:text-white transition-colors"
              >
                <Phone size={15} strokeWidth={2.4} />
              </a>

              <div className="hidden shrink-0 items-center gap-2 text-left whitespace-nowrap xl:flex">
                <div className="w-9 h-9 2xl:w-10 2xl:h-10 shrink-0 rounded-full bg-orange-50 border border-orange-200/80 flex items-center justify-center text-[#FD6200]">
                  <Phone size={15} strokeWidth={2.4} />
                </div>
                <div className="leading-tight">
                  <span className="block text-[9.5px] font-bold uppercase tracking-wider text-slate-400">
                    Call Anytime
                  </span>
                  <a
                    href="tel:+919824025001"
                    className="text-[12.5px] 2xl:text-sm font-extrabold text-[#0F303F] hover:text-[#FD6200] transition-colors block whitespace-nowrap"
                  >
                    +91 98240 25001
                  </a>
                </div>
              </div>

              <Link
                href="/quote"
                className="btn-shine relative inline-flex items-center justify-center whitespace-nowrap rounded-md bg-[#FD6200] px-3 py-2 text-[11px] font-bold uppercase tracking-wider text-white shadow-xs transition-[background-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:bg-[#E55500] hover:shadow-md active:translate-y-0 active:scale-[0.98] xl:px-4 xl:py-2.5 xl:text-xs 2xl:px-5"
              >
                Get A Quote
              </Link>
            </div>

            {/* Enhanced Mobile & Tablet Action Header Bar */}
            <div className="flex shrink-0 items-center gap-1.5 sm:gap-2 lg:hidden">
              <a
                href="tel:+919824025001"
                aria-label="Call Jagdamba Profile"
                className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg bg-orange-50 text-[#FD6200] border border-orange-200 text-xs font-bold hover:bg-[#FD6200] hover:text-white transition-colors"
              >
                <Phone size={13} strokeWidth={2.4} />
                <span className="hidden sm:inline">Call</span>
              </a>

              <Link
                href="/quote"
                className="inline-flex items-center justify-center whitespace-nowrap rounded-lg bg-[#FD6200] px-2.5 py-1.5 text-xs font-bold uppercase tracking-wider text-white shadow-xs transition-colors hover:bg-[#E55500] sm:px-4"
              >
                Quote
              </Link>

              <button
                type="button"
                aria-label="Open menu"
                onClick={() => setDrawerOpen(true)}
                className="grid h-9 w-9 sm:h-10 sm:w-10 place-items-center rounded-lg border border-slate-300 text-[#0F303F] hover:bg-slate-100 transition-colors"
              >
                <Menu size={19} />
              </button>
            </div>
          </div>
        </Container>
      </div>

      {/* Mobile Drawer */}
      <MobileDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
    </header>
  );
}
