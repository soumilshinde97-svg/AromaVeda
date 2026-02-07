import { motion } from "framer-motion";

export default function About() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-brown-900 py-20 text-white text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto px-4"
        >
          <h1 className="text-4xl md:text-6xl font-display font-bold mb-6">Our Story</h1>
          <p className="text-xl text-saffron-100 max-w-2xl mx-auto">
            A journey of fragrance, tradition, and purity.
          </p>
        </motion.div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-16 md:py-24">
        <div className="space-y-16">
          {/* Section 1 */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="prose prose-lg max-w-none"
          >
            <h2 className="text-3xl font-display font-bold text-brown-900 mb-6 border-l-4 border-saffron pl-4">The AromaVeda Legacy</h2>
            <p className="text-gray-600 leading-relaxed text-lg">
              Welcome to AromaVeda, a family-owned business rooted in the rich traditions of Indian incense manufacturing. 
              Our journey began with a simple belief: fragrance has the power to transform spaces and elevate spirits.
            </p>
            <p className="text-gray-600 leading-relaxed text-lg mt-4">
              For generations, we have perfected the art of blending natural herbs, essential oils, and resins to create 
              agarbattis that are not just products, but experiences. We take pride in maintaining the authenticity of 
              traditional methods while ensuring quality that meets modern standards.
            </p>
          </motion.div>

          {/* Section 2 */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
          >
            <div className="bg-brown-50 p-8 rounded-2xl border border-brown-100">
              <h3 className="text-2xl font-display font-bold text-brown-900 mb-4">Why Choose Us?</h3>
              <ul className="space-y-4">
                <li className="flex items-center gap-3 text-gray-700">
                  <span className="w-2 h-2 rounded-full bg-saffron" />
                  <span>Hand-rolled with love and care</span>
                </li>
                <li className="flex items-center gap-3 text-gray-700">
                  <span className="w-2 h-2 rounded-full bg-saffron" />
                  <span>100% charcoal-free and eco-friendly</span>
                </li>
                <li className="flex items-center gap-3 text-gray-700">
                  <span className="w-2 h-2 rounded-full bg-saffron" />
                  <span>Long burning time (45+ minutes)</span>
                </li>
                <li className="flex items-center gap-3 text-gray-700">
                  <span className="w-2 h-2 rounded-full bg-saffron" />
                  <span>Ethically sourced ingredients</span>
                </li>
              </ul>
            </div>
            <div>
              <h2 className="text-3xl font-display font-bold text-brown-900 mb-6">Commitment to Quality</h2>
              <p className="text-gray-600 leading-relaxed text-lg">
                Quality is at the heart of everything we do. Each batch undergoes rigorous testing to ensure consistency in fragrance and burn time. 
                We believe in transparency and purity, bringing you the authentic essence of nature in every stick.
              </p>
              <p className="text-gray-600 leading-relaxed text-lg mt-4 font-medium text-saffron-600">
                "Fragrance is the language of memories."
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
