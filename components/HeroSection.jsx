"use client";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Smartphone,
  ShieldCheck,
  Zap,
  Award,
  CheckCircle2,
} from "lucide-react";

export default function HeroSection() {
  return (
    <section id="home" className="relative overflow-hidden bg-[#14110F] text-white">
      {/* Background Image with Dark Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-100 scale-105"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1800&q=80')",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/70 to-[#14110F]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-20 lg:pt-24 lg:pb-28 text-center">
        {/* Top Pill */}
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-500/15 border border-orange-400/30 text-orange-300 text-xs sm:text-sm font-medium mb-6"
        >
          <Award className="w-4 h-4 text-orange-400" />
          Built for Restaurants, Cafés & Hungry Food Lovers
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-serif text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.1] max-w-4xl mx-auto"
        >
          Made with Passion, Served with Love.
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-orange-400 to-orange-500 mt-2">
            Because You Deserve the Best Bite.
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-6 text-base sm:text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed"
        >
          Order fresh meals from top local kitchens or take full command of your restaurant’s online ordering, table flow, and loyalty — with{" "}
          <span className="text-white font-semibold">0% third-party commission</span>.
        </motion.p>

        {/* Feature Pills */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-7 flex flex-wrap justify-center gap-3 text-xs sm:text-sm"
        >
          <span className="flex items-center gap-1.5 bg-white/10 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/15">
            <Zap className="w-4 h-4 text-amber-400" /> Instant Direct Delivery
          </span>
          <span className="flex items-center gap-1.5 bg-white/10 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/15">
            <ShieldCheck className="w-4 h-4 text-emerald-400" /> 0% Restaurant Commission
          </span>
          <span className="flex items-center gap-1.5 bg-white/10 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/15">
            <CheckCircle2 className="w-4 h-4 text-orange-400" /> Repeat Diner Rewards
          </span>
        </motion.div>

        {/* Primary CTA + App Download Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#restaurants"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-500 hover:to-red-500 text-white font-semibold px-7 py-3.5 rounded-full shadow-lg shadow-orange-600/30 transition transform hover:-translate-y-0.5"
          >
            Explore Kitchens <ArrowRight className="w-4 h-4" />
          </a>
          <a
            href="#app-download"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/25 text-white font-semibold px-7 py-3.5 rounded-full transition"
          >
            <Smartphone className="w-4 h-4 text-orange-400" /> Download Kuzu Eats App
          </a>
        </motion.div>

        {/* Bottom 3 Highlight Metric Cards */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-4xl mx-auto text-left"
        >
          <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-5">
            <div className="text-3xl font-extrabold text-orange-400">0%</div>
            <div className="font-semibold text-white mt-1">Commission Fee</div>
            <p className="text-xs text-gray-300 mt-1">Keep your hard-earned order margins.</p>
          </div>
          <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-5">
            <div className="text-3xl font-extrabold text-amber-300">+60%</div>
            <div className="font-semibold text-white mt-1">Repeat Orders</div>
            <p className="text-xs text-gray-300 mt-1">Encourage direct customer loyalty.</p>
          </div>
          <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-5">
            <div className="text-3xl font-extrabold text-emerald-400">100%</div>
            <div className="font-semibold text-white mt-1">Brand Control</div>
            <p className="text-xs text-gray-300 mt-1">Own your menu, pricing & customer data.</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}