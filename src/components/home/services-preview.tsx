"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Apple, Activity, Weight, HeartPulse, Stethoscope, Dumbbell } from "lucide-react";

const services = [
  {
    id: 1,
    title: "Personalized Diet Plans",
    description: "Custom meal plans tailored to your body type, goals, and lifestyle preferences.",
    icon: Apple,
  },
  {
    id: 2,
    title: "Weight Loss Program",
    description: "Sustainable fat loss strategies without starving, focusing on long-term results.",
    icon: Weight,
  },
  {
    id: 3,
    title: "Weight Gain Program",
    description: "Healthy muscle-building diets to help you reach your ideal weight safely.",
    icon: Activity,
  },
  {
    id: 4,
    title: "Fitness & Exercise",
    description: "Workout routines that complement your nutrition plan for maximum results.",
    icon: Dumbbell,
  },
  {
    id: 5,
    title: "Nutritional Guidance",
    description: "Learn how to make the right food choices and build a sustainable lifestyle.",
    icon: HeartPulse,
  },
  {
    id: 6,
    title: "Herbalife Consultation",
    description: "Expert advice on premium nutrition products to accelerate your progress.",
    icon: Stethoscope,
  },
];

export function ServicesPreview() {
  return (
    <section className="py-20 bg-gray-50 dark:bg-[#0d1310]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            className="text-3xl md:text-4xl font-bold mb-6 text-gray-900 dark:text-white"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            How I Can Help You
          </motion.h2>
          <motion.p 
            className="text-lg text-gray-600 dark:text-gray-400"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Comprehensive health and wellness services designed to transform your life inside out.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-sm hover:shadow-xl transition-shadow border border-gray-100 dark:border-gray-700 group"
              >
                <div className="h-14 w-14 bg-[var(--color-secondary)]/10 text-[var(--color-primary)] dark:text-[var(--color-secondary)] rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Icon className="h-7 w-7" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">
                  {service.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        <div className="text-center">
          <Link 
            href="/services" 
            className="inline-flex items-center justify-center bg-white dark:bg-gray-800 text-gray-900 dark:text-white font-medium px-8 py-3 rounded-full border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors group"
          >
            View All Services
            <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform text-[var(--color-primary)] dark:text-[var(--color-secondary)]" />
          </Link>
        </div>
      </div>
    </section>
  );
}
