'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { profile } from '@/data/portfolio';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Scrapbook', href: '#scrapbook' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 25);

      const sections = navLinks.map((l) => l.href.substring(1));
      const scrollPos = window.scrollY + 150;

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <motion.header
      initial={{ y: -70, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className="fixed top-4 left-0 right-0 z-50 flex justify-center px-4 sm:px-6"
    >
      <nav
        aria-label="Navigasi Utama"
        className={`w-full max-w-6xl rounded-2xl border-2 border-[#18181B] transition-all duration-300 ${
          scrolled
            ? 'bg-[#FAF9F6]/95 backdrop-blur-md shadow-[4px_4px_0px_#18181B] py-2.5 px-4 sm:px-6'
            : 'bg-[#FAF9F6]/90 backdrop-blur-sm shadow-[5px_5px_0px_#18181B] py-3 px-4 sm:px-6'
        }`}
      >
        <div className="flex items-center justify-between">
          {/* Brand Logo */}
          <button
            type="button"
            onClick={() => handleClick('#home')}
            className="group flex items-center gap-2.5 text-left transition-transform hover:scale-105 cursor-pointer"
          >
            <div className="flex items-center -space-x-1">
              <span className="h-6 w-3 -skew-x-12 rounded-xs border-[1.5px] border-[#18181B] bg-[#2563EB]" />
              <span className="h-6 w-3 -skew-x-12 rounded-xs border-[1.5px] border-[#18181B] bg-[#BEF264] translate-y-1" />
            </div>
            <span className="text-xl font-black tracking-tight text-[#18181B]">
              {profile.brand}
              <span className="text-[#2563EB]">.</span>
            </span>
          </button>

          {/* Desktop Navigation Links */}
          <ul className="hidden items-center gap-1 md:flex">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.substring(1);
              return (
                <li key={link.href}>
                  <button
                    type="button"
                    onClick={() => handleClick(link.href)}
                    className={`relative px-3.5 py-1.5 text-sm font-bold transition-colors duration-200 rounded-xl cursor-pointer ${
                      isActive
                        ? 'text-[#18181B]'
                        : 'text-zinc-600 hover:text-[#18181B]'
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="activeNavTab"
                        className="absolute inset-0 rounded-xl border-[1.5px] border-[#18181B] bg-[#BEF264] -z-10 shadow-[2px_2px_0px_#18181B]"
                        transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                      />
                    )}
                    <span>{link.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>

          {/* Right Action Button */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              type="button"
              onClick={() => handleClick('#contact')}
              className="group inline-flex items-center gap-2 rounded-xl border-2 border-[#18181B] bg-[#2563EB] hover:bg-[#1D4ED8] active:translate-y-0.5 px-4 py-2 text-sm font-bold text-white shadow-[3px_3px_0px_#18181B] transition-all cursor-pointer"
            >
              <span>Contact Me</span>
              <ArrowUpRight
                size={15}
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="flex h-10 w-10 items-center justify-center rounded-xl border-2 border-[#18181B] bg-[#BEF264] text-[#18181B] shadow-[2px_2px_0px_#18181B] transition-transform active:translate-y-0.5 md:hidden cursor-pointer"
            aria-label="Toggle Navigation Menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile Dropdown */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.22, ease: 'easeInOut' }}
              className="overflow-hidden md:hidden pt-4 pb-2 border-t-2 border-dashed border-[#18181B]/20 mt-3"
            >
              <ul className="flex flex-col gap-1.5">
                {navLinks.map((link) => {
                  const isActive = activeSection === link.href.substring(1);
                  return (
                    <li key={link.href}>
                      <button
                        type="button"
                        onClick={() => handleClick(link.href)}
                        className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-bold transition-colors ${
                          isActive
                            ? 'bg-[#BEF264] border-[1.5px] border-[#18181B] text-[#18181B]'
                            : 'text-zinc-700 hover:bg-zinc-100'
                        }`}
                      >
                        {link.label}
                      </button>
                    </li>
                  );
                })}
                <li className="pt-2">
                  <button
                    type="button"
                    onClick={() => handleClick('#contact')}
                    className="w-full text-center py-2.5 rounded-xl border-2 border-[#18181B] bg-[#2563EB] text-white font-bold text-sm shadow-[3px_3px_0px_#18181B]"
                  >
                    Contact Me
                  </button>
                </li>
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </motion.header>
  );
}
