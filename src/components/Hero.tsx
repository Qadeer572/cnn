import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

interface HeroProps {
  title: string;
  subtitle: string;
  image: string;
  ctaLabel?: string;
  ctaLink?: string;
  secondaryLabel?: string;
  secondaryLink?: string;
}

const Hero = ({ title, subtitle, image, ctaLabel, ctaLink, secondaryLabel, secondaryLink }: HeroProps) => (
  <section className="relative min-h-[85vh] flex items-center overflow-hidden">
    <img
      src={image}
      alt="Industrial hero"
      className="absolute inset-0 w-full h-full object-cover"
    />
    <div className="hero-overlay absolute inset-0" />

    <div className="relative z-10 container mx-auto px-4 md:px-8 py-32">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="max-w-3xl"
      >
        <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold text-primary-foreground leading-tight mb-6">
          {title}
        </h1>
        <p className="text-lg md:text-xl text-primary-foreground/70 mb-10 max-w-xl leading-relaxed">
          {subtitle}
        </p>
        <div className="flex flex-wrap gap-4">
          {ctaLabel && ctaLink && (
            <Link
              to={ctaLink}
              className="inline-flex items-center gap-2 bg-accent text-accent-foreground px-8 py-4 rounded-md font-display font-semibold text-sm uppercase tracking-wide hover:bg-accent/90 transition-colors"
            >
              {ctaLabel} <ArrowRight size={16} />
            </Link>
          )}
          {secondaryLabel && secondaryLink && (
            <Link
              to={secondaryLink}
              className="inline-flex items-center gap-2 border border-primary-foreground/30 text-primary-foreground px-8 py-4 rounded-md font-display font-semibold text-sm uppercase tracking-wide hover:bg-primary-foreground/10 transition-colors"
            >
              {secondaryLabel}
            </Link>
          )}
        </div>
      </motion.div>
    </div>

    {/* Bottom gradient fade */}
    <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent" />
  </section>
);

export default Hero;
