import Link from "next/link";
import { Phone, Mail, MapPin, Instagram, Facebook } from "lucide-react";
import { NAV_LINKS, CONTACT_INFO, SITE_CONFIG } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="bg-forest-900 text-cream-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <svg viewBox="0 0 24 24" className="w-5 h-5 text-gold-500 fill-current flex-shrink-0" aria-hidden="true">
                <path d="M12 2L8 8H2l5 4-2 7 7-5 7 5-2-7 5-4h-6z" />
              </svg>
              <span className="font-serif text-xl tracking-wide text-cream-100">
                Neelay&apos;s Nest
              </span>
            </div>
            <p className="font-sans text-sm text-cream-300 leading-relaxed max-w-xs">
              {SITE_CONFIG.tagline}
            </p>
            <div className="flex items-center gap-4 pt-2">
              <a
                href={CONTACT_INFO.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="text-cream-300 hover:text-gold-400 transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href={CONTACT_INFO.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="text-cream-300 hover:text-gold-400 transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div className="flex flex-col gap-3">
            <h3 className="font-sans text-xs font-semibold tracking-[0.2em] uppercase text-gold-600 mb-1">
              Quick Links
            </h3>
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-sans text-sm text-cream-300 hover:text-gold-400 transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Contact */}
          <div className="flex flex-col gap-4">
            <h3 className="font-sans text-xs font-semibold tracking-[0.2em] uppercase text-gold-600 mb-1">
              Contact
            </h3>
            <a
              href={`tel:${CONTACT_INFO.phone.replace(/\s/g, "")}`}
              className="flex items-start gap-3 font-sans text-sm text-cream-300 hover:text-gold-400 transition-colors"
            >
              <Phone className="w-4 h-4 mt-0.5 flex-shrink-0 text-gold-600" />
              {CONTACT_INFO.phone}
            </a>
            <a
              href={`mailto:${CONTACT_INFO.email}`}
              className="flex items-start gap-3 font-sans text-sm text-cream-300 hover:text-gold-400 transition-colors"
            >
              <Mail className="w-4 h-4 mt-0.5 flex-shrink-0 text-gold-600" />
              {CONTACT_INFO.email}
            </a>
            <p className="flex items-start gap-3 font-sans text-sm text-cream-300">
              <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0 text-gold-600" />
              {CONTACT_INFO.address}
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-forest-700 mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-sans text-xs text-cream-300/60">
            © {new Date().getFullYear()} Neelay&apos;s Nest. All rights reserved.
          </p>
          <p className="font-sans text-xs text-cream-300/40">
            Crafted with care for the love of nature.
          </p>
        </div>
      </div>
    </footer>
  );
}
