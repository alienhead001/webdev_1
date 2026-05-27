"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import { AMENITIES } from "@/lib/constants";
import { fadeUpVariants, staggerContainer } from "@/lib/utils";

export default function AmenitiesGrid() {
  return (
    <section className="bg-forest-900 py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <SectionHeading
            eyebrow="Amenities"
            title="Everything You Need, Nothing You Don't"
            subtitle="Thoughtfully curated comforts that let you unplug completely."
            divider
            align="center"
            titleClassName="text-cream-50"
            className="[&_span:first-child]:text-gold-500 [&_p]:text-cream-300/80"
          />
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-14"
        >
          {AMENITIES.map((amenity) => {
            const Icon = amenity.icon;
            return (
              <motion.div
                key={amenity.label}
                variants={fadeUpVariants}
                className="bg-forest-800/60 border border-forest-700 rounded-sm p-6 flex gap-4 items-start hover:border-gold-700 hover:bg-forest-800 transition-all duration-300 group"
              >
                <div className="w-10 h-10 rounded-full bg-gold-500/10 flex items-center justify-center flex-shrink-0 group-hover:bg-gold-500/20 transition-colors">
                  <Icon className="w-5 h-5 text-gold-500" />
                </div>
                <div>
                  <h3 className="font-serif text-lg text-cream-100 mb-1">{amenity.label}</h3>
                  <p className="font-sans text-sm text-cream-300/70">{amenity.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
