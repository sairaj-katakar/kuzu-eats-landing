"use client";
import { Sparkles, ArrowRight } from "lucide-react";

export default function AnnouncementBar() {
  return (
    <div className="bg-[#111827] text-white text-xs sm:text-sm py-2.5 px-4 border-b border-white/10">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 truncate">
          <span className="inline-flex items-center gap-1 bg-orange-500/20 text-orange-400 border border-orange-500/30 px-2 py-0.5 rounded-full text-[11px] font-semibold">
            <Sparkles className="w-3 h-3" /> Live Service
          </span>
          <span className="text-gray-300 truncate">
            Fast local delivery & 0% commission direct restaurant ordering active across partner zones.
          </span>
        </div>
        <a
          href="#offers"
          className="hidden sm:inline-flex items-center gap-1 text-orange-400 hover:text-orange-300 font-medium shrink-0 transition"
        >
          Claim Offers <ArrowRight className="w-3.5 h-3.5" />
        </a>
      </div>
    </div>
  );
}