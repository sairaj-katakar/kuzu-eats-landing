"use client";
import { CheckCircle2, HeartHandshake } from "lucide-react";

export default function AboutSection() {
  return (
    <section id="about" className="py-20 bg-[#FDF6EC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-orange-600">
            <HeartHandshake className="w-4 h-4" /> Discover Our Story
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-gray-900 mt-2 leading-tight">
            More Than Food.{" "}
            <span className="text-orange-600">We’re About Connections.</span>
          </h2>
          <p className="text-gray-600 text-base mt-4 leading-relaxed">
            At <strong>Kuzu Eats</strong>, we believe great food brings people together. We built a smarter, commission-free platform where independent kitchens keep their profits and diners enjoy fresh, authentic meals directly from local chefs.
          </p>

          <ul className="mt-6 space-y-3 text-sm text-gray-800 font-medium">
            <li className="flex items-center gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              Complete ownership of direct customer relationships
            </li>
            <li className="flex items-center gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              Curated local kitchens vetted for hygiene & taste
            </li>
            <li className="flex items-center gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              Transparent pricing with zero hidden fees
            </li>
          </ul>
        </div>

        <div className="lg:col-span-6 relative">
          <div className="rounded-3xl overflow-hidden shadow-xl border-4 border-white">
            <img
              src="https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1000&q=80"
              alt="Kuzu Eats Partner Restaurant"
              className="w-full h-[380px] object-cover"
            />
          </div>
          <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-5 sm:left-6 bg-white rounded-2xl p-4 shadow-lg border border-orange-100 max-w-xs">
            <div className="text-xs font-bold text-orange-600 uppercase">The Kuzu Eats Promise</div>
            <p className="text-sm font-semibold text-gray-900 mt-0.5">
              Good Food. Better Opportunities.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}