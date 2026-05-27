import Hero from "@/components/sections/Hero";
import TheVibe from "@/components/sections/TheVibe";
import AmenitiesGrid from "@/components/sections/AmenitiesGrid";
import Testimonials from "@/components/sections/Testimonials";
import Button from "@/components/ui/Button";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TheVibe />
      <AmenitiesGrid />
      <Testimonials />

      {/* Final CTA banner */}
      <section className="bg-gold-500 py-20 px-4 sm:px-6 lg:px-8 text-center">
        <p className="font-sans text-xs font-semibold tracking-[0.2em] uppercase text-forest-800 mb-4">
          Limited availability
        </p>
        <h2 className="font-serif text-display-md text-forest-900 mb-6 max-w-2xl mx-auto">
          Your Escape is Waiting
        </h2>
        <p className="font-sans text-base text-forest-800/80 mb-10 max-w-xl mx-auto leading-relaxed">
          Weekends fill up fast. Reach out to check availability and craft your
          perfect stay at Neelay&apos;s Nest.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Button variant="outline" size="lg" href="/contact"
            className="border-forest-800 text-forest-800 hover:bg-forest-800/10">
            Plan Your Stay
          </Button>
          <Button variant="ghost" size="lg" href="/accommodations"
            className="border-forest-900/40 text-forest-900 hover:bg-forest-900/10">
            View Accommodations
          </Button>
        </div>
      </section>
    </>
  );
}
