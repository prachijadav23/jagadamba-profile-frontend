import { PageHero } from "@/components/layout/PageHero";
import { OurProductsShowcase } from "@/components/products/OurProductsShowcase";
import { OUR_PRODUCTS_INTRO } from "@/data/our-products";

export const metadata = {
  title: "Our Products",
  description:
    "Explore our complete steel portfolio — Hot Rolled Coils, Mild Steel Plates, High Tensile Plates, Boiler Quality Plates, Alloy Steel Plates, Wear Resistant Plates, Chequered Plates, Carbon Steel Plates, Cold Rolled Coils, Structural Angles, Channels, Beams & Round Bars.",
};

export default function OurProductsPage() {
  return (
    <>
      <PageHero
        eyebrow={OUR_PRODUCTS_INTRO.eyebrow}
        title={OUR_PRODUCTS_INTRO.title}
        subtitle={OUR_PRODUCTS_INTRO.description}
      />
      <OurProductsShowcase />
    </>
  );
}
