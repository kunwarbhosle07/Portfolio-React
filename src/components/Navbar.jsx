import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Terminal } from 'lucide-react';

const navLinks = [
  { label: 'Home', target: '#home' },
  { label: 'About', target: '#about' },
  { label: 'Skills', target: '#skills' },
  { label: 'Projects', target: '#projects' },
  { label: 'Journey', target: '#journey' },
  { label: 'Contact', target: '#contact' }
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('#home');
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    // Change background style when scrolled down
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);

    // Set up IntersectionObserver to track active page section
    const observerOptions = {
      root: null,
      rootMargin: '-30% 0px -60% 0px', // Trigger when section occupies the main center screen
      threshold: 0
    };

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(`#${entry.target.id}`);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    const sections = ['home', 'about', 'skills', 'projects', 'journey', 'contact'];
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  const handleLinkClick = (e, target) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const el = document.querySelector(target);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled 
            ? 'glass-navbar py-3 shadow-[0_4px_30px_rgba(0,0,0,0.4)] backdrop-blur-md' 
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo Brand */}
          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, '#home')}
            className="flex items-center space-x-2 group text-white"
          >
            <div className="w-9 h-9 rounded-lg bg-gradient-to-tr from-cyan-glow to-purple-glow flex items-center justify-center font-display font-bold text-sm shadow-[0_0_12px_rgba(0,243,255,0.2)] group-hover:shadow-[0_0_20px_rgba(0,243,255,0.5)] transition-all">
              KB
            </div>
            <span className="font-display font-semibold tracking-wider text-sm hidden sm:inline-block group-hover:text-cyan-glow transition-colors">
              KUNWAR.<span className="text-cyan-glow">DEV</span>
            </span>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center space-x-1">
            {navLinks.map((link) => {
              const isActive = activeSection === link.target;
              return (
                <a
                  key={link.target}
                  href={link.target}
                  onClick={(e) => handleLinkClick(e, link.target)}
                  className={`relative px-4 py-2 text-xs font-semibold uppercase tracking-widest transition-colors duration-300 ${
                    isActive ? 'text-cyan-glow' : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.div
                      layoutId="activeIndicator"
                      className="absolute bottom-0 left-4 right-4 h-[2px] bg-gradient-to-r from-cyan-glow to-purple-glow shadow-[0_1px_8px_rgba(0,243,255,0.8)]"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Hire CTA Button */}
          <div className="hidden md:block">
            <a
              href="#contact"
              onClick={(e) => handleLinkClick(e, '#contact')}
              className="relative inline-flex items-center space-x-1 px-4 py-2 rounded-full border border-cyan-glow/40 hover:border-cyan-glow bg-cyan-glow/5 hover:bg-cyan-glow/15 text-xs text-cyan-glow font-bold uppercase tracking-widest transition-all shadow-[0_0_10px_rgba(0,243,255,0.05)] hover:shadow-[0_0_15px_rgba(0,243,255,0.2)]"
            >
              <Terminal className="w-3.5 h-3.5" />
              <span>Hire Me</span>
            </a>
          </div>

          {/* Mobile Menu Open Toggle */}
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="md:hidden p-2 text-gray-400 hover:text-white transition-colors"
            aria-label="Open navigation menu"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </header>

      {/* Mobile Glass Overlay Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            className="fixed inset-0 z-50 md:hidden bg-[#03000cc0] backdrop-blur-xl flex flex-col justify-between"
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'tween', ease: 'easeOut', duration: 0.3 }}
          >
            {/* Header in Overlay */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-white/5">
              <span className="font-display font-semibold tracking-wider text-sm text-white">
                KUNWAR.<span className="text-cyan-glow">DEV</span>
              </span>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 text-gray-400 hover:text-white transition-colors"
                aria-label="Close navigation menu"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Menu Links list */}
            <div className="flex flex-col items-center justify-center space-y-6 flex-grow">
              {navLinks.map((link, idx) => {
                const isActive = activeSection === link.target;
                return (
                  <motion.a
                    key={link.target}
                    href={link.target}
                    onClick={(e) => handleLinkClick(e, link.target)}
                    className={`text-xl font-display font-semibold uppercase tracking-widest transition-colors ${
                      isActive ? 'text-cyan-glow' : 'text-gray-400'
                    }`}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                  >
                    {link.label}
                  </motion.a>
                );
              })}
            </div>

            {/* Footer in Drawer */}
            <div className="px-6 py-8 flex flex-col items-center justify-center border-t border-white/5 space-y-4">
              <a
                href="#contact"
                onClick={(e) => handleLinkClick(e, '#contact')}
                className="w-full text-center py-3 rounded-full border border-cyan-glow bg-cyan-glow/10 text-cyan-glow font-bold text-xs uppercase tracking-widest shadow-[0_0_15px_rgba(0,243,255,0.15)]"
              >
                Get In Touch
              </a>
              <span className="text-xs text-gray-500 font-mono">
                ITM SKILLS UNIVERSITY · 2026
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
