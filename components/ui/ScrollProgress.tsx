"use client";

import { useEffect, useRef } from "react";
import { ArrowUp } from "lucide-react";

const RING = 113.1;

export function ScrollProgress() {
  const barRef = useRef<HTMLDivElement>(null);
  const circleRef = useRef<SVGCircleElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const bar = barRef.current;
    const circle = circleRef.current;
    const button = buttonRef.current;
    let frame = 0;
    let shown = false;

    const paint = () => {
      frame = 0;
      const root = document.documentElement;
      const max = root.scrollHeight - root.clientHeight;
      const progress = max > 0 ? Math.min(1, root.scrollTop / max) : 0;

      if (bar) bar.style.transform = `scaleX(${progress})`;
      if (circle) circle.style.strokeDashoffset = String(RING - RING * progress);

      const nextShown = root.scrollTop > 350;
      if (button && nextShown !== shown) {
        shown = nextShown;
        button.style.opacity = nextShown ? "1" : "0";
        button.style.pointerEvents = nextShown ? "auto" : "none";
        button.style.transform = nextShown ? "translateY(0)" : "translateY(8px)";
      }
    };

    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(paint);
    };

    paint();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <>
      <div
        ref={barRef}
        aria-hidden
        className="pointer-events-none fixed left-0 right-0 top-0 z-[9999] h-[3px] origin-left scale-x-0 bg-gradient-to-r from-[#02496E] via-[#FD6200] to-orange-400"
      />

      <button
        ref={buttonRef}
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Scroll back to top"
        style={{ opacity: 0, pointerEvents: "none", transform: "translateY(8px)" }}
        className="fixed bottom-[calc(7.25rem+env(safe-area-inset-bottom))] right-4 z-40 flex h-10 w-10 items-center justify-center rounded-full border border-[#143B4E] bg-[#0A222D] text-white shadow-card transition-[opacity,transform,color,border-color] duration-200 hover:border-[#FD6200] hover:text-[#FD6200] lg:bottom-[5.25rem] lg:right-6"
      >
        <svg className="absolute inset-0 h-full w-full -rotate-90 p-1" viewBox="0 0 44 44" aria-hidden>
          <circle cx="22" cy="22" r="18" stroke="currentColor" strokeWidth="2" fill="transparent" className="text-white/15" />
          <circle
            ref={circleRef}
            cx="22"
            cy="22"
            r="18"
            stroke="currentColor"
            strokeWidth="2.5"
            fill="transparent"
            strokeDasharray={RING}
            strokeDashoffset={RING}
            strokeLinecap="round"
            className="text-[#FD6200]"
          />
        </svg>
        <ArrowUp size={16} strokeWidth={2.5} className="relative z-10" />
      </button>
    </>
  );
}
