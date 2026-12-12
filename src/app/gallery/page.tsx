import { PageHeader } from "@/components/PageHeader";
import { GallerySection } from "@/components/GallerySection";
import { ContactSection } from "@/components/ContactSection";
import { businessConfig } from "@/data/business";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Gallery",
  description: `Explore representative vehicle model photographs, airport transfer views, and Bengaluru travel imagery from ${businessConfig.name}.`,
  path: "/gallery/",
});

export default function GalleryPage() {
  return (
    <>
      <PageHeader
        eyebrow="Photo Gallery"
        title="Vehicles, Transfers & Group Travel"
        description={`Browse sedans, SUVs, Tempo Travellers, luxury buses, airport transfers, and group travel scenes for ${businessConfig.name}.`}
        currentPage="Gallery"
      />
      <GallerySection />
      <ContactSection />
    </>
  );
}
