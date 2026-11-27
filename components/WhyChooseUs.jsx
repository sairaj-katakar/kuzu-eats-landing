"use client";
import { motion } from "framer-motion";
import { CheckCircle2, XCircle, ArrowRight } from "lucide-react";
import { comparisonRows } from "@/data/landingData";

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="py-20 bg-[#FFFBF5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Highlight Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-[#1C1410] text-white rounded-3xl p-8 sm:p-12 mb-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
        >
          <div className="lg:col-span-7">
            <span className="inline-block bg-orange-500/20 text-orange-300 border border-orange-500/30 text-xs font-semibold px-3 py-1 rounded-full mb-4">
              Keep More Profits
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold leading-tight">
              Your restaurant. Your menu. Your orders.
            </h2>
            <p className="text-gray-300 text-sm sm:text-base mt-3 leading-relaxed">
              Build your own digital ordering experience. Let customers explore your dishes, place orders, and connect directly with your kitchen without heavy commissions.
            </p>
            <div className="mt-6 flex flex-wrap gap-3 text-xs sm:text-sm">
              <span className="bg-white/10 px-3.5 py-1.5 rounded-full flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Direct customer ordering
              </span>
              <span className="bg-white/10 px-3.5 py-1.5 rounded-full flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Flexible menu & pricing
              </span>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white/5 border border-white/10 rounded-2xl p-6 sm:p-8">
            <div className="text-xs uppercase tracking-wider text-orange-400 font-bold">
              Commission on Direct Orders
            </div>
            <div className="text-5xl font-extrabold text-white mt-2">0%</div>
            <p className="text-sm text-gray-300 mt-2">
              A digital experience designed for independent restaurants, cafés, and growing food businesses.
            </p>
            <a
              href="#partners"
              className="mt-6 w-full inline-flex items-center justify-center gap-2 bg-orange-600 hover:bg-orange-500 text-white font-semibold py-3 px-5 rounded-full transition"
            >
              Start With Kuzu Eats <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </motion.div>

        {/* Comparison Table */}
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-orange-600">
            The Smarter Choice
          </span>
          <h3 className="font-serif text-2xl sm:text-3xl font-bold text-gray-900 mt-1 mb-6">
            Why Choose Kuzu Eats
          </h3>

          <div className="overflow-x-auto bg-white rounded-2xl border border-orange-100 shadow-sm">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-orange-100 bg-orange-50/60 text-xs uppercase text-gray-600">
                  <th className="py-4 px-6 font-bold">Capability</th>
                  <th className="py-4 px-6 font-bold">Other Platforms</th>
                  <th className="py-4 px-6 font-bold text-orange-600">Kuzu Eats</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-sm">
                {comparisonRows.map((row) => (
                  <tr key={row.capability} className="hover:bg-orange-50/30 transition">
                    <td className="py-4 px-6 font-semibold text-gray-900">{row.capability}</td>
                    <td className="py-4 px-6 text-gray-500">
                      <span className="inline-flex items-center gap-2">
                        <XCircle className="w-4 h-4 text-rose-500 shrink-0" />
                        {row.others}
                      </span>
                    </td>
                    <td className="py-4 px-6 font-medium text-emerald-700">
                      <span className="inline-flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        {row.kuzu}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}