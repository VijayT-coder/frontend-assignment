// src/components/Hero.tsx
import React from "react";
import heroMockup from "../assets/hero-mockup.png";

export default function Hero() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
      {/* LEFT */}
      <div>
        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight text-gray-900">
          Design-accurate interface — built with React + Tailwind
        </h1>

        <p className="mt-6 text-lg text-gray-600 max-w-xl">
          Implement the desktop design from Figma with pixel precision, smooth
          hover states, and accessible markup.
        </p>

        <div className="mt-8 flex gap-4">
          <button className="bg-gray-900 text-white px-6 py-3 rounded-lg font-medium shadow-sm hover:bg-gray-800">
            Live demo
          </button>

          <button className="border border-gray-300 px-6 py-3 rounded-lg font-medium hover:bg-gray-50">
            View repo
          </button>
        </div>
      </div>

      {/* RIGHT (card + image) */}
      <div className="flex justify-center md:justify-end">
        <div className="w-full max-w-[560px] bg-white p-6 rounded-3xl shadow-xl">
          <img
            src={heroMockup}
            alt="Product mockup showing dashboard UI"
            loading="lazy"
            className="w-full h-auto object-contain rounded-lg"
          />
        </div>
      </div>
    </section>
  );
}
