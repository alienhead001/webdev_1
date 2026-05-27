"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Users, Maximize2, Eye } from "lucide-react";
import Button from "@/components/ui/Button";
import type { Room } from "@/lib/constants";

export default function RoomCard({ name, type, image, occupancy, area, view, inclusions, slug }: Room) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="bg-white rounded-sm shadow-card overflow-hidden group flex flex-col"
    >
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          unoptimized
        />
        <div className="absolute inset-0 bg-forest-950/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <span className="absolute top-4 left-4 font-sans text-xs font-semibold tracking-[0.15em] uppercase bg-gold-500 text-forest-900 px-3 py-1 rounded-sm">
          {type}
        </span>
      </div>

      {/* Body */}
      <div className="p-6 flex flex-col gap-4 flex-1">
        <h3 className="font-serif text-2xl text-forest-900">{name}</h3>

        {/* Meta */}
        <div className="flex flex-wrap gap-4 font-sans text-sm text-earth-600">
          <span className="flex items-center gap-1.5">
            <Users className="w-4 h-4 text-gold-600" />
            {occupancy.min === occupancy.max
              ? `${occupancy.min} guests`
              : `${occupancy.min}–${occupancy.max} guests`}
          </span>
          <span className="flex items-center gap-1.5">
            <Maximize2 className="w-4 h-4 text-gold-600" />
            {area}
          </span>
          <span className="flex items-center gap-1.5">
            <Eye className="w-4 h-4 text-gold-600" />
            {view}
          </span>
        </div>

        {/* Inclusions */}
        <div className="flex flex-wrap gap-2">
          {inclusions.map((inc) => (
            <span
              key={inc}
              className="font-sans text-xs bg-cream-100 text-forest-700 border border-cream-300 px-2.5 py-1 rounded-full"
            >
              {inc}
            </span>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-auto pt-2">
          <Button variant="outline" size="sm" href={`/contact?room=${slug}`} className="w-full justify-center">
            View Rates & Enquire
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
