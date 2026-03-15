import { motion } from "framer-motion";

interface IndustryCardProps {
  title: string;
  image: string;
  description?: string;
}

const IndustryCard = ({ title, image, description }: IndustryCardProps) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ duration: 0.5 }}
    className="relative rounded-lg overflow-hidden group cursor-pointer hover-lift aspect-[3/2]"
  >
    <img
      src={image}
      alt={title}
      className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/90 via-navy/40 to-transparent" />
    <div className="absolute bottom-0 left-0 right-0 p-6">
      <h3 className="font-display font-bold text-primary-foreground text-xl mb-1">{title}</h3>
      {description && (
        <p className="text-primary-foreground/60 text-sm">{description}</p>
      )}
    </div>
  </motion.div>
);

export default IndustryCard;
