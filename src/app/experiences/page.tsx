import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import ActivityCard from "@/components/sections/ActivityCard";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import { ON_PROPERTY_ACTIVITIES, NEARBY_EXCURSIONS, SITE_CONFIG } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Experiences",
  description: `On-property activities and nearby excursions at ${SITE_CONFIG.name}. Bonfires, sunrise treks, bird watching, village walks, and more.`,
};

export default function ExperiencesPage() {
  return (
    <>
      <PageHero
        title="Live It Fully"
        subtitle="Every experience at Neelay's Nest is designed to connect you — with nature, with yourself, with those you love."
        bg="https://placehold.co/1920x800/2d6630/faf7ed?text=Experiences"
      />

      {/* On-property activities */}
      <section className="section-padding">
        <SectionHeading
          eyebrow="On the Property"
          title="At the Nest"
          subtitle="Step outside your room and the experiences begin."
          align="center"
          divider
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-14">
          {ON_PROPERTY_ACTIVITIES.map((activity) => (
            <ActivityCard key={activity.title} {...activity} />
          ))}
        </div>
      </section>

      {/* Nearby excursions */}
      <section className="bg-forest-50 py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            eyebrow="Beyond the Gate"
            title="Nearby Excursions"
            subtitle="The surrounding landscape is brimming with adventure and culture. We arrange everything."
            align="center"
            divider
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-14">
            {NEARBY_EXCURSIONS.map((excursion) => (
              <ActivityCard key={excursion.title} {...excursion} large />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 text-center bg-cream-200">
        <h2 className="font-serif text-display-md text-forest-900 mb-4 max-w-xl mx-auto">
          Ready to Experience It?
        </h2>
        <p className="font-sans text-base text-earth-700 mb-10 max-w-md mx-auto">
          Tell us what excites you and we&apos;ll build an itinerary around it.
        </p>
        <Button variant="primary" size="lg" href="/contact">
          Plan Your Experience
        </Button>
      </section>
    </>
  );
}
