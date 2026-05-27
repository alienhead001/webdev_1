"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { NAV_LINKS } from "@/lib/constants";
import Button from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [scrolled,    setScrolled]    = useState(false);
  const [mobileOpen,  setMobileOpen]  = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <>
      <motion.nav
        animate={{ backgroundColor: scrolled ? "rgba(25, 55, 26, 0.95)" : "rgba(0,0,0,0)" }}
        transition={{ duration: 0.3 }}
        className={cn(
          "fixed top-0 left-0 right-0 z-40 flex items-center h-[var(--nav-height)]",
          scrolled && "backdrop-blur-sm shadow-md"
        )}
      >
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group" aria-label="Neelay's Nest — Home">
            <svg viewBox="0 0 24 24" className="w-5 h-5 text-gold-500 fill-current flex-shrink-0" aria-hidden="true">
              <path d="M12 2L8 8H2l5 4-2 7 7-5 7 5-2-7 5-4h-6z" />
            </svg>
            <span className="font-serif text-xl tracking-wide text-cream-100 group-hover:text-gold-300 transition-colors">
              Neelay&apos;s Nest
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "font-sans text-sm tracking-wide transition-colors pb-0.5",
                    isActive
                      ? "text-gold-400 border-b border-gold-500"
                      : "text-cream-100/90 hover:text-gold-300 border-b border-transparent"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
            <Button variant="primary" size="sm" href="/contact">
              Book Now
            </Button>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden text-cream-100 p-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 rounded-sm"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.2 }}
            className="fixed top-[var(--nav-height)] left-0 right-0 z-30 bg-forest-900/98 backdrop-blur-md shadow-xl md:hidden"
          >
            <nav className="flex flex-col px-6 py-6 gap-1">
              {NAV_LINKS.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "font-sans text-base py-3 border-b border-forest-700 transition-colors",
                      isActive ? "text-gold-400" : "text-cream-200 hover:text-gold-300"
                    )}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <div className="pt-4">
                <Button variant="primary" size="md" href="/contact" className="w-full justify-center">
                  Book Now
                </Button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
