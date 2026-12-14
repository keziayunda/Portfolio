import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Mail,
  MessageCircle,
  Linkedin,
  ArrowUpRight,
  Copy,
  Check,
  Send,
  Sparkles,
  ArrowUp,
} from 'lucide-react';

const APPS_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbzr2zNh3WvrVSOsPEmO-n48Yk0WQSH4laFRj_WVjJRmm_xkrj5cc-Dm0Fya1n-e4iLs9A/exec';

const SERVICE_OPTIONS = [
  'Social Media Strategy & Management',
  'Graphic Design & Short-Form Video Editing',
  'Web Design',
  'Virtual Assistance',
  'CRM Setup & Support',
  'Multiple Services / Not Sure Yet',
] as const;

export const ContactSection: React.FC = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [selectedService, setSelectedService] = useState('');

  const handleCopyEmail = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard.writeText('keziayunda17@gmail.com');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const contactCards = [
    {
      title: 'Email',
      value: 'keziayunda17@gmail.com',
      href: 'mailto:keziayunda17@gmail.com',
      icon: <Mail className="w-5 h-5 text-[#E892A2]" />,
      actionLabel: 'Send Email',
      canCopy: true,
      color: 'bg-[#FFF3C7]',
    },
    {
      title: 'WhatsApp',
      value: '+62 895 1378 2885',
      href: 'https://wa.me/6289513782885',
      icon: <MessageCircle className="w-5 h-5 text-[#25D366]" />,
      actionLabel: 'Chat on WA',
      color: 'bg-[#FFFFFF]',
    },
    {
      title: 'LinkedIn',
      value: 'kezia-yunda',
      href: 'https://linkedin.com/in/kezia-yunda',
      icon: <Linkedin className="w-5 h-5 text-[#0A66C2]" />,
      actionLabel: 'Connect',
      color: 'bg-[#FFF3C7]',
    },
  ];

  return (
    <footer id="contact" className="pt-12 pb-16 sm:pt-20 sm:pb-24 px-4 sm:px-6 relative">
      <div className="max-w-6xl mx-auto">
        {/* Main Contact Container Card - Restored longer, fuller height */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="bg-[#FFF3C7] rounded-3xl p-8 sm:p-12 md:p-16 lg:p-20 border-2 border-[#2D2424]/10 butter-card-shadow text-[#2D2424] mb-8 sm:mb-12 relative overflow-hidden min-h-[640px]"
        >
          {/* Subtle star decorative watermark */}
          <div className="absolute -top-10 -right-10 text-[#FDE047] opacity-20 pointer-events-none">
            <svg width="220" height="220" viewBox="0 0 24 24" fill="currentColor">
              <polygon points="12,1 15,8 23,12 15,16 12,23 9,16 1,12 9,8" />
            </svg>
          </div>

          <div className="max-w-3xl mx-auto text-center mb-10 sm:mb-12">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#FFFFFF] text-xs font-semibold text-[#E892A2] mb-3 border border-[#2D2424]/10">
              <Sparkles className="w-3.5 h-3.5 text-[#F8C858]" />
              <span>Open for New Projects &amp; Roles</span>
            </div>

            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#2D2424] mb-4 leading-tight">
              Let’s create something thoughtful together.
            </h2>

            <p className="font-body text-base sm:text-lg text-[#2D2424]/80 leading-relaxed font-normal">
              Whether you need a dedicated hand for your social media presence, a visual refresh,
              or a dependable system to take the administrative weight off your shoulders, my inbox is always open!
            </p>
          </div>

          {/* Row of Pastel Sticker Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
            {contactCards.map((card) => (
              <div
                key={card.title}
                className={`${card.color} p-5 rounded-2xl border-2 border-[#2D2424]/10 shadow-sm hover:shadow-lg transition-all duration-200 transform hover:-translate-y-1 group flex flex-col justify-between`}
              >
                <a
                  href={card.href}
                  target={card.href.startsWith('mailto') ? '_self' : '_blank'}
                  rel="noopener noreferrer"
                  className="block"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-10 h-10 rounded-full bg-[#FFFFFF] border border-[#2D2424]/10 flex items-center justify-center shadow-inner">
                      {card.icon}
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[#2D2424]/50 group-hover:text-[#2D2424] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                  <div className="text-xs font-bold uppercase tracking-wider text-[#2D2424]/60 mb-0.5">
                    {card.title}
                  </div>
                  <div className="font-semibold text-sm text-[#2D2424] truncate">
                    {card.value}
                  </div>
                </a>

                <div className="mt-4 pt-3 border-t border-[#2D2424]/10 flex items-center justify-between text-xs font-semibold text-[#2D2424]/80">
                  <a
                    href={card.href}
                    target={card.href.startsWith('mailto') ? '_self' : '_blank'}
                    rel="noopener noreferrer"
                    className="hover:text-[#2D2424] transition-colors"
                  >
                    {card.actionLabel}
                  </a>
                  {card.canCopy && (
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      title="Copy email to clipboard"
                      aria-label="Copy email to clipboard"
                      className="p-1 hover:bg-[#FFFFFF] rounded text-[#2D2424]/70 hover:text-[#2D2424] transition-colors cursor-pointer"
                    >
                      {copiedEmail ? (
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Quick Message / Project Inquiry Box */}
          <div className="bg-[#FFFFFF] p-6 sm:p-8 rounded-2xl border-2 border-[#2D2424]/10 max-w-2xl mx-auto shadow-sm">
            <form action={APPS_SCRIPT_URL} method="POST" className="space-y-4">
              <div className="flex items-center justify-between border-b border-[#2D2424]/10 pb-3">
                <h3 className="font-display text-lg font-bold text-[#2D2424] flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#F8C858]" />
                  Quick Project Inquiry
                </h3>
                <span className="text-xs text-[#2D2424]/60 font-mono">
                  Direct to Kezia
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="inquiry-name"
                    className="block text-xs font-bold text-[#2D2424]/70 mb-1"
                  >
                    Your Name
                  </label>
                  <input
                    id="inquiry-name"
                    name="name"
                    type="text"
                    required
                    placeholder="e.g. Jane Doe"
                    className="w-full px-3.5 py-2 text-sm bg-[#FFF9E6] rounded-xl border border-[#2D2424]/15 focus:outline-none focus:ring-2 focus:ring-[#E892A2]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="inquiry-email"
                    className="block text-xs font-bold text-[#2D2424]/70 mb-1"
                  >
                    Your Email
                  </label>
                  <input
                    id="inquiry-email"
                    name="email"
                    type="email"
                    required
                    placeholder="e.g. jane@brand.com"
                    className="w-full px-3.5 py-2 text-sm bg-[#FFF9E6] rounded-xl border border-[#2D2424]/15 focus:outline-none focus:ring-2 focus:ring-[#E892A2]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="inquiry-service"
                  className="block text-xs font-bold text-[#2D2424]/70 mb-1"
                >
                  What do you need help with?
                </label>
                <select
                  id="inquiry-service"
                  name="service"
                  required
                  value={selectedService}
                  onChange={(e) => setSelectedService(e.target.value)}
                  className={`w-full px-3.5 py-2 text-sm bg-[#FFF9E6] rounded-xl border border-[#2D2424]/15 focus:outline-none focus:ring-2 focus:ring-[#E892A2] ${
                    selectedService === '' ? 'text-[#2D2424]/55' : 'text-[#2D2424]'
                  }`}
                >
                  <option value="" disabled>
                    Select a service
                  </option>
                  {SERVICE_OPTIONS.map((option) => (
                    <option key={option} value={option} className="text-[#2D2424]">
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="inquiry-message"
                  className="block text-xs font-bold text-[#2D2424]/70 mb-1"
                >
                  Tell Me About Your Goals
                </label>
                <textarea
                  id="inquiry-message"
                  name="message"
                  rows={3}
                  required
                  placeholder="Share what you're working on, timeline, or links to your brand..."
                  className="w-full px-3.5 py-2 text-sm bg-[#FFF9E6] rounded-xl border border-[#2D2424]/15 focus:outline-none focus:ring-2 focus:ring-[#E892A2]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-[#E892A2] hover:bg-[#db7a8d] text-[#FFFFFF] font-bold text-sm rounded-xl transition-all duration-200 shadow-md flex items-center justify-center gap-2 cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Send Inquiry</span>
              </button>

              <p className="!mt-2.5 text-center text-xs text-[#2D2424]/65 leading-relaxed">
                If you don’t receive a confirmation email, please check your spam folder. Thank you!
              </p>
            </form>
          </div>
        </motion.div>

        {/* Footer Bottom Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 py-6 border-t border-[#FFFFFF]/25 text-[#FFFFFF] text-xs sm:text-sm">
          <div className="flex items-center gap-2">
            <span>© 2026 Kezia Yunda.</span>
            <span className="hidden sm:inline">·</span>
            <span className="text-[#FFF3C7]">Built with care, strategy, and dependable systems.</span>
          </div>

          <button
            onClick={scrollToTop}
            className="px-4 py-1.5 bg-[#FFF3C7] text-[#2D2424] font-semibold rounded-full border border-[#2D2424]/10 hover:bg-[#FFFFFF] transition-all flex items-center gap-1.5 shadow-sm"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
