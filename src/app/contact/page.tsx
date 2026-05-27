import type { Metadata } from "next";
import { Phone, Mail, MapPin, Clock, Instagram, Facebook } from "lucide-react";
import PageHero from "@/components/sections/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import ContactForm from "./ContactForm";
import { CONTACT_INFO, SITE_CONFIG } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Contact & Bookings",
  description: `Get in touch with ${SITE_CONFIG.name} to check availability, plan your stay, or ask us anything.`,
};

interface ContactPageProps {
  searchParams: { room?: string };
}

export default function ContactPage({ searchParams }: ContactPageProps) {
  return (
    <>
      <PageHero
        title="Get in Touch"
        subtitle="We'd love to host you. Reach out and let's plan something special."
        bg="https://placehold.co/1920x800/245227/faf7ed?text=Contact"
        minimal
      />

      <section className="section-padding">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left — Form */}
          <div>
            <SectionHeading
              eyebrow="Book a Stay"
              title="Plan Your Visit"
              subtitle="Fill in the form and we'll respond within 24 hours with availability and a custom quote."
              align="left"
              divider
            />
            <div className="mt-10">
              <ContactForm preselectedRoom={searchParams.room} />
            </div>
          </div>

          {/* Right — Sidebar */}
          <div className="flex flex-col gap-8 lg:pt-4">
            {/* Map placeholder */}
            <div className="bg-forest-100 rounded-sm h-64 flex flex-col items-center justify-center gap-3 border border-cream-300">
              <MapPin className="w-8 h-8 text-forest-500" />
              <p className="font-sans text-sm text-forest-600 text-center px-4">
                Embedded Google Map goes here.<br />
                <span className="text-xs text-earth-500">Add your Google Maps embed iframe in production.</span>
              </p>
            </div>

            {/* Contact details */}
            <div className="bg-white border border-cream-300 rounded-sm p-6 flex flex-col gap-5">
              <h3 className="font-serif text-xl text-forest-900">Direct Contact</h3>
              <a
                href={`tel:${CONTACT_INFO.phone.replace(/\s/g, "")}`}
                className="flex items-start gap-3 font-sans text-sm text-earth-700 hover:text-forest-700 transition-colors"
              >
                <Phone className="w-4 h-4 mt-0.5 flex-shrink-0 text-gold-600" />
                {CONTACT_INFO.phone}
              </a>
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="flex items-start gap-3 font-sans text-sm text-earth-700 hover:text-forest-700 transition-colors"
              >
                <Mail className="w-4 h-4 mt-0.5 flex-shrink-0 text-gold-600" />
                {CONTACT_INFO.email}
              </a>
              <p className="flex items-start gap-3 font-sans text-sm text-earth-700">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0 text-gold-600" />
                {CONTACT_INFO.address}
              </p>
            </div>

            {/* Hours */}
            <div className="bg-cream-100 border border-cream-300 rounded-sm p-6 flex flex-col gap-3">
              <h3 className="font-serif text-xl text-forest-900">Stay Times</h3>
              <div className="flex items-center gap-3 font-sans text-sm text-earth-700">
                <Clock className="w-4 h-4 text-gold-600 flex-shrink-0" />
                <span>
                  Check-in: <strong className="text-forest-800">{SITE_CONFIG.checkIn}</strong>
                  &nbsp;&nbsp;|&nbsp;&nbsp;
                  Check-out: <strong className="text-forest-800">{SITE_CONFIG.checkOut}</strong>
                </span>
              </div>
              <p className="font-sans text-xs text-earth-500 leading-relaxed">
                Early check-in and late checkout available on request, subject to availability.
              </p>
            </div>

            {/* Socials */}
            <div className="flex items-center gap-4">
              <a
                href={CONTACT_INFO.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow us on Instagram"
                className="flex items-center gap-2 font-sans text-sm text-earth-600 hover:text-forest-700 transition-colors"
              >
                <Instagram className="w-4 h-4 text-gold-600" /> Instagram
              </a>
              <a
                href={CONTACT_INFO.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow us on Facebook"
                className="flex items-center gap-2 font-sans text-sm text-earth-600 hover:text-forest-700 transition-colors"
              >
                <Facebook className="w-4 h-4 text-gold-600" /> Facebook
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
