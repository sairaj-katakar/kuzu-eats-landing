"use client";
import { motion } from "framer-motion";
import { Star, Clock, ArrowRight } from "lucide-react";
import { featuredRestaurants } from "@/data/landingData";

export default function FeaturedRestaurants() {
  return (
    <section id="restaurants" className="py-20 bg-[#FDF6EC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-orange-600">
            Trusted Kitchens
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-gray-900 mt-1">
            Featured Restaurants
          </h2>
          <p className="text-gray-600 text-sm mt-2">
            Handpicked partner kitchens known for consistent taste, reliable prep speed, and direct order care.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {featuredRestaurants.map((rest, idx) => (
            <motion.div
              key={rest.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
              className="bg-white rounded-3xl overflow-hidden border border-orange-100 shadow-sm hover:shadow-xl transition group"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={rest.image}
                  alt={rest.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 bg-gray-900/85 backdrop-blur-sm text-white text-xs font-semibold px-3 py-1 rounded-full">
                  {rest.badge}
                </span>
              </div>

              <div className="p-6">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-bold text-xl text-gray-900">{rest.name}</h3>
                  <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-700 font-bold text-xs px-2.5 py-1 rounded-full">
                    <Star className="w-3.5 h-3.5 fill-emerald-500 text-emerald-500" />
                    {rest.rating}
                  </span>
                </div>
                <p className="text-sm text-gray-500 mt-1">{rest.cuisine}</p>

                <div className="mt-5 pt-4 border-t border-gray-100 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-gray-600">
                    <Clock className="w-4 h-4 text-orange-500" /> Est. {rest.time}
                  </span>
                  <a
                    href="#app-download"
                    className="inline-flex items-center gap-1 text-sm font-bold text-orange-600 hover:text-orange-700"
                  >
                    Order Now <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}