import { company } from "@/data/company";

export function LegacyCredit() {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-12">
      <p className="text-[17px] font-medium leading-snug text-[#243B53] sm:text-lg">
        {company.legacyCopyright}
      </p>
      <p className="text-[17px] font-medium leading-snug text-[#243B53] sm:text-lg">
        {company.legacyLine}
      </p>
    </div>
  );
}
