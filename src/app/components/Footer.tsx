import { Diamond } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Diamond className="w-6 h-6" />
              <h3 className="text-white text-xl">ARTISAN</h3>
            </div>
            <p className="text-sm">
              Crafting timeless jewelry pieces with passion and precision since 2010.
            </p>
          </div>

          {/* Shop */}
          <div>
            <h4 className="text-white mb-4">Shop</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#rings" className="hover:text-white transition-colors">
                  Rings
                </a>
              </li>
              <li>
                <a href="#necklaces" className="hover:text-white transition-colors">
                  Necklaces
                </a>
              </li>
              <li>
                <a href="#earrings" className="hover:text-white transition-colors">
                  Earrings
                </a>
              </li>
              <li>
                <a href="#bracelets" className="hover:text-white transition-colors">
                  Bracelets
                </a>
              </li>
              <li>
                <a href="#collections" className="hover:text-white transition-colors">
                  All Collections
                </a>
              </li>
            </ul>
          </div>

          {/* Customer Care */}
          <div>
            <h4 className="text-white mb-4">Customer Care</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#contact" className="hover:text-white transition-colors">
                  Contact Us
                </a>
              </li>
              <li>
                <a href="#shipping" className="hover:text-white transition-colors">
                  Shipping Information
                </a>
              </li>
              <li>
                <a href="#returns" className="hover:text-white transition-colors">
                  Returns & Exchanges
                </a>
              </li>
              <li>
                <a href="#sizing" className="hover:text-white transition-colors">
                  Size Guide
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-white transition-colors">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* About */}
          <div>
            <h4 className="text-white mb-4">About</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#our-story" className="hover:text-white transition-colors">
                  Our Story
                </a>
              </li>
              <li>
                <a href="#artisans" className="hover:text-white transition-colors">
                  Meet Our Artisans
                </a>
              </li>
              <li>
                <a href="#sustainability" className="hover:text-white transition-colors">
                  Sustainability
                </a>
              </li>
              <li>
                <a href="#blog" className="hover:text-white transition-colors">
                  Blog
                </a>
              </li>
              <li>
                <a href="#careers" className="hover:text-white transition-colors">
                  Careers
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm">
            &copy; 2024 Artisan Jewelry. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm">
            <a href="#privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="#terms" className="hover:text-white transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
