import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Import core utility components
import Background from './components/Background';
import Loader from './components/Loader';
import Navbar from './components/Navbar';

// Import page sections
import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import Timeline from './sections/Timeline';
import Contact from './sections/Contact';
import Footer from './sections/Footer';

export default function App() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      {/* Full-screen Entrance Loader */}
      <Loader onComplete={() => setLoading(false)} />

      {/* Floating Canvas Particles */}
      <Background />

      {/* Main Portfolio Shell */}
      <AnimatePresence>
        {!loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="relative z-10 w-full min-h-screen flex flex-col justify-between"
          >
            {/* Sticky Frosted Header */}
            <Navbar />

            {/* Main Sections Content */}
            <main className="flex-grow">
              <Hero />
              <About />
              <Skills />
              <Projects />
              <Timeline />
              <Contact />
            </main>

            {/* Footer with Links */}
            <Footer />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
