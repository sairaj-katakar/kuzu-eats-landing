"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Tag, Copy, Check } from "lucide-react";
import { specialOffers } from "@/data/landingData";

export default function SpecialOffers() {
  const [copied, setCopied] = useState(null);

  const handleCopy = (code) => {
    navigator.clipboard.writeText(code);
    setCopied(code);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <section id="offers" className="py-20 bg-[#FFFBF5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-orange-600">
            Deals & Savings
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-gray-900 mt-1">
            Special Offers & Promotions
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {specialOffers.map((offer, i) => (
            <motion.div
              key={offer.code}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-2xl p-6 border border-orange-200/80 shadow-sm hover:shadow-md transition flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <button
                    onClick={() => handleCopy(offer.code)}
                    className="inline-flex items-center gap-1.5 bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold px-3 py-1.5 rounded-lg transition"
                    title="Click to copy code"
                  >
                    <Tag className="w-3.5 h-3.5" />
                    {offer.code}
                    {copied === offer.code ? (
                      <Check className="w-3.5 h-3.5 text-emerald-200" />
                    ) : (
                      <Copy className="w-3 h-3 opacity-80" />
                    )}
                  </button>
                  <span className="text-xs font-medium text-gray-500">{offer.tag}</span>
                </div>
                <h3 className="font-bold text-lg text-gray-900">{offer.title}</h3>
                <p className="text-sm text-gray-600 mt-2 leading-relaxed">{offer.desc}</p>
              </div>
              <div className="mt-4 pt-3 border-t border-orange-50 text-xs text-orange-600 font-medium">
                {copied === offer.code ? "Promo code copied!" : "Click badge to copy promo code"}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}