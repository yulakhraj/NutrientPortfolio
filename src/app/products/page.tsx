"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ExternalLink, ShoppingBag, BadgeCheck } from "lucide-react";

const products = [
  {
    id: 1,
    name: "Formula 1 Meal Replacement Shake",
    description: "A delicious, easy-to-make shake that provides an ideal balance of protein, fiber, vitamins, and minerals.",
    benefits: ["Controls hunger", "21 essential vitamins & minerals", "Only 220 calories per serving"],
    image: "https://images.unsplash.com/photo-1579722820308-d74e571900a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 2,
    name: "Herbal Aloe Concentrate",
    description: "Soothe your stomach and support nutrient absorption with this refreshing aloe vera drink.",
    benefits: ["Supports healthy digestion", "Relieves occasional indigestion", "Zero calories & sugar-free"],
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 3,
    name: "Protein Drink Mix (PDM)",
    description: "Boost your protein intake to help satisfy hunger, build muscle tissue, and maintain energy.",
    benefits: ["15g of soy protein per serving", "Mixes easily with water", "24 vitamins and minerals"],
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 4,
    name: "Herbalife24® Rebuild Strength",
    description: "Immediate and sustained muscle recovery post-workout with whey and casein proteins.",
    benefits: ["24g of protein", "Contains BCAAs to support muscle growth", "Helps rebuild fatigued muscle"],
    image: "https://images.unsplash.com/photo-1593095948071-474c5cc2989d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 5,
    name: "Immunity Essentials",
    description: "Daily support for your immune system with EpiCor® and key micronutrients.",
    benefits: ["Supports immune health", "Formulated with zinc & vitamins C and D", "Once-daily supplement"],
    image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 6,
    name: "Active Fiber Complex",
    description: "Excellent source of soluble and insoluble fiber that promotes regularity and minimizes bloating.",
    benefits: ["5g of balanced fiber", "Supports growth of friendly intestinal bacteria", "Can be added to shakes or water"],
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 7,
    name: "Herbalife SKIN®",
    description: "Clinically tested to show that skin looks more glowing and feels softer and smoother in just 7 days.",
    benefits: ["No added parabens", "Sulfate-free", "Dermatologist tested"],
    image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 8,
    name: "Multivitamin Complex",
    description: "A daily multivitamin that provides over 20 essential nutrients and antioxidants for everyday health.",
    benefits: ["Supports bone health", "Supports immune system", "Promotes healthy skin and hair"],
    image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
  },
];

export default function ProductsPage() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50 dark:bg-[#0d1310] pt-20">
      <div className="bg-[var(--color-primary)] text-white py-20 relative overflow-hidden">
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="w-full md:w-3/5 text-center md:text-left">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center bg-white/20 text-white px-4 py-1.5 rounded-full text-sm font-semibold mb-6 border border-white/30"
              >
                <BadgeCheck className="w-4 h-4 mr-2" />
                Authorized Herbalife Distributor
              </motion.div>
              <motion.h1 
                className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                Premium Nutrition Products
              </motion.h1>
              <motion.p 
                className="text-lg md:text-xl text-white/90 max-w-2xl"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                As an Authorized Herbalife Distributor, I recommend and supply these premium, science-backed nutrition products to perfectly complement your diet plan and support your health goals.
              </motion.p>
            </div>
            <div className="w-full md:w-2/5 flex justify-center md:justify-end">
               <motion.div
                 initial={{ opacity: 0, scale: 0.9 }}
                 animate={{ opacity: 1, scale: 1 }}
                 transition={{ duration: 0.5, delay: 0.3 }}
                 className="bg-white/10 p-8 rounded-3xl backdrop-blur-sm border border-white/20 text-center"
               >
                 <ShoppingBag className="w-16 h-16 mx-auto mb-4 text-[var(--color-accent)]" />
                 <h3 className="text-xl font-bold mb-2">Ready to order?</h3>
                 <p className="text-sm text-white/80 mb-6">Contact me directly to get personalized product recommendations and the best prices.</p>
                 <Link 
                   href="/contact" 
                   className="block w-full bg-[var(--color-accent)] hover:bg-[#b8860b] text-white px-6 py-3 rounded-xl font-medium transition-colors"
                 >
                   Get Recommendations
                 </Link>
               </motion.div>
            </div>
          </div>
        </div>
      </div>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
                className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow border border-gray-100 dark:border-gray-700 flex flex-col h-full group"
              >
                <div className="relative h-64 w-full bg-gray-100 dark:bg-gray-700 p-8 flex items-center justify-center">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover mix-blend-multiply dark:mix-blend-normal group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                </div>
                <div className="p-8 flex flex-col flex-grow">
                  <h2 className="text-2xl font-bold mb-3 text-gray-900 dark:text-white">
                    {product.name}
                  </h2>
                  <p className="text-gray-600 dark:text-gray-400 mb-6">
                    {product.description}
                  </p>
                  
                  <div className="mb-8 flex-grow">
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-3 text-sm uppercase tracking-wider">
                      Key Benefits
                    </h3>
                    <ul className="space-y-2">
                      {product.benefits.map((benefit, i) => (
                        <li key={i} className="flex items-start text-sm text-gray-600 dark:text-gray-400">
                          <span className="text-[var(--color-primary)] dark:text-[var(--color-secondary)] mr-2 font-bold">•</span>
                          {benefit}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <Link 
                    href={`/contact?product=${encodeURIComponent(product.name)}`}
                    className="w-full text-center bg-gray-900 dark:bg-gray-700 hover:bg-[var(--color-primary)] dark:hover:bg-[var(--color-secondary)] text-white px-6 py-3 rounded-xl font-medium transition-colors mt-auto"
                  >
                    Contact to Order
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-16 text-center border-t border-gray-200 dark:border-gray-800 pt-12">
            <a 
              href="https://hnx.myherbalife.com/products/p/1" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center bg-transparent text-[var(--color-primary)] dark:text-[var(--color-secondary)] border-2 border-[var(--color-primary)] dark:border-[var(--color-secondary)] hover:bg-[var(--color-primary)] dark:hover:bg-[var(--color-secondary)] hover:text-white dark:hover:text-gray-900 font-bold px-8 py-4 rounded-full transition-colors group"
            >
              View Official Herbalife Catalog
              <ExternalLink className="ml-2 h-5 w-5" />
            </a>
          </div>

          <div className="mt-12 text-center max-w-3xl mx-auto">
            <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed border border-gray-200 dark:border-gray-700 p-4 rounded-lg bg-gray-50/50 dark:bg-gray-800/50">
              Herbalife® products are trademarks of Herbalife International. These statements have not been evaluated by the Food and Drug Administration. Products are not intended to diagnose, treat, cure, or prevent any disease. Results are not typical; individual results may vary.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
