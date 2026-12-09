import { Marquee } from "@/components/ui/Marquee";

const capabilities = [
  "Steel Plates",
  "CNC Profile Cutting",
  "12 kW Laser Cutting",
  "CNC Drilling",
  "Oxy-Fuel Cutting",
  "Ultrasonic Testing",
  "Thickness Meter",
  "20T Overhead Cranes",
  "Hydra Loading",
  "Full Logistics",
  "Mill Traceability",
  "Project Dispatch",
];

const millBrands = [
  "JINDAL STEEL AND POWER",
  "TATA STEEL",
  "JSW STEEL",
  "SAIL",
  "AM/NS INDIA",
  "POSCO INDIA",
  "NMDC STEEL LIMITED",
  "EVONITH STEEL",
  "NAMCO STEEL",
  "CHINA STEEL",
  "UTTAM",
];

export function TickerSection() {
  return (
    <section className="border-y border-[#143B4E] bg-[#0A222D] py-4 text-white overflow-hidden select-none">
      {/* Row 1: Processing Capabilities */}
      <div className="relative flex overflow-x-hidden [mask-image:linear-gradient(to_right,transparent,white_10%,white_90%,transparent)]">
        <Marquee duration={36} className="gap-0 py-1">
          {[...capabilities, ...capabilities].map((cap, i) => (
            <span
              key={i}
              className="inline-flex shrink-0 items-center gap-3 px-5 text-xs font-bold uppercase tracking-[0.16em] text-slate-200"
            >
              <span className="text-[#FD6200] font-black text-xs">◆</span>
              <span>{cap}</span>
            </span>
          ))}
        </Marquee>
      </div>

      {/* Row 2: Steel From Leading Mills */}
      <div className="mt-2.5 pt-2.5 border-t border-white/10 relative flex overflow-x-hidden [mask-image:linear-gradient(to_right,transparent,white_10%,white_90%,transparent)]">
        <Marquee duration={40} reverse className="gap-0 py-0.5">
          {[...millBrands, ...millBrands].map((mill, i) => (
            <span
              key={i}
              className="inline-flex shrink-0 items-center gap-3 px-5 text-[11px] font-extrabold uppercase tracking-[0.18em] text-slate-300 hover:text-white transition-colors"
            >
              <span className="text-[#FD6200] font-black text-[10px]">&bull;</span>
              <span>{mill}</span>
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}

