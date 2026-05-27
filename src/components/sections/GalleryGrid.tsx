"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import type { GalleryImage } from "@/lib/constants";

const aspectPattern = [
  "aspect-[4/3]", "aspect-[3/4]", "aspect-[4/3]", "aspect-[4/3]",
  "aspect-[3/4]", "aspect-[4/3]", "aspect-[3/4]", "aspect-[3/4]",
  "aspect-[4/3]", "aspect-[4/3]", "aspect-[3/4]", "aspect-[4/3]",
];

interface LightboxState {
  open:  boolean;
  index: number;
}

export default function GalleryGrid({ images }: { images: GalleryImage[] }) {
  const [lb, setLb] = useState<LightboxState>({ open: false, index: 0 });

  const open  = (i: number) => setLb({ open: true,  index: i });
  const close = ()           => setLb((s) => ({ ...s, open: false }));
  const prev  = ()           => setLb((s) => ({ open: true, index: (s.index - 1 + images.length) % images.length }));
  const next  = ()           => setLb((s) => ({ open: true, index: (s.index + 1) % images.length }));

  return (
    <>
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 mt-12">
        {images.map((img, i) => (
          <motion.div
            key={img.src}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay: (i % 3) * 0.06 }}
            className={`break-inside-avoid mb-4 rounded-sm overflow-hidden group cursor-pointer ${aspectPattern[i % aspectPattern.length]}`}
            onClick={() => open(i)}
          >
            <div className={`relative w-full ${aspectPattern[i % aspectPattern.length]}`}>
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                unoptimized
              />
              <div className="absolute inset-0 bg-forest-950/0 group-hover:bg-forest-950/20 transition-colors duration-300 flex items-center justify-center">
                <span className="font-sans text-xs tracking-widest uppercase text-cream-100 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  View
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lb.open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-charcoal-900/95 flex items-center justify-center p-4"
            onClick={close}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="relative max-w-5xl w-full max-h-[85vh] flex flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative w-full max-h-[80vh] rounded-sm overflow-hidden">
                <Image
                  src={images[lb.index].src}
                  alt={images[lb.index].alt}
                  width={1200}
                  height={800}
                  className="w-full h-auto max-h-[80vh] object-contain"
                  unoptimized
                />
              </div>
              <p className="font-sans text-xs text-cream-300/60 mt-3 tracking-wide">
                {images[lb.index].alt}
              </p>
            </motion.div>

            {/* Controls */}
            <button
              onClick={close}
              aria-label="Close lightbox"
              className="absolute top-5 right-5 text-cream-200/70 hover:text-cream-100 transition-colors p-2"
            >
              <X className="w-6 h-6" />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); prev(); }}
              aria-label="Previous image"
              className="absolute left-4 top-1/2 -translate-y-1/2 text-cream-200/70 hover:text-cream-100 transition-colors bg-forest-900/50 rounded-full p-2"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); next(); }}
              aria-label="Next image"
              className="absolute right-4 top-1/2 -translate-y-1/2 text-cream-200/70 hover:text-cream-100 transition-colors bg-forest-900/50 rounded-full p-2"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Counter */}
            <span className="absolute bottom-5 left-1/2 -translate-x-1/2 font-sans text-xs text-cream-300/50">
              {lb.index + 1} / {images.length}
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
