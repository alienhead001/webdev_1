"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import Button from "@/components/ui/Button";

export default function Hero() {
  return (
    <section className="relative h-screen min-h-[600px] flex items-end pb-20 overflow-hidden">
      {/* Background image */}
      <Image
        src="https://placehold.co/1920x1080/0c1f0d/faf7ed?text=Neelay%27s+Nest"
        alt="Neelay's Nest — Luxury Farmhouse"
        fill
        priority
        className="object-cover object-center"
        sizes="100vw"
        unoptimized
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-forest-950/85 via-forest-950/30 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-forest-950/40 to-transparent" />

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0, ease: [0.22, 1, 0.36, 1] }}
          className="font-sans text-xs tracking-[0.3em] uppercase text-gold-400 mb-5"
        >
          A handcrafted sanctuary
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif text-display-xl text-cream-50 max-w-3xl mb-6 leading-tight"
        >
          Breathe Deep.<br />Come Alive.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="font-sans text-lg text-cream-200/80 max-w-xl mb-10 leading-relaxed"
        >
          A luxury farmhouse retreat where every detail is nature,<br className="hidden sm:block" /> every moment is yours.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-wrap gap-4"
        >
          <Button variant="primary" size="lg" href="/accommodations">
            Explore Stays
          </Button>
          <Button variant="ghost" size="lg" href="/contact">
            Plan a Visit
          </Button>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
      >
        <ChevronDown className="text-cream-200/50 w-6 h-6" />
      </motion.div>
    </section>
  );
}
