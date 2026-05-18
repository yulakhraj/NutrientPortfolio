"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { 
  Apple, Weight, Activity, Dumbbell, 
  HeartPulse, Stethoscope, Video, CalendarDays, ArrowRight 
} from "lucide-react";

const services = [
  {
    id: 1,
    title: "Personalized Diet Plans",
    description: "I will design a custom meal plan tailored exactly to your body type, goals, and lifestyle preferences. This isn't a one-size-fits-all approach; it's a science-backed diet meant for sustainable results. You'll eat foods you actually enjoy while reaching your goals.",
    benefits: ["Custom macros & calorie count", "Local & affordable food options", "Weekly menu updates"],
    price: "Starting at [Price] / month",
    icon: Apple,
  },
  {
    id: 2,
    title: "Weight Loss Program",
    description: "A comprehensive strategy for sustainable fat loss without starving yourself. We focus on long-term habit changes rather than quick fixes that lead to yo-yo dieting. Watch your body transform safely and effectively.",
    benefits: ["Fat loss without starvation", "Metabolism boosting strategies", "Progress tracking"],
    price: "Starting at [Price] / program",
    icon: Weight,
  },
  {
    id: 3,
    title: "Weight Gain Program",
    description: "Struggling to put on weight? This program focuses on healthy muscle-building diets to help you reach your ideal weight safely. I'll guide you on surplus eating without relying on junk food.",
    benefits: ["Lean muscle gain focus", "High-calorie nutritious meals", "Digestion optimization"],
    price: "Starting at [Price] / program",
    icon: Activity,
  },
  {
    id: 4,
    title: "Fitness & Exercise Coaching",
    description: "Get personalized workout routines that perfectly complement your nutrition plan. Whether you prefer a gym setup or home workouts, I'll design a routine that maximizes your results and fits your schedule.",
    benefits: ["Home or gym workouts", "Form and technique guidance", "Cardio & strength balance"],
    price: "Starting at [Price] / session",
    icon: Dumbbell,
  },
  {
    id: 5,
    title: "Nutritional Guidance & Education",
    description: "Learn the fundamentals of nutrition so you can make the right food choices for the rest of your life. I'll teach you how to read labels, understand macronutrients, and build a truly sustainable lifestyle.",
    benefits: ["Understand macros & micros", "Grocery shopping guide", "Dining out strategies"],
    price: "Starting at [Price] / consultation",
    icon: HeartPulse,
  },
  {
    id: 6,
    title: "Herbalife Product Consultation",
    description: "As an Authorized Herbalife Wellness Consultant, I provide expert advice on premium nutrition products. We'll identify exactly which supplements can accelerate your progress and bridge any nutritional gaps.",
    benefits: ["Product recommendations", "Usage instructions", "Ongoing supplement support"],
    price: "Free Consultation",
    icon: Stethoscope,
  },
  {
    id: 7,
    title: "Online Consultation",
    description: "Get expert advice from the comfort of your home via WhatsApp or Video Call. Perfect for busy professionals or those living in different cities who want access to premium wellness coaching.",
    benefits: ["Flexible timing", "Video or chat options", "Digital resources provided"],
    price: "Starting at [Price] / session",
    icon: Video,
  },
  {
    id: 8,
    title: "Monthly Transformation Program",
    description: "My most comprehensive offering. An immersive 30-day program combining custom diets, workout plans, weekly reviews, and 24/7 priority support to guarantee maximum transformation in minimum time.",
    benefits: ["All-inclusive coaching", "24/7 priority WhatsApp support", "Weekly video check-ins"],
    price: "Starting at [Price] / month",
    icon: CalendarDays,
  },
];

export default function ServicesPage() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50 dark:bg-[#0d1310] pt-20">
      <div className="bg-[var(--color-primary)] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1 
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            My Services
          </motion.h1>
          <motion.p 
            className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Comprehensive health and wellness programs designed to help you reach your goals sustainably.
          </motion.p>
        </div>
      </div>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow border border-gray-100 dark:border-gray-700 flex flex-col h-full"
                >
                  <div className="p-8 flex flex-col h-full">
                    <div className="flex items-center mb-6">
                      <div className="h-16 w-16 bg-[var(--color-secondary)]/10 text-[var(--color-primary)] dark:text-[var(--color-secondary)] rounded-2xl flex items-center justify-center mr-6 shrink-0">
                        <Icon className="h-8 w-8" />
                      </div>
                      <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                        {service.title}
                      </h2>
                    </div>
                    
                    <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed flex-grow">
                      {service.description}
                    </p>
                    
                    <div className="mb-8">
                      <h3 className="font-semibold text-gray-900 dark:text-white mb-3 flex items-center">
                        <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)] mr-2"></span>
                        Key Benefits
                      </h3>
                      <ul className="space-y-2">
                        {service.benefits.map((benefit, i) => (
                          <li key={i} className="flex items-start text-sm text-gray-600 dark:text-gray-400">
                            <span className="text-[var(--color-primary)] dark:text-[var(--color-secondary)] mr-2">✓</span>
                            {benefit}
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-auto pt-6 border-t border-gray-100 dark:border-gray-700">
                      <div className="font-medium text-gray-900 dark:text-white bg-gray-100 dark:bg-gray-700 px-4 py-2 rounded-lg w-full sm:w-auto text-center">
                        {service.price}
                      </div>
                      <Link 
                        href={`/contact?service=${encodeURIComponent(service.title)}`}
                        className="w-full sm:w-auto text-center bg-[var(--color-primary)] hover:bg-[var(--color-primary)]/90 text-white px-6 py-2.5 rounded-lg font-medium transition-colors"
                      >
                        Book This Service
                      </Link>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white dark:bg-[#0a0f0d] border-t border-gray-100 dark:border-gray-800 text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900 dark:text-white">
              Not sure which service fits you?
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 mb-10">
              Let's discuss your goals and find the perfect path for your health journey.
            </p>
            <Link 
              href="/contact" 
              className="inline-flex items-center bg-[var(--color-accent)] hover:bg-[#b8860b] text-white px-10 py-5 rounded-full font-bold text-xl transition-all shadow-xl hover:-translate-y-1 group"
            >
              Get a Free Consultation
              <ArrowRight className="ml-3 h-6 w-6 group-hover:translate-x-2 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
