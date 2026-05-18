"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Mail, CheckCircle2 } from "lucide-react";

export function NewsletterCTA() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "success">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setStatus("success");
      setEmail("");
      setTimeout(() => setStatus("idle"), 3000);
    }
  };

  return (
    <>
      <section className="py-20 bg-[var(--color-primary)] text-white relative overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-96 h-96 bg-[var(--color-secondary)]/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 translate-y-1/4 -translate-x-1/4 w-96 h-96 bg-[var(--color-accent)]/20 rounded-full blur-3xl" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 md:p-12 lg:p-16 border border-white/20 text-center max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <Mail className="h-12 w-12 mx-auto mb-6 text-[var(--color-accent)]" />
              <h2 className="text-3xl md:text-5xl font-bold mb-6 font-heading">
                Start Your Health Journey Today
              </h2>
              <p className="text-lg md:text-xl text-white/90 mb-10 max-w-2xl mx-auto">
                Subscribe to get free weekly health tips, diet advice, and exclusive updates on Herbalife nutrition products.
              </p>

              {status === "success" ? (
                <div className="flex items-center justify-center text-green-300 bg-green-900/40 p-4 rounded-xl border border-green-500/30 max-w-md mx-auto">
                  <CheckCircle2 className="h-6 w-6 mr-2" />
                  <span>Thanks for subscribing! Check your inbox soon.</span>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="flex-grow px-6 py-4 rounded-full bg-white/20 border border-white/30 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)] focus:bg-white/30 transition-all"
                  />
                  <button
                    type="submit"
                    className="px-8 py-4 bg-[var(--color-accent)] hover:bg-[#b8860b] text-white rounded-full font-medium transition-colors shadow-lg whitespace-nowrap"
                  >
                    Subscribe Now
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white dark:bg-[#0a0f0d] text-center border-t border-gray-100 dark:border-gray-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-8 text-gray-900 dark:text-white leading-tight">
              Ready to transform your <br/> body and lifestyle?
            </h2>
            <Link 
              href="/contact" 
              className="inline-flex items-center bg-[var(--color-primary)] hover:bg-[var(--color-primary)]/90 text-white px-10 py-5 rounded-full font-bold text-xl transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1 group"
            >
              Book Your Free Consultation
              <ArrowRight className="ml-3 h-6 w-6 group-hover:translate-x-2 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
