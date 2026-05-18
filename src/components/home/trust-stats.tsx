"use client";

import { motion } from "framer-motion";
import { Users, Calendar, FileText, Heart } from "lucide-react";

const stats = [
  { id: 1, name: "Happy Clients", value: "500+", icon: Users },
  { id: 2, name: "Years Experience", value: "5+", icon: Calendar },
  { id: 3, name: "Diet Plans Created", value: "1000+", icon: FileText },
  { id: 4, name: "Client Satisfaction", value: "98%", icon: Heart },
];

export function TrustStats() {
  return (
    <section className="py-16 bg-[var(--color-primary)] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex flex-col items-center p-4 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 transition-colors"
              >
                <div className="p-3 bg-[var(--color-accent)] rounded-full mb-4">
                  <Icon className="h-6 w-6 text-white" />
                </div>
                <div className="text-3xl md:text-4xl font-bold font-heading mb-2">
                  {stat.value}
                </div>
                <div className="text-sm md:text-base text-[var(--color-bg-light)] opacity-90 font-medium">
                  {stat.name}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
