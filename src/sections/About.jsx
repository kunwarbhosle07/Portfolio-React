import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Code, Rocket, Brain, Calendar } from 'lucide-react';
import TiltCard from '../components/TiltCard';

export default function About() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <section id="about" className="py-24 relative overflow-hidden bg-transparent">
      {/* Subtle Background Glow */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-72 h-72 rounded-full bg-purple-glow/5 blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Title */}
        <div className="flex flex-col items-start mb-16">
          <span className="font-mono text-xs text-cyan-glow tracking-widest uppercase mb-2">
            // 01. Context
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
            About <span className="bg-gradient-to-r from-cyan-glow to-purple-glow bg-clip-text text-transparent">Me</span>
          </h2>
          <div className="w-16 h-[2px] bg-cyan-glow mt-4" />
        </div>

        <motion.div
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-20%' }}
        >
          {/* Left Column: Glass Profile Card */}
          <motion.div className="lg:col-span-5 flex justify-center" variants={itemVariants}>
            <TiltCard 
              className="w-full max-w-[360px] aspect-[3/4.2] flex flex-col p-6 justify-between relative group border-white/5 bg-[#0a071850] backdrop-blur-xl"
              glowColor="rgba(189, 0, 255, 0.2)"
            >
              {/* Card Scanner Lines */}
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-glow to-transparent opacity-0 group-hover:opacity-100 group-hover:top-[99%] transition-all duration-[3000ms] pointer-events-none" />

              {/* Card Header */}
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <span className="text-[10px] font-mono tracking-widest text-cyan-glow">
                  DEV_IDENTITY_SECURED
                </span>
                <Code className="w-4 h-4 text-purple-glow" />
              </div>

              {/* Profile Mock Details */}
              <div className="my-6 flex flex-col items-center">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-cyan-glow to-purple-glow flex items-center justify-center p-[2px] shadow-[0_0_20px_rgba(0,243,255,0.25)] group-hover:scale-105 transition-transform duration-300">
                  <div className="w-full h-full rounded-2xl bg-[#080512] flex items-center justify-center">
                    <span className="font-display font-bold text-2xl text-white">KB</span>
                  </div>
                </div>

                <h3 className="font-display font-semibold text-lg text-white mt-4">
                  Kunwar Bhosle
                </h3>
                <p className="text-xs text-gray-500 font-mono mt-1">
                  &lt; Front End Developer /&gt;
                </p>
              </div>

              {/* Key Attributes list */}
              <div className="space-y-3.5 border-t border-white/10 pt-4 text-xs font-mono">
                <div className="flex justify-between items-center text-gray-400">
                  <span className="flex items-center gap-1.5">
                    <GraduationCap className="w-3.5 h-3.5 text-cyan-glow" /> Institution
                  </span>
                  <span className="text-white text-right font-sans font-medium text-[11px]">ITM Skills University</span>
                </div>
                <div className="flex justify-between items-center text-gray-400">
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-cyan-glow" /> Academic Year
                  </span>
                  <span className="text-white">1st Year Student</span>
                </div>
                <div className="flex justify-between items-center text-gray-400">
                  <span className="flex items-center gap-1.5">
                    <Brain className="w-3.5 h-3.5 text-cyan-glow" /> Focus Area
                  </span>
                  <span className="text-white">UI/UX & DSA</span>
                </div>
              </div>

              {/* Status footer inside badge */}
              <div className="mt-4 bg-cyan-glow/5 border border-cyan-glow/20 rounded-lg p-2 text-center text-[10px] text-cyan-glow font-bold tracking-wider">
                STATUS: IN SEARCH OF INTERNSHIPS
              </div>
            </TiltCard>
          </motion.div>

          {/* Right Column: Detailed Narrative and highlights */}
          <motion.div className="lg:col-span-7 flex flex-col space-y-6 text-gray-300" variants={itemVariants}>
            <p className="text-base leading-relaxed">
              I am an enthusiastic, forward-thinking developer currently pursuing my studies at 
              <span className="text-white font-medium"> ITM Skills University</span>. 
              My programming journey is centered around crafting modern user interfaces that feel intuitive and alive, backed by solid programming foundations.
            </p>
            <p className="text-base leading-relaxed">
              For me, front-end development is not just about writing HTML, CSS, or JavaScript—it's about creating 
              immersive digital journeys. I focus on fine details, interactive micro-animations, glassmorphic interfaces, and writing scalable codebase. 
              Simultaneously, I challenge my analytical skills through Data Structures and Algorithms (DSA) to keep my problem-solving abilities sharp.
            </p>

            {/* Visual Highlight Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <div className="glass p-4 rounded-xl border-white/5 flex items-start space-x-3.5">
                <div className="p-2.5 rounded-lg bg-cyan-glow/10 text-cyan-glow">
                  <Code className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-white text-sm mb-0.5">Custom Interfaces</h4>
                  <p className="text-xs text-gray-400">Interactive layouts, glowing neon gradients, and premium CSS/React builds.</p>
                </div>
              </div>

              <div className="glass p-4 rounded-xl border-white/5 flex items-start space-x-3.5">
                <div className="p-2.5 rounded-lg bg-purple-glow/10 text-purple-glow">
                  <Brain className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-white text-sm mb-0.5">Problem Solving</h4>
                  <p className="text-xs text-gray-400">Practicing DSA algorithms to ensure optimized complexity and code structure.</p>
                </div>
              </div>
            </div>

            {/* Collaboration Callout */}
            <div className="border-l-2 border-purple-glow/60 pl-4 py-1.5 mt-4">
              <p className="text-sm font-semibold text-white flex items-center">
                <Rocket className="w-4 h-4 mr-2 text-purple-glow animate-pulse" />
                Open to collaborations & internship roles!
              </p>
              <p className="text-xs text-gray-400 mt-1">
                If you are looking for a dedicated front-end intern eager to learn, contribute, and build stunning products, let's talk.
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
