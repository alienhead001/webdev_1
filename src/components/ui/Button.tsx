"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type Variant = "primary" | "ghost" | "outline";
type Size    = "sm" | "md" | "lg";

interface ButtonProps {
  variant?:  Variant;
  size?:     Size;
  href?:     string;
  external?: boolean;
  children:  React.ReactNode;
  className?: string;
  onClick?:  () => void;
  disabled?: boolean;
  type?:     "button" | "submit" | "reset";
}

const variantClasses: Record<Variant, string> = {
  primary: "bg-gold-500 text-forest-900 font-semibold hover:bg-gold-400 active:bg-gold-600 shadow-warm hover:shadow-md",
  ghost:   "bg-transparent text-cream-100 border border-cream-200/60 hover:bg-white/10 hover:border-white/80",
  outline: "bg-transparent text-forest-700 border border-forest-600 hover:bg-forest-50 hover:border-forest-700",
};

const sizeClasses: Record<Size, string> = {
  sm: "px-4 py-2 text-sm tracking-wide",
  md: "px-6 py-3 text-base tracking-wide",
  lg: "px-8 py-4 text-lg tracking-wider",
};

const base = "inline-flex items-center justify-center rounded-sm font-sans transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none";

export default function Button({
  variant = "primary",
  size    = "md",
  href,
  external,
  children,
  className,
  onClick,
  disabled,
  type = "button",
}: ButtonProps) {
  const classes = cn(base, variantClasses[variant], sizeClasses[size], className);

  const motionProps = {
    whileHover: { scale: 1.02 },
    whileTap:   { scale: 0.97 },
    transition: { type: "spring" as const, stiffness: 400, damping: 20 },
  };

  if (external && href) {
    return (
      <motion.a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
        {...motionProps}
      >
        {children}
      </motion.a>
    );
  }

  if (href) {
    return (
      <motion.div className="inline-block" {...motionProps}>
        <Link href={href} className={classes}>
          {children}
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.button
      type={type}
      className={classes}
      onClick={onClick}
      disabled={disabled}
      {...motionProps}
    >
      {children}
    </motion.button>
  );
}
