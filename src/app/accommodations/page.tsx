import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import RoomCard from "@/components/sections/RoomCard";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import { ROOMS, SITE_CONFIG } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Accommodations",
  description: `Handcrafted suites, cottages, and villas at ${SITE_CONFIG.name}. Curated for couples, families, and groups seeking a luxury nature retreat.`,
};

export default function AccommodationsPage() {
  return (
    <>
      <PageHero
        title="Where You'll Rest"
        subtitle="Three distinct stays, one common thread — total immersion in nature."
        bg="https://placehold.co/1920x800/1e421f/faf7ed?text=Accommodations"
      />

      <section className="section-padding">
        <SectionHeading
          eyebrow="Our Stays"
          title="Handcrafted for Comfort"
          subtitle="Each accommodation is designed to feel like a private sanctuary, blending local materials with thoughtful luxury."
          divider
          align="center"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
          {ROOMS.map((room) => (
            <RoomCard key={room.id} {...room} />
          ))}
        </div>
      </section>

      {/* Rates callout */}
      <section className="bg-forest-900 py-20 px-4 sm:px-6 lg:px-8 text-center">
        <p className="font-sans text-xs font-semibold tracking-[0.2em] uppercase text-gold-500 mb-4">
          Flexible Pricing
        </p>
        <h2 className="font-serif text-display-md text-cream-50 mb-4 max-w-xl mx-auto">
          Rates Tailored to Your Group
        </h2>
        <p className="font-sans text-base text-cream-300/80 mb-10 max-w-lg mx-auto leading-relaxed">
          We offer seasonal pricing, group packages, and curated add-ons. Let&apos;s
          build the perfect itinerary together.
        </p>
        <Button variant="primary" size="lg" href="/contact">
          Get a Custom Quote
        </Button>
      </section>
    </>
  );
}
