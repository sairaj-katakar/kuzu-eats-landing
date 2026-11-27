"use client";
import { Store, Bike, Check, ArrowRight } from "lucide-react";

export default function Partnerships() {
  return (
    <section id="partners" className="py-20 bg-[#FFFBF5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-orange-600">
            Grow Together
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-gray-900 mt-1">
            Restaurant & Rider Partnerships
          </h2>
          <p className="text-gray-600 text-sm mt-2 max-w-2xl">
            Kuzu Eats connects independent kitchens, delivery riders, and local diners on a reliable, transparent platform built for long-term growth.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Restaurant Partner Card */}
          <div className="bg-white rounded-3xl p-8 border border-orange-100 shadow-sm hover:shadow-lg transition">
            <div className="flex items-center justify-between mb-5">
              <div className="w-12 h-12 rounded-2xl bg-orange-100 text-orange-600 flex items-center justify-center">
                <Store className="w-6 h-6" />
              </div>
              <span className="bg-orange-50 text-orange-700 text-xs font-bold px-3 py-1 rounded-full">
                0% Direct Commission
              </span>
            </div>
            <h3 className="font-bold text-2xl text-gray-900">Restaurant Partners</h3>
            <p className="text-sm text-gray-600 mt-2">
              Launch direct ordering, table flow, and repeat loyalty without losing margins to third-party commissions.
            </p>
            <ul className="mt-5 space-y-2.5 text-sm text-gray-700">
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-600" /> Keep 100% of direct order value
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-600" /> Fast menu setup & live updates
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-600" /> Dedicated onboarding & support
              </li>
            </ul>
            <a
              href="#contact"
              className="mt-7 inline-flex items-center gap-2 bg-orange-600 hover:bg-orange-700 text-white text-sm font-semibold px-6 py-3 rounded-full transition"
            >
              Partner as a Restaurant <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          {/* Delivery Rider Partner Card */}
          <div className="bg-white rounded-3xl p-8 border border-orange-100 shadow-sm hover:shadow-lg transition">
            <div className="flex items-center justify-between mb-5">
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
                <Bike className="w-6 h-6" />
              </div>
              <span className="bg-emerald-50 text-emerald-700 text-xs font-bold px-3 py-1 rounded-full">
                Flexible Earnings
              </span>
            </div>
            <h3 className="font-bold text-2xl text-gray-900">Delivery Rider Partners</h3>
            <p className="text-sm text-gray-600 mt-2">
              Deliver fresh orders across active zones with clear route coordination, timely payouts, and rider support.
            </p>
            <ul className="mt-5 space-y-2.5 text-sm text-gray-700">
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-600" /> Clear pickup & drop-off clarity
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-600" /> Peak-hour order opportunities
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-600" /> Direct rider assistance team
              </li>
            </ul>
            <a
              href="#contact"
              className="mt-7 inline-flex items-center gap-2 bg-gray-900 hover:bg-gray-800 text-white text-sm font-semibold px-6 py-3 rounded-full transition"
            >
              Join as a Rider <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}