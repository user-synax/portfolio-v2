'use client';

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { siteConfig } from "@/lib/data";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMenuVisible, setIsMenuVisible] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  const navLinks = [
    { name: "About", href: "/#about", id: "about" },
    { name: "Projects", href: "/#projects", id: "projects" },
    { name: "Stack", href: "/#stack", id: "stack" },
    { name: "Contact", href: "/#contact", id: "contact" },
  ];

  const handleLinkClick = () => {
    setIsMenuOpen(false);
  };

  useEffect(() => {
    if (isMenuOpen) {
      setIsMenuVisible(true);
    } else {
      const timer = setTimeout(() => setIsMenuVisible(false), 200);
      return () => clearTimeout(timer);
    }
  }, [isMenuOpen]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sections = ['hero', 'about', 'projects', 'stack', 'contact'];
    const observers = [];

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const observer = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveSection(id) },
        { threshold: 0.4 }
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach(o => o.disconnect());
  }, []);

  return (
    <nav className="sticky top-0 z-50">
      <div
        className={`max-w-5xl mx-auto px-6 h-16 md:h-14 flex items-center justify-between transition-all duration-300 ${
          scrolled
            ? "bg-[#0d1117]/98 backdrop-blur-md border-b border-white/10"
            : "bg-[#0d1117]/90 backdrop-blur-sm"
        }`}
      >
        {/* Logo */}
        <a
          href="/#hero"
          className="font-display font-bold text-[#f0f0f0] tracking-tight hover:tracking-normal transition-all duration-200 text-lg"
        >
          usersynax
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-2 bg-white/[0.03] border border-white/10 rounded-full px-3 py-1.5">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
                activeSection === link.id
                  ? "text-[#f0f0f0] bg-white/[0.08]"
                  : "text-[#8b9ab0] hover:text-[#f0f0f0] hover:bg-white/[0.05]"
              }`}
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Desktop Hire Button */}
        <div className="hidden md:flex">
          <a
            href={`mailto:${siteConfig.email}`}
            className="text-sm font-medium px-5 py-2 rounded-full text-white hover:bg-[#d4604a] transition-all duration-200 hover:-translate-y-0.5 shadow-lg shadow-[#e76f51]/10"
            style={{ background: "#e76f51" }}
          >
            Hire Me
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden flex items-center justify-center w-10 h-10 rounded-full bg-white/[0.05] hover:bg-white/[0.1] text-[#8b9ab0] hover:text-[#f0f0f0] transition-all duration-150"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {(isMenuOpen || isMenuVisible) && (
        <div
          className="fixed inset-0 z-40 pointer-events-none"
        >
          {/* Backdrop */}
          <div
            className={`absolute inset-0 bg-black/70 transition-all duration-300 ease-out ${
              isMenuVisible ? "backdrop-blur-sm opacity-100 pointer-events-auto" : "backdrop-blur-none opacity-0 pointer-events-none"
            }`}
            onClick={() => setIsMenuOpen(false)}
          />

          {/* Mobile Menu Dropdown */}
          <div
            className={`absolute top-16 left-4 right-4 bg-[#0d1117] border border-white/10 rounded-2xl shadow-2xl transition-all duration-300 ease-out ${
              isMenuVisible ? "translate-y-0 opacity-100 pointer-events-auto" : "translate-y-4 opacity-0 pointer-events-none"
            }`}
          >
            <div className="px-4 py-6 flex flex-col gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={handleLinkClick}
                  className={`px-4 py-3 rounded-xl text-sm font-medium transition-all duration-150 ${
                    activeSection === link.id
                      ? "text-[#f0f0f0] bg-white/[0.08]"
                      : "text-[#8b9ab0] hover:text-[#f0f0f0] hover:bg-white/[0.05]"
                  }`}
                >
                  {link.name}
                </a>
              ))}
              <div className="mt-2 pt-4 border-t border-white/10">
                <a
                  href={`mailto:${siteConfig.email}`}
                  onClick={handleLinkClick}
                  className="block text-center px-4 py-3 rounded-xl text-sm font-medium text-white bg-[#e76f51] hover:bg-[#d4604a] transition-all duration-150"
                >
                  Hire Me
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
