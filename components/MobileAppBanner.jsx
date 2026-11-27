"use client";
import { Smartphone, Apple, Play } from "lucide-react";

export default function MobileAppBanner() {
  return (
    <section id="app-download" className="py-16 bg-[#FDF6EC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-[#1A1310] via-[#261914] to-[#1A1310] text-white rounded-3xl p-8 sm:p-12 flex flex-col lg:flex-row items-center justify-between gap-8 shadow-xl">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-orange-400">
              <Smartphone className="w-4 h-4" /> Mobile App Experience
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold mt-2">
              Get the Kuzu Eats App for Faster Ordering
            </h2>
            <p className="text-gray-300 text-sm sm:text-base mt-3">
              Browse menus, apply promo codes like <span className="text-orange-400 font-bold">KUZU25</span>, track live delivery, and reorder favorite dishes in one tap.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <a
              href="#contact"
              className="inline-flex items-center gap-3 bg-white text-gray-900 hover:bg-gray-100 px-6 py-3.5 rounded-2xl font-semibold shadow-md transition"
            >
              <Apple className="w-6 h-6" />
              <div className="text-left leading-tight">
                <div className="text-[10px] uppercase text-gray-500">Download on the</div>
                <div className="text-sm font-bold">App Store</div>
              </div>
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-3 bg-orange-600 hover:bg-orange-500 text-white px-6 py-3.5 rounded-2xl font-semibold shadow-md transition"
            >
              <Play className="w-5 h-5 fill-white" />
              <div className="text-left leading-tight">
                <div className="text-[10px] uppercase text-orange-100">Get it on</div>
                <div className="text-sm font-bold">Google Play</div>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}