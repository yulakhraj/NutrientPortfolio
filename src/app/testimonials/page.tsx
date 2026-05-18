"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Star, Quote, ArrowRight } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Priya S.",
    city: "Mumbai",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80",
    quote: "I was struggling with weight gain due to a sedentary lifestyle. The personalized diet plan and regular follow-ups completely changed my approach to food. It's been an incredible journey.",
    rating: 5,
    goal: "Weight Loss",
    timeframe: "Lost 8kg in 3 months",
  },
  {
    id: 2,
    name: "Vikram M.",
    city: "Delhi",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80",
    quote: "The Herbalife products recommended gave me the energy boost I needed. Combined with the fitness routine, I feel 10 years younger and much more active.",
    rating: 5,
    goal: "Energy & Fitness",
    timeframe: "Improved energy in 2 weeks",
  },
  {
    id: 3,
    name: "Anjali K.",
    city: "Bangalore",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80",
    quote: "What I love most is that the diet plan included foods I actually enjoy. It didn't feel like a punishment. Highly recommend for anyone looking for sustainable results.",
    rating: 5,
    goal: "Healthy Lifestyle",
    timeframe: "Maintained weight for 6 months",
  },
  {
    id: 4,
    name: "Rahul T.",
    city: "Pune",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80",
    quote: "As a busy professional, I needed something practical. The meal plans were easy to prep and the home workouts were short but effective. Finally broke my plateau!",
    rating: 5,
    goal: "Fat Loss",
    timeframe: "Dropped 2 waist sizes",
  },
  {
    id: 5,
    name: "Sneha R.",
    city: "Hyderabad",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80",
    quote: "I've always struggled to gain weight. This was the first time a program actually worked for me. Building lean muscle has completely transformed my confidence.",
    rating: 5,
    goal: "Weight Gain",
    timeframe: "Gained 5kg lean mass",
  },
  {
    id: 6,
    name: "Arjun D.",
    city: "Chennai",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80",
    quote: "The 30-day transformation program was intense but exactly what I needed. The 24/7 WhatsApp support kept me from giving up on my weak days.",
    rating: 5,
    goal: "Total Transformation",
    timeframe: "Lost 12kg in 90 days",
  },
  {
    id: 7,
    name: "Meera P.",
    city: "Ahmedabad",
    image: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80",
    quote: "I was dealing with constant bloating and lethargy. The dietary adjustments and Herbal Aloe Concentrate made a world of difference for my digestion.",
    rating: 4,
    goal: "Digestive Health",
    timeframe: "Resolved bloating in 1 month",
  },
  {
    id: 8,
    name: "Karan B.",
    city: "Kolkata",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80",
    quote: "I'm a runner and needed help with sports nutrition. The Herbalife24 products and the tailored macros plan helped me shave minutes off my personal best.",
    rating: 5,
    goal: "Sports Performance",
    timeframe: "Improved stamina significantly",
  },
];

export default function TestimonialsPage() {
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
            Success Stories
          </motion.h1>
          <motion.p 
            className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Don't just take my word for it. See how my customized nutrition and fitness plans have transformed the lives of everyday people.
          </motion.p>
        </div>
      </div>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
                className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-sm hover:shadow-xl transition-shadow border border-gray-100 dark:border-gray-700 relative flex flex-col h-full"
              >
                <Quote className="absolute top-6 right-6 h-10 w-10 text-gray-100 dark:text-gray-700" />
                
                <div className="flex items-center mb-6">
                  <div className="relative h-16 w-16 rounded-full overflow-hidden mr-4 border-2 border-[var(--color-primary)]/20 shrink-0">
                    <Image
                      src={testimonial.image}
                      alt={testimonial.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 dark:text-white text-lg">
                      {testimonial.name}
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {testimonial.city}
                    </p>
                  </div>
                </div>

                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 text-[var(--color-accent)] fill-[var(--color-accent)] mx-0.5" />
                  ))}
                </div>
                
                <p className="text-gray-700 dark:text-gray-300 italic leading-relaxed mb-6 flex-grow">
                  "{testimonial.quote}"
                </p>

                <div className="pt-6 border-t border-gray-100 dark:border-gray-700 mt-auto">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                      Goal: {testimonial.goal}
                    </span>
                    <span className="bg-[var(--color-secondary)]/20 text-[var(--color-primary)] dark:text-[var(--color-secondary)] px-3 py-1 rounded-full text-xs font-semibold">
                      {testimonial.timeframe}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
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
              Want results like these?
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 mb-10">
              Your transformation story starts with a single step. Let's work together to achieve your health goals.
            </p>
            <Link 
              href="/contact" 
              className="inline-flex items-center bg-[var(--color-primary)] hover:bg-[var(--color-primary)]/90 text-white px-10 py-5 rounded-full font-bold text-xl transition-all shadow-xl hover:-translate-y-1 group"
            >
              Book Your Consultation Today
              <ArrowRight className="ml-3 h-6 w-6 group-hover:translate-x-2 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
