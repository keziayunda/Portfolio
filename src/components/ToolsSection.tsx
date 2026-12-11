import React, { useState } from 'react';
import { motion } from 'motion/react';
import { TOOLS } from '../data/portfolioData';
import {
  Palette,
  Video,
  FolderKanban,
  LayoutDashboard,
  FileSpreadsheet,
  Workflow,
  BarChart3,
  Sparkles,
} from 'lucide-react';
import { ToolItem } from '../types';

export const ToolsSection: React.FC = () => {
  const [activeTool, setActiveTool] = useState<ToolItem | null>(null);

  const renderIcon = (name: string) => {
    switch (name) {
      case 'Palette':
        return <Palette className="w-6 h-6 text-[#E892A2]" />;
      case 'Video':
        return <Video className="w-6 h-6 text-[#E892A2]" />;
      case 'FolderKanban':
        return <FolderKanban className="w-6 h-6 text-[#E892A2]" />;
      case 'LayoutDashboard':
        return <LayoutDashboard className="w-6 h-6 text-[#E892A2]" />;
      case 'FileSpreadsheet':
        return <FileSpreadsheet className="w-6 h-6 text-[#E892A2]" />;
      case 'Workflow':
        return <Workflow className="w-6 h-6 text-[#E892A2]" />;
      case 'BarChart3':
        return <BarChart3 className="w-6 h-6 text-[#E892A2]" />;
      case 'Sparkles':
        return <Sparkles className="w-6 h-6 text-[#E892A2]" />;
      default:
        return <Sparkles className="w-6 h-6 text-[#E892A2]" />;
    }
  };

  return (
    <section id="tools" className="py-12 sm:py-20 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <span className="font-editorial italic text-xl text-[#FFF3C7] font-semibold">
            Tech &amp; Stack
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#FFFFFF] mt-1 mb-3">
            Tools I Rely On Every Day
          </h2>
          <p className="text-base sm:text-lg text-[#FFFFFF]/85 font-normal">
            Reliable technology supporting every step of the creative and operational process.
          </p>
        </div>

        {/* Round Cream Bubble Badges Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6"
        >
          {TOOLS.map((tool, index) => {
            const isHovered = activeTool?.name === tool.name;

            return (
              <div
                key={tool.name}
                onMouseEnter={() => setActiveTool(tool)}
                onMouseLeave={() => setActiveTool(null)}
                className="bg-[#FFF3C7] rounded-3xl p-6 sm:p-7 md:p-8 border-2 border-[#2D2424]/10 butter-card-shadow flex flex-col items-center justify-start text-center hover:-translate-y-1.5 transition-all duration-300 group cursor-pointer relative min-h-[240px] sm:min-h-[270px]"
              >
                {/* Round Bubble Icon Badge */}
                <div className="w-16 h-16 sm:w-20 sm:h-20 shrink-0 rounded-full bg-[#FFFFFF] border-2 border-[#2D2424]/10 flex items-center justify-center shadow-inner group-hover:scale-110 group-hover:border-[#E892A2] transition-transform duration-300 mb-3.5">
                  {renderIcon(tool.iconName)}
                </div>

                {/* Tool Name */}
                <h3 className="font-display text-base sm:text-lg font-bold text-[#2D2424] leading-snug mb-1.5 break-words">
                  {tool.name}
                </h3>

                {/* Category Pill */}
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#E892A2] bg-[#FFFFFF] px-2.5 py-0.5 rounded-full border border-[#2D2424]/5 mb-2.5 max-w-full whitespace-normal leading-tight">
                  {tool.category}
                </span>

                {/* Description */}
                <p className="text-xs text-[#2D2424]/75 leading-relaxed">
                  {tool.description}
                </p>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};
