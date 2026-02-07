import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, Star, Leaf, Droplets } from "lucide-react";
import { ProductCard } from "@/components/ProductCard";

// Using Unsplash as a placeholder for the hero since the user didn't provide a hero banner
// The product images will be strictly from the user provided list in Products page
const HERO_IMAGE = "https://images.unsplash.com/photo-1602609041285-d852a42531a7?q=80&w=2070&auto=format&fit=crop"; 

const FEATURED_PRODUCTS = [
  { name: "Rose Agarbatti", image: "/images/rose.jpg", description: "The classic scent of blooming roses for love and harmony." },
  { name: "Chandan Agarbatti", image: "/images/chandan.jpg", description: "Pure sandalwood fragrance for meditation and calmness." },
  { name: "Mogra Agarbatti", image: "/images/mogra.jpg", description: "Sweet jasmine notes to uplift your spirit." },
];

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={HERO_IMAGE} 
            alt="Incense sticks background" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-brown-900/60 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-t from-brown-900 via-transparent to-transparent" />
        </div>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto space-y-6">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block px-4 py-1.5 rounded-full bg-saffron/20 border border-saffron/30 text-saffron-100 backdrop-blur-sm font-medium tracking-wider text-sm uppercase"
          >
            Welcome to AromaVeda
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-display font-bold text-white leading-tight"
          >
            Pure & Long-lasting <br/>
            <span className="text-saffron-500">Fragrance</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto"
          >
            Experience the divine essence of handcrafted agarbattis made with traditional herbs and oils.
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="pt-4"
          >
            <Link href="/products" className="inline-flex items-center px-8 py-3.5 rounded-full bg-saffron text-white font-semibold hover:bg-saffron-600 transition-all hover:scale-105 active:scale-95 shadow-lg shadow-saffron/25">
              Shop Collection <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-2xl bg-saffron-50/50 border border-saffron-100 text-center hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 mx-auto bg-white rounded-full flex items-center justify-center shadow-sm mb-6 text-saffron">
                <Leaf className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold font-display mb-3">100% Natural</h3>
              <p className="text-gray-600">Made from pure herbal ingredients, no harmful chemicals used.</p>
            </div>
            <div className="p-8 rounded-2xl bg-saffron-50/50 border border-saffron-100 text-center hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 mx-auto bg-white rounded-full flex items-center justify-center shadow-sm mb-6 text-saffron">
                <Star className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold font-display mb-3">Premium Quality</h3>
              <p className="text-gray-600">Hand-rolled perfection ensuring a slow, consistent burn.</p>
            </div>
            <div className="p-8 rounded-2xl bg-saffron-50/50 border border-saffron-100 text-center hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 mx-auto bg-white rounded-full flex items-center justify-center shadow-sm mb-6 text-saffron">
                <Droplets className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold font-display mb-3">Long Lasting</h3>
              <p className="text-gray-600">Fragrances that linger for hours, creating a peaceful atmosphere.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 bg-brown-50 pattern-mandala">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-display font-bold text-brown-900 mb-4">Our Bestsellers</h2>
            <div className="w-24 h-1 bg-saffron mx-auto rounded-full" />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {FEATURED_PRODUCTS.map((product, idx) => (
              <ProductCard key={idx} index={idx} {...product} />
            ))}
          </div>

          <div className="text-center mt-16">
            <Link href="/products" className="inline-flex items-center px-8 py-3 rounded-xl border-2 border-brown-900 text-brown-900 font-bold hover:bg-brown-900 hover:text-white transition-all">
              View All Products
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
