import { ProductCard } from "@/components/ProductCard";
import { motion } from "framer-motion";

const PRODUCTS = [
  { 
    name: "Rose Agarbatti", 
    image: "/images/rose.jpg", 
    description: "The timeless scent of fresh roses. Perfect for creating a loving and harmonious atmosphere." 
  },
  { 
    name: "Chandan Agarbatti", 
    image: "/images/chandan.jpg", 
    description: "Sacred sandalwood fragrance that aids deep meditation and purifies the surroundings." 
  },
  { 
    name: "Mogra Agarbatti", 
    image: "/images/mogra.jpg", 
    description: "The sweet, intoxicating aroma of Arabian Jasmine to uplift your mood instantly." 
  },
  { 
    name: "Lavender Agarbatti", 
    image: "/images/lavender.jpg", 
    description: "Calming floral notes that help reduce stress and promote restful sleep." 
  },
  { 
    name: "Premium Sambrani", 
    image: "/images/sambrani.jpg", 
    description: "Traditional resin incense known for its powerful purifying and healing properties." 
  },
  { 
    name: "Jasmine Agarbatti", 
    image: "/images/jasmine.jpg", 
    description: "Rich white floral fragrance that brings freshness and positivity to your home." 
  },
];

export default function Products() {
  return (
    <div className="min-h-screen bg-gray-50 py-12 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-4xl md:text-5xl font-display font-bold text-brown-900 mb-6">Our Collection</h1>
            <p className="text-lg text-gray-600 leading-relaxed">
              Explore our range of premium handcrafted incense sticks. Each stick is rolled with care to ensure a pure, long-lasting fragrance that transforms your space.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PRODUCTS.map((product, idx) => (
            <ProductCard 
              key={idx} 
              index={idx}
              {...product}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
