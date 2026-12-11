import React from 'react';
import { motion } from 'motion/react';
import { MapPin, Sparkles, CheckCircle2, FlaskConical, PenTool, LayoutGrid } from 'lucide-react';
import keziaPortraitImg from '../assets/images/regenerated_image_1793951801638.png';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-12 sm:py-20 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="bg-[#FFF3C7] rounded-3xl p-8 sm:p-12 md:p-16 lg:p-20 border-2 border-[#2D2424]/10 butter-card-shadow text-[#2D2424] relative overflow-hidden min-h-[640px] flex flex-col justify-center"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Column: Candid portrait with badges */}
            <div className="lg:col-span-5 flex flex-col items-center">
              <div className="relative w-full max-w-sm pt-4">
                {/* Translucent washi tape overlay over top-center edge */}
                <div className="absolute top-4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40%] z-20 pointer-events-none drop-shadow-sm select-none">
                  <img
                    src="./assets/aistudio/Blush_pink_torn_washi_tape_strip_4ea48537.png"
                    alt="Pink washi tape"
                    className="w-full h-auto object-contain"
                    style={{ opacity: 0.65 }}
                  />
                </div>

                {/* Photo frame */}
                <div className="relative rounded-2xl border-2 border-[#2D2424]/15 shadow-xl bg-[#FFFFFF] p-2">
                  <div className="aspect-[4/5] rounded-xl overflow-hidden bg-[#E892A2]/20 relative">
                    <img
                      src={keziaPortraitImg}
                      alt="Kezia Yunda working in Surakarta, Indonesia"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center"
                      onError={(e) => {
                        (e.target as HTMLElement).style.display = 'none';
                      }}
                    />
                    {/* Location Badge */}
                    <div className="absolute bottom-3 left-3 bg-[#FFFFFF]/90 backdrop-blur-sm text-[#2D2424] px-3 py-1.5 rounded-full text-xs font-semibold shadow-md flex items-center gap-1.5 border border-[#2D2424]/10">
                      <MapPin className="w-3.5 h-3.5 text-[#E892A2]" />
                      <span>Surakarta, Indonesia</span>
                    </div>
                  </div>
                </div>

                {/* 3 Pills under photo */}
                <div className="flex flex-wrap justify-center gap-2 mt-4">
                  <span className="bg-[#FFFFFF] text-[#2D2424] px-3.5 py-1.5 rounded-full text-xs font-semibold border border-[#2D2424]/10 shadow-sm flex items-center gap-1.5">
                    <FlaskConical className="w-3.5 h-3.5 text-[#E892A2]" />
                    Digital Marketing
                  </span>
                  <span className="bg-[#FFFFFF] text-[#2D2424] px-3.5 py-1.5 rounded-full text-xs font-semibold border border-[#2D2424]/10 shadow-sm flex items-center gap-1.5">
                    <LayoutGrid className="w-3.5 h-3.5 text-[#E892A2]" />
                    Systems Thinker
                  </span>
                  <span className="bg-[#FFFFFF] text-[#2D2424] px-3.5 py-1.5 rounded-full text-xs font-semibold border border-[#2D2424]/10 shadow-sm flex items-center gap-1.5">
                    <PenTool className="w-3.5 h-3.5 text-[#E892A2]" />
                    Virtual Assistant
                  </span>
                </div>
              </div>
            </div>

            {/* Right Column: Grounded narrative */}
            <div className="lg:col-span-7">
              {/* Sub-label */}
              <div className="flex items-center gap-2 mb-2">
                <span className="font-editorial italic text-lg sm:text-xl text-[#E892A2] font-semibold">
                  Creative by nature, analytical by background.
                </span>
                <span className="h-px w-10 bg-[#E892A2]/40" />
              </div>

              {/* Headline */}
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#2D2424] mb-6 leading-tight">
                A little beyond the job description.
              </h2>

              {/* Narrative body copy */}
              <div className="space-y-4 sm:space-y-5 text-base sm:text-lg text-[#2D2424]/85 leading-relaxed">
                <p>
                  I'm Kezia, a <strong className="font-bold text-[#2D2424]">Digital Marketing &amp; Virtual Assistant</strong> with a background in Food Science and Technology.
                </p>
                <p>
                  My professional journey hasn't followed just one direction. What started in Food Science gradually opened up opportunities in digital marketing, content creation, and working alongside different businesses and teams.
                </p>
                <p>
                  Today, I work across content, social media, website development, and business support. I enjoy the mix of creative and practical work, whether it's developing an idea, managing the details, or helping things move forward.
                </p>
                <p>
                  I bring a curious mindset, an eye for detail, and a willingness to take on something new.
                </p>
              </div>

              {/* Experience Mini-Timeline */}
              <div className="mt-10 pt-8 border-t border-[#2D2424]/15">
                <h3 className="text-xs uppercase tracking-wider text-[#2D2424]/70 font-bold mb-3.5">
                  Recent Journey &amp; Roles
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                  <div className="bg-[#FFFFFF] p-4 rounded-2xl border border-[#2D2424]/10 shadow-sm">
                    <span className="text-[11px] font-bold text-[#E892A2] uppercase tracking-wide">
                      2026
                    </span>
                    <h4 className="font-bold text-sm text-[#2D2424] mt-0.5">Studio Merisse</h4>
                    <p className="text-xs text-[#2D2424]/70 mt-1">
                      Content Marketing Assistant
                    </p>
                  </div>

                  <div className="bg-[#FFFFFF] p-4 rounded-2xl border border-[#2D2424]/10 shadow-sm">
                    <span className="text-[11px] font-bold text-[#E892A2] uppercase tracking-wide">
                      2025
                    </span>
                    <h4 className="font-bold text-sm text-[#2D2424] mt-0.5">SutiSehati</h4>
                    <p className="text-xs text-[#2D2424]/70 mt-1">
                      Co-Founder &amp; Chief of Marketing
                    </p>
                  </div>

                  <div className="bg-[#FFFFFF] p-4 rounded-2xl border border-[#2D2424]/10 shadow-sm">
                    <span className="text-[11px] font-bold text-[#E892A2] uppercase tracking-wide">
                      2023 · Present
                    </span>
                    <h4 className="font-bold text-sm text-[#2D2424] mt-0.5">Freelance</h4>
                    <p className="text-xs text-[#2D2424]/70 mt-1">
                      Web Designer
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
