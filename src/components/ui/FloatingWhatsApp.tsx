"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

interface FloatingWhatsAppProps {
  phoneNumber: string;
  message?:   string;
  position?:  "bottom-right" | "bottom-left";
}

export default function FloatingWhatsApp({
  phoneNumber,
  message = "Hi! I'm interested in booking a stay at Neelay's Nest. Could you share availability and rates?",
  position = "bottom-right",
}: FloatingWhatsAppProps) {
  const [hovered, setHovered] = useState(false);

  const cleaned = phoneNumber.replace(/\D/g, "");
  const href    = `https://wa.me/${cleaned}?text=${encodeURIComponent(message)}`;

  const positionClass = position === "bottom-right"
    ? "bottom-6 right-6"
    : "bottom-6 left-6";

  return (
    <div className={`fixed ${positionClass} z-50 flex flex-col items-end gap-2`}>
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className="bg-forest-800 text-cream-100 text-xs px-3 py-1.5 rounded-full shadow-lg whitespace-nowrap"
          >
            Chat with us
          </motion.div>
        )}
      </AnimatePresence>

      <motion.a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="relative w-14 h-14 flex items-center justify-center cursor-pointer"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.92 }}
        onHoverStart={() => setHovered(true)}
        onHoverEnd={() => setHovered(false)}
      >
        {/* Pulse rings */}
        <span className="absolute inset-0 rounded-full bg-[#25D366] animate-pulse-ring" />
        <span
          className="absolute inset-0 rounded-full bg-[#25D366] animate-pulse-ring"
          style={{ animationDelay: "0.6s" }}
        />
        {/* Button */}
        <span className="relative z-10 w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center shadow-lg">
          <Image
            src="/icons/whatsapp.svg"
            alt="WhatsApp"
            width={28}
            height={28}
            priority
          />
        </span>
      </motion.a>
    </div>
  );
}
