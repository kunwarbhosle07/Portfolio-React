import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, MessageSquare, Calculator, Landmark, ShieldAlert, Grid3X3, PlaneTakeoff } from 'lucide-react';
import { Github } from '../components/BrandIcons';
import TiltCard from '../components/TiltCard';

const projectsData = [
  {
    title: 'Blind Assist App',
    description: 'Voice-assisted accessibility app for visually impaired users featuring voice feedback, SOS alerts, navigation, and obstacle scanning features.',
    tech: ['React Native', 'Speech Synthesis', 'Fall Detection', 'GPS API'],
    github: 'https://github.com/kunwarbhosle07/Blind_Person_Help-App',
    icon: ShieldAlert,
    glowColor: 'rgba(0, 243, 255, 0.15)',
    // CSS Mock Design helper
    mockType: 'voice'
  },
  {
    title: 'Bill Splitter Calculator',
    description: 'Interactive calculator for splitting bills among groups, calculating shares and tips dynamically with a responsive, modern interface.',
    tech: ['JavaScript', 'HTML5', 'CSS3', 'Responsive UI'],
    github: 'https://github.com/kunwarbhosle07/BillSplitter_Calculator',
    icon: Calculator,
    glowColor: 'rgba(189, 0, 255, 0.15)',
    mockType: 'math'
  },
  {
    title: 'Bank Interest Calculator',
    description: 'Calculator app for simple and compound interest, including dynamic input adjustments and amortization projections.',
    tech: ['JavaScript', 'HTML5', 'CSS3', 'Financial Logic'],
    github: 'https://github.com/kunwarbhosle07/Bank_Interest_Calculator',
    icon: Landmark,
    glowColor: 'rgba(255, 0, 122, 0.15)',
    mockType: 'chart'
  },
  {
    title: 'Boutique Hotel Booking Site',
    description: 'Luxury hotel booking front-end website showcasing premium accommodation, packages, booking forms, and smooth responsive menus.',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Flexbox/Grid'],
    github: 'https://github.com/kunwarbhosle07/HTML_CSS_JAVASCRIPT_BoutiqueHotel_Project',
    icon: MessageSquare,
    glowColor: 'rgba(0, 243, 255, 0.15)',
    mockType: 'hotel'
  },
  {
    title: 'Pattern Generator',
    description: 'C++ console application that generates complex logical star and number patterns based on structural loops, showcasing algorithmic logic.',
    tech: ['C++', 'Algorithms', 'Logic Loops', 'Console UI'],
    github: 'https://github.com/kunwarbhosle07/Pattern-_Generator_CPP',
    icon: Grid3X3,
    glowColor: 'rgba(189, 0, 255, 0.15)',
    mockType: 'terminal'
  },
  {
    title: 'Airways Booking Site',
    description: 'Airline ticket search and flight booking front-end project incorporating ticket query forms, flight plans, and interactive passenger lists.',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Form Handling'],
    github: 'https://github.com/kunwarbhosle07/HTML_MiniProject',
    icon: PlaneTakeoff,
    glowColor: 'rgba(255, 0, 122, 0.15)',
    mockType: 'plane'
  }
];

