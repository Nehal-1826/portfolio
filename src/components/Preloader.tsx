import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';

interface PreloaderProps {
  onComplete: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
    }, 1050);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {visible && (
        <motion.div
          key="preloader"
          initial={{ y: 0, opacity: 1 }}
          exit={{
            y: '-100%',
            transition: { duration: 0.72, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-between bg-[#F6F5F0] py-10 px-6 shadow-[0_20px_50px_rgba(0,0,0,0.06)]"
        >
          <div className="h-4" />

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, transition: { duration: 0.3 } }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center text-center"
          >
            <h1 className="font-script text-6xl sm:text-7xl md:text-8xl text-[#1D3C8A] leading-none select-none">
              {portfolioData.profile.firstName}
            </h1>
            <p className="mt-3 font-serif-editorial text-sm sm:text-base tracking-wide text-[#6E6D68]">
              {portfolioData.profile.title}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.7 }}
            exit={{ opacity: 0, transition: { duration: 0.25 } }}
            transition={{ delay: 0.15, duration: 0.45 }}
            className="font-mono-tech text-[11px] tracking-[0.2em] uppercase text-[#6E6D68]"
          >
            Portfolio {portfolioData.meta.portfolioYear}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
