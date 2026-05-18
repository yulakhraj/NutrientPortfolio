"use client";

import { motion } from "framer-motion";
import { MessageSquare, ClipboardList, Package, TrendingUp } from "lucide-react";

const steps = [
  {
    id: 1,
    title: "Free Consultation",
    description: "We discuss your goals, current lifestyle, and challenges.",
    icon: MessageSquare,
  },
  {
    id: 2,
    title: "Personalized Plan",
    description: "I design a custom diet and fitness routine tailored for you.",
    icon: ClipboardList,
  },
  {
    id: 3,
    title: "Product Support",
    description: "Recommendation of Herbalife products to boost results.",
    icon: Package,
  },
  {
    id: 4,
    title: "Track & Transform",
    description: "Weekly check-ins to monitor progress and adjust the plan.",
    icon: TrendingUp,
  },
];

export function HowItWorks() {
  return (
    <section className="py-20 bg-white dark:bg-[#0a0f0d]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            className="text-3xl md:text-4xl font-bold mb-6 text-gray-900 dark:text-white"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            How It Works
          </motion.h2>
          <motion.p 
            className="text-lg text-gray-600 dark:text-gray-400"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Your journey to better health in 4 simple steps.
          </motion.p>
        </div>

        <div className="relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden md:block absolute top-12 left-[10%] right-[10%] h-0.5 bg-gray-200 dark:bg-gray-700 z-0" />

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="relative z-10 text-center"
                >
                  <div className="w-24 h-24 mx-auto bg-white dark:bg-gray-800 rounded-full flex items-center justify-center border-4 border-[var(--color-primary)] dark:border-[var(--color-secondary)] shadow-lg mb-6 text-[var(--color-primary)] dark:text-[var(--color-secondary)]">
                    <Icon className="h-10 w-10" />
                  </div>
                  <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-2xl h-[calc(100%-6rem)] shadow-sm">
                    <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">
                      Step {step.id}: {step.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
