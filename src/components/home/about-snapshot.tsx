"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export function AboutSnapshot() {
  return (
    <section className="py-20 bg-white dark:bg-[#0a0f0d]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center gap-12 lg:gap-20">
          <motion.div 
            className="w-full md:w-1/2 flex justify-center"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-[var(--color-primary)] dark:border-[var(--color-secondary)] shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="Sanjeev Kumar Suman - Nutrition Expert"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 256px, 320px"
              />
            </div>
          </motion.div>

          <motion.div 
            className="w-full md:w-1/2"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900 dark:text-white">
              Hi, I'm <span className="text-[var(--color-primary)] dark:text-[var(--color-secondary)]">Sanjeev Kumar Suman</span>
            </h2>
            <p className="text-lg text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
              For over 5 years, I've been dedicated to helping individuals transform their health and reach their fitness goals. As a certified Nutrition Expert and Herbalife Wellness Consultant, I believe in sustainable lifestyle changes rather than quick fixes.
            </p>
            <p className="text-lg text-gray-700 dark:text-gray-300 mb-8 leading-relaxed">
              Whether your goal is weight loss, muscle gain, or simply adopting a healthier lifestyle, my personalized diet plans and expert guidance are designed to support you every step of the way.
            </p>
            <Link 
              href="/about" 
              className="inline-flex items-center text-[var(--color-primary)] dark:text-[var(--color-secondary)] font-semibold text-lg hover:underline group"
            >
              Learn More About Me
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
