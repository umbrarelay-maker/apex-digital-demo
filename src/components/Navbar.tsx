"use client";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = ["Services", "Work", "Testimonials", "Contact"];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled ? "bg-white/90 backdrop-blur-xl border-b border-border-light" : "bg-transparent"}`}>
      <div className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between">
        <a href="#" className="text-lg font-semibold tracking-tight text-primary">
          apex<span className="text-text-tertiary">.</span>digital
        </a>
        <div className="hidden md:flex items-center gap-10">
          {links.map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="text-sm text-text-secondary hover:text-primary link-underline transition-colors duration-300">
              {item}
            </a>
          ))}
          <a href="#contact" className="text-sm font-medium text-white bg-primary hover:bg-primary-hover px-5 py-2.5 rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-black/5">
            Start a project
          </a>
        </div>
        <button onClick={() => setOpen(!open)} className="md:hidden text-primary p-1">
          <div className="w-5 flex flex-col gap-1.5">
            <span className={`block h-px bg-current transition-all duration-300 ${open ? "rotate-45 translate-y-[3.5px]" : ""}`} />
            <span className={`block h-px bg-current transition-all duration-300 ${open ? "-rotate-45 -translate-y-[3.5px]" : ""}`} />
          </div>
        </button>
      </div>
      <div className={`md:hidden overflow-hidden transition-all duration-300 ${open ? "max-h-64" : "max-h-0"}`}>
        <div className="px-6 pb-6 space-y-4 bg-white/90 backdrop-blur-xl">
          {links.map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setOpen(false)} className="block text-sm text-text-secondary hover:text-primary transition-colors">
              {item}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
