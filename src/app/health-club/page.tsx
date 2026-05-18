"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Users, Presentation, Activity, Trophy, ArrowRight, MapPin, CalendarCheck } from "lucide-react";
import { ImageCarousel } from "@/components/ui/image-carousel";

const carouselImages = [
  {
    src: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
    alt: "Health Club Community Workout",
    caption: "Morning Yoga & Stretching Sessions",
  },
  {
    src: "https://images.unsplash.com/photo-1574680096145-d05b474e2155?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
    alt: "Fitness Seminar by Sanjeev",
    caption: "Weekend Nutrition Seminars & Workshops",
  },
  {
    src: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
    alt: "Group Fitness Activity",
    caption: "Building a Supportive Fitness Community",
  },
  {
    src: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
    alt: "One-on-One Coaching",
    caption: "Personalized Guidance & Check-ins",
  },
];

const features = [
  {
    icon: Users,
    title: "Supportive Community",
    description: "Surround yourself with like-minded individuals who motivate and push you towards your health goals.",
  },
  {
    icon: Presentation,
    title: "Expert Seminars",
    description: "Regular workshops on nutrition, macro-tracking, and sustainable weight management by Sanjeev.",
  },
  {
    icon: Activity,
    title: "Group Workouts",
    description: "Fun, energetic group fitness sessions suitable for all fitness levels.",
  },
  {
    icon: Trophy,
    title: "Weekly Challenges",
    description: "Participate in fun weekly challenges to keep your fitness journey exciting and rewarding.",
  },
];

export default function HealthClubPage() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50 dark:bg-[#0d1310] pt-20">
      {/* Hero Section */}
      <div className="bg-[var(--color-primary)] text-white py-24 relative overflow-hidden">
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/4 w-[500px] h-[500px] bg-[var(--color-accent)]/20 rounded-full blur-3xl" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-block py-1.5 px-4 rounded-full bg-white/20 text-white font-semibold text-sm mb-6 backdrop-blur-md border border-white/30">
              Join The Movement
            </span>
          </motion.div>
          <motion.h1 
            className="text-4xl md:text-5xl lg:text-7xl font-bold mb-6 leading-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Sanjeev's Health Club <br />& Wellness Seminars
          </motion.h1>
          <motion.p 
            className="text-lg md:text-xl text-white/90 max-w-3xl mx-auto mb-10 leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Fitness is better together. Join our vibrant offline community for group workouts, expert nutrition seminars, and a support system that guarantees your success.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row justify-center gap-4"
          >
            <Link 
              href="/contact" 
              className="bg-[var(--color-accent)] hover:bg-[#b8860b] text-white px-8 py-4 rounded-full font-bold text-lg transition-colors shadow-lg flex items-center justify-center group"
            >
              Join the Club
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </div>

      {/* About The Club Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">
              More Than Just a Diet Plan
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              Transforming your lifestyle requires consistency, motivation, and knowledge. Our Health Club is designed to provide you with the perfect environment to learn, grow, and achieve your health goals alongside others on the same journey.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-white dark:bg-gray-800 p-8 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-xl transition-shadow"
                >
                  <div className="h-14 w-14 bg-[var(--color-primary)]/10 text-[var(--color-primary)] dark:text-[var(--color-secondary)] rounded-2xl flex items-center justify-center mb-6">
                    <Icon className="h-7 w-7" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                    {feature.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Seminars & Gallery Carousel */}
      <section className="py-24 bg-gray-100 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                Life at the Health Club
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-400">
                Take a glimpse into our active community, weekly seminars, and group fitness events led by Sanjeev.
              </p>
            </div>
            <div className="flex items-center gap-2 text-[var(--color-primary)] dark:text-[var(--color-secondary)] font-medium">
              <MapPin className="h-5 w-5" />
              <span>Hilsa, Bihar</span>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <ImageCarousel images={carouselImages} autoPlayInterval={6000} />
          </motion.div>
        </div>
      </section>

      {/* Upcoming Events / CTA */}
      <section className="py-24 bg-white dark:bg-[#0a0f0d] border-t border-gray-100 dark:border-gray-800 text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-gray-50 dark:bg-gray-800 p-10 md:p-16 rounded-3xl border border-gray-200 dark:border-gray-700 shadow-xl relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <CalendarCheck className="w-48 h-48" />
            </div>
            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900 dark:text-white">
                Attend Our Next Health Seminar!
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-400 mb-10 max-w-2xl mx-auto">
                Ready to take the first step towards a healthier lifestyle? Join our next free seminar to learn the basics of sustainable nutrition and meet the community.
              </p>
              <Link 
                href="/contact?service=Health%20Club%20Membership" 
                className="inline-flex items-center bg-[var(--color-primary)] hover:bg-[var(--color-primary)]/90 text-white px-10 py-5 rounded-full font-bold text-xl transition-all shadow-xl hover:-translate-y-1 group"
              >
                Register Now
                <ArrowRight className="ml-3 h-6 w-6 group-hover:translate-x-2 transition-transform" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
