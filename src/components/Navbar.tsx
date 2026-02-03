"use client";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-lg border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#" className="text-2xl font-bold">
          <span className="text-primary">Apex</span>
          <span className="text-dark">Digital</span>
        </a>
        <div className="hidden md:flex items-center gap-8">
          {["Services", "Results", "Testimonials", "Contact"].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="text-gray hover:text-primary transition-colors font-medium">
              {item}
            </a>
          ))}
          <a href="#contact" className="bg-primary hover:bg-primary-dark text-white px-6 py-2.5 rounded-full font-semibold transition-all hover:shadow-lg hover:shadow-primary/25">
            Get Started
          </a>
        </div>
        <button onClick={() => setOpen(!open)} className="md:hidden text-dark">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {open ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /> : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}
          </svg>
        </button>
      </div>
      {open && (
        <div className="md:hidden bg-white border-t px-6 py-4 space-y-3">
          {["Services", "Results", "Testimonials", "Contact"].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setOpen(false)} className="block text-gray hover:text-primary font-medium">
              {item}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
