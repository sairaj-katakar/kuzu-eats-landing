"use client";
import { Phone, Mail, UtensilsCrossed } from "lucide-react";
import { siteConfig, navLinks } from "@/data/landingData";

export default function Footer() {
  return (
    <footer className="bg-[#0F0D0C] text-gray-300 pt-16 pb-10 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-10 pb-12 border-b border-white/10">
        {/* Col 1: Brand Info */}
        <div>
          <a href="#home" className="inline-flex items-center gap-2.5">
  <img
    src="/images/logo.png"
    alt="Kuzu Eats Logo"
    className="h-11 w-auto object-contain"
  />
</a>
          <p className="text-sm text-gray-400 mt-4 leading-relaxed max-w-sm">
            Kuzu Eats empowers restaurants to take control of their online orders, boost sales, and connect directly with diners — 100% commission-free.
          </p>
          <div className="mt-5 space-y-2 text-sm">
            <a
              href={`tel:${siteConfig.phone}`}
              className="flex items-center gap-2 text-gray-300 hover:text-orange-400 transition"
            >
              <Phone className="w-4 h-4 text-orange-500" /> {siteConfig.phone}
            </a>
            <a
              href={`mailto:${siteConfig.email}`}
              className="flex items-center gap-2 text-gray-300 hover:text-orange-400 transition"
            >
              <Mail className="w-4 h-4 text-orange-500" /> {siteConfig.email}
            </a>
          </div>
        </div>

        {/* Col 2: Quick Links */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-widest text-white mb-4">
            Quick Navigation
          </h4>
          <ul className="grid grid-cols-2 gap-2.5 text-sm">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="text-gray-400 hover:text-orange-400 transition">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Col 3: App & Socials */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-widest text-white mb-4">
            Follow Kuzu Eats
          </h4>
          <div className="flex flex-wrap gap-2">
            {siteConfig.socials.map((s) => (
              <a
                key={s.name}
                href={s.url}
                className="text-xs bg-white/5 hover:bg-orange-600 text-gray-200 hover:text-white border border-white/10 px-3.5 py-2 rounded-full transition"
              >
                {s.name}
              </a>
            ))}
          </div>
          <p className="text-xs text-gray-500 mt-6">
            Available on iOS & Android • Fast Local Delivery & 0% Partner Commission.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 text-center text-xs text-gray-500">
        © 2026 Kuzu Eats. All rights reserved.
      </div>
    </footer>
  );
}