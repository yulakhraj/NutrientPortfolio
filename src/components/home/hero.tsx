"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Star } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: "url('https://images.unsplash.com/photo-1540420773420-3366772f4999?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')" 
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/80 to-transparent dark:from-[#0a0f0d]/95 dark:via-[#0a0f0d]/80 dark:to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-block py-1 px-3 rounded-full bg-[var(--color-secondary)]/10 text-[var(--color-primary)] dark:text-[var(--color-secondary)] font-semibold text-sm mb-6 border border-[var(--color-secondary)]/20">
              Meet Sanjeev Kumar Suman
            </span>
          </motion.div>

          <motion.h1 
            className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Nutrition Expert & <br />
            <span className="text-[var(--color-primary)] dark:text-[var(--color-secondary)]">Wellness Coach.</span>
          </motion.h1>

          <motion.p 
            className="text-lg md:text-xl text-gray-700 dark:text-gray-300 mb-8 max-w-2xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Empowering you to achieve your ideal weight and energy levels with science-backed nutrition and active community support.
          </motion.p>

          <motion.div 
            className="flex flex-wrap gap-4 mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Link 
              href="/contact" 
              className="bg-[var(--color-accent)] hover:bg-[#b8860b] text-white px-8 py-4 rounded-full font-medium text-lg transition-colors shadow-lg flex items-center group"
            >
              Book Free Consultation
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link 
              href="/services" 
              className="bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700 px-8 py-4 rounded-full font-medium text-lg transition-colors shadow-sm flex items-center"
            >
              Explore Services
            </Link>
          </motion.div>

          {/* Floating Trust Badge */}
          <motion.div 
            className="inline-flex items-center gap-6 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm p-4 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <div className="flex items-center gap-2 border-r border-gray-200 dark:border-gray-700 pr-6">
              <Star className="h-6 w-6 text-[var(--color-accent)] fill-[var(--color-accent)]" />
              <div className="flex flex-col">
                <span className="font-bold text-xl leading-none">5+ Years</span>
                <span className="text-xs text-gray-500 dark:text-gray-400">Experience</span>
              </div>
            </div>
            <div className="flex items-center gap-2 border-r border-gray-200 dark:border-gray-700 pr-6">
              <div className="flex flex-col">
                <span className="font-bold text-xl leading-none">500+</span>
                <span className="text-xs text-gray-500 dark:text-gray-400">Happy Clients</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex flex-col">
                <span className="font-bold text-xl leading-none">Certified</span>
                <span className="text-xs text-gray-500 dark:text-gray-400">Expert</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
