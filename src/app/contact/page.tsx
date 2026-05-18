"use client";

import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { motion, AnimatePresence } from "framer-motion";
import { 
  MapPin, Phone, Mail, Clock, MessageCircle, 
  Camera, Share2, PlayCircle, CheckCircle2 
} from "lucide-react";

type ContactFormData = {
  fullName: string;
  email: string;
  phone: string;
  goal: string;
  consultationType: string;
  preferredDate: string;
  preferredTime: string;
  message: string;
};

function ContactForm() {
  const searchParams = useSearchParams();
  const prefilledService = searchParams.get("service") || "";
  const prefilledProduct = searchParams.get("product") || "";
  
  const initialGoal = prefilledProduct 
    ? "Herbalife Products" 
    : prefilledService 
      ? "General Query" 
      : "";

  const initialMessage = prefilledProduct 
    ? `I am interested in ordering: ${prefilledProduct}` 
    : prefilledService 
      ? `I am interested in booking: ${prefilledService}` 
      : "";

  const { register, handleSubmit, formState: { errors }, reset } = useForm<ContactFormData>({
    defaultValues: {
      goal: initialGoal,
      message: initialMessage,
      consultationType: "Online",
    }
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const onSubmit = async () => {
    setIsSubmitting(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setIsSuccess(true);
    reset();
    setTimeout(() => setIsSuccess(false), 8000);
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-3xl p-8 md:p-10 shadow-xl border border-gray-100 dark:border-gray-700">
      <h2 className="text-3xl font-bold mb-8 text-gray-900 dark:text-white">Book Your Consultation</h2>
      
      <AnimatePresence>
        {isSuccess && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mb-8"
          >
            <div className="bg-green-50 dark:bg-green-900/30 text-green-800 dark:text-green-300 p-6 rounded-xl border border-green-200 dark:border-green-800 flex items-start">
              <CheckCircle2 className="h-6 w-6 mr-3 shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold text-lg mb-1">Thank you!</h4>
                <p>I'll respond within 24 hours. Check WhatsApp for a faster response.</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Full Name *</label>
            <input
              type="text"
              {...register("fullName", { required: "Full name is required" })}
              className={`w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-900 border ${errors.fullName ? "border-red-500" : "border-gray-200 dark:border-gray-700"} focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] text-gray-900 dark:text-white`}
              placeholder="John Doe"
            />
            {errors.fullName && <p className="mt-1 text-sm text-red-500">{errors.fullName.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Email Address *</label>
            <input
              type="email"
              {...register("email", { 
                required: "Email is required",
                pattern: { value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i, message: "Invalid email address" }
              })}
              className={`w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-900 border ${errors.email ? "border-red-500" : "border-gray-200 dark:border-gray-700"} focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] text-gray-900 dark:text-white`}
              placeholder="john@example.com"
            />
            {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email.message}</p>}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Phone Number *</label>
            <input
              type="tel"
              {...register("phone", { 
                required: "Phone number is required",
                pattern: { value: /^[0-9+\-\s()]*$/, message: "Invalid phone format" }
              })}
              className={`w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-900 border ${errors.phone ? "border-red-500" : "border-gray-200 dark:border-gray-700"} focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] text-gray-900 dark:text-white`}
              placeholder="+91 9876543210"
            />
            {errors.phone && <p className="mt-1 text-sm text-red-500">{errors.phone.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Primary Goal *</label>
            <select
              {...register("goal", { required: "Please select a goal" })}
              className={`w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-900 border ${errors.goal ? "border-red-500" : "border-gray-200 dark:border-gray-700"} focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] text-gray-900 dark:text-white`}
            >
              <option value="">Select your goal...</option>
              <option value="Weight Loss">Weight Loss</option>
              <option value="Weight Gain">Weight Gain</option>
              <option value="Better Nutrition">Better Nutrition</option>
              <option value="More Energy">More Energy</option>
              <option value="Herbalife Products">Herbalife Products</option>
              <option value="General Query">General Query</option>
            </select>
            {errors.goal && <p className="mt-1 text-sm text-red-500">{errors.goal.message}</p>}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Consultation Type</label>
            <select
              {...register("consultationType")}
              className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] text-gray-900 dark:text-white"
            >
              <option value="Online">Online (Video/Audio)</option>
              <option value="In-Person">In-Person</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Preferred Date</label>
            <input
              type="date"
              {...register("preferredDate")}
              className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] text-gray-900 dark:text-white"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Preferred Time</label>
            <select
              {...register("preferredTime")}
              className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] text-gray-900 dark:text-white"
            >
              <option value="">Any time</option>
              <option value="Morning (9AM - 12PM)">Morning (9AM - 12PM)</option>
              <option value="Afternoon (12PM - 4PM)">Afternoon (12PM - 4PM)</option>
              <option value="Evening (4PM - 7PM)">Evening (4PM - 7PM)</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Message (Optional)</label>
          <textarea
            {...register("message")}
            rows={4}
            className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] text-gray-900 dark:text-white resize-none"
            placeholder="Tell me a bit more about your current situation or what you're looking for..."
          ></textarea>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-[var(--color-primary)] hover:bg-[var(--color-primary)]/90 text-white font-bold py-4 rounded-xl transition-colors shadow-lg disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center"
        >
          {isSubmitting ? (
            <span className="inline-block animate-spin rounded-full h-6 w-6 border-4 border-white border-t-transparent"></span>
          ) : (
            "Submit Request"
          )}
        </button>
      </form>
    </div>
  );
}

export default function ContactPage() {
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
            Get In Touch
          </motion.h1>
          <motion.p 
            className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Ready to start your transformation? Have a question? I'm here to help you achieve your health and fitness goals.
          </motion.p>
        </div>
      </div>

      <section className="py-20 -mt-10 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            
            {/* Form Section */}
            <div className="lg:col-span-2">
              <Suspense fallback={<div className="h-96 flex items-center justify-center bg-white dark:bg-gray-800 rounded-3xl"><span className="animate-spin rounded-full h-8 w-8 border-4 border-[var(--color-primary)] border-t-transparent"></span></div>}>
                <ContactForm />
              </Suspense>
            </div>

            {/* Contact Details Panel */}
            <div className="lg:col-span-1 space-y-8">
              <div className="bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-xl border border-gray-100 dark:border-gray-700">
                <h3 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">Contact Info</h3>
                
                <ul className="space-y-6 text-gray-600 dark:text-gray-400">
                  <li className="flex items-start">
                    <div className="bg-[var(--color-secondary)]/10 p-3 rounded-full mr-4 text-[var(--color-primary)] dark:text-[var(--color-secondary)]">
                      <Phone className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 dark:text-white">Phone / WhatsApp</p>
                      <p className="mt-1">+91-9470019840</p>
                      <a href="https://wa.me/919470019840" target="_blank" rel="noopener noreferrer" className="text-[var(--color-primary)] dark:text-[var(--color-secondary)] text-sm font-medium hover:underline mt-1 inline-block flex items-center">
                        <MessageCircle className="h-4 w-4 mr-1" /> Message on WhatsApp
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <div className="bg-[var(--color-secondary)]/10 p-3 rounded-full mr-4 text-[var(--color-primary)] dark:text-[var(--color-secondary)]">
                      <Mail className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 dark:text-white">Email Address</p>
                      <p className="mt-1">sanjeevsuman@gmail.com</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <div className="bg-[var(--color-secondary)]/10 p-3 rounded-full mr-4 text-[var(--color-primary)] dark:text-[var(--color-secondary)]">
                      <Clock className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 dark:text-white">Business Hours</p>
                      <p className="mt-1">Mon - Sat: 9:00 AM - 7:00 PM</p>
                      <p className="mt-1 text-sm">Sun: Closed (Emergencies only)</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <div className="bg-[var(--color-secondary)]/10 p-3 rounded-full mr-4 text-[var(--color-primary)] dark:text-[var(--color-secondary)]">
                      <MapPin className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 dark:text-white">Location</p>
                      <p className="mt-1">Hilsa, Bihar, India</p>
                      <p className="mt-1 text-sm text-gray-500">Available globally via Online Consultation</p>
                    </div>
                  </li>
                </ul>

                <hr className="my-8 border-gray-100 dark:border-gray-700" />
                
                <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">Follow Me</h3>
                <div className="flex space-x-4">
                  <a href="#" className="bg-gray-100 dark:bg-gray-700 p-3 rounded-full text-gray-600 dark:text-gray-300 hover:bg-[var(--color-primary)] hover:text-white dark:hover:bg-[var(--color-secondary)] dark:hover:text-gray-900 transition-colors">
                    <Camera className="h-5 w-5" />
                  </a>
                  <a href="#" className="bg-gray-100 dark:bg-gray-700 p-3 rounded-full text-gray-600 dark:text-gray-300 hover:bg-[var(--color-primary)] hover:text-white dark:hover:bg-[var(--color-secondary)] dark:hover:text-gray-900 transition-colors">
                    <Share2 className="h-5 w-5" />
                  </a>
                  <a href="#" className="bg-gray-100 dark:bg-gray-700 p-3 rounded-full text-gray-600 dark:text-gray-300 hover:bg-[var(--color-primary)] hover:text-white dark:hover:bg-[var(--color-secondary)] dark:hover:text-gray-900 transition-colors">
                    <PlayCircle className="h-5 w-5" />
                  </a>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="bg-white dark:bg-gray-800 rounded-3xl p-4 shadow-xl border border-gray-100 dark:border-gray-700 h-64 relative overflow-hidden">
                <div className="absolute inset-0 bg-gray-200 dark:bg-gray-700 flex flex-col items-center justify-center">
                  <MapPin className="h-10 w-10 text-[var(--color-primary)] dark:text-[var(--color-secondary)] mb-2" />
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-300">Map goes here</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
