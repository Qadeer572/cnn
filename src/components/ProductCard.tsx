import { motion } from "framer-motion";
import { ShoppingCart, FileText } from "lucide-react";
import { toast } from "sonner";

interface ProductCardProps {
  title: string;
  image: string;
  description?: string;
}

const ProductCard = ({ title, image, description }: ProductCardProps) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ duration: 0.5 }}
    className="bg-card rounded-lg overflow-hidden border border-border hover-lift group"
  >
    <div className="aspect-[4/3] overflow-hidden bg-muted">
      <img
        src={image}
        alt={title}
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
      />
    </div>
    <div className="p-5">
      <h3 className="font-display font-semibold text-foreground text-lg mb-2">{title}</h3>
      {description && (
        <p className="text-muted-foreground text-sm mb-4 leading-relaxed">{description}</p>
      )}
      <div className="flex gap-2">
        <button
          onClick={() => toast.success(`Added ${title} to enquiry`)}
          className="flex-1 inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-4 py-2.5 rounded-md text-xs font-semibold uppercase tracking-wide hover:bg-primary/90 transition-colors"
        >
          <ShoppingCart size={14} /> Buy Now
        </button>
        <button
          onClick={() => toast.info("Quote request sent (demo)")}
          className="flex-1 inline-flex items-center justify-center gap-2 border border-border text-foreground px-4 py-2.5 rounded-md text-xs font-semibold uppercase tracking-wide hover:bg-muted transition-colors"
        >
          <FileText size={14} /> Quote
        </button>
      </div>
    </div>
  </motion.div>
);

export default ProductCard;
