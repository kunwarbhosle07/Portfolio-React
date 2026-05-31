import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Code2, ArrowRight } from 'lucide-react';

const words = ['React.js developer', 'UI/UX enthusiast', 'DSA solver', 'Javascript specialist'];

export default function Hero() {
  const [wordIdx, setWordIdx] = useState(0);
  const [subText, setSubText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timer;
    const currentWord = words[wordIdx];
    const typingSpeed = isDeleting ? 40 : 80;

    const handleTyping = () => {
      if (!isDeleting) {
        setSubText(currentWord.substring(0, subText.length + 1));
        if (subText.length === currentWord.length) {
          timer = setTimeout(() => setIsDeleting(true), 1200); // pause at full word
        }
      } else {
        setSubText(currentWord.substring(0, subText.length - 1));
        if (subText.length === 0) {
          setIsDeleting(false);
          setWordIdx((prev) => (prev + 1) % words.length);
        }
      }
    };

    if (!timer) {
      timer = setTimeout(handleTyping, typingSpeed);
    }

    return () => clearTimeout(timer);
  }, [subText, isDeleting, wordIdx]);

  const handleScroll = (e, targetId) => {
    e.preventDefault();
    const el = document.querySelector(targetId);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-grid-pattern pt-16"
    >
      {/* Decorative Glow Orbs */}
      <div className="absolute top-1/4 left-1/4 w-80 h-80 rounded-full bg-cyan-glow/10 blur-[90px] animate-float pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-purple-glow/10 blur-[110px] animate-float pointer-events-none" style={{ animationDelay: '-3s' }} />

      <div className="max-w-7xl mx-auto px-6 relative z-10 text-center flex flex-col items-center">
        {/* Futuristic Status Badge */}
        <motion.div
          className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full border border-cyan-glow/20 bg-cyan-glow/5 backdrop-blur-md mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-glow opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-glow"></span>
          </span>
          <span className="text-[10px] font-mono tracking-widest text-cyan-glow font-bold uppercase">
            Available for Internships
          </span>
        </motion.div>

        {/* Name Intro */}
        <motion.p
          className="font-mono text-sm tracking-widest text-gray-400 mb-2 uppercase"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          &lt; Hello World, my name is /&gt;
        </motion.p>

        {/* Main Name Heading */}
        <motion.h1
          className="font-display text-4xl sm:text-6xl md:text-8xl font-extrabold tracking-tight text-white mb-4 leading-none"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          Kunwar Bhosle
        </motion.h1>

        {/* Dynamic Typing Title */}
        <motion.h2
          className="font-display text-2xl sm:text-4xl md:text-5xl font-bold text-gray-300 tracking-wide mb-8 h-12 sm:h-16 flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          <span>I'm a&nbsp;</span>
          <span className="bg-gradient-to-r from-cyan-glow to-purple-glow bg-clip-text text-transparent font-semibold border-r-2 border-cyan-glow/80 pr-1 animate-pulse">
            {subText}
          </span>
        </motion.h2>

        {/* Small Bio */}
        <motion.p
          className="text-gray-400 text-sm sm:text-base max-w-xl mb-12 leading-relaxed font-sans"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
        >
          First-year student at <span className="text-white font-medium hover:text-cyan-glow transition-colors">ITM Skills University</span>, 
          driven by a passion for modern front-end technologies, UI/UX aesthetics, and algorithmic problem-solving in DSA.
        </motion.p>

        {/* Action CTAs */}
        <motion.div
          className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 w-full sm:w-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.6 }}
        >
          <a
            href="#projects"
            onClick={(e) => handleScroll(e, '#projects')}
            className="neon-glow-btn group relative px-8 py-3.5 rounded-xl bg-gradient-to-r from-cyan-glow to-purple-glow text-white text-xs font-bold uppercase tracking-widest flex items-center justify-center space-x-2 shadow-[0_0_20px_rgba(0,243,255,0.25)] hover:shadow-[0_0_30px_rgba(0,243,255,0.45)] hover:scale-105 transition-all duration-300"
          >
            <span>View Projects</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
          </a>

          <a
            href="#contact"
            onClick={(e) => handleScroll(e, '#contact')}
            className="px-8 py-3.5 rounded-xl border border-white/10 hover:border-cyan-glow bg-white/3 hover:bg-cyan-glow/5 text-gray-300 hover:text-cyan-glow text-xs font-bold uppercase tracking-widest flex items-center justify-center space-x-2 transition-all duration-300"
          >
            <span>Contact Me</span>
          </a>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center space-y-2 cursor-pointer z-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.6 }}
          onClick={(e) => handleScroll(e, '#about')}
        >
          <span className="text-[10px] font-mono uppercase tracking-widest text-gray-500 hover:text-cyan-glow transition-colors">
            Scroll Down
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ArrowDown className="w-4 h-4 text-cyan-glow" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
