import Link from "next/link";
import { Share2, Camera, Hash, PlayCircle, MapPin, Phone, Mail } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand & Tagline */}
          <div>
            <h3 className="text-white font-heading font-bold text-2xl mb-4">
              NutritionExpert
            </h3>
            <p className="text-sm text-gray-400 mb-6">
              Transforming lives through personalized nutrition plans and expert fitness coaching. Your journey to a healthier you starts here.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Camera className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Share2 className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <PlayCircle className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Hash className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-heading font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/about" className="hover:text-[var(--color-secondary)] transition-colors">About Me</Link></li>
              <li><Link href="/services" className="hover:text-[var(--color-secondary)] transition-colors">Services</Link></li>
              <li><Link href="/products" className="hover:text-[var(--color-secondary)] transition-colors">Herbalife Products</Link></li>
              <li><Link href="/health-club" className="hover:text-[var(--color-secondary)] transition-colors">Health Club</Link></li>
              <li><Link href="/testimonials" className="hover:text-[var(--color-secondary)] transition-colors">Success Stories</Link></li>
              <li><Link href="/blog" className="hover:text-[var(--color-secondary)] transition-colors">Health Blog</Link></li>
              <li><Link href="/contact" className="hover:text-[var(--color-secondary)] transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-heading font-semibold mb-4">Contact Info</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li className="flex items-start">
                <MapPin className="h-5 w-5 mr-3 text-[var(--color-secondary)] shrink-0" />
                <span>Hilsa, Bihar, India</span>
              </li>
              <li className="flex items-center">
                <Phone className="h-5 w-5 mr-3 text-[var(--color-secondary)] shrink-0" />
                <span>+91-9470019840</span>
              </li>
              <li className="flex items-center">
                <Mail className="h-5 w-5 mr-3 text-[var(--color-secondary)] shrink-0" />
                <span>sanjeevsuman@gmail.com</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-white font-heading font-semibold mb-4">Newsletter</h4>
            <p className="text-sm text-gray-400 mb-4">
              Subscribe to get free weekly health tips and diet advice.
            </p>
            <form className="flex flex-col space-y-2">
              <input 
                type="email" 
                placeholder="Your email address" 
                className="px-4 py-2 bg-gray-800 border border-gray-700 rounded-md focus:outline-none focus:border-[var(--color-secondary)] text-white text-sm"
                required
              />
              <button 
                type="submit" 
                className="px-4 py-2 bg-[var(--color-primary)] hover:bg-[var(--color-primary)]/90 text-white rounded-md font-medium text-sm transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
          <p className="mb-4 md:mb-0">
            &copy; {currentYear} Sanjeev Kumar Suman. All rights reserved.
          </p>
          <div className="text-center md:text-right max-w-xl">
            <p>
              Disclaimer: Herbalife® products are trademarks of Herbalife International. These statements have not been evaluated by the Food and Drug Administration. Products are not intended to diagnose, treat, cure, or prevent any disease.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
