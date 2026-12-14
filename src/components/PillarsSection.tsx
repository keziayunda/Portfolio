import React from 'react';
import { motion } from 'motion/react';
import { PILLARS } from '../data/portfolioData';
import { Check, ArrowRight } from 'lucide-react';
import { getFolderHref, isModifiedLinkClick } from '../utils/navigation';

interface PillarsSectionProps {
  onSelectCategory: (category: 'social' | 'web' | 'systems') => void;
}

export const PillarsSection: React.FC<PillarsSectionProps> = ({ onSelectCategory }) => {
  return (
    <section id="pillars" className="py-5 sm:py-9 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
          <span className="font-editorial italic text-xl text-[#FFF3C7] font-semibold">
            Three Core Pillars
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#FFFFFF] mt-2 mb-3">
            How We Can Collaborate
          </h2>
          <p className="text-base sm:text-lg text-[#FFFFFF]/85 font-normal">
            Blending creative instinct with reliable backend flow.
          </p>
        </div>

        {/* 3 Pillars Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {PILLARS.map((pillar, index) => {
            const categoryMap: Record<string, 'social' | 'web' | 'systems'> = {
              '01': 'social',
              '01.': 'social',
              '02': 'web',
              '02.': 'web',
              '03': 'systems',
              '03.': 'systems',
            };

            return (
              <motion.div
                key={pillar.number}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="bg-[#FFF3C7] rounded-3xl p-6 sm:p-8 border-2 border-[#2D2424]/10 butter-card-shadow flex flex-col justify-between h-full hover:-translate-y-1.5 transition-all duration-300 group"
              >
                <div>
                  {/* Card Header with Number and Badge */}
                  <div className="flex items-center justify-between mb-5">
                    <span className="font-display font-extrabold text-3xl text-[#E892A2]">
                      {pillar.number.endsWith('.') ? pillar.number : `${pillar.number}.`}
                    </span>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#2D2424]/75 bg-[#FFFFFF] px-3 py-1 rounded-full border border-[#2D2424]/10">
                      {pillar.badge}
                    </span>
                  </div>

                  {/* Pillar Title & Subtitle - Compact natural spacing */}
                  <h3 className="font-display text-2xl font-bold text-[#2D2424] mb-1">
                    {pillar.title}
                  </h3>
                  <p className="font-editorial italic text-base text-[#2D2424]/75 mb-4">
                    {pillar.subtitle}
                  </p>

                  {/* Description - Compact natural spacing */}
                  <p className="text-sm text-[#2D2424]/80 leading-relaxed mb-6">
                    {pillar.description}
                  </p>

                  {/* Capabilities checklist */}
                  <div className="pt-4 border-t border-[#2D2424]/10">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#2D2424]/60 block mb-4">
                      Core Offerings
                    </span>
                    <div className="space-y-3">
                      {pillar.capabilities.map((cap, i) => (
                        <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#2D2424]">
                          <span className="mt-0.5 rounded-full p-0.5 bg-[#FFFFFF] text-[#E892A2] shrink-0 border border-[#2D2424]/10">
                            <Check className="w-3 h-3 stroke-[3]" />
                          </span>
                          <span className="font-bold">{cap}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer action to jump to relevant projects (approx 28-32px from final item) */}
                <div className="mt-7 pt-4 border-t border-[#2D2424]/10">
                  <a
                    href={getFolderHref(categoryMap[pillar.number] || 'social')}
                    onClick={(e) => {
                      if (isModifiedLinkClick(e)) return;
                      e.preventDefault();
                      onSelectCategory(categoryMap[pillar.number] || 'social');
                    }}
                    className="w-full py-2.5 px-4 bg-[#FFFFFF] hover:bg-[#FDE047] text-[#2D2424] font-semibold rounded-2xl text-xs sm:text-sm border border-[#2D2424]/10 transition-colors flex items-center justify-center gap-1.5 group/btn shadow-sm"
                  >
                    <span className={pillar.number === '03.' || pillar.number === '03' ? 'text-[13px]' : ''}>
                      View {pillar.title} Projects
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-1" />
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
