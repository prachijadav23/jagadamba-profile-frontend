import type { Metadata } from "next";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";

export const metadata: Metadata = {
  title: "A Glimpse Into Our World | Multimedia Gallery & Plant Tour",
  description:
    "Explore our facilities, machinery, products, processes and the people behind our precision and quality. Watch 300 mm CNC cutting operations, 2,500 MT ready stockyard, and 20-ton crane handling.",
};

export default function GalleryPage() {
  return (
    <main className="min-h-screen bg-white">
      <GalleryGrid />
    </main>
  );
}
