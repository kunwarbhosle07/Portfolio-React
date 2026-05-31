import React from 'react';
import { motion } from 'framer-motion';
import { Terminal, Code, Layers, Atom, Briefcase, Calendar } from 'lucide-react';

const timelineData = [
  {
    phase: 'Phase 01',
    title: 'Started Programming Journey',
    date: 'Early Steps',
    description: 'Began exploring programming concepts, setting up developer environments, and writing basic terminal-based programs. Learned syntax structures in Python and object-oriented paradigms in C++.',
    icon: Terminal,
    color: '#00f3ff',
    glowColor: 'shadow-[0_0_15px_rgba(0,243,255,0.4)]'
  },
  {
    phase: 'Phase 02',
    title: 'Building Core Web Blocks',
    date: 'Foundations',
    description: 'Transitioned to web languages, diving deep into HTML5 semantics, advanced CSS3 styling layouts (Flexbox, CSS Grid), responsive layouts, and standard ES6+ JavaScript scripting.',
    icon: Code,
    color: '#bd00ff',
    glowColor: 'shadow-[0_0_15px_rgba(189,0,255,0.4)]'
  },
  {
    phase: 'Phase 03',
    title: 'Constructing Mini Projects',
    date: 'Practical Application',
    description: 'Constructed custom calculators, a boutique hotel interface, aviation query layout structures, and logical algorithmic tools, pushing boundaries in responsive design and input validations.',
    icon: Layers,
    color: '#ff007a',
    glowColor: 'shadow-[0_0_15px_rgba(255,0,122,0.4)]'
  },
  {
    phase: 'Phase 04',
    title: 'Exploring React & Modern UI',
    date: 'Advanced Styling',
    description: 'Stepped into React JS, mastering state management, reusable component architectures, modular UI hooks, Framer Motion transitions, and utility-first Tailwind CSS configurations.',
    icon: Atom,
    color: '#00f3ff',
    glowColor: 'shadow-[0_0_15px_rgba(0,243,255,0.4)]'
  },
  {
    phase: 'Phase 05',
    title: 'Seeking Internship Opportunities',
    date: 'Present Day',
    description: 'Actively searching for professional front-end developer intern positions. Eager to collaborate with engineering teams, refine production-ready design practices, and deliver premium client interfaces.',
    icon: Briefcase,
    color: '#bd00ff',
    glowColor: 'shadow-[0_0_15px_rgba(189,0,255,0.4)]'
  }
];

export default function Timeline() {
  return (
    <section id="journey" className="py-24 relative overflow-hidden bg-transparent">
      {/* Glow Orbs */}
      <div className="absolute left-1/4 top-1/3 w-80 h-80 rounded-full bg-cyan-glow/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-20">
          <span className="font-mono text-xs text-cyan-glow tracking-widest uppercase mb-2">
            // 04. Milestones
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
            My <span className="bg-gradient-to-r from-cyan-glow to-purple-glow bg-clip-text text-transparent">Journey</span>
          </h2>
          <div className="w-16 h-[2px] bg-cyan-glow mt-4" />
        </div>

        {/* Timeline Path Tree */}
        <div className="relative">
          {/* Central spine/line track */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] -translate-x-[1px] bg-gradient-to-b from-cyan-glow via-purple-glow to-pink-glow/30" />

          {/* Timeline Nodes */}
          <div className="space-y-12">
            {timelineData.map((item, idx) => {
              const MilestoneIcon = item.icon;
              const isEven = idx % 2 === 0;

              return (
                <div
                  key={item.phase}
                  className={`flex flex-col md:flex-row items-start ${
                    isEven ? 'md:flex-row-reverse' : ''
                  } relative`}
                >
                  {/* Event Marker Node Dot */}
                  <div className="absolute left-4 md:left-1/2 -translate-x-1/2 flex items-center justify-center z-20">
                    <motion.div
                      className={`w-9 h-9 rounded-xl bg-[#080514] border border-white/10 flex items-center justify-center text-white ${item.glowColor}`}
                      initial={{ scale: 0.6, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true, margin: '-10%' }}
                      transition={{ type: 'spring', stiffness: 200, delay: 0.1 }}
                    >
                      <MilestoneIcon className="w-4 h-4" style={{ color: item.color }} />
                    </motion.div>
                  </div>

                  {/* Card Event Content Block */}
                  <div className={`w-full md:w-1/2 pl-12 md:pl-0 ${isEven ? 'md:pr-16 text-left md:text-right' : 'md:pl-16 text-left'}`}>
                    <motion.div
                      className="glass p-6 rounded-2xl border-white/5 relative bg-[#0b081c30] hover:border-white/10 transition-colors"
                      initial={{ opacity: 0, x: isEven ? 40 : -40 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: '-10%' }}
                      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    >
                      {/* Visual pointer pointer indicators for desktop */}
                      <div
                        className={`hidden md:block absolute top-6 w-3 h-3 bg-[#0c091e] border-t border-r border-white/5 rotate-45 z-10 ${
                          isEven ? '-right-1.5 border-l-0 border-b-0' : '-left-1.5 rotate-[225deg]'
                        }`}
                      />

                      {/* Header details */}
                      <div className={`flex flex-wrap items-center gap-2 mb-2 ${isEven ? 'md:justify-end' : 'justify-start'}`}>
                        <span className="text-[10px] font-mono font-bold tracking-widest text-cyan-glow uppercase px-2 py-0.5 rounded bg-cyan-glow/5 border border-cyan-glow/10">
                          {item.phase}
                        </span>
                        <div className="flex items-center text-[11px] font-mono text-gray-500 gap-1">
                          <Calendar className="w-3.5 h-3.5" />
                          <span>{item.date}</span>
                        </div>
                      </div>

                      {/* Title & description text */}
                      <h3 className="font-display font-bold text-white text-base mb-3">
                        {item.title}
                      </h3>
                      <p className="text-gray-400 text-xs font-sans font-medium leading-relaxed">
                        {item.description}
                      </p>
                    </motion.div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
