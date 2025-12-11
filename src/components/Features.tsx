import React from "react";

const items = [
  {
    title: "Pixel-perfect",
    desc: "Match fonts, spacing and colors from Figma."
  },
  {
    title: "Accessible",
    desc: "Semantic HTML + keyboard navigable components."
  },
  {
    title: "Interactive",
    desc: "Hover states and smooth transitions."
  }
];

export default function Features() {
  return (
    <section className="py-16">
      <div className="bg-white rounded-3xl shadow-md border border-slate-200 overflow-hidden">
        <div className="grid grid-cols-3 divide-x divide-slate-200">
          {items.map((it) => (
            <div key={it.title} className="p-8">
              <h3 className="font-semibold text-lg text-slate-900">{it.title}</h3>
              <p className="mt-2 text-slate-600 leading-relaxed">{it.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}