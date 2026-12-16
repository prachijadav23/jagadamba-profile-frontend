import { PageHero } from "@/components/layout/PageHero";
import { OurProductsShowcase } from "@/components/products/OurProductsShowcase";
import { OUR_PRODUCTS_INTRO } from "@/data/our-products";

export const metadata = {
  title: "Our Products",
  description:
    "Explore our complete steel portfolio — Hot Rolled Coils, Mild Steel Plates, High Tensile Plates, Boiler Quality Plates, Alloy Steel Plates, Wear Resistant Plates, Chequered Plates, Carbon Steel Plates, Cold Rolled Coils, Structural Angles, Channels, Beams & Round Bars.",
};

const heroMetrics = [
  { label: "Product Categories", value: "13 Lines" },
  { label: "Plate Series", value: "Up to 350 mm" },
  { label: "Structural & Coils", value: "HR · CR · ISMC · ISMB" },
  { label: "Traceability", value: "100% MTC Backed" },
];

export default function OurProductsPage() {
  return (
    <>
      <PageHero
        eyebrow={OUR_PRODUCTS_INTRO.eyebrow}
        title={OUR_PRODUCTS_INTRO.title}
        subtitle={OUR_PRODUCTS_INTRO.description}
      >
        <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-3xl">
          {heroMetrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-xl border border-white/15 bg-white/[0.06] backdrop-blur-sm px-4 py-3"
            >
              <span className="block text-[11px] font-bold uppercase tracking-wider text-[#FD6200]">
                {metric.label}
              </span>
              <span className="mt-0.5 block text-sm sm:text-base font-extrabold text-white">
                {metric.value}
              </span>
            </div>
          ))}
        </div>
      </PageHero>
      <OurProductsShowcase />
    </>
  );
}
