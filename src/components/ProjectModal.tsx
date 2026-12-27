import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowUpRight, Code2 } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-[#1A1A1A]/45 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
        >
          <motion.div
            key="project-modal-card"
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl rounded-[24px] bg-[#FAF9F5] border border-[#E5E2DA] shadow-2xl overflow-hidden"
          >
            {/* Header Banner */}
            <div
              style={{ backgroundColor: project.bgColor, color: project.textColor }}
              className="p-7 sm:p-9 relative"
            >
              <button
                onClick={onClose}
                aria-label="Close modal"
                className={`absolute top-5 right-5 w-9 h-9 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                  project.isDark
                    ? 'bg-white/15 hover:bg-white/25 text-white'
                    : 'bg-black/5 hover:bg-black/10 text-[#1A1A1A]'
                }`}
              >
                <X className="w-4 h-4" />
              </button>

              <div
                className="font-mono-tech text-[10px] tracking-[0.18em] uppercase mb-2"
                style={{ color: project.mutedColor }}
              >
                {project.category} · {project.year} · {project.metricTag}
              </div>

              <h3 className="font-serif-editorial text-3xl sm:text-4xl font-light">
                {project.title}
              </h3>

              <p className="mt-2 font-serif-editorial text-xl italic opacity-90">
                {project.headlinePrefix} {project.headlineItalic}
              </p>
            </div>

            {/* Body */}
            <div className="p-7 sm:p-9 space-y-6">
              <div>
                <h4 className="font-mono-tech text-[10px] tracking-[0.18em] uppercase text-[#8A8882] mb-2">
                  Overview
                </h4>
                <p className="text-sm leading-relaxed text-[#4A4945]">{project.description}</p>
              </div>

              {project.highlights && project.highlights.length > 0 && (
                <div>
                  <h4 className="font-mono-tech text-[10px] tracking-[0.18em] uppercase text-[#8A8882] mb-2">
                    Highlights
                  </h4>
                  <ul className="space-y-1.5">
                    {project.highlights.map((item) => (
                      <li key={item} className="text-sm text-[#4A4945] flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#1D3C8A] mt-2 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div>
                <h4 className="font-mono-tech text-[10px] tracking-[0.18em] uppercase text-[#8A8882] mb-2.5">
                  Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-full bg-[#EFECE5] text-[#1A1A1A] font-mono-tech text-[11px]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-[#E5E2DA] flex flex-wrap items-center gap-4">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1D3C8A] text-white text-xs font-mono-tech tracking-[0.14em] uppercase hover:bg-[#162F6E] transition-colors"
                  >
                    <span>Live Demo</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#D5D1C8] text-[#1A1A1A] text-xs font-mono-tech tracking-[0.14em] uppercase hover:border-[#1A1A1A] transition-colors"
                  >
                    <Code2 className="w-3.5 h-3.5" />
                    <span>Source</span>
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
