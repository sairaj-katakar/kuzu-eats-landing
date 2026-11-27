"use client";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { achievements, testimonials } from "@/data/landingData";

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 bg-[#FFFBF5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Achievements Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-20">
          {achievements.map((stat) => (
            <div
              key={stat.label}
              className="bg-white rounded-2xl p-6 text-center border border-orange-100 shadow-sm"
            >
              <div className="text-3xl sm:text-4xl font-extrabold text-orange-600">
                {stat.value}
              </div>
              <div className="font-bold text-gray-900 text-sm mt-2">{stat.label}</div>
              <p className="text-xs text-gray-500 mt-1">{stat.sub}</p>
            </div>
          ))}
        </div>

        {/* Testimonials Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-orange-600">
            Partner & Diner Stories
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-gray-900 mt-1">
            Real Feedback from Our Partner Restaurants
          </h2>
          <p className="text-gray-600 text-sm mt-2">
            See how restaurant owners and food lovers are thriving with Kuzu Eats.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-2xl p-6 border border-orange-100 shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="font-bold text-gray-900">{t.name}</h3>
                    <p className="text-xs text-gray-500">{t.location}</p>
                  </div>
                  <Quote className="w-7 h-7 text-orange-200" />
                </div>
                <p className="text-sm text-gray-700 italic leading-relaxed">“{t.quote}”</p>
              </div>

              <div className="mt-5 pt-4 border-t border-gray-100 flex items-center justify-between">
                <div className="flex items-center gap-0.5 text-amber-400">
                  {[...Array(5)].map((_, idx) => (
                    <Star key={idx} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                <span className="text-xs font-semibold bg-emerald-50 text-emerald-700 px-2.5 py-1 rounded-full">
                  {t.tag}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}