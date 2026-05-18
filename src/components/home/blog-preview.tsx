"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Calendar } from "lucide-react";

const posts = [
  {
    id: 1,
    title: "5 Foods to Boost Your Metabolism",
    excerpt: "Discover the top 5 everyday foods that can help you burn more calories naturally throughout the day.",
    date: "Oct 12, 2023",
    image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    slug: "5-foods-to-boost-metabolism",
  },
  {
    id: 2,
    title: "Why Protein is Essential for Weight Loss",
    excerpt: "Learn why protein is your best friend when trying to lose weight and how much you actually need.",
    date: "Oct 05, 2023",
    image: "https://images.unsplash.com/photo-1588825129598-a6e5684be4ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    slug: "protein-essential-for-weight-loss",
  },
  {
    id: 3,
    title: "How Herbalife Formula 1 Supports Healthy Weight",
    excerpt: "A deep dive into the nutritional benefits of Formula 1 shakes and how to incorporate them into your diet.",
    date: "Sep 28, 2023",
    image: "https://images.unsplash.com/photo-1556881286-fc6915169721?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    slug: "herbalife-formula-1-benefits",
  },
];

export function BlogPreview() {
  return (
    <section className="py-20 bg-gray-50 dark:bg-[#0d1310]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div className="max-w-2xl mb-6 md:mb-0">
            <motion.h2 
              className="text-3xl md:text-4xl font-bold mb-4 text-gray-900 dark:text-white"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              Latest Health Tips
            </motion.h2>
            <motion.p 
              className="text-lg text-gray-600 dark:text-gray-400"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              Actionable advice on nutrition, fitness, and living a healthier life.
            </motion.p>
          </div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Link 
              href="/blog" 
              className="inline-flex items-center text-[var(--color-primary)] dark:text-[var(--color-secondary)] font-semibold text-lg hover:underline group"
            >
              Read All Articles
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {posts.map((post, index) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow border border-gray-100 dark:border-gray-700 flex flex-col"
            >
              <Link href={`/blog/${post.slug}`} className="block relative h-48 w-full overflow-hidden group">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </Link>
              <div className="p-6 flex flex-col flex-grow">
                <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 mb-4">
                  <Calendar className="h-4 w-4 mr-2" />
                  {post.date}
                </div>
                <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white line-clamp-2">
                  <Link href={`/blog/${post.slug}`} className="hover:text-[var(--color-primary)] dark:hover:text-[var(--color-secondary)] transition-colors">
                    {post.title}
                  </Link>
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6 line-clamp-3 flex-grow">
                  {post.excerpt}
                </p>
                <Link 
                  href={`/blog/${post.slug}`} 
                  className="inline-flex items-center text-[var(--color-primary)] dark:text-[var(--color-secondary)] font-medium hover:underline group mt-auto"
                >
                  Read More
                  <ArrowRight className="ml-1.5 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
