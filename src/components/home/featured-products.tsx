"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, BadgeCheck } from "lucide-react";

const products = [
  {
    id: 1,
    name: "Formula 1 Meal Replacement Shake",
    benefit: "Healthy Meal for Weight Management",
    image: "https://images.unsplash.com/photo-1579722820308-d74e571900a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 2,
    name: "Herbal Aloe Concentrate",
    benefit: "Supports Healthy Digestion",
    image: "https://images.unsplash.com/photo-1622597467836-f38240662c8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 3,
    name: "Protein Drink Mix",
    benefit: "Satisfies Hunger & Builds Muscle",
    image: "https://images.unsplash.com/photo-1590165482156-f564162e7188?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 4,
    name: "Herbalife24® Rebuild Strength",
    benefit: "Post-Workout Recovery",
    image: "https://images.unsplash.com/photo-1593095948071-474c5cc2989d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
  },
];

export function FeaturedProducts() {
  return (
    <section className="py-20 bg-gray-50 dark:bg-[#0d1310]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex justify-center mb-4"
          >
            <span className="inline-flex items-center bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 px-4 py-1.5 rounded-full text-sm font-semibold">
              <BadgeCheck className="w-4 h-4 mr-2" />
              Authorized Herbalife Wellness Consultant
            </span>
          </motion.div>
          <motion.h2 
            className="text-3xl md:text-4xl font-bold mb-6 text-gray-900 dark:text-white"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Premium Nutrition Products
          </motion.h2>
          <motion.p 
            className="text-lg text-gray-600 dark:text-gray-400"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Powered by Herbalife. Elevate your daily routine with science-backed nutrition to fuel your transformation.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow border border-gray-100 dark:border-gray-700 flex flex-col h-full"
            >
              <div className="relative h-64 w-full bg-gray-100 dark:bg-gray-700 p-6 flex items-center justify-center">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover mix-blend-multiply dark:mix-blend-normal"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                />
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-lg font-bold mb-2 text-gray-900 dark:text-white flex-grow">
                  {product.name}
                </h3>
                <p className="text-sm text-[var(--color-primary)] dark:text-[var(--color-secondary)] font-medium mb-6">
                  ✓ {product.benefit}
                </p>
                <Link 
                  href="/contact" 
                  className="w-full text-center bg-gray-900 dark:bg-gray-700 hover:bg-[var(--color-primary)] dark:hover:bg-[var(--color-secondary)] text-white px-4 py-2.5 rounded-lg font-medium transition-colors mt-auto"
                >
                  Contact to Order
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center">
          <Link 
            href="/products" 
            className="inline-flex items-center text-[var(--color-primary)] dark:text-[var(--color-secondary)] font-semibold text-lg hover:underline group"
          >
            View All Products
            <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
}
