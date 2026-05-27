"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { TESTIMONIALS } from "@/lib/constants";
import { fadeUpVariants, staggerContainer } from "@/lib/utils";

export default function Testimonials() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-cream-200">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <SectionHeading
            eyebrow="Guest Stories"
            title="Moments That Stay"
            divider
            align="center"
          />
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-14"
        >
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={i}
              variants={fadeUpVariants}
              className="bg-forest-900 text-cream-100 p-8 rounded-sm relative overflow-hidden"
            >
              {/* Decorative quote */}
              <span
                className="absolute -top-2 left-5 font-serif text-8xl text-gold-500/15 leading-none select-none"
                aria-hidden="true"
              >
                &ldquo;
              </span>

              {/* Stars */}
              <div className="flex gap-1 mb-5">
                {Array.from({ length: 5 }).map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-gold-500 text-gold-500" />
                ))}
              </div>

              <blockquote className="font-sans text-sm text-cream-200/90 leading-relaxed mb-6 relative z-10">
                &ldquo;{t.quote}&rdquo;
              </blockquote>

              <div className="border-t border-forest-700 pt-5">
                <p className="font-serif text-base text-cream-100">{t.name}</p>
                <p className="font-sans text-xs text-cream-300/60 mt-0.5">{t.location}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
