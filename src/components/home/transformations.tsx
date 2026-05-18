"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export function Transformations() {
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
            Real People, Real Results
          </motion.h2>
          <motion.p 
            className="text-lg text-gray-600 dark:text-gray-400"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            See how personalized nutrition and fitness plans have transformed lives.
          </motion.p>
        </div>

        <div className="flex flex-col lg:flex-row items-center gap-12 bg-gray-50 dark:bg-gray-900 rounded-3xl p-6 md:p-10 border border-gray-100 dark:border-gray-800">
          <motion.div 
            className="w-full lg:w-1/2"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex gap-4">
              <div className="w-1/2 relative">
                <div className="absolute top-4 left-4 z-10 bg-white/90 text-gray-900 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-sm">
                  Before
                </div>
                <div className="relative h-[300px] sm:h-[400px] w-full rounded-2xl overflow-hidden shadow-md">
                  <Image
                    src="https://images.unsplash.com/photo-1574680096145-d05b474e2155?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
                    alt="Client Before Transformation"
                    fill
                    className="object-cover grayscale-[30%]"
                    sizes="(max-width: 768px) 50vw, 33vw"
                  />
                </div>
              </div>
              <div className="w-1/2 relative">
                <div className="absolute top-4 right-4 z-10 bg-[var(--color-primary)] text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-sm">
                  After
                </div>
                <div className="relative h-[300px] sm:h-[400px] w-full rounded-2xl overflow-hidden shadow-md border-2 border-[var(--color-primary)]/20">
                  <Image
                    src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
                    alt="Client After Transformation"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 50vw, 33vw"
                  />
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            className="w-full lg:w-1/2"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
              Rahul's 90-Day Journey
            </h3>
            <div className="inline-block bg-[var(--color-secondary)]/20 text-[var(--color-primary)] dark:text-[var(--color-secondary)] px-4 py-2 rounded-lg font-medium text-sm mb-6">
              Lost 12 kg • Gained Muscle Mass • Improved Energy
            </div>
            <p className="text-gray-700 dark:text-gray-300 text-lg mb-8 leading-relaxed italic border-l-4 border-[var(--color-accent)] pl-6">
              "I struggled with my weight for years trying different fad diets. With Sanjeev's personalized plan and Herbalife nutrition support, I not only lost the weight but finally learned how to maintain a healthy lifestyle without starving myself."
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-500 mt-8">
              Disclaimer: Results may vary. These results are not typical. Consult a professional before starting any nutrition or fitness program.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
