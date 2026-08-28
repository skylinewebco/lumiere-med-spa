import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { GalleryGrid } from "@/components/GalleryGrid";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "A look inside Lumière Med Spa — our Scottsdale studio, treatments, and the calm, luxurious experience we're known for.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHeader
        eyebrow="Gallery"
        title="Inside Lumière"
        subtitle="A glimpse of our space, our craft, and the glow our clients love. Tap any image to view."
      />
      <Section className="py-16 sm:py-20">
        <GalleryGrid />
      </Section>
    </>
  );
}
