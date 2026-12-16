import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { Button } from "@/components/ui/Button";
import { InfrastructureShowcase } from "@/components/sections/infrastructure/InfrastructureShowcase";

export const metadata: Metadata = {
  title: "Infrastructure & Capacity",
  description:
    "A 75,000 sq. ft. facility with covered processing, open steel plate storage, 5 Nos. 20 Ton EOT cranes and 8 CNC profile cutting machines in Vadodara, Gujarat.",
};

export default function InfrastructurePage() {
  return (
    <>
      <PageHero
        eyebrow="Infrastructure"
        title="Built for Today. Ready for Tomorrow."
        subtitle="Strong stock, strong machines, strong delivery support — infrastructure that handles both bulk steel requirements and customized profile-cut components."
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href="/machinery" showArrow>
            See Machinery
          </Button>
          <Button href="/quote" variant="secondary">
            Request Plant Quote
          </Button>
        </div>
      </PageHero>

      <InfrastructureShowcase />
    </>
  );
}
