import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const consoleLines = [
  'Initializing portfolio subroutines...',
  'Compiling React + Vite assemblies...',
  'Injecting glassmorphism stylesheet...',
  'Resolving DSA problem structures...',
  'Establishing secure connection to ITM Skills University...',
  'Systems fully operational. Welcome.'
];

export default function Loader({ onComplete }) {
  const [currentLineIdx, setCurrentLineIdx] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    // Increment console lines
    const lineInterval = setInterval(() => {
      setCurrentLineIdx((prev) => {
        if (prev < consoleLines.length - 1) {
          return prev + 1;
        } else {
          clearInterval(lineInterval);
          return prev;
        }
      });
    }, 350);

    // Smoothly increment progress percentage
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev < 100) {
          const next = prev + Math.floor(Math.random() * 8) + 2;
          return Math.min(next, 100);
        } else {
          clearInterval(progressInterval);
          setTimeout(() => {
            setIsDone(true);
            if (onComplete) onComplete();
          }, 400);
          return 100;
        }
      });
    }, 80);

    return () => {
      clearInterval(lineInterval);
      clearInterval(progressInterval);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          className="fixed inset-0 bg-[#03000f] z-9999 flex flex-col justify-center items-center px-4 font-mono select-none"
          initial={{ opacity: 1 }}
          exit={{ 
            opacity: 0, 
            y: -100,
            transition: { duration: 0.6, ease: [0.76, 0, 0.24, 1] } 
          }}
        >
          {/* Logo / Glitch Circle */}
          <div className="relative mb-10 w-24 h-24 flex items-center justify-center">
            <motion.div 
              className="absolute inset-0 rounded-full border border-cyan-glow/30"
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
            />
            <motion.div 
              className="absolute inset-2 rounded-full border border-dashed border-purple-glow/50"
              animate={{ rotate: -360 }}
              transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
            />
            <motion.div
              className="w-14 h-14 rounded-full bg-gradient-to-tr from-cyan-glow to-purple-glow flex items-center justify-center font-display text-white text-xl font-bold shadow-[0_0_20px_rgba(0,243,255,0.4)]"
              animate={{ scale: [0.95, 1.05, 0.95] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            >
              KB
            </motion.div>
          </div>

          {/* Terminal Console */}
          <div className="w-full max-w-lg glass p-6 rounded-lg border border-white/5 shadow-2xl">
            <div className="flex space-x-1.5 mb-4">
              <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block"></span>
              <span className="w-3 h-3 rounded-full bg-yellow-500/80 inline-block"></span>
              <span className="w-3 h-3 rounded-full bg-green-500/80 inline-block"></span>
            </div>

            <div className="space-y-1 text-sm text-gray-400 min-h-[140px] flex flex-col justify-end">
              {consoleLines.slice(0, currentLineIdx + 1).map((line, idx) => (
                <div key={idx} className="flex items-start">
                  <span className="text-cyan-glow mr-2">&gt;</span>
                  <span className={idx === currentLineIdx ? 'text-white' : 'text-gray-500'}>
                    {line}
                  </span>
                </div>
              ))}
            </div>

            {/* Progress Bar Container */}
            <div className="mt-6">
              <div className="flex justify-between text-xs text-cyan-glow mb-1">
                <span>SYSTEM LOADER</span>
                <span>{progress}%</span>
              </div>
              <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-cyan-glow via-purple-glow to-pink-glow"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
