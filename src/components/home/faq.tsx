"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "Do I need to buy Herbalife products to get a diet plan?",
    answer: "No, Herbalife products are optional but highly recommended to accelerate your results. I can design a diet plan based purely on regular whole foods if you prefer."
  },
  {
    question: "How soon can I expect to see results?",
    answer: "Results vary depending on your starting point, dedication, and adherence to the plan. However, most of my clients start feeling more energetic within the first week and see visible changes in 3-4 weeks."
  },
  {
    question: "Is the consultation really free?",
    answer: "Yes, the initial consultation is completely free. We will discuss your goals, current lifestyle, and how I can help you before you commit to any paid programs."
  },
  {
    question: "Do you provide vegetarian or vegan diet plans?",
    answer: "Absolutely! All diet plans are customized to your specific dietary preferences, restrictions, and allergies."
  },
  {
    question: "How do the monthly transformation programs work?",
    answer: "The monthly program includes a customized diet plan, workout recommendations, weekly progress check-ins, and 24/7 WhatsApp support to keep you accountable and motivated."
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 bg-white dark:bg-[#0a0f0d]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            className="text-3xl md:text-4xl font-bold mb-6 text-gray-900 dark:text-white"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Frequently Asked Questions
          </motion.h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              className="bg-gray-50 dark:bg-gray-900 rounded-2xl overflow-hidden border border-gray-100 dark:border-gray-800"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none"
              >
                <span className="font-bold text-lg text-gray-900 dark:text-white">
                  {faq.question}
                </span>
                <ChevronDown 
                  className={`h-5 w-5 text-[var(--color-primary)] dark:text-[var(--color-secondary)] transition-transform duration-300 ${
                    openIndex === index ? "rotate-180" : ""
                  }`} 
                />
              </button>
              
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-6 pb-5 pt-0 text-gray-600 dark:text-gray-400">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