export default function Projects() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
    }
  };

  // Render a CSS-based futuristic mock interface for project card thumbnail
  const renderProjectMock = (type) => {
    switch (type) {
      case 'voice':
        return (
          <div className="w-full h-full bg-[#080516] relative flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,243,255,0.1),transparent_70%)]" />
            {/* Pulsing Waveforms */}
            <div className="flex items-center space-x-1.5 z-10">
              {[0.3, 0.7, 0.4, 0.9, 0.5, 0.8, 0.4, 0.7, 0.3].map((val, i) => (
                <motion.div
                  key={i}
                  className="w-1 rounded-full bg-gradient-to-t from-cyan-glow to-purple-glow"
                  animate={{ height: [12, val * 64, 12] }}
                  transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.08, ease: 'easeInOut' }}
                  style={{ height: 12 }}
                />
              ))}
            </div>
            <span className="absolute bottom-2 right-3 font-mono text-[9px] text-cyan-glow/60 uppercase">
              // voice_stream: active
            </span>
          </div>
        );
      case 'math':
        return (
          <div className="w-full h-full bg-[#0d091a] relative flex flex-col justify-between p-4 overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(189,0,255,0.08),transparent_60%)]" />
            {/* Calculator Grid */}
            <div className="grid grid-cols-4 gap-1.5 w-full z-10 opacity-70">
              <div className="col-span-4 h-6 bg-white/5 rounded border border-white/10 flex items-center justify-end px-2 text-[10px] text-purple-glow font-mono">
                $250.00 / 4 = $62.50
              </div>
              {Array.from({ length: 12 }).map((_, i) => (
                <div key={i} className="h-4 bg-white/5 rounded border border-white/5 flex items-center justify-center font-mono text-[8px] text-gray-500">
                  {i === 9 ? 'C' : i === 10 ? '=' : i}
                </div>
              ))}
            </div>
          </div>
        );
      case 'chart':
        return (
          <div className="w-full h-full bg-[#050510] relative flex items-end justify-between p-4 overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(255,0,122,0.1),transparent_70%)]" />
            {/* Dynamic Graph Bars */}
            <div className="w-full flex items-end justify-between space-x-2 z-10 h-16">
              {[25, 45, 30, 60, 40, 75, 55, 90].map((h, i) => (
                <motion.div
                  key={i}
                  className="w-full rounded-t bg-gradient-to-t from-pink-glow to-purple-glow"
                  initial={{ height: 0 }}
                  whileInView={{ height: `${h}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: i * 0.05 }}
                  style={{ height: 0 }}
                />
              ))}
            </div>
            <span className="absolute top-2 left-3 font-mono text-[8px] text-pink-glow/60 uppercase">
              // Compound Interest Graph
            </span>
          </div>
        );
      case 'hotel':
        return (
          <div className="w-full h-full bg-[#070514] relative flex flex-col justify-between p-4 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-cyan-glow/5" />
            <div className="z-10 flex flex-col space-y-2">
              <div className="h-1 bg-white/10 rounded w-1/3" />
              <div className="h-4 bg-white/5 rounded-lg border border-white/10 w-full flex items-center px-2">
                <span className="text-[7px] text-cyan-glow font-mono font-medium">Boutique Luxury Suites</span>
              </div>
            </div>
            {/* Grid of rooms mock */}
            <div className="grid grid-cols-3 gap-1 z-10 mt-2">
              <div className="h-8 rounded bg-white/5 border border-white/5 flex flex-col justify-between p-1">
                <div className="w-full h-2 rounded bg-cyan-glow/20" />
                <span className="text-[6px] text-gray-500 font-mono">Deluxe Room</span>
              </div>
              <div className="h-8 rounded bg-white/5 border border-white/5 flex flex-col justify-between p-1">
                <div className="w-full h-2 rounded bg-purple-glow/20" />
                <span className="text-[6px] text-gray-500 font-mono">Ocean Suite</span>
              </div>
              <div className="h-8 rounded bg-white/5 border border-white/5 flex flex-col justify-between p-1">
                <div className="w-full h-2 rounded bg-pink-glow/20" />
                <span className="text-[6px] text-gray-500 font-mono">Penthouse</span>
              </div>
            </div>
          </div>
        );
      case 'terminal':
        return (
          <div className="w-full h-full bg-[#05050f] relative flex flex-col p-3 overflow-hidden font-mono text-[8px] text-purple-glow">
            <div className="absolute inset-0 bg-grid-pattern opacity-10" />
            <span className="text-gray-600">// star_pattern_generator.cpp</span>
            <span className="text-white mt-1">for (int i = 0; i &lt; n; i++) &#123;</span>
            <span className="text-cyan-glow pl-2">for (int j = 0; j &lt;= i; j++)</span>
            <span className="text-purple-glow pl-4">std::cout &lt;&lt; "* ";</span>
            <span className="text-white pl-2">std::cout &lt;&lt; "\n";</span>
            <span className="text-white">&#125;</span>
            {/* Generated output print */}
            <div className="mt-2 text-pink-glow pl-2 border-l border-white/10 font-bold leading-normal">
              *<br />
              * *<br />
              * * *<br />
              * * * *
            </div>
          </div>
        );
      case 'plane':
        return (
          <div className="w-full h-full bg-[#090514] relative flex flex-col justify-between p-4 overflow-hidden font-mono text-[8px] text-gray-500">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,0,122,0.06),transparent_60%)]" />
            <div className="flex justify-between items-center z-10 border-b border-white/10 pb-1">
              <span className="text-pink-glow font-bold">AIRWAYS BOOKING</span>
              <span className="text-[6px] bg-pink-glow/10 text-pink-glow px-1 py-0.5 rounded">ONLINE</span>
            </div>
            {/* Flight map route sketch */}
            <div className="flex items-center justify-between z-10 my-1 py-2 px-1 relative">
              <div className="flex flex-col">
                <span className="text-white font-bold">DEL</span>
                <span className="text-[6px]">12:30</span>
              </div>
              <div className="flex-grow mx-2 relative flex items-center justify-center">
                <div className="w-full h-[1px] bg-dashed border-t border-white/20" />
                <PlaneTakeoff className="w-3.5 h-3.5 text-pink-glow absolute animate-float" />
              </div>
              <div className="flex flex-col items-end">
                <span className="text-white font-bold">BOM</span>
                <span className="text-[6px]">14:45</span>
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-transparent">
      {/* Background radial glow */}
      <div className="absolute right-0 bottom-1/3 w-96 h-96 rounded-full bg-purple-glow/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-16">
          <span className="font-mono text-xs text-cyan-glow tracking-widest uppercase mb-2">
            // 03. Showcase
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
            Projects <span className="bg-gradient-to-r from-cyan-glow to-purple-glow bg-clip-text text-transparent">Showcase</span>
          </h2>
          <div className="w-16 h-[2px] bg-cyan-glow mt-4" />
        </div>

        {/* Projects Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-5%' }}
        >
          {projectsData.map((project, index) => {
            const Icon = project.icon;

            return (
              <motion.div key={project.title} variants={cardVariants}>
                <TiltCard 
                  className="flex flex-col h-full bg-[#0a071840] border-white/5 hover:border-cyan-glow/20 group cursor-pointer"
                  glowColor={project.glowColor}
                >
                  
                  {/* Browser-like window tab top bar */}
                  <div className="px-4 py-2.5 border-b border-white/10 flex items-center justify-between bg-black/20 text-gray-500">
                    <div className="flex space-x-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-red-500/60 inline-block"></span>
                      <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/60 inline-block"></span>
                      <span className="w-2.5 h-2.5 rounded-full bg-green-500/60 inline-block"></span>
                    </div>
                    <span className="text-[10px] font-mono tracking-wider max-w-[120px] truncate">
                      {project.title.toLowerCase().replace(/ /g, '_')}.js
                    </span>
                    <Icon className="w-3.5 h-3.5 opacity-60" />
                  </div>

                  {/* HTML/CSS visual mockup preview area */}
                  <div className="aspect-[1.91/1] w-full border-b border-white/5 relative overflow-hidden">
                    {renderProjectMock(project.mockType)}
                  </div>

                  {/* Project Info details */}
                  <div className="p-6 flex-grow flex flex-col justify-between">
                    <div>
                      <h3 className="font-display font-bold text-white text-lg group-hover:text-cyan-glow transition-colors duration-300 mb-2.5">
                        {project.title}
                      </h3>
                      <p className="text-gray-400 text-xs leading-relaxed font-sans font-medium mb-6">
                        {project.description}
                      </p>
                    </div>

                    {/* Tech Badges list */}
                    <div>
                      <div className="flex flex-wrap gap-1.5 mb-6">
                        {project.tech.map((t) => (
                          <span
                            key={t}
                            className="text-[9px] font-mono font-bold tracking-widest text-cyan-glow px-2 py-0.5 rounded-md bg-cyan-glow/5 border border-cyan-glow/10"
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                      {/* GitHub Link Action */}
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center space-x-2 py-2 px-4 rounded-lg bg-white/5 hover:bg-cyan-glow/10 border border-white/10 hover:border-cyan-glow/30 text-xs font-mono font-semibold text-white hover:text-cyan-glow transition-all"
                      >
                        <Github className="w-3.5 h-3.5" />
                        <span>Source Code</span>
                        <ExternalLink className="w-3 h-3 opacity-60" />
                      </a>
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
