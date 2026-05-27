import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?:       string;
  title:          string;
  subtitle?:      string;
  divider?:       boolean;
  align?:         "left" | "center" | "right";
  titleClassName?: string;
  className?:     string;
}

const alignClasses = {
  left:   "items-start text-left",
  center: "items-center text-center",
  right:  "items-end text-right",
};

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  divider,
  align = "center",
  titleClassName,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("flex flex-col gap-3", alignClasses[align], className)}>
      {eyebrow && (
        <span className="font-sans text-xs font-semibold tracking-[0.2em] uppercase text-gold-600">
          {eyebrow}
        </span>
      )}
      <h2 className={cn("font-serif text-display-md text-forest-900", titleClassName)}>
        {title}
      </h2>
      {divider && (
        <span className={cn("block w-16 h-px bg-gold-500 mt-1", align === "center" && "mx-auto")} />
      )}
      {subtitle && (
        <p className={cn(
          "font-sans text-base text-earth-600 leading-relaxed mt-2",
          align === "center" ? "max-w-2xl mx-auto" : "max-w-2xl"
        )}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
