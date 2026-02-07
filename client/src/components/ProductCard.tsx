import { motion } from "framer-motion";

interface ProductCardProps {
  name: string;
  image: string;
  description: string;
  index: number;
}

export function ProductCard({ name, image, description, index }: ProductCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-border/50"
    >
      <div className="aspect-[4/3] overflow-hidden bg-gray-100 relative">
        <img
          src={image}
          alt={`${name} Agarbatti`}
          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>
      <div className="p-6">
        <h3 className="text-xl font-display font-bold text-brown-900 mb-2">{name}</h3>
        <p className="text-gray-600 text-sm leading-relaxed mb-4 min-h-[40px]">
          {description}
        </p>
        <button className="w-full py-2.5 rounded-lg border border-saffron text-saffron font-semibold hover:bg-saffron hover:text-white transition-all duration-200 text-sm uppercase tracking-wide">
          Enquire Now
        </button>
      </div>
    </motion.div>
  );
}
