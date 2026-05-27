import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import GalleryGrid from "@/components/sections/GalleryGrid";
import SectionHeading from "@/components/ui/SectionHeading";
import { GALLERY_IMAGES, SITE_CONFIG } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Gallery",
  description: `Photo gallery of ${SITE_CONFIG.name} — nature, stays, experiences, and golden moments.`,
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        title="The Nest in Every Light"
        subtitle="A thousand moments, each one yours."
        bg="https://placehold.co/1920x800/19371a/faf7ed?text=Gallery"
        minimal
      />

      <section className="section-padding">
        <SectionHeading
          eyebrow="Gallery"
          title="Frames of Neelay's Nest"
          subtitle="Every image is a promise of what awaits. Come see it in person."
          align="center"
          divider
        />
        <GalleryGrid images={GALLERY_IMAGES} />
      </section>
    </>
  );
}
