"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

export function Marquee({
  children,
  duration = 28,
  reverse = false,
  className,
}: {
  children: React.ReactNode;
  duration?: number;
  reverse?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        node.style.animationPlayState = entry.isIntersecting ? "running" : "paused";
      },
      { rootMargin: "160px" }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      data-reverse={reverse ? "true" : "false"}
      className={cn("marquee-track flex w-max", className)}
      style={{ ["--marquee-duration" as string]: `${duration}s` }}
    >
      {children}
    </div>
  );
}
