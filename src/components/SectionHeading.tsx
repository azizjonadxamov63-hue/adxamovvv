import { motion } from "framer-motion";

interface SectionHeadingProps {
  badge?: string;
  title: string;
  subtitle?: string;
  center?: boolean;
  light?: boolean;
}

const SectionHeading = ({ badge, title, subtitle, center = true, light = false }: SectionHeadingProps) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5 }}
    className={`mb-12 md:mb-16 ${center ? "text-center" : ""}`}
  >
    {badge && (
      <span className={`inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase mb-4 ${
        light ? "bg-primary-foreground/10 text-primary-foreground" : "bg-primary/10 text-primary"
      }`}>
        {badge}
      </span>
    )}
    <h2 className={`text-3xl md:text-4xl lg:text-5xl font-heading font-bold leading-tight ${
      light ? "text-primary-foreground" : "text-foreground"
    }`}>
      {title}
    </h2>
    {subtitle && (
      <p className={`mt-4 text-lg max-w-2xl ${center ? "mx-auto" : ""} ${
        light ? "text-primary-foreground/70" : "text-muted-foreground"
      }`}>
        {subtitle}
      </p>
    )}
  </motion.div>
);

export default SectionHeading;
