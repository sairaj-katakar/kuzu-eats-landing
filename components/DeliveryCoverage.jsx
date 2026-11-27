"use client";
import { MapPin, Clock } from "lucide-react";
import { deliveryZones } from "@/data/landingData";

export default function DeliveryCoverage() {
  return (
    <section id="coverage" className="py-20 bg-[#FDF6EC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-orange-600">
            Service Availability
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-gray-900 mt-1">
            Delivery Coverage & Operating Hours
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {deliveryZones.map((item) => (
            <div
              key={item.zone}
              className="bg-white rounded-2xl p-6 border border-orange-100 shadow-sm"
            >
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-bold text-lg text-gray-900">{item.zone}</h3>
                <span className="bg-orange-100 text-orange-700 text-xs font-bold px-2.5 py-1 rounded-full shrink-0">
                  {item.eta}
                </span>
              </div>
              <p className="text-sm text-gray-600 mt-2 flex items-start gap-1.5">
                <MapPin className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
                {item.landmark}
              </p>
              <p className="text-xs font-medium text-gray-500 mt-4 pt-3 border-t border-gray-100 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-emerald-600" />
                Hours: {item.hours}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}