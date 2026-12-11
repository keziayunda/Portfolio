import React, { useState } from 'react';
import { Menu, X, ArrowUpRight, Sparkles } from 'lucide-react';

interface TopNavProps {
  onContactClick: () => void;
}

export const TopNav: React.FC<TopNavProps> = ({ onContactClick }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollTo = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-50 px-3 sm:px-6 py-2.5 bg-[#E892A2]/80 backdrop-blur-md">
      <div className="max-w-6xl mx-auto">
        <nav
          className="flex items-center justify-between px-4 sm:px-6 py-3 bg-[#FFF3C7] rounded-2xl border-2 border-[#2D2424]/10 mac-window-shadow text-[#2D2424]"
          aria-label="Mac Window Header"
        >
          {/* Zone 1: Mac window dots + Brand Wordmark */}
          <div className="flex items-center gap-3.5">
            {/* 3 colored window control dots */}
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="w-3 h-3 rounded-full bg-[#FF5F56] border border-[#E0443E]/60 inline-block shadow-inner hover:opacity-80 transition-opacity" />
              <span className="w-3 h-3 rounded-full bg-[#FFBD2E] border border-[#DEA123]/60 inline-block shadow-inner hover:opacity-80 transition-opacity" />
              <span className="w-3 h-3 rounded-full bg-[#27C93F] border border-[#1AAB29]/60 inline-block shadow-inner hover:opacity-80 transition-opacity" />
            </div>

            <div className="h-4 w-px bg-[#2D2424]/15 hidden sm:block" />

            {/* Brand Title */}
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="font-display font-bold text-base sm:text-lg tracking-tight text-[#2D2424] hover:opacity-80 transition-opacity flex items-center gap-1.5"
            >
              <span>Kezia Yunda</span>
              <span className="text-[#E892A2] font-editorial italic text-sm font-normal hidden md:inline">
                / portfolio
              </span>
            </a>
          </div>

          {/* Zone 2: Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#2D2424]/85">
            <button
              onClick={() => scrollTo('about')}
              className="hover:text-[#2D2424] hover:underline underline-offset-4 decoration-2 decoration-[#E892A2] transition-colors whitespace-nowrap"
            >
              About
            </button>
            <button
              onClick={() => scrollTo('pillars')}
              className="hover:text-[#2D2424] hover:underline underline-offset-4 decoration-2 decoration-[#E892A2] transition-colors whitespace-nowrap"
            >
              Pillars
            </button>
            <button
              onClick={() => scrollTo('works')}
              className="hover:text-[#2D2424] hover:underline underline-offset-4 decoration-2 decoration-[#E892A2] transition-colors whitespace-nowrap"
            >
              Works
            </button>
            <button
              onClick={() => scrollTo('systems')}
              className="hover:text-[#2D2424] hover:underline underline-offset-4 decoration-2 decoration-[#E892A2] transition-colors whitespace-nowrap"
            >
              Systems
            </button>
            <button
              onClick={() => scrollTo('tools')}
              className="hover:text-[#2D2424] hover:underline underline-offset-4 decoration-2 decoration-[#E892A2] transition-colors whitespace-nowrap"
            >
              Tools
            </button>
            <button
              onClick={() => scrollTo('contact')}
              className="hover:text-[#2D2424] hover:underline underline-offset-4 decoration-2 decoration-[#E892A2] transition-colors whitespace-nowrap"
            >
              Contact
            </button>
          </div>

          {/* Zone 3: Primary Action & Mobile Menu Toggle */}
          <div className="flex items-center gap-2">
            <button
              onClick={onContactClick}
              className="px-4 py-1.5 sm:px-5 sm:py-2 text-xs sm:text-sm font-semibold text-[#2D2424] bg-[#FFFFFF] rounded-full border border-[#2D2424]/15 hover:bg-[#FDE047] hover:border-[#2D2424]/30 transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0 flex items-center gap-1.5 shadow-sm group whitespace-nowrap"
            >
              <span>Say Hello</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-1.5 text-[#2D2424] hover:bg-[#FFFFFF]/60 rounded-lg transition-colors"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </nav>

        {/* Mobile dropdown menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-2 p-4 bg-[#FFF3C7] rounded-2xl border-2 border-[#2D2424]/10 mac-window-shadow animate-in fade-in slide-in-from-top-2 duration-150">
            <div className="flex flex-col gap-3 text-sm font-medium text-[#2D2424]">
              <button
                onClick={() => scrollTo('about')}
                className="text-left py-1.5 px-2 rounded-lg hover:bg-[#FFFFFF] transition-colors"
              >
                About Me
              </button>
              <button
                onClick={() => scrollTo('pillars')}
                className="text-left py-1.5 px-2 rounded-lg hover:bg-[#FFFFFF] transition-colors"
              >
                Core Pillars
              </button>
              <button
                onClick={() => scrollTo('works')}
                className="text-left py-1.5 px-2 rounded-lg hover:bg-[#FFFFFF] transition-colors"
              >
                Selected Works
              </button>
              <button
                onClick={() => scrollTo('systems')}
                className="text-left py-1.5 px-2 rounded-lg hover:bg-[#FFFFFF] transition-colors"
              >
                Systems & Operations
              </button>
              <button
                onClick={() => scrollTo('tools')}
                className="text-left py-1.5 px-2 rounded-lg hover:bg-[#FFFFFF] transition-colors"
              >
                Daily Tools
              </button>
              <button
                onClick={() => scrollTo('contact')}
                className="text-left py-1.5 px-2 rounded-lg hover:bg-[#FFFFFF] transition-colors"
              >
                Contact & Inquiries
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
