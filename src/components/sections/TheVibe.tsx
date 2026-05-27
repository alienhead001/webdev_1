"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import { fadeUpVariants, staggerContainer } from "@/lib/utils";

const stats = [
  { value: "5", unit: "Acres",   label: "of pure nature" },
  { value: "4", unit: "Suites",  label: "handcrafted stays" },
  { value: "1", unit: "Story",   label: "to tell forever" },
];

export default function TheVibe() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Images — left column */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="relative"
        >
          <motion.div variants={fadeUpVariants} className="relative rounded-sm overflow-hidden shadow-card">
            <Image
              src="https://placehold.co/700x500/245227/faf7ed?text=The+Vibe+1"
              alt="Neelay's Nest landscape"
              width={700}
              height={500}
              className="w-full object-cover"
              unoptimized
            />
          </motion.div>
          <motion.div
            variants={fadeUpVariants}
            className="absolute -bottom-8 -right-4 w-3/5 rounded-sm overflow-hidden shadow-xl border-4 border-cream-100"
          >
            <Image
              src="https://placehold.co/500x350/1e421f/faf7ed?text=The+Vibe+2"
              alt="Farmhouse interior detail"
              width={500}
              height={350}
              className="w-full object-cover"
              unoptimized
            />
          </motion.div>
        </motion.div>

        {/* Text — right column */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="flex flex-col gap-6 lg:pl-8 pt-12 lg:pt-0"
        >
          <motion.div variants={fadeUpVariants}>
            <SectionHeading
              eyebrow="The Vibe"
              title="Where Luxury Meets the Land"
              align="left"
            />
          </motion.div>

          <motion.p variants={fadeUpVariants} className="font-sans text-base text-earth-700 leading-relaxed">
            Neelay&apos;s Nest was born from one simple belief — that true luxury is not about
            extravagance, but about presence. Here, the morning mist is your alarm clock,
            and the rustling canopy is your soundtrack.
          </motion.p>

          <motion.p variants={fadeUpVariants} className="font-sans text-base text-earth-700 leading-relaxed">
            Every corner of the property has been designed with intention. Organic materials,
            local craftsmanship, and thoughtful curation bring a sense of warmth that
            five-star hotels rarely achieve.
          </motion.p>

          <motion.p variants={fadeUpVariants} className="font-sans text-base text-earth-700 leading-relaxed">
            Whether you arrive as a couple seeking solitude or a group craving adventure,
            the Nest shapes itself around your pace.
          </motion.p>

          {/* Stat row */}
          <motion.div variants={fadeUpVariants} className="flex gap-8 pt-4 border-t border-cream-300">
            {stats.map((s) => (
              <div key={s.unit} className="flex flex-col">
                <span className="font-serif text-3xl text-forest-700 leading-none">
                  {s.value} <span className="text-gold-500">{s.unit}</span>
                </span>
                <span className="font-sans text-xs text-earth-600 mt-1 tracking-wide">{s.label}</span>
              </div>
            ))}
          </motion.div>

          <motion.div variants={fadeUpVariants}>
            <Button variant="outline" size="md" href="/experiences">
              Discover Experiences
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
