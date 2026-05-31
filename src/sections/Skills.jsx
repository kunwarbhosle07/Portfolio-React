import React from 'react';
import { motion } from 'framer-motion';
import { Terminal, Code, Cpu, Database, Blocks } from 'lucide-react';
import TiltCard from '../components/TiltCard';

const skillsData = [
  {
    name: 'JavaScript',
    icon: Code,
    level: 85,
    tag: 'ES6+, Async/Await, DOM manipulation',
    color: '#f7df1e',
    glowColor: 'rgba(247, 223, 30, 0.15)',
    category: 'Core Language'
  },
  {
    name: 'HTML5 & CSS3',
    icon: Blocks,
    level: 90,
    tag: 'Flexbox, CSS Grid, Responsive Design',
    color: '#e34f26',
    glowColor: 'rgba(227, 79, 38, 0.15)',
    category: 'Layout & Styling'
  },
  {
    name: 'Python',
    icon: Terminal,
    level: 75,
    tag: 'Scripting, Automation, Data Structures',
    color: '#3776ab',
    glowColor: 'rgba(55, 118, 171, 0.15)',
    category: 'Logic Programming'
  },
  {
    name: 'C++',
    icon: Cpu,
    level: 70,
    tag: 'OOPs concepts, Memory management',
    color: '#00599c',
    glowColor: 'rgba(0, 89, 156, 0.15)',
    category: 'Systems Language'
  },
  {
    name: 'DSA',
    icon: Database,
    level: 75,
    tag: 'Sorting, Searching, LinkedLists, Stacks, Trees',
    color: '#a855f7',
    glowColor: 'rgba(168, 85, 247, 0.15)',
    category: 'Problem Solving'
  }
];

export default function Skills() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.9, y: 30 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-transparent">
      {/* Background glow orb */}
      <div className="absolute left-0 bottom-1/4 w-80 h-80 rounded-full bg-cyan-glow/5 blur-[90px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-16">
          <span className="font-mono text-xs text-cyan-glow tracking-widest uppercase mb-2">
            // 02. Engine
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
            My <span className="bg-gradient-to-r from-cyan-glow to-purple-glow bg-clip-text text-transparent">Tech Stack</span>
          </h2>
          <div className="w-16 h-[2px] bg-cyan-glow mt-4" />
        </div>

        {/* Skills Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-10%' }}
        >
          {skillsData.map((skill, index) => {
            const IconComponent = skill.icon;
            
            return (
              <motion.div key={skill.name} variants={cardVariants}>
                <TiltCard 
                  className="p-6 h-full flex flex-col justify-between border-white/5 bg-[#0b0b1a40] hover:border-cyan-glow/20" 
                  glowColor={skill.glowColor}
                >
                  <div>
                    {/* Header info */}
                    <div className="flex justify-between items-start mb-6">
                      <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 group-hover:border-cyan-glow/40 transition-colors">
                        <IconComponent className="w-6 h-6" style={{ color: skill.color }} />
                      </div>
                      <span className="text-[10px] font-mono tracking-widest text-gray-500 uppercase">
                        {skill.category}
                      </span>
                    </div>

                    {/* Skill Name & Subtext */}
                    <h3 className="font-display font-bold text-lg text-white mb-1.5">
                      {skill.name}
                    </h3>
                    <p className="text-xs text-gray-400 mb-6 font-mono font-medium leading-relaxed">
                      {skill.tag}
                    </p>
                  </div>

                  {/* Level Progress Indicator */}
                  <div>
                    <div className="flex justify-between items-center text-xs font-mono mb-2">
                      <span className="text-gray-500">Proficiency</span>
                      <span className="text-white font-semibold">{skill.level}%</span>
                    </div>

                    {/* Progress Bar Track */}
                    <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full rounded-full"
                        style={{ 
                          background: `linear-gradient(90deg, ${skill.color}, #bd00ff)` 
                        }}
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, delay: 0.1, ease: 'easeOut' }}
                      />
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
