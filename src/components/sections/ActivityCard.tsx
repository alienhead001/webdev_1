"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Clock, Flame, Leaf, Camera, ChefHat, type LucideIcon } from "lucide-react";
import type { Activity } from "@/lib/constants";
import { cn } from "@/lib/utils";

const ICON_MAP: Record<string, LucideIcon> = {
  Flame, Leaf, Camera, ChefHat,
};

interface ActivityCardProps extends Activity {
  large?: boolean;
}

export default function ActivityCard({ iconName, image, title, description, tag, large }: ActivityCardProps) {
  const Icon = iconName ? ICON_MAP[iconName] : null;

  if (large && image) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="bg-white rounded-sm shadow-card overflow-hidden group"
      >
        <div className="relative aspect-[16/10] overflow-hidden">
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            unoptimized
          />
          <div className="absolute inset-0 bg-forest-950/30 opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>
        <div className="p-5">
          <h3 className="font-serif text-xl text-forest-900 mb-2">{title}</h3>
          <p className="font-sans text-sm text-earth-600 leading-relaxed">{description}</p>
          {tag && (
            <span className="inline-flex items-center gap-1.5 mt-3 font-sans text-xs text-gold-600 font-medium">
              <Clock className="w-3.5 h-3.5" /> {tag}
            </span>
          )}
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "bg-white border border-cream-300 p-6 rounded-sm",
        "hover:-translate-y-1 hover:shadow-card transition-all duration-300"
      )}
    >
      {Icon && (
        <div className="w-12 h-12 rounded-full bg-gold-500/10 flex items-center justify-center mb-4">
          <Icon className="w-6 h-6 text-gold-600" />
        </div>
      )}
      <h3 className="font-serif text-xl text-forest-900 mb-2">{title}</h3>
      <p className="font-sans text-sm text-earth-600 leading-relaxed">{description}</p>
      {tag && (
        <span className="inline-flex items-center gap-1.5 mt-3 font-sans text-xs text-gold-600 font-medium">
          <Clock className="w-3.5 h-3.5" /> {tag}
        </span>
      )}
    </motion.div>
  );
}
