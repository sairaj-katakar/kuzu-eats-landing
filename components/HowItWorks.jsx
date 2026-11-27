"use client";
import { motion } from "framer-motion";
import { Search, ShoppingBag, Bike } from "lucide-react";
import { howItWorksSteps } from "@/data/landingData";

const icons = [Search, ShoppingBag, Bike];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 bg-[#FDF6EC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-widest text-orange-600">
            Simple Process
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-gray-900 mt-1">
            How Kuzu Eats Works
          </h2>
          <p className="text-gray-600 text-sm mt-2">
            From craving to doorstep — or from restaurant setup to direct orders — in three effortless steps.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {howItWorksSteps.map((item, idx) => {
            const Icon = icons[idx];
            return (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.12 }}
                className="bg-white rounded-3xl p-7 border border-orange-100 shadow-sm relative"
              >
                <div className="flex items-center justify-between mb-5">
                  <span className="text-xs font-bold bg-orange-100 text-orange-700 px-3 py-1 rounded-full">
                    {item.step}
                  </span>
                  <div className="w-11 h-11 rounded-2xl bg-orange-600 text-white flex items-center justify-center shadow-md shadow-orange-500/20">
                    <Icon className="w-5 h-5" />
                  </div>
                </div>
                <h3 className="font-bold text-xl text-gray-900">{item.title}</h3>
                <p className="text-sm text-gray-600 mt-2 leading-relaxed">{item.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}