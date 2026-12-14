import React from 'react';
import { motion } from 'motion/react';
import { ArrowDown, ArrowRight, Sparkles, Compass, Briefcase, GraduationCap } from 'lucide-react';
import { STATS } from '../data/portfolioData';
import keziaHeroImg from '../assets/images/kezia-hero.png';
import { getSectionHref, isModifiedLinkClick } from '../utils/navigation';

interface HeroSectionProps {
  onExploreWork: () => void;
  onReadStory: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onExploreWork, onReadStory }) => {
  return (
    <section className="relative pt-8 sm:pt-12 pb-12 sm:pb-16 px-4 sm:px-6 overflow-hidden">
      {/* Golden Star Sparkles floating in corners */}
      <div className="absolute top-10 left-8 sm:left-16 pointer-events-none text-[#FDE047] animate-star select-none">
        <svg width="36" height="36" viewBox="0 0 24 24" fill="currentColor">
          <polygon points="12,1 15,8 23,12 15,16 12,23 9,16 1,12 9,8" />
        </svg>
      </div>

      <div className="absolute top-20 right-8 sm:right-20 pointer-events-none text-[#F8C858] animate-star select-none" style={{ animationDelay: '1.2s' }}>
        <svg width="44" height="44" viewBox="0 0 24 24" fill="currentColor">
          <polygon points="12,1 15,8 23,12 15,16 12,23 9,16 1,12 9,8" />
        </svg>
      </div>

      <div className="absolute bottom-24 left-10 pointer-events-none text-[#FDE047] opacity-80 animate-star select-none" style={{ animationDelay: '2.1s' }}>
        <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
          <polygon points="12,1 15,8 23,12 15,16 12,23 9,16 1,12 9,8" />
        </svg>
      </div>

      <div className="absolute bottom-16 right-12 pointer-events-none text-[#FFF3C7] opacity-75 animate-star select-none" style={{ animationDelay: '0.8s' }}>
        <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
          <polygon points="12,1 15,8 23,12 15,16 12,23 9,16 1,12 9,8" />
        </svg>
      </div>

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Main Hero Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-6 sm:mb-8"
        >
          {/* Main Headline */}
          <h1 className="font-display text-5xl sm:text-7xl md:text-8xl font-bold tracking-tight text-[#FFFFFF] drop-shadow-sm mb-4">
            Hi, I'm Kezia
          </h1>

          {/* Tagline */}
          <p className="font-editorial italic font-normal text-2xl sm:text-3xl md:text-4xl text-[#FFF9E6] max-w-2xl mx-auto leading-tight mb-5">
            The person behind the content, the details, and everything in between.
          </p>
        </motion.div>

        {/* Center Stage: Photo with Floating Pill Badges and Curved Doodle Arrows */}
        <div className="relative max-w-2xl mx-auto my-4 sm:my-6 flex justify-center items-center">
          {/* Outer glowing halo */}
          <div className="absolute inset-0 bg-[#FFF3C7]/20 rounded-full blur-3xl transform scale-75 pointer-events-none" />

          {/* Kezia Cut-out Profile Card Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative z-20 w-64 sm:w-80 md:w-96 rounded-3xl overflow-hidden border-4 border-[#FFF3C7] shadow-2xl bg-[#FFF3C7]/30 group"
          >
            <div className="relative aspect-[3/4] overflow-hidden bg-gradient-to-b from-[#E892A2]/30 to-[#2D2424]/10">
              <img
                src={keziaHeroImg}
                alt="Kezia Yunda - Content Marketer, Strategist & Operations Specialist"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                onError={(e) => {
                  // Fallback styling if local image path is not yet substituted
                  (e.target as HTMLElement).style.display = 'none';
                }}
              />
            </div>
          </motion.div>

          {/* FLOATING BADGE 1: Left Top ⤹ (Content Marketing & Strategy) */}
          <motion.div
            animate={{ y: [0, -7, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            className="hidden sm:flex absolute -left-4 md:-left-16 top-10 z-30 flex-col items-end"
          >
            <div className="bg-[#FFF3C7] text-[#2D2424] px-4 py-2 rounded-full font-semibold text-xs md:text-sm shadow-lg border border-[#2D2424]/10 flex items-center gap-2 hover:scale-105 transition-transform">
              <span className="w-2 h-2 rounded-full bg-[#E892A2]" />
              <span>Content Marketing &amp; Strategy</span>
            </div>
            {/* Curved SVG Doodle Arrow pointing to photo ⤹ */}
            <svg
              className="w-16 h-12 text-[#FFF3C7] mt-1 -mr-2 transform rotate-6 drop-shadow"
              viewBox="0 0 80 50"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M10 15 C 35 10, 60 20, 65 42" strokeDasharray="3 3" />
              <polyline points="55 42 65 42 63 32" fill="currentColor" stroke="none" />
            </svg>
          </motion.div>

          {/* FLOATING BADGE 2: Left Bottom ⤷ (Based in Surakarta, ID) */}
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 5.5, delay: 0.5, repeat: Infinity, ease: 'easeInOut' }}
            className="hidden sm:flex absolute -left-2 md:-left-12 bottom-12 z-30 flex-col items-end"
          >
            {/* Curved SVG Arrow ⤷ */}
            <svg
              className="w-14 h-10 text-[#FFF3C7] mb-1 -mr-2 drop-shadow"
              viewBox="0 0 70 45"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M55 8 C 45 30, 25 32, 10 32" strokeDasharray="3 3" />
              <polyline points="20 26 10 32 20 38" fill="currentColor" stroke="none" />
            </svg>
            <div className="bg-[#FFFFFF] text-[#2D2424] px-4 py-2 rounded-full font-semibold text-xs md:text-sm shadow-lg border border-[#2D2424]/10 flex items-center gap-1.5 hover:scale-105 transition-transform">
              <Compass className="w-3.5 h-3.5 text-[#E892A2]" />
              <span>Based in Indonesia</span>
            </div>
          </motion.div>

          {/* FLOATING BADGE 3: Right Top ⤵ (Systems & Operations) */}
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4.8, delay: 1, repeat: Infinity, ease: 'easeInOut' }}
            className="hidden sm:flex absolute -right-4 md:-right-16 top-12 z-30 flex-col items-start"
          >
            <div className="bg-[#FFF3C7] text-[#2D2424] px-4 py-2 rounded-full font-semibold text-xs md:text-sm shadow-lg border border-[#2D2424]/10 flex items-center gap-2 hover:scale-105 transition-transform">
              <Briefcase className="w-3.5 h-3.5 text-[#E892A2]" />
              <span>Systems &amp; Operations</span>
            </div>
            {/* Curved SVG Arrow ⤵ */}
            <svg
              className="w-16 h-12 text-[#FFF3C7] mt-1 -ml-2 drop-shadow"
              viewBox="0 0 80 50"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M70 15 C 45 10, 20 20, 15 42" strokeDasharray="3 3" />
              <polyline points="25 42 15 42 17 32" fill="currentColor" stroke="none" />
            </svg>
          </motion.div>

          {/* FLOATING BADGE 4: Right Bottom ⤴ (Analytical Mindset (Ex-Food Tech)) */}
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 5.2, delay: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            className="hidden sm:flex absolute -right-2 md:-right-12 bottom-10 z-30 flex-col items-start"
          >
            {/* Curved SVG Arrow ⤴ */}
            <svg
              className="w-14 h-10 text-[#FFF3C7] mb-1 -ml-2 drop-shadow"
              viewBox="0 0 70 45"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M15 8 C 25 30, 45 32, 60 32" strokeDasharray="3 3" />
              <polyline points="50 26 60 32 50 38" fill="currentColor" stroke="none" />
            </svg>
            <div className="bg-[#FFFFFF] text-[#2D2424] px-4 py-2 rounded-full font-semibold text-xs md:text-sm shadow-lg border border-[#2D2424]/10 flex items-center gap-1.5 hover:scale-105 transition-transform">
              <GraduationCap className="w-3.5 h-3.5 text-[#E892A2]" />
              <span>Analytical Mindset (Ex-Food Tech)</span>
            </div>
          </motion.div>
        </div>

        {/* Mobile Badges Row (visible only on small screens) */}
        <div className="sm:hidden flex flex-wrap justify-center gap-2 my-4">
          <span className="bg-[#FFF3C7] text-[#2D2424] px-3 py-1 rounded-full text-xs font-semibold shadow-sm">
            Content Marketing &amp; Strategy
          </span>
          <span className="bg-[#FFF3C7] text-[#2D2424] px-3 py-1 rounded-full text-xs font-semibold shadow-sm">
            Systems &amp; Operations
          </span>
          <span className="bg-[#FFFFFF] text-[#2D2424] px-3 py-1 rounded-full text-xs font-semibold shadow-sm">
            Based in Indonesia
          </span>
          <span className="bg-[#FFFFFF] text-[#2D2424] px-3 py-1 rounded-full text-xs font-semibold shadow-sm">
            Analytical Mindset (Ex-Food Tech)
          </span>
        </div>

        {/* Call to Actions */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-6 sm:mt-8"
        >
          {/* Butter cream pill button */}
          <a
            href={getSectionHref('works')}
            onClick={(e) => {
              if (isModifiedLinkClick(e)) return;
              e.preventDefault();
              onExploreWork();
            }}
            className="w-full sm:w-auto px-7 py-3.5 bg-[#FFF3C7] text-[#2D2424] font-bold rounded-full text-sm sm:text-base border-2 border-[#2D2424]/10 hover:bg-[#FFE8A3] transition-all transform hover:-translate-y-1 active:translate-y-0 shadow-lg flex items-center justify-center gap-2 group"
          >
            <span>Explore My Work</span>
            <ArrowDown className="w-4 h-4 transition-transform group-hover:translate-y-0.5" />
          </a>

          {/* Soft text link */}
          <a
            href={getSectionHref('about')}
            onClick={(e) => {
              if (isModifiedLinkClick(e)) return;
              e.preventDefault();
              onReadStory();
            }}
            className="w-full sm:w-auto px-6 py-3.5 text-[#FFFFFF] font-semibold text-sm sm:text-base hover:text-[#FFF3C7] transition-colors flex items-center justify-center gap-2 group"
          >
            <span>Read My Story</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </a>
        </motion.div>

        {/* Proof & Reliability Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-8 sm:mt-10 pt-6 sm:pt-8 border-t border-[#FFFFFF]/25 grid grid-cols-2 sm:grid-cols-4 gap-4 text-center"
        >
          {STATS.map((stat, i) => (
            <div key={i} className="p-3">
              <div className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-[#FFF3C7]">
                {stat.number}
              </div>
              <div className="text-xs sm:text-sm text-[#FFFFFF]/85 mt-1 font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
