'use client';

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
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
    <nav
      className="sticky top-0 z-50 border-b"
      style={{
        borderColor: "rgba(38,70,83,0.6)",
      }}
    >
      <div
        className={`max-w-[960px] mx-auto px-6 h-14 flex items-center justify-between ${scrolled ? 'bg-[#0d1117]/98 backdrop-blur-md' : 'bg-[#0d1117]/90 backdrop-blur-sm'}`}
      >
        {/* Logo */}
        <a
          href="/#hero"
          className="font-display font-bold text-[#f0f0f0] tracking-tight hover:tracking-normal transition-all duration-200"
        >
          usersynax
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`nav-link text-sm transition-colors duration-150 ${activeSection === link.id
                ? 'text-[#f0f0f0] after:w-full'
                : 'text-[#8b9ab0] hover:text-[#f0f0f0] after:w-0 hover:after:w-full'
              }`}
            >
              {link.name}
            </a>
          ))}
          <button
            className="text-sm font-medium px-4 py-2 rounded-md text-white transition-colors duration-150"
            style={{
              background: "#e76f51",
            }}
          >
            Hire Me
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-[#8b9ab0]"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMenuOpen && (
        <div
          className="absolute top-14 left-0 right-0 border-b"
          style={{
            background: "#0d1117",
            borderColor: "rgba(38,70,83,0.6)",
          }}
        >
          <div className="max-w-[960px] mx-auto px-6 py-4 flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={handleLinkClick}
                className="text-sm text-[#8b9ab0] hover:text-[#f0f0f0] transition-colors duration-150"
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
