"use client";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { foodCategories } from "@/data/landingData";

export default function FoodCategories() {
  return (
    <section id="categories" className="py-20 bg-[#FFFBF5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-orange-600">
              Explore Flavors
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-gray-900 mt-1">
              Popular Food Categories
            </h2>
          </div>
          <p className="text-gray-600 text-sm max-w-md">
            Discover freshly prepared meals across everyday favorites, healthy bowls, artisan snacks, and desserts.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {foodCategories.map((cat, idx) => (
            <motion.a
              key={cat.id}
              href="#restaurants"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.07 }}
              className="group bg-white rounded-2xl overflow-hidden border border-orange-100 shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <div className="h-48 overflow-hidden relative">
                <img
                  src={cat.image}
                  alt={cat.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-5 flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-gray-900 text-lg group-hover:text-orange-600 transition">
                    {cat.title}
                  </h3>
                  <p className="text-xs text-gray-500 mt-0.5">{cat.kitchens}</p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-orange-600 bg-orange-50 group-hover:bg-orange-600 group-hover:text-white px-3 py-1.5 rounded-full transition">
                  Browse <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}