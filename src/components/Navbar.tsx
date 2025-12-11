import React from "react";

export default function Navbar() {
  return (
    <header className="flex items-center justify-between py-6 main-container page-padding">
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 bg-slate-900 rounded-xl" />
        <div className="text-[18px] font-semibold text-slate-900">Brand</div>
      </div>

      <nav className="flex gap-8 items-center text-[15px] text-slate-700">
        <a href="#" className="hover:text-slate-900 transition">Product</a>
        <a href="#" className="hover:text-slate-900 transition">Solutions</a>
        <a href="#" className="hover:text-slate-900 transition">Pricing</a>

        <button className="py-2.5 px-5 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 font-medium transition">
          Sign in
        </button>
      </nav>
    </header>
  );
}