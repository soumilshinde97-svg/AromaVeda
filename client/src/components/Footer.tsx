import { Link } from "wouter";
import { Facebook, Instagram, Twitter, Phone, Mail, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-brown-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-2xl font-display font-bold text-saffron">AromaVeda</h3>
            <p className="text-brown-100 leading-relaxed max-w-sm">
              Bringing the sacred scents of ancient India to your modern home. 
              Pure, handcrafted, and long-lasting fragrances for peace and prosperity.
            </p>
            <div className="flex space-x-4 pt-2">
              <a href="#" className="hover:text-saffron transition-colors"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="hover:text-saffron transition-colors"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="hover:text-saffron transition-colors"><Twitter className="w-5 h-5" /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-xl font-display font-semibold text-saffron-100">Explore</h4>
            <ul className="space-y-2">
              <li><Link href="/products" className="text-brown-100 hover:text-saffron transition-colors">Our Collection</Link></li>
              <li><Link href="/about" className="text-brown-100 hover:text-saffron transition-colors">Our Story</Link></li>
              <li><Link href="/contact" className="text-brown-100 hover:text-saffron transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Contact & Payment */}
          <div className="space-y-4">
            <h4 className="text-xl font-display font-semibold text-saffron-100">Visit Us</h4>
            <div className="space-y-3 text-brown-100">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-saffron shrink-0 mt-0.5" />
                <span>Maharashtra, India</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-saffron shrink-0" />
                <span>+91 93723 12327</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-saffron shrink-0" />
                <span>soumilshinde97@gmail.com</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 text-center space-y-4">
          <div className="inline-block px-6 py-2 rounded-full bg-white/5 border border-white/10">
            <p className="text-sm font-medium text-saffron-100">
              Payment Methods: <span className="text-white">Cash on Delivery (COD) & Cash Only</span>
            </p>
          </div>
          <p className="text-sm text-brown-100/60">
            &copy; {new Date().getFullYear()} AromaVeda. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
