import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, MousePointer, Sparkles, ChevronDown } from 'lucide-react';
import { PortfolioCategory, ProjectItem } from '../types';
import { PROJECTS } from '../data/portfolioData';
import { getFolderHref, isModifiedLinkClick } from '../utils/navigation';

interface PortfolioArchiveProps {
  activeTab: PortfolioCategory;
  onTabChange: (tab: PortfolioCategory) => void;
  onSelectProject: (project: ProjectItem) => void;
}

export const PortfolioArchive: React.FC<PortfolioArchiveProps> = ({
  activeTab,
  onTabChange,
  onSelectProject,
}) => {
  const [visibleCount, setVisibleCount] = useState<number>(6);

  // Reset visible card count to 6 whenever activeTab changes
  useEffect(() => {
    setVisibleCount(6);
  }, [activeTab]);

  const tabs: { id: PortfolioCategory; label: string; icon: string }[] = [
    { id: 'social', label: 'Social & Content Strategy', icon: '📁' },
    { id: 'writing', label: 'Writing & SEO', icon: '📁' },
    { id: 'web', label: 'Brand & Web Design', icon: '📁' },
    { id: 'video', label: 'Video & AI Content', icon: '📁' },
    { id: 'systems', label: 'Systems & Operations', icon: '📁' },
  ];

  const filteredProjects = PROJECTS.filter((p) => p.category === activeTab);
  const displayedProjects = filteredProjects.slice(0, visibleCount);
  const hasMore = filteredProjects.length > visibleCount;

  return (
    <section id="works" className="py-12 sm:py-20 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFF3C7]/40 text-[#FFFFFF] text-xs font-semibold mb-2">
            <MousePointer className="w-3.5 h-3.5 text-[#FDE047]" />
            <span>Interactive Archive</span>
          </div>

          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#FFFFFF] mb-2">
            Selected Works &amp; Case Studies
          </h2>

          <p className="font-editorial italic text-lg sm:text-xl text-[#FFF3C7] flex items-center justify-center gap-2">
            <span>(Click on each folder tab to explore project archives)</span>
            <svg
              className="w-4 h-4 text-[#FDE047] inline-block animate-bounce"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <polygon points="2,2 2,20 8,14 13,22 16,20 11,13 18,13" />
            </svg>
          </p>
        </div>

        {/* Retro Folder Tabs Bar - 5 Folders with wrapping */}
        <div
          role="tablist"
          aria-label="Selected Works folders"
          className="flex flex-wrap items-end gap-1.5 sm:gap-2 px-2 sm:px-4 border-b-2 border-[#2D2424]/15"
        >
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            const count = PROJECTS.filter((p) => p.category === tab.id).length;

            return (
              <a
                key={tab.id}
                href={getFolderHref(tab.id)}
                role="tab"
                aria-selected={isActive}
                onClick={(event) => {
                  if (isModifiedLinkClick(event)) return;
                  event.preventDefault();
                  onTabChange(tab.id);
                }}
                className={`relative px-3.5 sm:px-5 py-2.5 sm:py-3.5 rounded-t-2xl font-display text-xs sm:text-sm md:text-base font-bold transition-all duration-200 flex items-center gap-1.5 sm:gap-2 group whitespace-nowrap cursor-pointer ${
                  isActive
                    ? 'bg-[#FFF3C7] text-[#2D2424] border-t-2 border-x-2 border-[#2D2424]/15 shadow-md -mb-0.5 z-10'
                    : 'bg-[#FFF3C7]/50 text-[#2D2424]/75 hover:bg-[#FFF3C7]/80 hover:text-[#2D2424] -mb-0'
                }`}
              >
                <span>{tab.icon}</span>
                <span>{tab.label}</span>
                <span
                  className={`text-[11px] font-mono px-2 py-0.5 rounded-full ${
                    isActive ? 'bg-[#FFFFFF] text-[#E892A2]' : 'bg-[#FFF3C7]/70 text-[#2D2424]/60'
                  }`}
                >
                  {count}
                </span>

                {/* Animated active indicator highlight */}
                {isActive && (
                  <motion.div
                    layoutId="activeFolderTab"
                    className="absolute -top-1 left-4 right-4 h-1 bg-[#FDE047] rounded-full"
                    transition={{ type: 'spring', bounce: 0.2, duration: 0.5 }}
                  />
                )}
              </a>
            );
          })}
        </div>

        {/* Main Folder File Content Canvas */}
        <div className="bg-[#FFF3C7] rounded-b-3xl rounded-tr-3xl p-6 sm:p-10 md:p-12 border-2 border-t-0 border-[#2D2424]/15 butter-card-shadow relative min-h-[620px] sm:min-h-[720px] flex flex-col justify-between">
          <div>

            {/* Animated Project Grid */}
            <AnimatePresence initial={false} mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6"
              >
                {displayedProjects.map((project) => (
                  <div
                    key={project.id}
                    className="bg-[#FFFFFF] rounded-2xl border-2 border-[#2D2424]/10 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden group hover:-translate-y-1"
                  >
                    {/* Card Media Preview Header */}
                    <div className="p-3.5 pb-0">
                      <div className="relative aspect-[16/10] rounded-xl overflow-hidden bg-[#E892A2]/10 border border-[#2D2424]/5">
                        <img
                          src={project.image}
                          alt={project.title}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                          onError={(e) => {
                            (e.target as HTMLElement).style.display = 'none';
                          }}
                        />

                        {/* AI-Generated Badge if applicable */}
                        {project.isAiGenerated && (
                          <div className="absolute bottom-2.5 left-2.5 bg-[#2D2424]/90 text-[#FDE047] backdrop-blur-sm px-2 py-0.5 rounded-full text-[10px] font-bold shadow-sm flex items-center gap-1 border border-[#FDE047]/30">
                            <Sparkles className="w-2.5 h-2.5" />
                            <span>AI Generated</span>
                          </div>
                        )}

                        {/* Metric Badge if available */}
                        {(project.summaryBadge || (project.metrics && project.metrics[0])) && (
                          <div className="absolute top-2.5 right-2.5 bg-[#FFFFFF]/95 backdrop-blur-sm px-2 py-0.5 rounded-full text-[10px] font-bold text-[#E892A2] shadow-sm border border-[#2D2424]/10">
                            {project.summaryBadge || project.metrics![0].value}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Card Content Body */}
                    <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
                      <div>
                        {/* Project Title */}
                        <h3 className="font-display text-lg sm:text-xl font-bold text-[#2D2424] mb-1.5 group-hover:text-[#E892A2] transition-colors">
                          {project.title}
                        </h3>

                        {/* Concise 1-sentence work description */}
                        <p className="font-editorial italic text-xs sm:text-sm text-[#2D2424]/80 mb-3.5 line-clamp-2">
                          {project.tagline || project.description}
                        </p>

                        {/* Up to 3 relevant tags */}
                        <div className="flex flex-wrap gap-1.5 mb-4">
                          {(project.tags || project.deliverables).slice(0, 3).map((item, i) => (
                            <span
                              key={i}
                              className="bg-[#FFF3C7] text-[#2D2424] text-[10px] sm:text-[11px] font-semibold px-2 py-0.5 rounded-md border border-[#2D2424]/10 truncate max-w-[170px]"
                            >
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Trigger Button to Open Case Study Modal */}
                      <div className="pt-3 border-t border-[#2D2424]/10 flex items-center justify-end">
                        <button
                          onClick={() => onSelectProject(project)}
                          className="px-3.5 py-1.5 bg-[#FFF3C7] hover:bg-[#FDE047] text-[#2D2424] font-bold text-xs rounded-full transition-all border border-[#2D2424]/15 flex items-center gap-1 shadow-sm transform group-hover:scale-105 active:scale-100 cursor-pointer"
                        >
                          <span>{project.buttonLabel || 'View Project'}</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Show More Button if more projects exist */}
          {hasMore && (
            <div className="mt-8 pt-6 border-t border-[#2D2424]/10 flex flex-col items-center justify-center gap-2">
              <button
                onClick={() => setVisibleCount((prev) => prev + 6)}
                className="px-6 py-2.5 bg-[#FFFFFF] hover:bg-[#FFF9E6] text-[#2D2424] font-bold text-xs sm:text-sm rounded-full border-2 border-[#2D2424]/15 shadow-sm hover:shadow transition-all flex items-center gap-2 cursor-pointer group"
              >
                <span>Show More Projects</span>
                <ChevronDown className="w-4 h-4 text-[#E892A2] group-hover:translate-y-0.5 transition-transform" />
              </button>
              <span className="text-[11px] font-mono text-[#2D2424]/60">
                Showing {displayedProjects.length} of {filteredProjects.length} projects in this folder
              </span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
