import React from 'react';
import { ArrowUp, Terminal } from 'lucide-react';
import { Github, Linkedin } from '../components/BrandIcons';

export default function Footer() {
  const handleScrollTop = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative mt-12 border-t border-white/5 bg-[#03000b] py-12">
      {/* Decorative radial lighting */}
      <div className="absolute left-1/2 top-0 -translate-x-1/2 w-80 h-10 rounded-full bg-cyan-glow/5 blur-[25px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between space-y-6 md:space-y-0 text-gray-500">
        
        {/* Left Column: Brand logo & copy */}
        <div className="flex flex-col items-center md:items-start space-y-2">
          <div className="flex items-center space-x-2">
            <span className="font-display font-bold text-white text-xs tracking-wider">
              KUNWAR.<span className="text-cyan-glow">DEV</span>
            </span>
            <span className="text-[10px] font-mono text-gray-600">// v1.0.0</span>
          </div>
          <p className="text-[10px] font-mono text-center md:text-left leading-normal text-gray-600">
            © 2026 Kunwar Bhosle. All rights reserved. Pursuing Front End Excellence.
          </p>
        </div>

        {/* Middle Column: Tech info credits */}
        <div className="flex items-center space-x-1.5 font-mono text-[9px] text-gray-600">
          <Terminal className="w-3.5 h-3.5 text-purple-glow" />
          <span>React + Vite + Framer Motion + Tailwind</span>
        </div>

        {/* Right Column: Social connectors & Scroll back to top */}
        <div className="flex items-center space-x-6">
          <div className="flex items-center space-x-4">
            <a
              href="https://github.com/kunwarbhosle07"
              target="_blank"
              rel="noreferrer"
              className="text-gray-500 hover:text-white transition-colors"
              aria-label="GitHub profile link"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href="https://www.linkedin.com/in/kunwar-bhosle-52310737b/"
              target="_blank"
              rel="noreferrer"
              className="text-gray-500 hover:text-white transition-colors"
              aria-label="LinkedIn profile link"
            >
              <Linkedin className="w-4 h-4" />
            </a>
          </div>

          <button
            onClick={handleScrollTop}
            className="p-2.5 rounded-lg bg-white/3 hover:bg-cyan-glow/10 border border-white/5 hover:border-cyan-glow/20 text-gray-400 hover:text-cyan-glow transition-all"
            aria-label="Scroll back to top"
          >
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
}
