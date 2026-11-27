import type { Metadata } from "next";
import React from "react";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  weight: ["600", "700", "800"],
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Kuzu Eats | 0% Commission Direct Restaurant Ordering & Fast Delivery",
  description:
    "Made with passion, served with love. Order from top local kitchens or empower your restaurant with 0% commission direct ordering.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${jakarta.variable}`}>
      <body className="font-sans antialiased bg-[#FFFBF5] text-gray-900 selection:bg-orange-500 selection:text-white">
        {children}
      </body>
    </html>
  );
}