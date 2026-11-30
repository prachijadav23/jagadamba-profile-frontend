"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { X } from "lucide-react";

export function PlantQr() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open plant QR code larger"
        className="h-[88px] w-[88px] shrink-0 cursor-pointer rounded-lg border border-slate-200 bg-white p-1.5 shadow-sm transition-all hover:border-[#FD6200] hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FD6200]"
      >
        <Image
          src="/images/qr-code.png"
          alt=""
          width={160}
          height={160}
          className="h-full w-full object-contain"
        />
      </button>

      {open && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[#06151D]/70 p-4 backdrop-blur-sm"
          onClick={() => setOpen(false)}
          role="presentation"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Plant QR code"
            onClick={(event) => event.stopPropagation()}
            className="relative w-full max-w-[360px] overflow-hidden rounded-2xl border border-white/10 bg-white shadow-2xl"
          >
            <div className="h-1 bg-gradient-to-r from-[#0A222D] via-[#FD6200] to-[#0A222D]" />
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close QR code"
              className="absolute right-3 top-4 grid h-8 w-8 place-items-center rounded-full border border-slate-200 bg-white text-slate-500 transition-colors hover:border-[#FD6200] hover:text-[#FD6200]"
            >
              <X size={16} />
            </button>
            <div className="flex flex-col items-center px-6 pb-6 pt-7 text-center">
              <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#FD6200]">
                Scan to navigate
              </p>
              <h3 className="mt-1 font-display text-lg font-extrabold text-[#0F303F]">
                Plant QR Code
              </h3>
              <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
                <Image
                  src="/images/qr-code.png"
                  alt="Jagdamba Profile plant QR code"
                  width={480}
                  height={480}
                  className="h-[260px] w-[260px] object-contain sm:h-[280px] sm:w-[280px]"
                />
              </div>
              <p className="mt-3 max-w-[240px] text-xs leading-relaxed text-slate-500">
                Point your camera at this code to open the Makarpura GIDC plant location.
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
