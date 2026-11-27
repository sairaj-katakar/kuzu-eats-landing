"use client";
import { useState } from "react";
import { Phone, Mail, Clock, Send, CheckCircle2, MessageCircle } from "lucide-react";
import { siteConfig } from "@/data/landingData";

export default function ContactSection() {
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [topic, setTopic] = useState("New Restaurant Partnership");
  const [formData, setFormData] = useState({
    name: "",
    restaurant: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

 
  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: "04faa73a-033c-4b03-83c6-406ba5b6926e",
          subject: `Kuzu Eats Inquiry: ${topic} - ${formData.name}`,
          from_name: "Kuzu Eats Website",
          topic,
          ...formData,
        }),
      });

      const result = await response.json();
      if (result.success) {
        setStatus("success");
        setFormData({ name: "", restaurant: "", email: "", phone: "", message: "" });
        setTimeout(() => setStatus("idle"), 5000);
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  // Function to handle sending the form data via WhatsApp
  const handleWhatsAppSend = () => {
    const text = `*Kuzu Eats Inquiry*%0A*Topic:* ${topic}%0A*Name:* ${formData.name || "N/A"}%0A*Restaurant:* ${formData.restaurant || "N/A"}%0A*Email:* ${formData.email || "N/A"}%0A*Phone:* ${formData.phone || "N/A"}%0A*Message:* ${formData.message || "Hello Kuzu Eats!"}`;
    window.open(`https://wa.me/${siteConfig.whatsappNumber}?text=${text}`, "_blank");
  };

  return (
    <section id="contact" className="py-20 bg-[#FDF6EC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-widest text-orange-600">
            Get In Touch
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-gray-900 mt-1">
            Contact <span className="text-orange-600">Kuzu Eats</span>
          </h2>
          <p className="text-gray-600 text-sm sm:text-base mt-3">
            Have a question, order inquiry, or want to launch your restaurant’s 0% commission ordering experience? Reach out below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Direct Channels Card */}
          <div className="lg:col-span-5 bg-white rounded-3xl p-7 border border-orange-100 shadow-sm space-y-5">
            <h3 className="font-serif text-2xl font-bold text-gray-900">We’re Here to Help</h3>

            <div className="p-4 rounded-2xl bg-orange-50/60 border border-orange-100 flex items-start gap-3.5">
              <Phone className="w-5 h-5 text-orange-600 shrink-0 mt-0.5" />
              <div>
                <div className="text-xs font-bold text-orange-600 uppercase">Phone / WhatsApp</div>
                <a href={`tel:${siteConfig.phone}`} className="font-semibold text-gray-900">
                  {siteConfig.phone}
                </a>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-orange-50/60 border border-orange-100 flex items-start gap-3.5">
              <Mail className="w-5 h-5 text-orange-600 shrink-0 mt-0.5" />
              <div>
                <div className="text-xs font-bold text-orange-600 uppercase">Email</div>
                <a href={`mailto:${siteConfig.email}`} className="font-semibold text-gray-900">
                  {siteConfig.email}
                </a>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-orange-50/60 border border-orange-100 flex items-start gap-3.5">
              <Clock className="w-5 h-5 text-orange-600 shrink-0 mt-0.5" />
              <div>
                <div className="text-xs font-bold text-orange-600 uppercase">Support Hours</div>
                <div className="font-semibold text-gray-900 text-sm">
                  Mon - Sun: 8:00 AM - 11:00 PM
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Contact Form */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-7 sm:p-9 border border-orange-100 shadow-sm">
            <div className="mb-5">
              <label className="block text-xs font-bold uppercase text-gray-500 mb-2">
                How can we help you?
              </label>
              <div className="flex flex-wrap gap-2">
                {[
                  "New Restaurant Partnership",
                  "Order & Delivery Support",
                  "Rider Registration",
                  "General Question",
                ].map((item) => (
                  <button
                    type="button"
                    key={item}
                    onClick={() => setTopic(item)}
                    className={`text-xs font-semibold px-3.5 py-2 rounded-full transition ${
                      topic === item
                        ? "bg-orange-600 text-white"
                        : "bg-orange-50 text-gray-700 hover:bg-orange-100"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    Your Name *
                  </label>
                  <input
                    required
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    type="text"
                    placeholder="Enter your full name"
                    className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm focus:outline-none focus:border-orange-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    Restaurant / Organization (Optional)
                  </label>
                  <input
                    name="restaurant"
                    value={formData.restaurant}
                    onChange={handleChange}
                    type="text"
                    placeholder="e.g., Spice Garden Kitchen"
                    className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm focus:outline-none focus:border-orange-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    Email Address *
                  </label>
                  <input
                    required
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    type="email"
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm focus:outline-none focus:border-orange-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    Phone Number
                  </label>
                  <input
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    type="tel"
                    placeholder="+91 9999999999"
                    className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm focus:outline-none focus:border-orange-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Your Message *
                </label>
                <textarea
                  required
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Tell us about your order, restaurant, or inquiry..."
                  className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm focus:outline-none focus:border-orange-500"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-500 hover:to-red-500 text-white font-semibold px-7 py-3 rounded-full shadow-md transition disabled:opacity-60"
                >
                  {status === "loading" ? "Sending..." : "Send Email"} <Send className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={handleWhatsAppSend}
                  className="inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-6 py-3 rounded-full shadow-md transition"
                >
                  <MessageCircle className="w-4 h-4" /> Send on WhatsApp
                </button>
              </div>

              {status === "success" && (
                <div className="flex items-center gap-2 text-sm font-medium text-emerald-700 bg-emerald-50 border border-emerald-200 px-4 py-3 rounded-xl">
                  <CheckCircle2 className="w-5 h-5 shrink-0" />
                  Message sent successfully to {siteConfig.email}!
                </div>
              )}

              {status === "error" && (
                <div className="text-sm font-medium text-rose-700 bg-rose-50 border border-rose-200 px-4 py-3 rounded-xl">
                  Failed to send email. Please check your Web3Forms Access Key.
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}