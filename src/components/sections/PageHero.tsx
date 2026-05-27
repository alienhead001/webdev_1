import Image from "next/image";

interface PageHeroProps {
  title:     string;
  subtitle?: string;
  bg:        string;
  minimal?:  boolean;
}

export default function PageHero({ title, subtitle, bg, minimal }: PageHeroProps) {
  const heightClass = minimal ? "h-64 md:h-80" : "h-[60vh] min-h-[400px]";

  return (
    <section className={`relative ${heightClass} flex items-end overflow-hidden`}>
      <Image
        src={bg}
        alt={title}
        fill
        priority
        className="object-cover object-center"
        sizes="100vw"
        unoptimized
      />
      <div className="absolute inset-0 bg-gradient-to-t from-forest-950/80 via-forest-950/40 to-transparent" />
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 text-center">
        <h1 className="font-serif text-display-lg text-cream-50 mb-3">{title}</h1>
        {subtitle && (
          <p className="font-sans text-base text-cream-200/80 max-w-xl mx-auto">{subtitle}</p>
        )}
        <span className="block w-16 h-px bg-gold-500 mt-5 mx-auto" />
      </div>
    </section>
  );
}
