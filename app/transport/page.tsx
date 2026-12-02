import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { Button } from "@/components/ui/Button";
import { DispatchHighlights, TransportExperience } from "@/components/transport/TransportExperience";

export const metadata: Metadata = {
  title: "Transport & Logistics",
  description:
    "Safe loading, fast coordination and timely delivery — heavy-duty trailers, tempos and pickup vehicles, backed by 5 Nos. 20 Ton EOT cranes for loading support.",
};

export default function TransportPage() {
  return (
    <>
      <PageHero
        eyebrow="Transport & Logistics"
        title="Safe Loading, Fast Coordination, Timely Delivery"
        subtitle="Heavy-duty trailers, tempos and pickup vehicles, coordinated for both regular and urgent dispatches."
      >
        <div className="mt-8 flex flex-col items-start gap-5">
          <Button href="/quote" showArrow>
            Plan a Delivery
          </Button>
          <DispatchHighlights />
        </div>
      </PageHero>

      <TransportExperience />
    </>
  );
}
