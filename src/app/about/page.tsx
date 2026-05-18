"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Award, Target, Heart, CheckCircle2, ArrowRight } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50 dark:bg-[#0d1310] pt-20">
      {/* Hero Section */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 z-0 bg-[var(--color-primary)] opacity-5 dark:opacity-10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row items-center gap-12 lg:gap-20">
            <motion.div
              className="w-full md:w-1/2"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-gray-900 dark:text-white">
                Meet <span className="text-[var(--color-primary)] dark:text-[var(--color-secondary)]">[Your Name]</span>
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 font-medium mb-6">
                Certified Nutrition Expert & Herbalife Wellness Consultant
              </p>
              <p className="text-lg text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
                Dedicated to helping you build a sustainable, healthy lifestyle through personalized nutrition and expert fitness coaching.
              </p>
              <div className="flex flex-wrap gap-3">
                {["Nutrition", "Fitness", "Counseling", "Herbalife Expert", "Weight Management"].map((skill) => (
                  <span key={skill} className="bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-200 px-4 py-2 rounded-full text-sm font-medium shadow-sm border border-gray-100 dark:border-gray-700">
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>

            <motion.div
              className="w-full md:w-1/2 flex justify-center"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <div className="relative w-72 h-72 md:w-96 md:h-96 rounded-3xl overflow-hidden shadow-2xl border-8 border-white dark:border-gray-800 transform rotate-3 hover:rotate-0 transition-transform duration-500">
                <Image
                  src="https://images.unsplash.com/photo-1594824436998-efa54f67b58c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                  alt="Sanjeev Kumar Suman - Professional Photo"
                  fill
                  className="object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Full Bio & Story */}
      <section className="py-20 bg-white dark:bg-[#0a0f0d]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="prose prose-lg dark:prose-invert max-w-none"
          >
            <h2 className="text-3xl font-bold mb-8 text-center">My Journey</h2>
            <p className="lead text-xl text-gray-600 dark:text-gray-400 mb-8 text-center italic">
              "It all started with a personal struggle to find a balance between eating right and staying active in a busy world."
            </p>
            <p>
              Over the last 5–6 years, my mission has been simple: to simplify nutrition and fitness for everyday people. When I first started my own health journey, I was overwhelmed by the amount of conflicting information out there. Fad diets, extreme workouts, and unrealistic expectations left me exhausted and demotivated.
            </p>
            <p>
              That frustration sparked a deep dive into the science of nutrition and human physiology. I earned my certifications and discovered the power of personalized diet plans. I realized that true health isn't about starving or spending hours in the gym—it's about fueling your body correctly and moving in a way that you enjoy.
            </p>
            <p>
              Partnering with Herbalife was a natural progression. Their science-backed, premium nutrition products perfectly complement the customized diet plans I create for my clients, accelerating results and making healthy living convenient.
            </p>
            <p>
              Today, I have had the privilege of helping over 500 clients transform their lives, regain their confidence, and achieve their ideal weight. And this is just the beginning.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-[var(--color-primary)] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <motion.div
              className="bg-white/10 backdrop-blur-sm p-10 rounded-3xl border border-white/20"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <Target className="h-12 w-12 text-[var(--color-accent)] mb-6" />
              <h3 className="text-2xl font-bold mb-4 font-heading">My Mission</h3>
              <p className="text-lg text-white/90 leading-relaxed">
                To empower individuals to take control of their health by providing evidence-based nutrition education, personalized coaching, and unwavering support.
              </p>
            </motion.div>

            <motion.div
              className="bg-white/10 backdrop-blur-sm p-10 rounded-3xl border border-white/20"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <Heart className="h-12 w-12 text-[var(--color-accent)] mb-6" />
              <h3 className="text-2xl font-bold mb-4 font-heading">My Vision</h3>
              <p className="text-lg text-white/90 leading-relaxed">
                To create a global community of healthy, confident, and energetic individuals who inspire others to embrace a lifestyle of holistic wellness.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-20 bg-gray-50 dark:bg-[#0d1310]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Certifications & Expertise</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[1, 2, 3].map((cert, index) => (
              <motion.div
                key={cert}
                className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 flex flex-col items-center text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="h-16 w-16 bg-[var(--color-secondary)]/20 rounded-full flex items-center justify-center mb-6">
                  <Award className="h-8 w-8 text-[var(--color-primary)] dark:text-[var(--color-secondary)]" />
                </div>
                <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-2">[Certification Name]</h4>
                <p className="text-gray-500 dark:text-gray-400">Issued by [Institution] • 2021</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values & CTA */}
      <section className="py-24 bg-white dark:bg-[#0a0f0d] border-t border-gray-100 dark:border-gray-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl font-bold mb-10 text-gray-900 dark:text-white">What I Stand For</h2>
            <div className="flex flex-col sm:flex-row justify-center gap-6 sm:gap-12 mb-16 text-left sm:text-center">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="h-6 w-6 text-[var(--color-primary)] dark:text-[var(--color-secondary)] shrink-0" />
                <span className="text-lg text-gray-700 dark:text-gray-300 font-medium">Honesty & Transparency</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="h-6 w-6 text-[var(--color-primary)] dark:text-[var(--color-secondary)] shrink-0" />
                <span className="text-lg text-gray-700 dark:text-gray-300 font-medium">Empathy & Support</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="h-6 w-6 text-[var(--color-primary)] dark:text-[var(--color-secondary)] shrink-0" />
                <span className="text-lg text-gray-700 dark:text-gray-300 font-medium">Science-Backed Methods</span>
              </div>
            </div>

            <Link
              href="/contact"
              className="inline-flex items-center bg-[var(--color-primary)] hover:bg-[var(--color-primary)]/90 text-white px-10 py-5 rounded-full font-bold text-xl transition-all shadow-xl hover:-translate-y-1 group"
            >
              Work With Me Today
              <ArrowRight className="ml-3 h-6 w-6 group-hover:translate-x-2 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
