"use client";
import { useState, useEffect } from "react";
import { Menu, X, UtensilsCrossed } from "lucide-react";
import { navLinks } from "@/data/landingData";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#FFFBF5]/95 backdrop-blur-md shadow-sm border-b border-orange-100"
          : "bg-[#FFFBF5]"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 py-3.5 flex items-center justify-between">
        {/* Brand Logo */}
        <a href="#home" className="flex items-center gap-2.5 group">
  <img
    src="/images/logo.png"
    alt="Kuzu Eats Logo"
    className="h-10 w-auto object-contain group-hover:scale-105 transition"
  />
</a>

        {/* Desktop Links */}
        <nav className="hidden lg:flex items-center gap-7">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-gray-700 hover:text-orange-600 transition"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* CTA Buttons */}
        <div className="hidden sm:flex items-center gap-3">
          <a
            href="#app-download"
            className="bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-500 hover:to-red-500 text-white text-sm font-semibold px-5 py-2.5 rounded-full shadow-md shadow-orange-500/20 transition transform hover:-translate-y-0.5"

          >
            Get App
          </a>
          <a
            href="#partners"
            className="bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-500 hover:to-red-500 text-white text-sm font-semibold px-5 py-2.5 rounded-full shadow-md shadow-orange-500/20 transition transform hover:-translate-y-0.5"
          >
            Partner With Us
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setOpen(!open)}
          aria-label="Toggle Menu"
          className="lg:hidden p-2 rounded-lg text-gray-700 hover:bg-orange-100 transition"
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {open && (
        <div className="lg:hidden bg-[#FFFBF5] border-b border-orange-100 px-4 pt-2 pb-6 space-y-2 shadow-lg">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block py-2.5 px-3 rounded-lg text-base font-medium text-gray-800 hover:bg-orange-50 hover:text-orange-600"
            >
              {item.label}
            </a>
          ))}
          <div className="pt-3 flex flex-col gap-2">
            <a
              href="#app-download"
              onClick={() => setOpen(false)}
              className="w-full text-center py-2.5 rounded-full border border-orange-200 font-semibold text-gray-800"
            >
              Download Mobile App
            </a>
            <a
              href="#partners"
              onClick={() => setOpen(false)}
              className="w-full text-center py-2.5 rounded-full bg-orange-600 text-white font-semibold"
            >
              Partner With Us
            </a>
          </div>
        </div>
      )}
    </header>
  );
}