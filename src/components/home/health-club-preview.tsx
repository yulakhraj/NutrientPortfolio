"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Users, Activity } from "lucide-react";

export function HealthClubPreview() {
  return (
    <section className="py-24 bg-gray-50 dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[var(--color-primary)] rounded-[3rem] overflow-hidden relative shadow-2xl">
          <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/3 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 translate-y-1/3 -translate-x-1/3 w-96 h-96 bg-[var(--color-accent)]/20 rounded-full blur-3xl" />
          
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="p-10 md:p-16 lg:p-20 relative z-10 flex flex-col justify-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <div className="inline-flex items-center space-x-2 bg-white/20 text-white px-4 py-2 rounded-full text-sm font-semibold mb-6 backdrop-blur-md border border-white/20">
                  <Users className="w-4 h-4" />
                  <span>Join The Community</span>
                </div>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
                  Sanjeev's Health Club & Seminars
                </h2>
                <p className="text-lg text-white/90 mb-8 max-w-lg leading-relaxed">
                  Transforming your health is easier when you're not doing it alone. Join our local community for group fitness sessions, expert nutrition workshops, and a supportive environment.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link 
                    href="/health-club" 
                    className="inline-flex items-center justify-center bg-[var(--color-accent)] hover:bg-[#b8860b] text-white px-8 py-4 rounded-full font-bold transition-all shadow-lg hover:-translate-y-1 group"
                  >
                    Explore Health Club
                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </motion.div>
            </div>
            
            <div className="relative h-[400px] lg:h-auto overflow-hidden">
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 hover:scale-105"
                style={{ 
                  backgroundImage: "url('https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80')" 
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-l from-[var(--color-primary)]/80 lg:from-[var(--color-primary)]/40 to-transparent mix-blend-multiply" />
              
              <div className="absolute bottom-8 left-8 right-8 lg:bottom-12 lg:left-12 lg:right-auto bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-2xl text-white shadow-xl max-w-xs">
                <Activity className="h-8 w-8 text-[var(--color-accent)] mb-3" />
                <h4 className="font-bold text-xl mb-1">Weekly Events</h4>
                <p className="text-sm text-white/80">Group workouts and nutrition seminars every weekend in Hilsa, Bihar.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
