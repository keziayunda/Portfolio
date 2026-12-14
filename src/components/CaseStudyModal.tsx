import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  ExternalLink,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  MapPin,
  Calendar,
  Layers,
  Bot,
  Video,
  BookOpen,
  MessageSquare,
  ArrowUpRight,
  BarChart3,
  Repeat,
  Users,
  Palette,
  FileCode,
  Compass,
  Check,
  Briefcase,
  ChevronLeft,
  ChevronRight,
  Image,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { PortfolioCategory, ProjectItem } from '../types';
import {
  STUDIO_MERISSE_MEDIA,
  SUTISEHATI_MEDIA,
  REDLEIF_MEDIA,
  DELTAPHYSIO_MEDIA,
  GRAND_MADANI_MEDIA,
  AHMAD_FOOD_MEDIA,
  HEALTHCARE_UNS_MEDIA,
  CALLED_CAREER_MEDIA,
  BLOG_ARTICLES_TABS,
  EMAIL_NEWSLETTERS_MEDIA,
  SOCIAL_MEDIA_COPY_MEDIA,
  PRODUCT_MARKETPLACE_MEDIA,
  SEO_WORK_MEDIA,
  BRAND_GUIDELINES_MEDIA,
  SHORT_FORM_VIDEO_MEDIA,
  VIDEO_SCRIPT_RESULT_MEDIA,
  AI_COMMERCIAL_VIDEO_MEDIA,
  AI_CHARACTER_VIDEO_MEDIA,
  VA_CLIENT_REPORTING_WORKFLOWS,
} from '../data/portfolioData';
import { ShortFormVideoShowcase } from './ShortFormVideoShowcase';
import { VideoScriptResultShowcase } from './VideoScriptResultShowcase';
import { AiCommercialShowcase } from './AiCommercialShowcase';
import { AiCharacterShowcase } from './AiCharacterShowcase';
import { getSectionHref, isModifiedLinkClick } from '../utils/navigation';

interface CaseStudyModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onContactClick: () => void;
  onNavigateToProject?: (projectId: string, category?: PortfolioCategory) => void;
}

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({
  project,
  onClose,
  onContactClick,
  onNavigateToProject,
}) => {
  // Studio Merisse 5-tabs state
  const [activeStudioTab, setActiveStudioTab] = useState<
    'strategy' | 'calendar' | 'carousels' | 'repurposing' | 'community'
  >('strategy');
  const [activeSutiTab, setActiveSutiTab] = useState<'designs' | 'analytics'>('designs');
  const [activeRedLeifTab, setActiveRedLeifTab] = useState<
    'static' | 'carousels' | 'calendar' | 'strategy' | 'white-papers'
  >('static');
  const [activeRedLeifCarousel, setActiveRedLeifCarousel] = useState<number>(0);
  const [activeDeltaCarousel, setActiveDeltaCarousel] = useState<number>(0);
  const [activeGrandMadaniTab, setActiveGrandMadaniTab] = useState<'feeds' | 'story'>('feeds');
  const [activeHealthcareTab, setActiveHealthcareTab] = useState<'feeds' | 'pamflet'>('feeds');
  const [activeBlogTab, setActiveBlogTab] = useState<'the-called-career' | 'studio-merisse'>('the-called-career');
  const [activeEmailTab, setActiveEmailTab] = useState<
    'kbo' | 'the-called-career' | 'delta-physio' | 'email-structure'
  >('kbo');
  const [activeSocialCopyTab, setActiveSocialCopyTab] = useState<
    'studio-merisse' | 'sutisehati' | 'redleif' | 'the-called-career'
  >('studio-merisse');
  const [activeProductVisual, setActiveProductVisual] = useState<number>(0);
  const [activeBrandGuidelinesTab, setActiveBrandGuidelinesTab] = useState<
    'studio-merisse' | 'ahmad-food'
  >('studio-merisse');
  const [enlargedImage, setEnlargedImage] = useState<{ url: string; alt: string } | null>(null);
  const [isImageZoomed, setIsImageZoomed] = useState<boolean>(false);
  const scrollContainerRef = React.useRef<HTMLDivElement>(null);
  const productTouchStartX = React.useRef<number | null>(null);

  // Reset modal tab and scroll position whenever project changes
  useEffect(() => {
    setActiveStudioTab('strategy');
    setActiveSutiTab('designs');
    setActiveRedLeifTab('static');
    setActiveRedLeifCarousel(0);
    setActiveDeltaCarousel(0);
    setActiveGrandMadaniTab('feeds');
    setActiveHealthcareTab('feeds');
    setActiveBlogTab('the-called-career');
    setActiveEmailTab('kbo');
    setActiveSocialCopyTab('studio-merisse');
    setActiveProductVisual(0);
    setActiveBrandGuidelinesTab('studio-merisse');
    setEnlargedImage(null);
    setIsImageZoomed(false);
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [project?.id]);

  useEffect(() => {
    setIsImageZoomed(false);
  }, [enlargedImage]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (enlargedImage) {
          setEnlargedImage(null);
        } else {
          onClose();
        }
      }
    };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose, enlargedImage]);

  if (!project) return null;

  const isStudioMerisse = project.id === 'studio-merisse';
  const isMerriespace = project.id === 'merriespace';
  const isSutiSehati = project.id === 'sutisehati-social';
  const isRedLeif = project.id === 'redleif';
  const isDeltaPhysio = project.id === 'delta-physio';
  const isGrandMadani = project.id === 'grand-madani';
  const isAhmadFood = project.id === 'ahmad-food';
  const isHealthcareUns = project.id === 'healthcare-uns';
  const isCalledCareer = project.id === 'the-called-career';
  const isBlogArticles = project.id === 'blog-articles';
  const isEmailNewsletters = project.id === 'email-newsletters';
  const isSocialMediaCopy = project.id === 'social-media-copy';
  const isProductMarketplaceCopy = project.id === 'product-marketplace-copy';
  const isSeoWork = project.id === 'seo-work';
  const isBrandGuidelines = project.id === 'brand-guidelines';
  const isShortFormVideo = project.id === 'short-form-video';
  const isVideoScriptResult = project.id === 'video-script-result';
  const isAiCommercialVideos = project.id === 'ai-commercial-videos';
  const isAiCharacterProjects = project.id === 'ai-character-projects';
  const isCustomWebApp = project.id === 'custom-webapp';
  const isNotionOs = project.id === 'notion-os';
  const isHubspotCrm = project.id === 'hubspot-crm';
  const isLeadResearch = project.id === 'lead-research';

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#2D2424]/75 backdrop-blur-sm cursor-pointer"
        />

        {/* Modal Window Container (Mac / Retro Desktop Style) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative w-full max-w-4xl bg-[#FFF3C7] rounded-3xl border-2 border-[#2D2424]/20 shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col z-10 text-[#2D2424]"
        >
          {/* Top Mac Window Bar */}
          <div className="px-5 py-3.5 bg-[#FFF9E6] border-b border-[#2D2424]/10 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-[#FF5F56] border border-[#E0443E]/50 inline-block" />
              <span className="w-3 h-3 rounded-full bg-[#FFBD2E] border border-[#DEA123]/50 inline-block" />
              <span className="w-3 h-3 rounded-full bg-[#27C93F] border border-[#1AAB29]/50 inline-block" />
            </div>

            <button
              onClick={onClose}
              className="p-1 rounded-full text-[#2D2424]/70 hover:text-[#2D2424] hover:bg-[#FFFFFF] transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Scrollable Content Body */}
          <div ref={scrollContainerRef} className="p-5 sm:p-8 md:p-10 overflow-y-auto space-y-6 sm:space-y-8">
            {/* Header info */}
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#2D2424]/70 mb-2">
                <span className="font-semibold uppercase tracking-wider text-[#E892A2]">
                  {project.categoryLabel}
                </span>
                <span>·</span>
                <span>{project.year}</span>
                {project.location && (
                  <>
                    <span>·</span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3" /> {project.location}
                    </span>
                  </>
                )}
                {project.role && (
                  <>
                    <span>·</span>
                    <span className="bg-[#FFFFFF] px-2 py-0.5 rounded-full font-bold text-[#2D2424] border border-[#2D2424]/10">
                      Role: {project.role}
                    </span>
                  </>
                )}
              </div>

              <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#2D2424] mb-2">
                {project.title}
              </h2>
              <p className="font-editorial italic text-base sm:text-xl text-[#2D2424]/85 leading-relaxed">
                {isShortFormVideo
                  ? 'Short-form video editing with clear pacing, subtitles, music, and sound effects.'
                  : isCustomWebApp
                    ? 'A custom-built workspace for managing content ideas, planning, recurring tasks, and brand strategy in one place.'
                    : isNotionOs
                      ? 'A Notion workspace that brings content ideas, publishing schedules, brand resources, and goals into one place.'
                      : isLeadResearch
                        ? 'Four workflows for organizing executive priorities, planning a creator’s week, and reporting on scheduled work.'
                        : project.tagline || project.description}
              </p>

              {/* Collaboration Note if present */}
              {project.collaborationNote && (
                <div className="mt-3 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFFFFF] border border-[#2D2424]/10 text-xs font-medium text-[#2D2424]/80">
                  <Users className="w-3.5 h-3.5 text-[#E892A2]" />
                  <span>{project.collaborationNote}</span>
                </div>
              )}

              {/* AI-Generated Disclosure Notice if applicable */}
              {project.isAiGenerated && (
                <div className="mt-3 flex items-center gap-2 p-3 bg-[#2D2424] text-[#FDE047] rounded-xl text-xs font-semibold">
                  <Sparkles className="w-4 h-4 shrink-0" />
                  <span>
                    AI-Generated Project: Concept, script direction, synthetic imagery, and video workflows were synthesized using modern generative pipelines.
                  </span>
                </div>
              )}
            </div>

            {/* Main Showcase Image Preview */}
            {!isShortFormVideo && !isAiCommercialVideos && !isAiCharacterProjects && !isCustomWebApp && (
              <div className="rounded-2xl overflow-hidden border-2 border-[#2D2424]/10 shadow-md bg-[#FFFFFF] p-2 sm:p-3">
                <div className="rounded-xl overflow-hidden bg-[#E892A2]/15 relative">
                  <img
                    src={project.image}
                    alt={project.title}
                    referrerPolicy="no-referrer"
                    className="w-full max-h-[460px] object-cover object-top"
                    onError={(e) => {
                      (e.target as HTMLElement).style.display = 'none';
                    }}
                  />
                </div>
              </div>
            )}

            {/* Key Metrics Strip if available */}
            {project.metrics && project.metrics.length > 0 && (
              isLeadResearch ? (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4">
                  {project.metrics.map((metric, i) => (
                    <div
                      key={i}
                      className="bg-[#FFFFFF] p-5 rounded-2xl border border-[#2D2424]/10 shadow-sm text-center flex flex-col items-center"
                    >
                      <div className="text-3xl sm:text-4xl font-display font-bold text-[#E892A2] leading-none">
                        {metric.value}
                      </div>
                      <div className="font-display text-sm sm:text-base font-bold text-[#2D2424] mt-2.5 leading-snug">
                        {metric.label}
                      </div>
                      {metric.description && (
                        <p className="text-xs text-[#2D2424]/75 leading-relaxed mt-2">
                          {metric.description}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <div className={`grid ${isCustomWebApp || isNotionOs ? 'grid-cols-1 sm:grid-cols-2' : isRedLeif || isDeltaPhysio || isGrandMadani || isAhmadFood || isHealthcareUns || isCalledCareer || isSeoWork ? 'grid-cols-1 sm:grid-cols-3' : 'grid-cols-2 sm:grid-cols-3'} gap-3`}>
                  {project.metrics.map((metric, i) => (
                    <div
                      key={i}
                      className="bg-[#FFFFFF] p-4 rounded-2xl border border-[#2D2424]/10 shadow-sm text-center"
                    >
                      <div className={`${isCustomWebApp || isNotionOs || isRedLeif || isDeltaPhysio || isGrandMadani || isAhmadFood || isHealthcareUns || isCalledCareer || isSeoWork ? 'text-xl sm:text-2xl' : 'text-2xl sm:text-3xl'} font-display font-bold text-[#E892A2]`}>
                        {metric.value}
                      </div>
                      <div className="text-xs text-[#2D2424]/70 font-medium mt-0.5">
                        {metric.label}
                      </div>
                    </div>
                  ))}
                </div>
              )
            )}

            {/* Feed Design / Gallery Screenshots directly below Top Metrics */}
            {project.galleryImages && project.galleryImages.length > 0 && (
              <div className="bg-[#FFFFFF] rounded-2xl border-2 border-[#2D2424]/10 p-4 sm:p-6 shadow-sm space-y-4">
                {project.galleryImages.map((img, idx) => {
                  const isPortraitPhoneScreenshot =
                    isHubspotCrm && img.url.includes('Portfolio_Kezia_Yunda__11__');
                  return (
                    <div
                      key={idx}
                      className="rounded-2xl overflow-hidden border border-[#2D2424]/10 bg-[#FFF9E6] p-2"
                    >
                      {isNotionOs || isHubspotCrm ? (
                        <button
                          type="button"
                          onClick={() =>
                            setEnlargedImage({
                              url: img.url,
                              alt: img.caption || `${project.title} screenshot ${idx + 1}`,
                            })
                          }
                          aria-label={`Enlarge ${img.caption || `${project.title} screenshot ${idx + 1}`}`}
                          className="w-full block rounded-xl overflow-hidden cursor-zoom-in focus:outline-none focus:ring-2 focus:ring-[#E892A2]"
                        >
                          <img
                            src={img.url}
                            alt={img.caption || `${project.title} screenshot ${idx + 1}`}
                            className={
                              isPortraitPhoneScreenshot
                                ? 'w-full max-w-xs sm:max-w-sm mx-auto h-auto block object-contain rounded-xl'
                                : 'w-full h-auto block object-contain rounded-xl'
                            }
                          />
                        </button>
                      ) : (
                        <img
                          src={img.url}
                          alt={img.caption || `${project.title} feed design ${idx + 1}`}
                          className="w-full h-auto block object-contain rounded-xl"
                        />
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            {/* Merriespace Lead Research & Outreach Tracker after the 5 HubSpot screenshots */}
            {isHubspotCrm && (
              <div className="bg-[#FFFFFF] rounded-2xl border-2 border-[#2D2424]/10 p-5 sm:p-7 shadow-sm space-y-4">
                <div className="border-b border-[#2D2424]/10 pb-3">
                  <h3 className="font-display text-lg font-bold text-[#2D2424]">
                    Merriespace Lead Research &amp; Outreach Tracker
                  </h3>
                  <p className="text-xs sm:text-sm text-[#2D2424]/80 leading-relaxed mt-1.5">
                    Researched potential brand partners and organized them by niche, location, collaboration type, priority, and contact channel in a Notion tracker.
                  </p>
                </div>

                <div className="rounded-2xl overflow-hidden border border-[#2D2424]/10 bg-[#FFF9E6] p-2">
                  <button
                    type="button"
                    onClick={() =>
                      setEnlargedImage({
                        url: './assets/aistudio/Screenshot_2026-12-03_at_14.13.49_6e9fbbeb.png',
                        alt: 'Merriespace Lead Research & Outreach Tracker in Notion',
                      })
                    }
                    aria-label="Enlarge Merriespace Lead Research & Outreach Tracker screenshot"
                    className="w-full block rounded-xl overflow-hidden cursor-zoom-in focus:outline-none focus:ring-2 focus:ring-[#E892A2]"
                  >
                    <img
                      src="./assets/aistudio/Screenshot_2026-12-03_at_14.13.49_6e9fbbeb.png"
                      alt="Merriespace Lead Research & Outreach Tracker in Notion"
                      className="w-full h-auto block object-contain rounded-xl"
                    />
                  </button>
                </div>
              </div>
            )}

            {/* AI-Assisted VA & Client Reporting: Workflow Details stacked showcase */}
            {isLeadResearch && (
              <div className="bg-[#FFFFFF] rounded-2xl border-2 border-[#2D2424]/10 p-5 sm:p-7 shadow-sm space-y-6">
                <div className="border-b border-[#2D2424]/10 pb-3">
                  <h3 className="font-display text-lg sm:text-xl font-bold text-[#2D2424]">
                    Workflow Details
                  </h3>
                </div>

                <div className="space-y-8">
                  {VA_CLIENT_REPORTING_WORKFLOWS.map((workflow, workflowIdx) => (
                    <div
                      key={workflow.id}
                      className={workflowIdx > 0 ? 'pt-6 border-t border-[#2D2424]/10 space-y-4' : 'space-y-4'}
                    >
                      <div className="space-y-1.5">
                        <h4 className="font-display text-base sm:text-lg font-bold text-[#2D2424]">
                          {workflow.title}
                        </h4>
                        <p className="text-xs sm:text-sm text-[#2D2424]/80 leading-relaxed">
                          {workflow.description}
                        </p>
                      </div>

                      {workflow.images.length > 0 && (
                        <div className="space-y-4">
                          {workflow.images.map((img, imgIdx) => (
                            <div
                              key={imgIdx}
                              className="rounded-2xl overflow-hidden border border-[#2D2424]/10 bg-[#FFF9E6] p-2"
                            >
                              <button
                                type="button"
                                onClick={() =>
                                  setEnlargedImage({
                                    url: img.url,
                                    alt: img.alt,
                                  })
                                }
                                aria-label={`Enlarge ${img.alt}`}
                                className="w-full block rounded-xl overflow-hidden cursor-zoom-in focus:outline-none focus:ring-2 focus:ring-[#E892A2]"
                              >
                                <img
                                  src={img.url}
                                  alt={img.alt}
                                  className="w-full h-auto block object-contain rounded-xl bg-[#FFFFFF]"
                                />
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ========================================================= */}
            {/* SPECIAL CASE 1: STUDIO MERISSE 5-INTERNAL-TABS DETAIL VIEW */}
            {/* ========================================================= */}
            {isStudioMerisse && (
              <div className="bg-[#FFFFFF] rounded-2xl border-2 border-[#2D2424]/10 p-5 sm:p-7 shadow-sm">
                <div className="border-b border-[#2D2424]/10 pb-4 mb-5">
                  <div className="text-xs font-mono uppercase text-[#E892A2] font-bold mb-1">
                    Internal Exploration Hub
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#2D2424]">
                    Studio Merisse Brand Operations
                  </h3>
                  <p className="text-xs text-[#2D2424]/70 mt-1">
                    A closer look at the five core modules and systems I designed and executed to build Studio Merisse.
                  </p>
                </div>

                {/* 5 Tab Buttons */}
                <div className="flex flex-wrap gap-2 mb-6 border-b border-[#2D2424]/10 pb-3">
                  {[
                    { id: 'strategy', label: '1. Strategy', icon: Compass },
                    { id: 'calendar', label: '2. Calendar', icon: Calendar },
                    { id: 'carousels', label: '3. Carousels', icon: Layers },
                    { id: 'repurposing', label: '4. Repurposing', icon: Repeat },
                    { id: 'community', label: '5. Community', icon: MessageSquare },
                  ].map((t) => {
                    const Icon = t.icon;
                    const isTabActive = activeStudioTab === t.id;
                    return (
                      <button
                        key={t.id}
                        onClick={() => setActiveStudioTab(t.id as any)}
                        className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                          isTabActive
                            ? 'bg-[#FFF3C7] text-[#2D2424] border-2 border-[#2D2424]/20 shadow-sm'
                            : 'bg-[#FFF9E6] text-[#2D2424]/70 hover:bg-[#FFF3C7]/60'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5 text-[#E892A2]" />
                        <span>{t.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Tab 1: Strategy */}
                {activeStudioTab === 'strategy' && (
                  <div className="space-y-4">
                    <h4 className="font-display text-base font-bold text-[#2D2424]">
                      Audience-First Content Strategy for Faith-Driven Entrepreneurs
                    </h4>
                    <p className="text-xs sm:text-sm text-[#2D2424]/80 leading-relaxed">
                      Studio Merisse is a faith-based marketing studio helping Christian entrepreneurs communicate their mission clearly without feeling pushy. We structured the content strategy around three balanced pillars so trust compounds organically before any sales conversation.
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                      <div className="p-3.5 bg-[#FFF9E6] rounded-xl border border-[#2D2424]/10">
                        <div className="font-bold text-xs text-[#2D2424] mb-1">1. Educational Content</div>
                        <div className="text-[11px] text-[#2D2424]/75">
                          Actionable marketing lessons answering questions faith-driven founders keep asking—building trust through genuine utility.
                        </div>
                      </div>
                      <div className="p-3.5 bg-[#FFF9E6] rounded-xl border border-[#2D2424]/10">
                        <div className="font-bold text-xs text-[#2D2424] mb-1">2. Personal + Story-Driven</div>
                        <div className="text-[11px] text-[#2D2424]/75">
                          Behind-the-scenes studio reflections, scripture-grounded encouragement, and founder values that foster warm connection.
                        </div>
                      </div>
                      <div className="p-3.5 bg-[#FFF9E6] rounded-xl border border-[#2D2424]/10">
                        <div className="font-bold text-xs text-[#2D2424] mb-1">3. Promotional Content</div>
                        <div className="text-[11px] text-[#2D2424]/75">
                          Clear, calm invitations to read full blog guides, book discovery calls, and explore Studio Merisse content packages.
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 rounded-2xl overflow-hidden border border-[#2D2424]/10 bg-[#FFF9E6] p-2">
                      <img
                        src={STUDIO_MERISSE_MEDIA.strategy}
                        alt="Studio Merisse Social Media Strategy Deck"
                        className="w-full h-auto object-contain rounded-xl"
                      />
                    </div>
                  </div>
                )}

                {/* Tab 2: Calendar */}
                {activeStudioTab === 'calendar' && (
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="font-display text-base font-bold text-[#2D2424]">
                        Structured Editorial Cadence &amp; Featured Entry
                      </h4>
                      <span className="text-[11px] font-mono bg-[#FFF9E6] px-2.5 py-1 rounded-md border border-[#2D2424]/10">
                        100% On-Time Publishing
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-[#2D2424]/80 leading-relaxed">
                      Every post moves through a predictable weekly rhythm, pairing 2–3 educational or story-driven pieces for every promotional invite, so the studio maintains steady visibility without last-minute scrambling.
                    </p>

                    <div className="border border-[#2D2424]/10 rounded-xl overflow-hidden text-xs">
                      <div className="bg-[#FFF9E6] p-3 font-mono font-bold border-b border-[#2D2424]/10 grid grid-cols-4 gap-2">
                        <span>Day</span>
                        <span>Content Pillar</span>
                        <span>Format</span>
                        <span>Key Focus</span>
                      </div>
                      <div className="divide-y divide-[#2D2424]/10">
                        <div className="p-3 grid grid-cols-4 gap-2 bg-[#FFFFFF]">
                          <span className="font-bold">Tuesday</span>
                          <span>Educational</span>
                          <span>4:5 Carousel</span>
                          <span>"Why Content Marketing Works (Value over Pitch)"</span>
                        </div>
                        <div className="p-3 grid grid-cols-4 gap-2 bg-[#FFFFFF]">
                          <span className="font-bold">Thursday</span>
                          <span>Framework / Story</span>
                          <span>Carousel &amp; Reel</span>
                          <span>"3 Types of Content Every Faith-Based Brand Needs"</span>
                        </div>
                        <div className="p-3 grid grid-cols-4 gap-2 bg-[#FFFFFF]">
                          <span className="font-bold">Sunday</span>
                          <span>Community &amp; Faith</span>
                          <span>Quote Card / Stories</span>
                          <span>Scripture encouragement &amp; weekly blog digest</span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 rounded-2xl overflow-hidden border border-[#2D2424]/10 bg-[#FFF9E6] p-2">
                      <img
                        src={STUDIO_MERISSE_MEDIA.calendar}
                        alt="Studio Merisse Content Calendar"
                        className="w-full h-auto object-contain rounded-xl"
                      />
                    </div>
                  </div>
                )}

                {/* Tab 3: Carousels */}
                {activeStudioTab === 'carousels' && (
                  <div className="space-y-4">
                    <h4 className="font-display text-base font-bold text-[#2D2424]">
                      Educational &amp; Framework Carousels
                    </h4>
                    <p className="text-xs sm:text-sm text-[#2D2424]/80 leading-relaxed">
                      Designed in Canva with warm sunset gradients and crisp serif/sans hierarchy—structured so readers save, share, and click through to the full Studio Merisse blog.
                    </p>

                    <div className="rounded-2xl overflow-hidden border border-[#2D2424]/10 bg-[#FFF9E6] p-2">
                      <img
                        src={STUDIO_MERISSE_MEDIA.carousels}
                        alt="Studio Merisse Educational & Framework Carousels"
                        className="w-full h-auto object-contain rounded-xl"
                      />
                    </div>
                  </div>
                )}

                {/* Tab 4: Repurposing */}
                {activeStudioTab === 'repurposing' && (
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="font-display text-base font-bold text-[#2D2424]">
                        1:10 Content Repurposing Multiplier
                      </h4>
                      <span className="text-[11px] font-mono bg-[#FFF3C7] text-[#E892A2] font-bold px-2.5 py-1 rounded-md border border-[#2D2424]/10">
                        1:10 Repurposing Ratio (1 podcast/article into 10 social assets)
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-[#2D2424]/80 leading-relaxed">
                      One podcast episode or pillar blog becomes an entire multi-channel content bank—preventing creator burnout while keeping messaging unified.
                    </p>

                    {project.repurposingFlow && (
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        <div className="p-3.5 bg-[#FFF9E6] rounded-xl border border-[#2D2424]/10">
                          <span className="text-[10px] font-mono uppercase text-[#E892A2] font-bold block mb-1">
                            Step 1 · Original Source
                          </span>
                          <p className="text-xs text-[#2D2424]/85 leading-relaxed">
                            {project.repurposingFlow.originalSource}
                          </p>
                        </div>
                        <div className="p-3.5 bg-[#FFF9E6] rounded-xl border border-[#2D2424]/10">
                          <span className="text-[10px] font-mono uppercase text-[#E892A2] font-bold block mb-1">
                            Step 2 · Selected Angle
                          </span>
                          <p className="text-xs text-[#2D2424]/85 leading-relaxed">
                            {project.repurposingFlow.selectedAngle}
                          </p>
                        </div>
                        <div className="p-3.5 bg-[#FFF9E6] rounded-xl border border-[#2D2424]/10">
                          <span className="text-[10px] font-mono uppercase text-[#E892A2] font-bold block mb-1">
                            Step 3 · Matching Asset
                          </span>
                          <p className="text-xs text-[#2D2424]/85 leading-relaxed">
                            {project.repurposingFlow.matchingAsset}
                          </p>
                        </div>
                      </div>
                    )}

                    {/* Visually distinguished Source Article + 10 Output Assets */}
                    <div className="space-y-3">
                      <div className="p-3.5 bg-[#FFF3C7]/70 rounded-xl border-2 border-[#E892A2]/35 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <span className="text-[10px] font-mono uppercase font-bold bg-[#E892A2] text-[#FFFFFF] px-2.5 py-0.5 rounded-full shrink-0">
                            Source
                          </span>
                          <span className="font-bold text-xs sm:text-sm text-[#2D2424]">
                            1 Master Article
                          </span>
                        </div>
                        <span className="text-xs italic text-[#2D2424]/75">
                          SEO &amp; AEO source foundation
                        </span>
                      </div>

                      <div className="text-[10px] font-mono uppercase tracking-wider font-bold text-[#2D2424]/60 px-1">
                        Outputs · 10 Social Assets
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5 text-center text-xs">
                        <div className="p-3 bg-[#FFF9E6] rounded-xl border border-[#2D2424]/10">
                          <span className="font-bold block text-[#2D2424]">2 Slide Carousels</span>
                          <span className="text-[11px] italic text-[#2D2424]/65 mt-0.5 block">
                            Instagram &amp; LinkedIn authority
                          </span>
                        </div>
                        <div className="p-3 bg-[#FFF9E6] rounded-xl border border-[#2D2424]/10">
                          <span className="font-bold block text-[#2D2424]">2 Short-Form Reels</span>
                          <span className="text-[11px] italic text-[#2D2424]/65 mt-0.5 block">
                            High-reach video discovery
                          </span>
                        </div>
                        <div className="p-3 bg-[#FFF9E6] rounded-xl border border-[#2D2424]/10">
                          <span className="font-bold block text-[#2D2424]">3 Story &amp; Thread Prompts</span>
                          <span className="text-[11px] italic text-[#2D2424]/65 mt-0.5 block">
                            Polls, replies &amp; DM engagement
                          </span>
                        </div>
                        <div className="p-3 bg-[#FFF9E6] rounded-xl border border-[#2D2424]/10">
                          <span className="font-bold block text-[#2D2424]">2 Pinterest Pins</span>
                          <span className="text-[11px] italic text-[#2D2424]/65 mt-0.5 block">
                            Evergreen search traffic
                          </span>
                        </div>
                        <div className="p-3 bg-[#FFF9E6] rounded-xl border border-[#2D2424]/10 sm:col-span-2 lg:col-span-1">
                          <span className="font-bold block text-[#2D2424]">1 Email Newsletter</span>
                          <span className="text-[11px] italic text-[#2D2424]/65 mt-0.5 block">
                            Subscriber nurture &amp; conversion
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Interactive Cross-Link to Blog Articles */}
                    {onNavigateToProject && (
                      <div className="mt-4 p-4 bg-[#FFF9E6] rounded-xl border border-[#2D2424]/15 flex flex-col sm:flex-row items-center justify-between gap-3">
                        <div className="text-xs">
                          <span className="font-bold text-[#2D2424] block">Explore the Long-Form Content Pipeline</span>
                          <span className="text-[#2D2424]/70">
                            See how articles are structured for SEO and deep brand authority in the Writing section.
                          </span>
                        </div>
                        <button
                          onClick={() => onNavigateToProject('blog-articles', 'writing')}
                          className="px-4 py-2 bg-[#FFFFFF] hover:bg-[#FFF3C7] text-[#2D2424] font-bold text-xs rounded-full border border-[#2D2424]/20 shadow-sm flex items-center gap-1.5 shrink-0 cursor-pointer"
                        >
                          <span>View Blog Articles</span>
                          <ArrowRight className="w-3.5 h-3.5 text-[#E892A2]" />
                        </button>
                      </div>
                    )}
                  </div>
                )}

                {/* Tab 5: Community */}
                {activeStudioTab === 'community' && (
                  <div className="space-y-5">
                    <div>
                      <h4 className="font-display text-base font-bold text-[#2D2424]">
                        Community &amp; Social Operations
                      </h4>
                      <p className="text-xs sm:text-sm text-[#2D2424]/80 leading-relaxed mt-1">
                        Engagement guidelines and community interaction frameworks designed for organic brand growth.
                      </p>
                    </div>

                    {/* What's Inside */}
                    <div className="space-y-2.5">
                      <h5 className="font-display text-sm font-bold text-[#2D2424]">
                        What’s Inside
                      </h5>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        <div className="p-3.5 bg-[#FFF9E6] rounded-xl border border-[#2D2424]/10 space-y-1">
                          <div className="font-bold text-xs text-[#2D2424]">Engagement Playbooks</div>
                          <p className="text-[11px] text-[#2D2424]/75 leading-relaxed">
                            Clear guidelines, Do&apos;s and Don&apos;ts for community building across Instagram and Threads.
                          </p>
                        </div>
                        <div className="p-3.5 bg-[#FFF9E6] rounded-xl border border-[#2D2424]/10 space-y-1">
                          <div className="font-bold text-xs text-[#2D2424]">Interaction Workflows</div>
                          <p className="text-[11px] text-[#2D2424]/75 leading-relaxed">
                            Systems for tracking meaningful comments, replies, and initial follower relationship building.
                          </p>
                        </div>
                        <div className="p-3.5 bg-[#FFF9E6] rounded-xl border border-[#2D2424]/10 space-y-1">
                          <div className="font-bold text-xs text-[#2D2424]">Execution Checklists</div>
                          <p className="text-[11px] text-[#2D2424]/75 leading-relaxed">
                            Standardized operating procedures for daily social engagement routines.
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Preserved Daily Engagement Responsibilities */}
                    {project.engagementDetails?.activities && (
                      <div className="p-4 bg-[#FFF9E6] rounded-xl border border-[#2D2424]/10 space-y-2 text-xs">
                        <div className="font-bold text-[#2D2424] flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-[#E892A2]" />
                          <span>Daily Engagement Responsibilities</span>
                        </div>
                        <ul className="space-y-1.5 pl-6 text-[#2D2424]/80">
                          {project.engagementDetails.activities.map((act, idx) => (
                            <li key={idx} className="list-disc">
                              {act}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Engagement Playbook: Do / Don't */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div className="p-4 bg-[#FFF9E6] rounded-xl border border-[#2D2424]/10 space-y-2">
                        <div className="font-display font-bold text-xs text-[#2D2424] flex items-center gap-1.5">
                          <span className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center">
                            <Check className="w-3 h-3 stroke-[3]" />
                          </span>
                          <span>Do</span>
                        </div>
                        <ul className="space-y-1.5 text-xs text-[#2D2424]/80 leading-relaxed">
                          <li className="flex items-start gap-2">
                            <span className="mt-1.5 w-1 h-1 rounded-full bg-emerald-600 shrink-0" />
                            <span>Read the post and conversation before replying.</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="mt-1.5 w-1 h-1 rounded-full bg-emerald-600 shrink-0" />
                            <span>Write specific, relevant comments and acknowledge what the person shared.</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="mt-1.5 w-1 h-1 rounded-full bg-emerald-600 shrink-0" />
                            <span>Offer useful input before introducing a service or invitation.</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="mt-1.5 w-1 h-1 rounded-full bg-emerald-600 shrink-0" />
                            <span>Record meaningful exchanges and follow up when relevant.</span>
                          </li>
                        </ul>
                      </div>

                      <div className="p-4 bg-[#FFF9E6] rounded-xl border border-[#2D2424]/10 space-y-2">
                        <div className="font-display font-bold text-xs text-[#2D2424] flex items-center gap-1.5">
                          <span className="w-4 h-4 rounded-full bg-rose-100 text-rose-700 flex items-center justify-center">
                            <X className="w-3 h-3 stroke-[3]" />
                          </span>
                          <span>Don’t</span>
                        </div>
                        <ul className="space-y-1.5 text-xs text-[#2D2424]/80 leading-relaxed">
                          <li className="flex items-start gap-2">
                            <span className="mt-1.5 w-1 h-1 rounded-full bg-[#E892A2] shrink-0" />
                            <span>Copy and paste generic comments across accounts.</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="mt-1.5 w-1 h-1 rounded-full bg-[#E892A2] shrink-0" />
                            <span>Turn every interaction into a sales pitch.</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="mt-1.5 w-1 h-1 rounded-full bg-[#E892A2] shrink-0" />
                            <span>Send repeated unsolicited messages.</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="mt-1.5 w-1 h-1 rounded-full bg-[#E892A2] shrink-0" />
                            <span>Assume a follow-back or an answered conversation without evidence.</span>
                          </li>
                        </ul>
                      </div>
                    </div>

                    {/* Three Community Hub Screenshots (1 large screenshot per row) */}
                    <div className="space-y-4 pt-1">
                      <div className="p-4 bg-[#FFF9E6] rounded-2xl border border-[#2D2424]/10 space-y-3">
                        <div>
                          <h5 className="font-display text-sm font-bold text-[#2D2424]">
                            1. Connections &amp; relationship tracking
                          </h5>
                          <p className="text-xs text-[#2D2424]/80 leading-relaxed mt-1">
                            Organized 58 platform-scoped profiles in a contact table with handles, interaction stages, and available relationship details.
                          </p>
                        </div>
                        <div className="rounded-xl overflow-hidden border border-[#2D2424]/10 bg-[#FFFFFF]">
                          <img
                            src={STUDIO_MERISSE_MEDIA.communityConnections}
                            alt="Connections & relationship tracking"
                            className="w-full h-auto object-contain"
                          />
                        </div>
                      </div>

                      <div className="p-4 bg-[#FFF9E6] rounded-2xl border border-[#2D2424]/10 space-y-3">
                        <div>
                          <h5 className="font-display text-sm font-bold text-[#2D2424]">
                            2. Interaction log &amp; conversation context
                          </h5>
                          <p className="text-xs text-[#2D2424]/80 leading-relaxed mt-1">
                            Documented 69 historical interaction entries, including 42 reported Instagram comment entries and 27 Threads reply events, with inbound and outbound context for the recorded Threads exchanges.
                          </p>
                        </div>
                        <div className="rounded-xl overflow-hidden border border-[#2D2424]/10 bg-[#FFFFFF]">
                          <img
                            src={STUDIO_MERISSE_MEDIA.communityInteractionLog}
                            alt="Interaction log & conversation context"
                            className="w-full h-auto object-contain"
                          />
                        </div>
                      </div>

                      <div className="p-4 bg-[#FFF9E6] rounded-2xl border border-[#2D2424]/10 space-y-3">
                        <div>
                          <h5 className="font-display text-sm font-bold text-[#2D2424]">
                            3. Insights &amp; historical evidence
                          </h5>
                          <p className="text-xs text-[#2D2424]/80 leading-relaxed mt-1">
                            Presented a historical evidence summary including a 157-follower Instagram snapshot, reported comment activity, and documented Threads exchanges.
                          </p>
                        </div>
                        <div className="rounded-xl overflow-hidden border border-[#2D2424]/10 bg-[#FFFFFF]">
                          <img
                            src={STUDIO_MERISSE_MEDIA.communityInsights}
                            alt="Insights & historical evidence"
                            className="w-full h-auto object-contain"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Interactive Cross-Link to Lead Research */}
                    {onNavigateToProject && (
                      <div className="mt-4 p-4 bg-[#FFF9E6] rounded-xl border border-[#2D2424]/15 flex flex-col sm:flex-row items-center justify-between gap-3">
                        <div className="text-xs">
                          <span className="font-bold text-[#2D2424] block">Connected to Systems &amp; Operations</span>
                          <span className="text-[#2D2424]/70">
                            Review the CRM lead research framework tracking potential client outreach and conversion stages.
                          </span>
                        </div>
                        <button
                          onClick={() => onNavigateToProject('lead-research', 'systems')}
                          className="px-4 py-2 bg-[#FFFFFF] hover:bg-[#FFF3C7] text-[#2D2424] font-bold text-xs rounded-full border border-[#2D2424]/20 shadow-sm flex items-center gap-1.5 shrink-0 cursor-pointer"
                        >
                          <span>View Lead Research</span>
                          <ArrowRight className="w-3.5 h-3.5 text-[#E892A2]" />
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* ========================================================= */}
            {/* SPECIAL CASE 2: MERRIESPACE COMMUNITY ENGAGEMENT VIEW     */}
            {/* ========================================================= */}
            {isMerriespace && (
              <div className="bg-[#FFFFFF] rounded-2xl border-2 border-[#2D2424]/10 p-5 sm:p-7 shadow-sm space-y-6">
                <div className="border-b border-[#2D2424]/10 pb-4">
                  <div className="inline-block bg-[#FFF3C7] px-3 py-1 rounded-full text-xs font-bold text-[#E892A2] mb-2 border border-[#2D2424]/10">
                    Community Engagement Showcase
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-[#2D2424]">
                    Merriespace Community &amp; Creator Support
                  </h3>
                  <p className="text-xs sm:text-sm text-[#2D2424]/80 mt-1 font-editorial italic">
                    Supported Merriespace through audience engagement, creator portfolio development, and research into potential café partnerships.
                  </p>
                </div>

                {/* 4-Card Layout */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 bg-[#FFF9E6] rounded-2xl border border-[#2D2424]/10">
                    <h4 className="font-display text-sm font-bold text-[#2D2424] mb-2 flex items-center gap-1.5">
                      <MessageSquare className="w-4 h-4 text-[#E892A2]" />
                      My Contribution
                    </h4>
                    <p className="text-xs text-[#2D2424]/80 leading-relaxed">
                      Actively managed community dialogues, moderated comments, and nurtured authentic interactions across food, lifestyle, and beauty creator collaborations.
                    </p>
                  </div>

                  <div className="p-4 bg-[#FFF9E6] rounded-2xl border border-[#2D2424]/10">
                    <h4 className="font-display text-sm font-bold text-[#2D2424] mb-2 flex items-center gap-1.5">
                      <Users className="w-4 h-4 text-[#E892A2]" />
                      Engagement Examples
                    </h4>
                    <p className="text-xs text-[#2D2424]/80 leading-relaxed">
                      Handled community replies for major campaigns, including viral creator partnerships with @dunkin_uae, café review spotlights, and community question boxes.
                    </p>
                  </div>

                  <div className="p-4 bg-[#FFF9E6] rounded-2xl border border-[#2D2424]/10">
                    <h4 className="font-display text-sm font-bold text-[#2D2424] mb-2 flex items-center gap-1.5">
                      <BarChart3 className="w-4 h-4 text-[#E892A2]" />
                      Activity Tracking
                    </h4>
                    <p className="text-xs text-[#2D2424]/80 leading-relaxed">
                      Monitored daily inbound messages, coordinated collaboration inquiries, and tracked engagement velocity across live campaigns.
                    </p>
                  </div>

                  <div className="p-4 bg-[#FFF9E6] rounded-2xl border border-[#2D2424]/10">
                    <h4 className="font-display text-sm font-bold text-[#2D2424] mb-2 flex items-center gap-1.5">
                      <Briefcase className="w-4 h-4 text-[#E892A2]" />
                      Creator portfolio
                    </h4>
                    <p className="text-xs text-[#2D2424]/80 leading-relaxed">
                      Created a portfolio showcasing Merriespace’s content and brand collaboration work, giving potential partners a place to review the creator’s work.
                    </p>
                  </div>
                </div>

                {/* Real Analytics Asset Gallery */}
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                    <h4 className="font-display text-sm font-bold text-[#2D2424]">
                      Portfolio Analytics &amp; Campaign Proof
                    </h4>
                    <a
                      href="https://jirahmiguelino.my.canva.site/merriespace-portfolio"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3.5 py-1.5 bg-[#FFF3C7] hover:bg-[#FDE047] text-[#2D2424] font-bold text-xs rounded-full border border-[#2D2424]/15 transition-colors inline-flex items-center gap-1.5 shadow-sm cursor-pointer"
                    >
                      <span>View Creator Portfolio</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="rounded-xl overflow-hidden border border-[#2D2424]/10">
                      <img
                        src="./assets/pdf-pages/merrie_p02.png"
                        alt="Merriespace Analytics Overview"
                        className="w-full object-cover"
                      />
                      <div className="p-2 bg-[#FFF9E6] text-[10px] text-center font-mono text-[#2D2424]/70">
                        Campaign Analytics (1.6M views, 35+ brands)
                      </div>
                    </div>
                    <div className="rounded-xl overflow-hidden border border-[#2D2424]/10">
                      <img
                        src="./assets/pdf-pages/merrie_p05.png"
                        alt="Merriespace Content Repertoire"
                        className="w-full object-cover"
                      />
                      <div className="p-2 bg-[#FFF9E6] text-[10px] text-center font-mono text-[#2D2424]/70">
                        Food &amp; Lifestyle Reel Coverage
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ========================================================= */}
            {/* SPECIAL CASE 2B: SUTISEHATI TWO-TAB SHOWCASE              */}
            {/* ========================================================= */}
            {isSutiSehati && (
              <div className="bg-[#FFFFFF] rounded-2xl border-2 border-[#2D2424]/10 p-5 sm:p-7 shadow-sm">
                {/* 2 Tab Buttons */}
                <div className="flex flex-wrap gap-2 mb-6 border-b border-[#2D2424]/10 pb-3">
                  {[
                    { id: 'designs', label: 'Instagram & Shopee Designs', icon: Palette },
                    { id: 'analytics', label: 'Pinterest & Analytics', icon: BarChart3 },
                  ].map((t) => {
                    const Icon = t.icon;
                    const isTabActive = activeSutiTab === t.id;
                    return (
                      <button
                        key={t.id}
                        onClick={() => setActiveSutiTab(t.id as 'designs' | 'analytics')}
                        className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                          isTabActive
                            ? 'bg-[#FFF3C7] text-[#2D2424] border-2 border-[#2D2424]/20 shadow-sm'
                            : 'bg-[#FFF9E6] text-[#2D2424]/70 hover:bg-[#FFF3C7]/60'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5 text-[#E892A2]" />
                        <span>{t.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Tab 1: Instagram & Shopee Designs */}
                {activeSutiTab === 'designs' && (
                  <div className="rounded-2xl overflow-hidden border border-[#2D2424]/10 bg-[#FFF9E6] p-2">
                    <img
                      src={SUTISEHATI_MEDIA.designs}
                      alt="SutiSehati Instagram and design visuals"
                      className="w-full h-auto object-contain rounded-xl"
                    />
                  </div>
                )}

                {/* Tab 2: Pinterest & Analytics */}
                {activeSutiTab === 'analytics' && (
                  <div className="rounded-2xl overflow-hidden border border-[#2D2424]/10 bg-[#FFF9E6] p-2">
                    <img
                      src={SUTISEHATI_MEDIA.pinterestAnalytics}
                      alt="SutiSehati Pinterest Overview analytics"
                      className="w-full h-auto object-contain rounded-xl"
                    />
                  </div>
                )}
              </div>
            )}

            {/* ========================================================= */}
            {/* SPECIAL CASE 2C: REDLEIF TWO-TAB SHOWCASE                 */}
            {/* ========================================================= */}
            {isRedLeif && (
              <div className="bg-[#FFFFFF] rounded-2xl border-2 border-[#2D2424]/10 p-5 sm:p-7 shadow-sm">
                {/* 5 Tab Buttons */}
                <div className="flex flex-wrap gap-2 mb-6 border-b border-[#2D2424]/10 pb-3">
                  {[
                    { id: 'static', label: 'Static Posts', icon: Image },
                    { id: 'carousels', label: 'Carousels', icon: Layers },
                    { id: 'calendar', label: 'Calendar', icon: Calendar },
                    { id: 'strategy', label: 'Strategy', icon: Compass },
                    { id: 'white-papers', label: 'White Papers', icon: BookOpen },
                  ].map((t) => {
                    const Icon = t.icon;
                    const isTabActive = activeRedLeifTab === t.id;
                    return (
                      <button
                        key={t.id}
                        onClick={() =>
                          setActiveRedLeifTab(
                            t.id as 'static' | 'carousels' | 'calendar' | 'strategy' | 'white-papers'
                          )
                        }
                        className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                          isTabActive
                            ? 'bg-[#FFF3C7] text-[#2D2424] border-2 border-[#2D2424]/20 shadow-sm'
                            : 'bg-[#FFF9E6] text-[#2D2424]/70 hover:bg-[#FFF3C7]/60'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5 text-[#E892A2]" />
                        <span>{t.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Tab 1: Static Posts (single-image posts & infographics) */}
                {activeRedLeifTab === 'static' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {REDLEIF_MEDIA.staticPosts.map((post, idx) => (
                      <div
                        key={idx}
                        className="rounded-2xl overflow-hidden border border-[#2D2424]/10 bg-[#FFF9E6] p-2"
                      >
                        <img
                          src={post.url}
                          alt={post.alt}
                          className="w-full h-auto object-contain rounded-xl"
                        />
                      </div>
                    ))}
                  </div>
                )}

                {/* Tab 2: Carousels (per-carousel viewer) */}
                {activeRedLeifTab === 'carousels' && (
                  (() => {
                    const carousels = REDLEIF_MEDIA.carousels;
                    const totalCarousels = carousels.length;
                    const currentCarousel = carousels[activeRedLeifCarousel] ?? carousels[0];
                    const goToCarousel = (nextIdx: number) => {
                      const clamped = (nextIdx + totalCarousels) % totalCarousels;
                      setActiveRedLeifCarousel(clamped);
                    };

                    return (
                      <div className="p-4 sm:p-5 bg-[#FFF9E6] rounded-2xl border border-[#2D2424]/10 space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h4 className="font-display text-sm sm:text-base font-bold text-[#2D2424]">
                            {currentCarousel.title}
                          </h4>
                          <span className="text-[11px] font-mono bg-[#FFFFFF] px-2.5 py-1 rounded-full border border-[#2D2424]/10 text-[#2D2424]/80 font-semibold">
                            Carousel {activeRedLeifCarousel + 1} / {totalCarousels}
                          </span>
                        </div>

                        <div className="w-full rounded-2xl overflow-hidden border border-[#2D2424]/10 bg-[#FFFFFF] p-2">
                          <img
                            src={currentCarousel.url}
                            alt={currentCarousel.title}
                            className="w-full h-auto object-contain rounded-xl"
                          />
                        </div>

                        <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
                          <button
                            type="button"
                            onClick={() => goToCarousel(activeRedLeifCarousel - 1)}
                            aria-label="Previous carousel"
                            className="px-3 py-1.5 rounded-full bg-[#FFFFFF] hover:bg-[#FFF3C7] text-[#2D2424] border border-[#2D2424]/15 text-xs font-bold flex items-center gap-1 shadow-sm transition-colors cursor-pointer"
                          >
                            <ChevronLeft className="w-3.5 h-3.5 text-[#E892A2]" />
                            <span>Prev</span>
                          </button>

                          <div className="flex flex-wrap items-center justify-center gap-1.5">
                            {carousels.map((c, idx) => {
                              const isCurrent = idx === activeRedLeifCarousel;
                              return (
                                <button
                                  key={idx}
                                  type="button"
                                  onClick={() => goToCarousel(idx)}
                                  aria-label={`View carousel ${idx + 1}: ${c.title}`}
                                  className={`w-7 h-7 rounded-full text-xs font-mono font-bold transition-all cursor-pointer ${
                                    isCurrent
                                      ? 'bg-[#E892A2] text-[#FFFFFF] shadow-sm'
                                      : 'bg-[#FFFFFF] text-[#2D2424]/75 border border-[#2D2424]/15 hover:bg-[#FFF3C7]'
                                  }`}
                                >
                                  {idx + 1}
                                </button>
                              );
                            })}
                          </div>

                          <button
                            type="button"
                            onClick={() => goToCarousel(activeRedLeifCarousel + 1)}
                            aria-label="Next carousel"
                            className="px-3 py-1.5 rounded-full bg-[#FFFFFF] hover:bg-[#FFF3C7] text-[#2D2424] border border-[#2D2424]/15 text-xs font-bold flex items-center gap-1 shadow-sm transition-colors cursor-pointer"
                          >
                            <span>Next</span>
                            <ChevronRight className="w-3.5 h-3.5 text-[#E892A2]" />
                          </button>
                        </div>
                      </div>
                    );
                  })()
                )}

                {/* Tab 3: Calendar */}
                {activeRedLeifTab === 'calendar' && (
                  <div className="space-y-4">
                    <p className="text-xs sm:text-sm text-[#2D2424]/80 leading-relaxed">
                      Planned RedLeif’s content in Planable, where the team could review posts, leave comments, and approve content before publishing.
                    </p>
                    <div className="rounded-2xl overflow-hidden border border-[#2D2424]/10 bg-[#FFF9E6] p-2">
                      <img
                        src={REDLEIF_MEDIA.calendar}
                        alt="RedLeif Planable content calendar"
                        className="w-full h-auto object-contain rounded-xl"
                      />
                    </div>
                  </div>
                )}

                {/* Tab 4: Strategy */}
                {activeRedLeifTab === 'strategy' && (
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-display text-base font-bold text-[#2D2424]">
                        Instagram Highlights Architecture &amp; Content Discovery
                      </h4>
                      <p className="text-xs sm:text-sm text-[#2D2424]/80 leading-relaxed mt-1">
                        Designed a structured Instagram Highlights system for RedLeif, transforming Highlights from a passive archive into a navigable gateway for The Trading Post blog and public-sector partnerships.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                      <div className="p-3.5 bg-[#FFF9E6] rounded-xl border border-[#2D2424]/10 space-y-1">
                        <div className="font-bold text-xs text-[#2D2424]">
                          Benchmarking &amp; Content Gateway
                        </div>
                        <p className="text-[11px] text-[#2D2424]/75 leading-relaxed">
                          Studied editorial accounts (BBC, AP News) and tech partners (NetApp, Verkada, Glean) to design story-to-blog entry points with clear &quot;Read Now&quot; CTAs.
                        </p>
                      </div>
                      <div className="p-3.5 bg-[#FFF9E6] rounded-xl border border-[#2D2424]/10 space-y-1">
                        <div className="font-bold text-xs text-[#2D2424]">
                          Category-Based Navigation
                        </div>
                        <p className="text-[11px] text-[#2D2424]/75 leading-relaxed">
                          Structured scannable Highlight categories (AI &amp; Governance, Data &amp; Analytics, Procurement, Security, Workforce) mirroring The Trading Post blog structure.
                        </p>
                      </div>
                      <div className="p-3.5 bg-[#FFF9E6] rounded-xl border border-[#2D2424]/10 space-y-1">
                        <div className="font-bold text-xs text-[#2D2424]">
                          Credibility &amp; Conversion Layer
                        </div>
                        <p className="text-[11px] text-[#2D2424]/75 leading-relaxed">
                          Organized dedicated Highlights for Partners, Events, Podcast, About, and Collaborate to establish immediate authority for public-sector buyers.
                        </p>
                      </div>
                    </div>

                    <div className="rounded-2xl overflow-hidden border border-[#2D2424]/10 bg-[#FFF9E6] p-2">
                      <img
                        src={REDLEIF_MEDIA.strategyHighlights}
                        alt="RedLeif Instagram Highlights Strategy for The Trading Post"
                        className="w-full h-auto object-contain rounded-xl"
                      />
                    </div>
                  </div>
                )}

                {/* Tab 5: White Papers */}
                {activeRedLeifTab === 'white-papers' && (
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-display text-base font-bold text-[#2D2424]">
                        White Papers &amp; Buyer Frameworks
                      </h4>
                      <p className="text-xs sm:text-sm text-[#2D2424]/80 leading-relaxed mt-1">
                        Making big ideas easier to understand, share, and act on, long-form thought leadership and practical procurement guides.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 gap-4">
                      {REDLEIF_MEDIA.whitePapers.map((paper, idx) => (
                        <div
                          key={idx}
                          className="p-4 sm:p-5 bg-[#FFF9E6] rounded-2xl border border-[#2D2424]/10 space-y-3"
                        >
                          <div className="space-y-1.5">
                            <span className="inline-block text-[10px] font-mono uppercase bg-[#FFFFFF] px-2.5 py-0.5 rounded-full text-[#E892A2] font-bold border border-[#2D2424]/10">
                              {paper.tag}
                            </span>
                            <h5 className="font-display text-sm sm:text-base font-bold text-[#2D2424]">
                              {paper.title}
                            </h5>
                            <p className="text-xs text-[#2D2424]/80 leading-relaxed">
                              {paper.description}
                            </p>
                          </div>

                          <div className="rounded-xl overflow-hidden border border-[#2D2424]/10 bg-[#FFFFFF] p-2">
                            <img
                              src={paper.previewUrl}
                              alt={paper.title}
                              className="w-full h-auto object-contain rounded-lg"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* ========================================================= */}
            {/* SPECIAL CASE 2D: DELTAPHYSIONC CAROUSEL VIEWER            */}
            {/* ========================================================= */}
            {isDeltaPhysio && (
              <div className="bg-[#FFFFFF] rounded-2xl border-2 border-[#2D2424]/10 p-5 sm:p-7 shadow-sm">
                {(() => {
                  const carousels = DELTAPHYSIO_MEDIA.carousels;
                  const totalCarousels = carousels.length;
                  const currentCarousel = carousels[activeDeltaCarousel] ?? carousels[0];
                  const goToCarousel = (nextIdx: number) => {
                    const clamped = (nextIdx + totalCarousels) % totalCarousels;
                    setActiveDeltaCarousel(clamped);
                  };

                  return (
                    <div className="p-4 sm:p-5 bg-[#FFF9E6] rounded-2xl border border-[#2D2424]/10 space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h4 className="font-display text-sm sm:text-base font-bold text-[#2D2424]">
                          {currentCarousel.title}
                        </h4>
                        <span className="text-[11px] font-mono bg-[#FFFFFF] px-2.5 py-1 rounded-full border border-[#2D2424]/10 text-[#2D2424]/80 font-semibold">
                          Carousel {activeDeltaCarousel + 1} / {totalCarousels}
                        </span>
                      </div>

                      <div className="w-full rounded-2xl overflow-hidden border border-[#2D2424]/10 bg-[#FFFFFF] p-2">
                        <img
                          src={currentCarousel.url}
                          alt={currentCarousel.title}
                          className="w-full h-auto object-contain rounded-xl"
                        />
                      </div>

                      <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() => goToCarousel(activeDeltaCarousel - 1)}
                          aria-label="Previous carousel"
                          className="px-3 py-1.5 rounded-full bg-[#FFFFFF] hover:bg-[#FFF3C7] text-[#2D2424] border border-[#2D2424]/15 text-xs font-bold flex items-center gap-1 shadow-sm transition-colors cursor-pointer"
                        >
                          <ChevronLeft className="w-3.5 h-3.5 text-[#E892A2]" />
                          <span>Prev</span>
                        </button>

                        <div className="flex flex-wrap items-center justify-center gap-1.5">
                          {carousels.map((c, idx) => {
                            const isCurrent = idx === activeDeltaCarousel;
                            return (
                              <button
                                key={idx}
                                type="button"
                                onClick={() => goToCarousel(idx)}
                                aria-label={`View carousel ${idx + 1}: ${c.title}`}
                                className={`w-7 h-7 rounded-full text-xs font-mono font-bold transition-all cursor-pointer ${
                                  isCurrent
                                    ? 'bg-[#E892A2] text-[#FFFFFF] shadow-sm'
                                    : 'bg-[#FFFFFF] text-[#2D2424]/75 border border-[#2D2424]/15 hover:bg-[#FFF3C7]'
                                }`}
                              >
                                {idx + 1}
                              </button>
                            );
                          })}
                        </div>

                        <button
                          type="button"
                          onClick={() => goToCarousel(activeDeltaCarousel + 1)}
                          aria-label="Next carousel"
                          className="px-3 py-1.5 rounded-full bg-[#FFFFFF] hover:bg-[#FFF3C7] text-[#2D2424] border border-[#2D2424]/15 text-xs font-bold flex items-center gap-1 shadow-sm transition-colors cursor-pointer"
                        >
                          <span>Next</span>
                          <ChevronRight className="w-3.5 h-3.5 text-[#E892A2]" />
                        </button>
                      </div>
                    </div>
                  );
                })()}
              </div>
            )}

            {/* ========================================================= */}
            {/* SPECIAL CASE 2E: GRAND MADANI FEEDS & STORY TABS          */}
            {/* ========================================================= */}
            {isGrandMadani && (
              <div className="bg-[#FFFFFF] rounded-2xl border-2 border-[#2D2424]/10 p-5 sm:p-7 shadow-sm">
                {/* 2 Pill Tab Buttons */}
                <div className="flex flex-wrap gap-2 mb-6 border-b border-[#2D2424]/10 pb-3">
                  {[
                    { id: 'feeds', label: 'Feeds', icon: Layers },
                    { id: 'story', label: 'Story', icon: Image },
                  ].map((t) => {
                    const Icon = t.icon;
                    const isTabActive = activeGrandMadaniTab === t.id;
                    return (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setActiveGrandMadaniTab(t.id as 'feeds' | 'story')}
                        className={`px-4 py-2 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                          isTabActive
                            ? 'bg-[#FFF3C7] text-[#2D2424] border-2 border-[#2D2424]/20 shadow-sm'
                            : 'bg-[#FFF9E6] text-[#2D2424]/70 hover:bg-[#FFF3C7]/60 border border-[#2D2424]/10'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5 text-[#E892A2]" />
                        <span>{t.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Tab 1: Feeds */}
                {activeGrandMadaniTab === 'feeds' && (
                  <div className="max-w-lg mx-auto rounded-2xl overflow-hidden border border-[#2D2424]/10 bg-[#FFF9E6] p-2">
                    <img
                      src={GRAND_MADANI_MEDIA.feedGrid}
                      alt="Grand Madani Residence 9-grid Instagram feed"
                      className="w-full h-auto object-contain rounded-xl"
                    />
                  </div>
                )}

                {/* Tab 2: Story (2-column layout matching RedLeif Static Posts) */}
                {activeGrandMadaniTab === 'story' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {GRAND_MADANI_MEDIA.stories.map((story, idx) => (
                      <div
                        key={idx}
                        className="rounded-2xl overflow-hidden border border-[#2D2424]/10 bg-[#FFF9E6] p-2"
                      >
                        <img
                          src={story.url}
                          alt={story.alt}
                          className="w-full h-auto object-contain rounded-xl"
                        />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* ========================================================= */}
            {/* SPECIAL CASE 2F: AHMAD FOOD 9-GRID FEED SHOWCASE          */}
            {/* ========================================================= */}
            {isAhmadFood && (
              <div className="bg-[#FFFFFF] rounded-2xl border-2 border-[#2D2424]/10 p-5 sm:p-7 shadow-sm">
                <div className="max-w-lg mx-auto rounded-2xl overflow-hidden border border-[#2D2424]/10 bg-[#FFF9E6] p-2">
                  <img
                    src={AHMAD_FOOD_MEDIA.feedGrid}
                    alt="Ahmad Food Lumer Bun 9-grid Instagram feed"
                    className="w-full h-auto object-contain rounded-xl"
                  />
                </div>
              </div>
            )}

            {/* ========================================================= */}
            {/* SPECIAL CASE 2G: HEALTHCARE UNS FEEDS & PAMFLET TABS      */}
            {/* ========================================================= */}
            {isHealthcareUns && (
              <div className="bg-[#FFFFFF] rounded-2xl border-2 border-[#2D2424]/10 p-5 sm:p-7 shadow-sm">
                {/* 2 Pill Tab Buttons */}
                <div className="flex flex-wrap gap-2 mb-6 border-b border-[#2D2424]/10 pb-3">
                  {[
                    { id: 'feeds', label: 'Feeds', icon: Layers },
                    { id: 'pamflet', label: 'Pamflet', icon: Image },
                  ].map((t) => {
                    const Icon = t.icon;
                    const isTabActive = activeHealthcareTab === t.id;
                    return (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setActiveHealthcareTab(t.id as 'feeds' | 'pamflet')}
                        className={`px-4 py-2 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                          isTabActive
                            ? 'bg-[#FFF3C7] text-[#2D2424] border-2 border-[#2D2424]/20 shadow-sm'
                            : 'bg-[#FFF9E6] text-[#2D2424]/70 hover:bg-[#FFF3C7]/60 border border-[#2D2424]/10'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5 text-[#E892A2]" />
                        <span>{t.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Tab 1: Feeds (1. Carousel, 2. After Movie, 3. Coming Soon) */}
                {activeHealthcareTab === 'feeds' && (
                  <div className="space-y-5">
                    {HEALTHCARE_UNS_MEDIA.feeds.map((item, idx) => (
                      <div
                        key={idx}
                        className="p-4 bg-[#FFF9E6] rounded-2xl border border-[#2D2424]/10 space-y-3"
                      >
                        <h4 className="font-display text-sm sm:text-base font-bold text-[#2D2424]">
                          {item.label}
                        </h4>
                        <div className="rounded-xl overflow-hidden border border-[#2D2424]/10 bg-[#FFFFFF] p-2">
                          <img
                            src={item.url}
                            alt={item.alt}
                            className="w-full h-auto object-contain rounded-lg"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Tab 2: Pamflet (single centered image) */}
                {activeHealthcareTab === 'pamflet' && (
                  <div className="max-w-lg mx-auto rounded-2xl overflow-hidden border border-[#2D2424]/10 bg-[#FFF9E6] p-2">
                    <img
                      src={HEALTHCARE_UNS_MEDIA.pamflet.url}
                      alt={HEALTHCARE_UNS_MEDIA.pamflet.alt}
                      className="w-full h-auto object-contain rounded-xl"
                    />
                  </div>
                )}
              </div>
            )}

            {/* ========================================================= */}
            {/* SPECIAL CASE 2H: THE CALLED CAREER INSTAGRAM SHOWCASE     */}
            {/* ========================================================= */}
            {isCalledCareer && (
              <div className="bg-[#FFFFFF] rounded-2xl border-2 border-[#2D2424]/10 p-4 sm:p-6 shadow-sm space-y-4">
                <h3 className="font-display text-lg font-bold text-[#2D2424] flex items-center gap-2 border-b border-[#2D2424]/10 pb-3">
                  <Image className="w-4 h-4 text-[#E892A2]" />
                  <span>Instagram Thumbnails</span>
                </h3>
                <div className="grid grid-cols-2 gap-3 sm:gap-4">
                  {CALLED_CAREER_MEDIA.thumbnails.map((item, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setEnlargedImage(item)}
                      aria-label={`Enlarge ${item.alt}`}
                      className="rounded-2xl overflow-hidden border border-[#2D2424]/10 bg-[#FFF9E6] p-1.5 sm:p-2 cursor-zoom-in hover:border-[#E892A2]/60 transition-colors text-left"
                    >
                      <img
                        src={item.url}
                        alt={item.alt}
                        className="w-full h-auto object-contain rounded-xl"
                      />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* ========================================================= */}
            {/* SPECIAL CASE 3: WRITING & SEO READING SAMPLES             */}
            {/* ========================================================= */}
            {isBlogArticles && (
              <div className="bg-[#FFFFFF] rounded-2xl border-2 border-[#2D2424]/10 p-5 sm:p-7 shadow-sm space-y-4">
                <div className="flex items-start justify-between gap-3 border-b border-[#2D2424]/10 pb-3">
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#2D2424] flex items-center gap-2">
                      <BookOpen className="w-4 h-4 text-[#E892A2]" />
                      Reading Samples &amp; Content Directory
                    </h3>
                    <p className="text-xs text-[#2D2424]/70 mt-0.5">
                      Selected blog articles for The Called Career and Studio Merisse.
                    </p>
                  </div>
                  <span className="shrink-0 text-[11px] font-mono bg-[#FFF3C7] px-2.5 py-1 rounded-full text-[#2D2424] font-bold">
                    {BLOG_ARTICLES_TABS[activeBlogTab].length} Articles
                  </span>
                </div>

                {/* 2 Pill Tab Buttons */}
                <div className="flex flex-wrap gap-2 border-b border-[#2D2424]/10 pb-3">
                  {[
                    { id: 'the-called-career', label: 'The Called Career' },
                    { id: 'studio-merisse', label: 'Studio Merisse' },
                  ].map((t) => {
                    const isTabActive = activeBlogTab === t.id;
                    return (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setActiveBlogTab(t.id as 'the-called-career' | 'studio-merisse')}
                        className={`px-4 py-2 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                          isTabActive
                            ? 'bg-[#FFF3C7] text-[#2D2424] border-2 border-[#2D2424]/20 shadow-sm'
                            : 'bg-[#FFF9E6] text-[#2D2424]/70 hover:bg-[#FFF3C7]/60 border border-[#2D2424]/10'
                        }`}
                      >
                        <span>{t.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* 3 Article Cards */}
                <div className="space-y-3">
                  {BLOG_ARTICLES_TABS[activeBlogTab].map((article, idx) => (
                    <div
                      key={idx}
                      className="p-4 bg-[#FFF9E6] rounded-xl border border-[#2D2424]/10 hover:border-[#E892A2]/40 transition-colors"
                    >
                      <div className="flex items-start justify-between gap-3 mb-1.5">
                        <span className="font-display font-bold text-sm text-[#2D2424] leading-snug min-w-0 flex-1">
                          {article.title}
                        </span>
                        <a
                          href={article.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="shrink-0 text-[10px] font-mono uppercase bg-[#FFFFFF] hover:bg-[#FFF3C7] px-2.5 py-0.5 rounded-full text-[#E892A2] font-semibold border border-[#2D2424]/10 hover:border-[#E892A2]/50 transition-colors inline-flex items-center whitespace-nowrap"
                        >
                          View Blog →
                        </a>
                      </div>
                      <p className="text-xs text-[#2D2424]/80 leading-relaxed">
                        {article.summary}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {isEmailNewsletters && (
              <div className="bg-[#FFFFFF] rounded-2xl border-2 border-[#2D2424]/10 p-5 sm:p-7 shadow-sm space-y-4">
                <div className="border-b border-[#2D2424]/10 pb-3">
                  <h3 className="font-display text-lg font-bold text-[#2D2424] flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-[#E892A2]" />
                    Reading Samples &amp; Content Directory
                  </h3>
                  <p className="text-xs text-[#2D2424]/70 mt-0.5">
                    Selected email newsletters for Kingdom Business Owner (KBO), The Called Career, and Delta Physio
                  </p>
                </div>

                {/* 4 Pill Tab Buttons */}
                <div className="flex flex-wrap gap-2 border-b border-[#2D2424]/10 pb-3">
                  {[
                    { id: 'kbo', label: 'KBO' },
                    { id: 'the-called-career', label: 'The Called Career' },
                    { id: 'delta-physio', label: 'Delta Physio' },
                    { id: 'email-structure', label: 'Email Structure' },
                  ].map((t) => {
                    const isTabActive = activeEmailTab === t.id;
                    return (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() =>
                          setActiveEmailTab(
                            t.id as 'kbo' | 'the-called-career' | 'delta-physio' | 'email-structure',
                          )
                        }
                        className={`px-4 py-2 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                          isTabActive
                            ? 'bg-[#FFF3C7] text-[#2D2424] border-2 border-[#2D2424]/20 shadow-sm'
                            : 'bg-[#FFF9E6] text-[#2D2424]/70 hover:bg-[#FFF3C7]/60 border border-[#2D2424]/10'
                        }`}
                      >
                        <span>{t.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Tab 1: KBO */}
                {activeEmailTab === 'kbo' && (
                  <div className="space-y-4">
                    <div className="p-4 bg-[#FFF9E6] rounded-xl border border-[#2D2424]/10">
                      <p className="text-xs sm:text-sm text-[#2D2424]/85 leading-relaxed">
                        {EMAIL_NEWSLETTERS_MEDIA.kboDescription}
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-3 sm:gap-4">
                      {EMAIL_NEWSLETTERS_MEDIA.kbo.map((item, idx) => (
                        <div
                          key={idx}
                          className="p-3 sm:p-4 bg-[#FFF9E6] rounded-xl border border-[#2D2424]/10 flex flex-col gap-2.5"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-display font-bold text-xs sm:text-sm text-[#2D2424] truncate">
                              {item.label}
                            </span>
                            <a
                              href={item.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="shrink-0 text-[10px] font-mono uppercase bg-[#FFFFFF] hover:bg-[#FFF3C7] px-2.5 py-0.5 rounded-full text-[#E892A2] font-semibold border border-[#2D2424]/10 hover:border-[#E892A2]/50 transition-colors inline-flex items-center whitespace-nowrap"
                            >
                              View ↗
                            </a>
                          </div>
                          <button
                            type="button"
                            onClick={() => setEnlargedImage({ url: item.imageUrl, alt: item.alt })}
                            aria-label={`Enlarge ${item.alt}`}
                            className="rounded-xl overflow-hidden border border-[#2D2424]/10 bg-[#FFFFFF] p-1 cursor-zoom-in hover:border-[#E892A2]/60 transition-colors"
                          >
                            <img
                              src={item.imageUrl}
                              alt={item.alt}
                              className="w-full h-auto object-contain rounded-lg"
                            />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Tab 2: The Called Career */}
                {activeEmailTab === 'the-called-career' && (
                  <div className="p-4 sm:p-5 bg-[#FFF9E6] rounded-xl border border-[#2D2424]/10 space-y-4">
                    <div className="flex items-start justify-between gap-3">
                      <span className="font-display font-bold text-sm text-[#2D2424] leading-snug">
                        The Called Career Newsletter Sample
                      </span>
                      <button
                        type="button"
                        onClick={() => setEnlargedImage(EMAIL_NEWSLETTERS_MEDIA.calledCareer.images[0])}
                        className="shrink-0 text-[10px] font-mono uppercase bg-[#FFFFFF] hover:bg-[#FFF3C7] px-2.5 py-0.5 rounded-full text-[#E892A2] font-semibold border border-[#2D2424]/10 hover:border-[#E892A2]/50 transition-colors inline-flex items-center whitespace-nowrap cursor-pointer"
                      >
                        View Sample ↗
                      </button>
                    </div>

                    <p className="text-xs sm:text-sm text-[#2D2424]/85 leading-relaxed">
                      {EMAIL_NEWSLETTERS_MEDIA.calledCareer.description}
                    </p>

                    <div className="grid grid-cols-2 gap-3 sm:gap-4">
                      {EMAIL_NEWSLETTERS_MEDIA.calledCareer.images.map((item, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setEnlargedImage(item)}
                          aria-label={`Enlarge ${item.alt}`}
                          className="rounded-xl overflow-hidden border border-[#2D2424]/10 bg-[#FFFFFF] p-1.5 cursor-zoom-in hover:border-[#E892A2]/60 transition-colors"
                        >
                          <img
                            src={item.url}
                            alt={item.alt}
                            className="w-full h-auto object-contain rounded-lg"
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Tab 3: Delta Physio */}
                {activeEmailTab === 'delta-physio' && (
                  <div className="grid grid-cols-2 gap-3 sm:gap-4">
                    {EMAIL_NEWSLETTERS_MEDIA.deltaPhysio.map((item, idx) => (
                      <div
                        key={idx}
                        className="p-3 sm:p-4 bg-[#FFF9E6] rounded-xl border border-[#2D2424]/10 flex flex-col gap-2.5"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-display font-bold text-xs sm:text-sm text-[#2D2424] truncate">
                            {item.label}
                          </span>
                          <a
                            href={item.docUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="shrink-0 text-[10px] font-mono uppercase bg-[#FFFFFF] hover:bg-[#FFF3C7] px-2.5 py-0.5 rounded-full text-[#E892A2] font-semibold border border-[#2D2424]/10 hover:border-[#E892A2]/50 transition-colors inline-flex items-center whitespace-nowrap"
                          >
                            View Doc ↗
                          </a>
                        </div>
                        <button
                          type="button"
                          onClick={() => setEnlargedImage({ url: item.imageUrl, alt: item.alt })}
                          aria-label={`Enlarge ${item.alt}`}
                          className="rounded-xl overflow-hidden border border-[#2D2424]/10 bg-[#FFFFFF] p-1 cursor-zoom-in hover:border-[#E892A2]/60 transition-colors"
                        >
                          <img
                            src={item.imageUrl}
                            alt={item.alt}
                            className="w-full h-auto object-contain rounded-lg"
                          />
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                {/* Tab 4: Email Structure */}
                {activeEmailTab === 'email-structure' && (
                  <div className="p-4 sm:p-5 bg-[#FFF9E6] rounded-xl border border-[#2D2424]/10 space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <span className="font-display font-bold text-sm text-[#2D2424] leading-snug">
                        {EMAIL_NEWSLETTERS_MEDIA.emailStructure.title}
                      </span>
                      <a
                        href={EMAIL_NEWSLETTERS_MEDIA.emailStructure.docUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="shrink-0 text-[10px] font-mono uppercase bg-[#FFFFFF] hover:bg-[#FFF3C7] px-2.5 py-0.5 rounded-full text-[#E892A2] font-semibold border border-[#2D2424]/10 hover:border-[#E892A2]/50 transition-colors inline-flex items-center whitespace-nowrap"
                      >
                        View Structure Doc ↗
                      </a>
                    </div>
                    <p className="text-xs sm:text-sm text-[#2D2424]/85 leading-relaxed">
                      {EMAIL_NEWSLETTERS_MEDIA.emailStructure.description}
                    </p>
                  </div>
                )}
              </div>
            )}

            {isSocialMediaCopy && (
              <div className="bg-[#FFFFFF] rounded-2xl border-2 border-[#2D2424]/10 p-5 sm:p-7 shadow-sm space-y-4">
                <div className="flex items-start justify-between gap-3 border-b border-[#2D2424]/10 pb-3">
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#2D2424] flex items-center gap-2">
                      <BookOpen className="w-4 h-4 text-[#E892A2]" />
                      Social Media &amp; Podcast Copy Samples
                    </h3>
                    <p className="text-xs text-[#2D2424]/70 mt-0.5">
                      Selected social media content and podcast descriptions for Studio Merisse, SutiSehati, RedLeif, and The Called Career.
                    </p>
                  </div>
                  <span className="shrink-0 text-[11px] font-mono bg-[#FFF3C7] px-2.5 py-1 rounded-full text-[#2D2424] font-bold">
                    {(() => {
                      const count =
                        activeSocialCopyTab === 'studio-merisse'
                          ? SOCIAL_MEDIA_COPY_MEDIA.studioMerisse.length
                          : activeSocialCopyTab === 'sutisehati'
                            ? SOCIAL_MEDIA_COPY_MEDIA.sutisehati.length
                            : activeSocialCopyTab === 'redleif'
                              ? SOCIAL_MEDIA_COPY_MEDIA.redleif.length
                              : 1;
                      return `${count} ${count === 1 ? 'Sample' : 'Samples'}`;
                    })()}
                  </span>
                </div>

                {/* 4 Pill Tab Buttons */}
                <div className="flex flex-wrap gap-2 border-b border-[#2D2424]/10 pb-3">
                  {[
                    { id: 'studio-merisse', label: 'Studio Merisse' },
                    { id: 'sutisehati', label: 'SutiSehati' },
                    { id: 'redleif', label: 'RedLeif' },
                    { id: 'the-called-career', label: 'The Called Career' },
                  ].map((t) => {
                    const isTabActive = activeSocialCopyTab === t.id;
                    return (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() =>
                          setActiveSocialCopyTab(
                            t.id as 'studio-merisse' | 'sutisehati' | 'redleif' | 'the-called-career',
                          )
                        }
                        className={`px-4 py-2 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                          isTabActive
                            ? 'bg-[#FFF3C7] text-[#2D2424] border-2 border-[#2D2424]/20 shadow-sm'
                            : 'bg-[#FFF9E6] text-[#2D2424]/70 hover:bg-[#FFF3C7]/60 border border-[#2D2424]/10'
                        }`}
                      >
                        <span>{t.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Tab 1: Studio Merisse */}
                {activeSocialCopyTab === 'studio-merisse' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-stretch">
                    {SOCIAL_MEDIA_COPY_MEDIA.studioMerisse.map((sample, idx) => (
                      <div
                        key={idx}
                        className="p-4 bg-[#FFF9E6] rounded-xl border border-[#2D2424]/10 flex flex-col gap-3"
                      >
                        <span className="self-start inline-block text-[10px] font-mono uppercase bg-[#FFFFFF] px-2.5 py-0.5 rounded-full text-[#E892A2] font-semibold border border-[#2D2424]/10">
                          {sample.label}
                        </span>

                        <button
                          type="button"
                          onClick={() => setEnlargedImage({ url: sample.imageUrl, alt: sample.alt })}
                          aria-label={`Enlarge ${sample.alt}`}
                          className="w-full rounded-xl overflow-hidden border border-[#2D2424]/10 bg-[#FFFFFF] p-1.5 cursor-zoom-in hover:border-[#E892A2]/60 transition-colors flex items-center justify-center"
                        >
                          <img
                            src={sample.imageUrl}
                            alt={sample.alt}
                            className="max-h-[340px] w-auto max-w-full h-auto object-contain rounded-lg"
                          />
                        </button>

                        <p className="text-xs text-[#2D2424]/85 leading-relaxed whitespace-pre-line">
                          {sample.caption}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                {/* Tab 2: SutiSehati */}
                {activeSocialCopyTab === 'sutisehati' && (
                  <div className="space-y-4">
                    {SOCIAL_MEDIA_COPY_MEDIA.sutisehati.map((item, idx) => (
                      <div
                        key={idx}
                        className="p-3 sm:p-4 bg-[#FFF9E6] rounded-xl border border-[#2D2424]/10"
                      >
                        <button
                          type="button"
                          onClick={() => setEnlargedImage({ url: item.imageUrl, alt: item.alt })}
                          aria-label={`Enlarge ${item.alt}`}
                          className="w-full rounded-xl overflow-hidden border border-[#2D2424]/10 bg-[#FFFFFF] p-1.5 cursor-zoom-in hover:border-[#E892A2]/60 transition-colors block"
                        >
                          <img
                            src={item.imageUrl}
                            alt={item.alt}
                            className="w-full h-auto object-contain rounded-lg"
                          />
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                {/* Tab 3: RedLeif */}
                {activeSocialCopyTab === 'redleif' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-stretch">
                    {SOCIAL_MEDIA_COPY_MEDIA.redleif.map((sample) => (
                      <div
                        key={sample.id}
                        className="p-4 bg-[#FFF9E6] rounded-xl border border-[#2D2424]/10 flex flex-col gap-3"
                      >
                        <span className="self-start inline-block text-[10px] font-mono uppercase bg-[#FFFFFF] px-2.5 py-0.5 rounded-full text-[#E892A2] font-semibold border border-[#2D2424]/10">
                          {sample.label}
                        </span>

                        <button
                          type="button"
                          onClick={() => setEnlargedImage({ url: sample.imageUrl, alt: sample.alt })}
                          aria-label={`Enlarge ${sample.alt}`}
                          className="w-full rounded-xl overflow-hidden border border-[#2D2424]/10 bg-[#FFFFFF] p-1.5 cursor-zoom-in hover:border-[#E892A2]/60 transition-colors flex items-center justify-center"
                        >
                          <img
                            src={sample.imageUrl}
                            alt={sample.alt}
                            className="max-h-[340px] w-auto max-w-full h-auto object-contain rounded-lg"
                          />
                        </button>

                        {sample.id === 'workflow-automation' ? (
                          <div className="text-xs text-[#2D2424]/85 leading-relaxed space-y-2.5">
                            <p>
                              Workflows exist everywhere: a purchase request moving from submission to approval to payment. A permit application going from intake to review to issuance.
                            </p>
                            <p>
                              Most organizations have hundreds of workflows running simultaneously, across finance, procurement, HR, legal, IT, operations, compliance, and program delivery. Many of them have never been formally documented.
                            </p>
                            <p>They just work, until they don’t.</p>
                            <p>
                              So before you buy a workflow automation tool, document your current process.
                            </p>
                            <p>
                              Read more on{' '}
                              <a
                                href="https://redleif.io/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-semibold text-[#E892A2] underline hover:text-[#2D2424]"
                              >
                                Redleif.io
                              </a>
                              :{' '}
                              <a
                                href="https://lnkd.in/eYChjwcH"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-semibold text-[#E892A2] underline hover:text-[#2D2424] break-all"
                              >
                                https://lnkd.in/eYChjwcH
                              </a>
                            </p>
                          </div>
                        ) : (
                          <div className="text-xs text-[#2D2424]/85 leading-relaxed space-y-2.5">
                            <p>
                              Most public sector data strategies focus on structured data. But agencies also manage enormous amounts of information that don&apos;t fit neatly into rows and columns: call recordings, scanned documents, images, videos, and sensor feeds.
                            </p>
                            <p>
                              The examples in this cheat sheet show how unstructured data is already supporting public safety, education, health services, transportation, and more.
                            </p>
                            <p>
                              Read more on{' '}
                              <a
                                href="https://redleif.io/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-semibold text-[#E892A2] underline hover:text-[#2D2424]"
                              >
                                Redleif.io
                              </a>{' '}
                              | Unlocking Unstructured Data in the Public Sector
                            </p>
                          </div>
                        )}

                        <div className="mt-auto pt-2">
                          <a
                            href={sample.postUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center px-3.5 py-1.5 bg-[#FFF3C7] hover:bg-[#FDE047] text-[#2D2424] font-bold text-xs rounded-full border border-[#2D2424]/15 transition-colors shadow-sm"
                          >
                            View Post →
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Tab 4: The Called Career */}
                {activeSocialCopyTab === 'the-called-career' && (
                  <div className="space-y-4">
                    <div className="p-4 sm:p-5 bg-[#FFF9E6] rounded-xl border border-[#2D2424]/10 space-y-4">
                      <span className="inline-block text-[10px] font-mono uppercase bg-[#FFFFFF] px-2.5 py-0.5 rounded-full text-[#E892A2] font-semibold border border-[#2D2424]/10">
                        {SOCIAL_MEDIA_COPY_MEDIA.theCalledCareer.label}
                      </span>

                      <div className="text-xs sm:text-sm text-[#2D2424]/85 leading-relaxed space-y-3">
                        <p className="font-semibold text-[#2D2424]">
                          Is it actually time for you to leave your job?
                        </p>
                        <p>
                          In this episode, we’re breaking down the real, practical, and honest reasons why it might be time to move on, and just as importantly, when it might actually be worth staying. We discuss:
                        </p>
                        <ul className="list-disc pl-5 space-y-1">
                          <li>The 5 clear signs it might be time to leave your job</li>
                          <li>How to tell if it’s burnout… or real misalignment</li>
                          <li>Why lack of growth can quietly stall your career</li>
                          <li>What constant dread is actually trying to tell you</li>
                          <li>Practical questions to help you decide wisely</li>
                        </ul>
                        <p>
                          We also talk about something many people don’t consider: sometimes it’s not about finding the “perfect job”… but about finding a job that fits your season, responsibilities, and values right now.
                        </p>
                        <p>
                          If you’ve been feeling stuck, drained, or unsure about your next step, this episode will help you step back, process wisely, and move forward with clarity.
                        </p>
                        <p className="whitespace-pre-line">
                          {`Cheering you on,\nKelsey Kemp & Audrey Bagarus`}
                        </p>
                      </div>

                      {/* Career Coaching Resources */}
                      <div className="pt-3 border-t border-[#2D2424]/10 space-y-2">
                        <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#2D2424]">
                          FREE CAREER COACHING RESOURCES:
                        </div>
                        <div className="flex flex-col items-start gap-1.5">
                          {SOCIAL_MEDIA_COPY_MEDIA.theCalledCareer.resources.map((res, idx) => (
                            <a
                              key={idx}
                              href={res.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-xs sm:text-sm font-medium text-[#2D2424] hover:text-[#E892A2] underline transition-colors"
                            >
                              {res.label}
                            </a>
                          ))}
                        </div>
                      </div>

                      {/* Timestamps */}
                      <div className="pt-3 border-t border-[#2D2424]/10 space-y-2">
                        <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#2D2424]">
                          Timestamps
                        </div>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                          {SOCIAL_MEDIA_COPY_MEDIA.theCalledCareer.timestamps.map((ts, idx) => (
                            <li key={idx}>
                              <a
                                href={ts.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-xs text-[#2D2424]/85 hover:text-[#E892A2] underline transition-colors"
                              >
                                {ts.label}
                              </a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div>
                      <a
                        href={SOCIAL_MEDIA_COPY_MEDIA.theCalledCareer.episodeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center px-4 py-2 bg-[#FFF3C7] hover:bg-[#FDE047] text-[#2D2424] font-bold text-xs rounded-full border border-[#2D2424]/15 transition-colors shadow-sm"
                      >
                        View Episode →
                      </a>
                    </div>
                  </div>
                )}
              </div>
            )}

            {isProductMarketplaceCopy && (
              <div className="bg-[#FFFFFF] rounded-2xl border-2 border-[#2D2424]/10 p-5 sm:p-7 shadow-sm space-y-5">
                <div className="flex items-start justify-between gap-3 border-b border-[#2D2424]/10 pb-3">
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#2D2424] flex items-center gap-2">
                      <BookOpen className="w-4 h-4 text-[#E892A2]" />
                      Product &amp; Marketplace Copy Samples
                    </h3>
                    <p className="text-xs text-[#2D2424]/70 mt-0.5">
                      Marketplace-ready product visuals and Shopee listing copy for SutiSehati.
                    </p>
                  </div>
                  <span className="shrink-0 text-[11px] font-mono bg-[#FFF3C7] px-2.5 py-1 rounded-full text-[#2D2424] font-bold">
                    2 Visuals
                  </span>
                </div>

                {/* Swipeable Visual Showcase */}
                {(() => {
                  const visuals = PRODUCT_MARKETPLACE_MEDIA.visuals;
                  const totalVisuals = visuals.length;
                  const currentVisual = visuals[activeProductVisual] ?? visuals[0];
                  const goToVisual = (nextIdx: number) => {
                    const clamped = (nextIdx + totalVisuals) % totalVisuals;
                    setActiveProductVisual(clamped);
                  };

                  return (
                    <div className="p-4 sm:p-5 bg-[#FFF9E6] rounded-2xl border border-[#2D2424]/10 space-y-4">
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div>
                          <h4 className="font-display text-sm sm:text-base font-bold text-[#2D2424]">
                            Marketplace-Ready Product Visuals
                          </h4>
                          <p className="text-xs text-[#2D2424]/80 mt-1 leading-relaxed">
                            Product listing visuals combining product information, key benefits, and lifestyle messaging for SutiSehati’s aromatherapy soaps.
                          </p>
                        </div>
                        <span className="shrink-0 text-[11px] font-mono bg-[#FFFFFF] px-2.5 py-1 rounded-full border border-[#2D2424]/10 text-[#2D2424]/80 font-semibold">
                          {activeProductVisual + 1} / {totalVisuals}
                        </span>
                      </div>

                      <div
                        className="relative rounded-xl overflow-hidden border border-[#2D2424]/10 bg-[#FFFFFF] p-2 touch-pan-y select-none"
                        onTouchStart={(e) => {
                          productTouchStartX.current = e.touches[0]?.clientX ?? null;
                        }}
                        onTouchEnd={(e) => {
                          if (productTouchStartX.current === null) return;
                          const endX = e.changedTouches[0]?.clientX ?? null;
                          if (endX !== null) {
                            const diff = productTouchStartX.current - endX;
                            if (Math.abs(diff) > 40) {
                              goToVisual(activeProductVisual + (diff > 0 ? 1 : -1));
                            }
                          }
                          productTouchStartX.current = null;
                        }}
                      >
                        <button
                          type="button"
                          onClick={() =>
                            setEnlargedImage({
                              url: currentVisual.imageUrl,
                              alt: currentVisual.alt,
                            })
                          }
                          aria-label={`Enlarge ${currentVisual.alt}`}
                          className="w-full flex items-center justify-center cursor-zoom-in"
                        >
                          <img
                            src={currentVisual.imageUrl}
                            alt={currentVisual.alt}
                            className="w-full h-auto object-contain rounded-lg"
                          />
                        </button>
                      </div>

                      {/* Carousel Controls: Prev / 2 Dots / Next */}
                      <div className="flex items-center justify-between gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() => goToVisual(activeProductVisual - 1)}
                          aria-label="Previous product visual"
                          className="px-3 py-1.5 rounded-full bg-[#FFFFFF] hover:bg-[#FFF3C7] text-[#2D2424] border border-[#2D2424]/15 text-xs font-bold flex items-center gap-1 shadow-sm transition-colors cursor-pointer"
                        >
                          <ChevronLeft className="w-3.5 h-3.5 text-[#E892A2]" />
                          <span>Prev</span>
                        </button>

                        <div className="flex items-center gap-2">
                          {visuals.map((_, idx) => {
                            const isActive = idx === activeProductVisual;
                            return (
                              <button
                                key={idx}
                                type="button"
                                onClick={() => setActiveProductVisual(idx)}
                                aria-label={`Go to product visual ${idx + 1}`}
                                className={`h-2.5 rounded-full transition-all cursor-pointer ${
                                  isActive
                                    ? 'w-6 bg-[#E892A2]'
                                    : 'w-2.5 bg-[#2D2424]/20 hover:bg-[#2D2424]/40'
                                }`}
                              />
                            );
                          })}
                        </div>

                        <button
                          type="button"
                          onClick={() => goToVisual(activeProductVisual + 1)}
                          aria-label="Next product visual"
                          className="px-3 py-1.5 rounded-full bg-[#FFFFFF] hover:bg-[#FFF3C7] text-[#2D2424] border border-[#2D2424]/15 text-xs font-bold flex items-center gap-1 shadow-sm transition-colors cursor-pointer"
                        >
                          <span>Next</span>
                          <ChevronRight className="w-3.5 h-3.5 text-[#E892A2]" />
                        </button>
                      </div>
                    </div>
                  );
                })()}

                {/* Shopee Product Description Card */}
                <div className="p-4 sm:p-5 bg-[#FFF9E6] rounded-xl border border-[#2D2424]/10 space-y-3">
                  <h4 className="font-display text-sm sm:text-base font-bold text-[#2D2424]">
                    Shopee Product Description
                  </h4>

                  <div className="text-xs sm:text-sm text-[#2D2424]/85 leading-relaxed space-y-3">
                    <div className="space-y-1">
                      <p className="font-bold text-[#2D2424]">✤ Suti Sehati Sabun Aromaterapi ✤</p>
                      <p>[Kolaborasi Eksklusif Suti Sehati x Universitas Sebelas Maret (UNS)]</p>
                      <p className="font-semibold text-[#2D2424]">Netto : 60 gr</p>
                    </div>

                    <div className="space-y-1">
                      <p>❖ Sabun aromaterapi handmade dipadukan dengan minyak atsiri premium.</p>
                      <p>Cocok untuk relaksasi tubuh dan menjaga kelembapan kulit.</p>
                    </div>

                    <div className="space-y-1.5">
                      <p className="font-semibold text-[#2D2424]">⟡ Manfaat Utama:</p>
                      <ul className="list-disc pl-5 space-y-1">
                        <li>Mengandung minyak atsiri alami yang menenangkan</li>
                        <li>Membantu relaksasi dan mengurangi stres</li>
                        <li>Memiliki efek antioksidan &amp; antibakteri alami</li>
                        <li>Menjaga kelembapan dan kesehatan kulit</li>
                      </ul>
                    </div>

                    <div className="space-y-1.5">
                      <p className="font-semibold text-[#2D2424]">⟡ Cara Pakai:</p>
                      <ol className="list-decimal pl-5 space-y-1">
                        <li>Basahi kulit wajah atau tubuh dengan air</li>
                        <li>Usapkan sabun hingga berbusa lembut</li>
                        <li>Bilas hingga bersih dan rasakan kesegarannya</li>
                      </ol>
                    </div>

                    <div className="space-y-1.5">
                      <p className="font-semibold text-[#2D2424]">⟡ Tersedia 3 Varian Aromaterapi:</p>
                      <ol className="list-decimal pl-5 space-y-2">
                        <li>
                          <div className="font-semibold text-[#2D2424]">Kamboja – Anti Penuaan Dini</div>
                          <div>
                            Mengandung Frangipani Essential Oil yang kaya antioksidan untuk menjaga elastisitas dan kelembapan kulit.
                          </div>
                        </li>
                        <li>
                          <div className="font-semibold text-[#2D2424]">Kenanga – Melembapkan Kulit</div>
                          <div>
                            Mengandung Ylang-Ylang Essential Oil dengan aroma floral lembut yang membantu menjaga kulit tetap halus dan segar.
                          </div>
                        </li>
                        <li>
                          <div className="font-semibold text-[#2D2424]">Sedap Malam – Mengurangi Stres</div>
                          <div>
                            Mengandung Tuberose Essential Oil yang memberikan efek menenangkan pikiran dan membantu tidur lebih nyenyak.
                          </div>
                        </li>
                      </ol>
                    </div>

                    <p className="text-[#2D2424]/70">﹏﹏﹏﹏﹏﹏﹏﹏﹏﹏</p>

                    <div className="space-y-1">
                      <p>✓ Handmade dengan bahan alami</p>
                      <p>✓ Tanpa SLS &amp; Paraben</p>
                      <p>✓ Aman untuk semua jenis kulit</p>
                    </div>

                    <p className="font-medium text-[#2D2424]">
                      ♥︎ Nikmati pengalaman mandi aromaterapi yang menenangkan hanya dengan Suti Sehati!
                    </p>
                  </div>
                </div>
              </div>
            )}

            {isSeoWork && (
              <div className="bg-[#FFFFFF] rounded-2xl border-2 border-[#2D2424]/10 p-5 sm:p-7 shadow-sm space-y-5">
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#2D2424]/10 pb-3">
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#2D2424] flex items-center gap-2">
                      <BarChart3 className="w-4 h-4 text-[#E892A2]" />
                      Google Search Console Proof &amp; Top Pages
                    </h3>
                    <p className="text-xs text-[#2D2424]/70 mt-0.5">
                      Ranking climb from July–August 2026 (31.9 avg position) to October–November 2026 (8.3 avg position), alongside top-ranking Studio Merisse pages.
                    </p>
                  </div>
                  <span className="shrink-0 text-[11px] font-mono bg-[#FFF3C7] px-2.5 py-1 rounded-full text-[#2D2424] font-bold">
                    Page 1 Growth
                  </span>
                </div>

                {/* Before vs After GSC Performance Charts */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[SEO_WORK_MEDIA.beforeChart, SEO_WORK_MEDIA.afterChart].map((chart, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 bg-[#FFF9E6] rounded-2xl border border-[#2D2424]/10 space-y-2.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-display font-bold text-xs sm:text-sm text-[#2D2424]">
                          {chart.label}
                        </span>
                        <span className="text-[10px] font-mono bg-[#FFFFFF] px-2.5 py-0.5 rounded-full text-[#E892A2] font-semibold border border-[#2D2424]/10">
                          {chart.badge}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setEnlargedImage({ url: chart.imageUrl, alt: chart.alt })}
                        aria-label={`Enlarge ${chart.alt}`}
                        className="w-full rounded-xl overflow-hidden border border-[#2D2424]/10 bg-[#FFFFFF] p-1.5 cursor-zoom-in hover:border-[#E892A2]/60 transition-colors block"
                      >
                        <img
                          src={chart.imageUrl}
                          alt={chart.alt}
                          className="w-full h-auto object-contain rounded-lg"
                        />
                      </button>
                    </div>
                  ))}
                </div>

                {/* Top Pages Table Proof */}
                <div className="p-4 bg-[#FFF9E6] rounded-2xl border border-[#2D2424]/10 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="font-display text-sm sm:text-base font-bold text-[#2D2424]">
                      {SEO_WORK_MEDIA.topPages.title}
                    </h4>
                    <span className="text-[10px] font-mono uppercase bg-[#FFFFFF] px-2.5 py-0.5 rounded-full text-[#E892A2] font-semibold border border-[#2D2424]/10">
                      {SEO_WORK_MEDIA.topPages.badge}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      setEnlargedImage({
                        url: SEO_WORK_MEDIA.topPages.imageUrl,
                        alt: SEO_WORK_MEDIA.topPages.alt,
                      })
                    }
                    aria-label={`Enlarge ${SEO_WORK_MEDIA.topPages.alt}`}
                    className="w-full rounded-xl overflow-hidden border border-[#2D2424]/10 bg-[#FFFFFF] p-1.5 cursor-zoom-in hover:border-[#E892A2]/60 transition-colors block"
                  >
                    <img
                      src={SEO_WORK_MEDIA.topPages.imageUrl}
                      alt={SEO_WORK_MEDIA.topPages.alt}
                      className="w-full h-auto object-contain rounded-lg"
                    />
                  </button>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                    {SEO_WORK_MEDIA.topPages.highlights.map((row, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between gap-2 px-3 py-2 bg-[#FFFFFF] rounded-xl border border-[#2D2424]/10 text-xs"
                      >
                        <span className="font-medium text-[#2D2424] truncate">{row.page}</span>
                        <span className="shrink-0 font-mono font-bold text-[#E892A2]">{row.stat}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {!isBlogArticles && !isEmailNewsletters && !isSocialMediaCopy && !isProductMarketplaceCopy && !isSeoWork && project.readingSamples && project.readingSamples.length > 0 && (
              <div className="bg-[#FFFFFF] rounded-2xl border-2 border-[#2D2424]/10 p-5 sm:p-7 shadow-sm space-y-4">
                <div className="flex items-center justify-between border-b border-[#2D2424]/10 pb-3">
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#2D2424] flex items-center gap-2">
                      <BookOpen className="w-4 h-4 text-[#E892A2]" />
                      Reading Samples &amp; Content Directory
                    </h3>
                    <p className="text-xs text-[#2D2424]/70 mt-0.5">
                      Selected excerpts and structured writing samples across this portfolio collection.
                    </p>
                  </div>
                  <span className="text-[11px] font-mono bg-[#FFF3C7] px-2.5 py-1 rounded-full text-[#2D2424] font-bold">
                    {project.readingSamples.length} Pieces
                  </span>
                </div>

                <div className="space-y-3">
                  {project.readingSamples.map((sample, idx) => (
                    <div
                      key={idx}
                      className="p-4 bg-[#FFF9E6] rounded-xl border border-[#2D2424]/10 hover:border-[#E892A2]/40 transition-colors"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                        <span className="font-display font-bold text-sm text-[#2D2424]">
                          {sample.title}
                        </span>
                        <span className="text-[10px] font-mono uppercase bg-[#FFFFFF] px-2 py-0.5 rounded text-[#E892A2] font-semibold border border-[#2D2424]/10">
                          {sample.type}
                        </span>
                      </div>
                      <p className="text-xs text-[#2D2424]/80 leading-relaxed font-editorial italic">
                        "{sample.excerpt}"
                      </p>
                      {sample.url && (
                        <div className="mt-2 text-right">
                          <a
                            href={sample.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[11px] font-bold text-[#E892A2] hover:underline"
                          >
                            <span>Read Published Piece</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ========================================================= */}
            {/* SPECIAL CASE 4: BRAND GUIDELINES DETAILS                  */}
            {/* ========================================================= */}
            {isBrandGuidelines ? (
              <div className="bg-[#FFFFFF] rounded-2xl border-2 border-[#2D2424]/10 p-5 sm:p-7 shadow-sm space-y-5">
                {/* 2 Pill Tab Buttons */}
                <div className="flex flex-wrap gap-2 border-b border-[#2D2424]/10 pb-3">
                  {[
                    { id: 'studio-merisse', label: 'Studio Merisse' },
                    { id: 'ahmad-food', label: 'Lumer Bun' },
                  ].map((t) => {
                    const isTabActive = activeBrandGuidelinesTab === t.id;
                    return (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() =>
                          setActiveBrandGuidelinesTab(t.id as 'studio-merisse' | 'ahmad-food')
                        }
                        className={`px-4 py-2 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                          isTabActive
                            ? 'bg-[#FFF3C7] text-[#2D2424] border-2 border-[#2D2424]/20 shadow-sm'
                            : 'bg-[#FFF9E6] text-[#2D2424]/70 hover:bg-[#FFF3C7]/60 border border-[#2D2424]/10'
                        }`}
                      >
                        <span>{t.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Tab 1: Studio Merisse */}
                {activeBrandGuidelinesTab === 'studio-merisse' && (
                  <div className="p-4 sm:p-5 bg-[#FFF9E6] rounded-2xl border border-[#2D2424]/10 space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="space-y-1">
                        <h3 className="font-display text-lg font-bold text-[#2D2424]">
                          Web-Ready Brand Guidelines
                        </h3>
                        <p className="text-xs sm:text-sm text-[#2D2424]/80 leading-relaxed">
                          A web-based brand reference for Studio Merisse.
                        </p>
                      </div>
                      <a
                        href={BRAND_GUIDELINES_MEDIA.studioMerisseUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="self-start sm:self-center shrink-0 inline-flex items-center px-4 py-2 bg-[#FFF3C7] hover:bg-[#FDE047] text-[#2D2424] font-bold text-xs sm:text-sm rounded-full border border-[#2D2424]/15 transition-colors shadow-sm whitespace-nowrap"
                      >
                        View Web Guidelines →
                      </a>
                    </div>

                    <div className="rounded-2xl overflow-hidden border border-[#2D2424]/10 bg-[#FFFFFF] p-2">
                      <button
                        type="button"
                        onClick={() =>
                          setEnlargedImage({
                            url: BRAND_GUIDELINES_MEDIA.studioMerissePreview.url,
                            alt: BRAND_GUIDELINES_MEDIA.studioMerissePreview.alt,
                          })
                        }
                        aria-label={`Enlarge ${BRAND_GUIDELINES_MEDIA.studioMerissePreview.alt}`}
                        className="w-full block cursor-zoom-in rounded-xl overflow-hidden hover:opacity-95 transition-opacity"
                      >
                        <img
                          src={BRAND_GUIDELINES_MEDIA.studioMerissePreview.url}
                          alt={BRAND_GUIDELINES_MEDIA.studioMerissePreview.alt}
                          className="w-full h-auto object-contain rounded-xl"
                        />
                      </button>
                    </div>
                  </div>
                )}

                {/* Tab 2: Ahmad Food (Lumer Bun) */}
                {activeBrandGuidelinesTab === 'ahmad-food' && (
                  <div className="p-4 sm:p-5 bg-[#FFF9E6] rounded-2xl border border-[#2D2424]/10 space-y-4">
                    <div>
                      <h3 className="font-display text-lg font-bold text-[#2D2424]">
                        Lumer Bun Brand Identity
                      </h3>
                      <p className="text-xs sm:text-sm text-[#2D2424]/80 leading-relaxed mt-1">
                        Brand identity board featuring logo variations, a color palette, and packaging applications for Lumer Bun brand.
                      </p>
                    </div>

                    <div className="max-w-2xl mx-auto rounded-2xl overflow-hidden border border-[#2D2424]/10 bg-[#FFFFFF] p-2">
                      <button
                        type="button"
                        onClick={() =>
                          setEnlargedImage({
                            url: BRAND_GUIDELINES_MEDIA.lumerBunBoard.url,
                            alt: BRAND_GUIDELINES_MEDIA.lumerBunBoard.alt,
                          })
                        }
                        aria-label={`Enlarge ${BRAND_GUIDELINES_MEDIA.lumerBunBoard.alt}`}
                        className="w-full block cursor-zoom-in rounded-xl overflow-hidden hover:opacity-95 transition-opacity"
                      >
                        <img
                          src={BRAND_GUIDELINES_MEDIA.lumerBunBoard.url}
                          alt={BRAND_GUIDELINES_MEDIA.lumerBunBoard.alt}
                          className="w-full h-auto object-contain rounded-xl"
                        />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              project.brandGuideDetails && (
                <div className="bg-[#FFFFFF] rounded-2xl border-2 border-[#2D2424]/10 p-5 sm:p-7 shadow-sm space-y-4">
                  <div className="border-b border-[#2D2424]/10 pb-3">
                    <h3 className="font-display text-lg font-bold text-[#2D2424] flex items-center gap-2">
                      <Palette className="w-4 h-4 text-[#E892A2]" />
                      Brand Identity Specifications: {project.brandGuideDetails.brandName}
                    </h3>
                    <p className="text-xs text-[#2D2424]/70 mt-0.5">
                      {project.brandGuideDetails.practicalApplication}
                    </p>
                    {project.brandGuideDetails.scope && (
                      <div className="flex flex-wrap gap-1.5 mt-2.5">
                        {project.brandGuideDetails.scope.map((s, idx) => (
                          <span
                            key={idx}
                            className="text-[10px] font-mono bg-[#FFF3C7] text-[#2D2424] px-2 py-0.5 rounded font-semibold border border-[#2D2424]/10"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {project.brandGuideDetails.pages.map((p, idx) => (
                      <div
                        key={idx}
                        className="p-4 bg-[#FFF9E6] rounded-xl border border-[#2D2424]/10 space-y-2.5"
                      >
                        {p.previewUrl && (
                          <div className="rounded-lg overflow-hidden border border-[#2D2424]/10 bg-[#FFFFFF] aspect-[16/9]">
                            <img
                              src={p.previewUrl}
                              alt={p.title}
                              className="w-full h-full object-cover object-top"
                            />
                          </div>
                        )}
                        <div>
                          <div className="font-display font-bold text-xs text-[#2D2424]">
                            {p.title}
                          </div>
                          <div className="text-[11px] text-[#2D2424]/80 leading-relaxed mt-0.5">
                            {p.description}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )
            )}

            {/* ========================================================= */}
            {/* SPECIAL CASE 4B: COMBINED WEB DESIGN PROJECTS SHOWCASE     */}
            {/* ========================================================= */}
            {project.webShowcaseProjects && project.webShowcaseProjects.length > 0 && (
              <div className="bg-[#FFFFFF] rounded-2xl border-2 border-[#2D2424]/10 p-5 sm:p-7 shadow-sm space-y-5">
                <div className="flex items-center justify-between border-b border-[#2D2424]/10 pb-3">
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#2D2424] flex items-center gap-2">
                      <FileCode className="w-4 h-4 text-[#E892A2]" />
                      Website Portfolio Showcase
                    </h3>
                    <p className="text-xs text-[#2D2424]/70 mt-0.5">
                      Featured responsive websites and interactive stores designed and built across client brands.
                    </p>
                  </div>
                  <span className="text-[11px] font-mono bg-[#FFF3C7] px-2.5 py-1 rounded-full text-[#2D2424] font-bold">
                    {project.webShowcaseProjects.length} Websites
                  </span>
                </div>

                <div className="space-y-5">
                  {project.webShowcaseProjects.map((site) => (
                    <div
                      key={site.id}
                      className="p-4 sm:p-5 bg-[#FFF9E6] rounded-2xl border border-[#2D2424]/15 space-y-4"
                    >
                      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                        <div className="md:col-span-5 rounded-xl overflow-hidden border border-[#2D2424]/10 bg-[#FFFFFF] aspect-[16/10]">
                          <img
                            src={site.image}
                            alt={site.title}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover object-top"
                          />
                        </div>
                        <div className="md:col-span-7 space-y-2.5">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div>
                              <h4 className="font-display text-base sm:text-lg font-bold text-[#2D2424]">
                                {site.title}
                              </h4>
                              <span className="text-[11px] font-mono text-[#2D2424]/60">
                                {site.client} · {site.year} · {site.role}
                              </span>
                            </div>
                            {site.liveUrl && (
                              <a
                                href={site.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-3.5 py-1.5 bg-[#FFFFFF] hover:bg-[#FDE047] text-[#2D2424] font-bold text-xs rounded-full border border-[#2D2424]/15 flex items-center gap-1 shadow-sm transition-colors"
                              >
                                <span>Visit Site</span>
                                <ExternalLink className="w-3 h-3" />
                              </a>
                            )}
                          </div>

                          <p className="text-xs text-[#2D2424]/80 leading-relaxed">
                            {site.description}
                          </p>

                          {site.metrics && site.metrics.length > 0 && (
                            <div className="flex flex-wrap gap-2">
                              {site.metrics.map((m, idx) => (
                                <span
                                  key={idx}
                                  className="text-[11px] font-bold bg-[#FFFFFF] px-2.5 py-1 rounded-lg border border-[#2D2424]/10 text-[#E892A2]"
                                >
                                  {m.label}: <span className="text-[#2D2424]">{m.value}</span>
                                </span>
                              ))}
                            </div>
                          )}

                          <ul className="space-y-1 pt-1">
                            {site.highlights.map((h, idx) => (
                              <li key={idx} className="flex items-start gap-2 text-[11px] text-[#2D2424]/80">
                                <span className="mt-1.5 w-1 h-1 rounded-full bg-[#E892A2] shrink-0" />
                                <span>{h}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ========================================================= */}
            {/* SPECIAL CASE 5: VIDEO SHOWCASE & WORKFLOW PREVIEW         */}
            {/* ========================================================= */}
            {isShortFormVideo ? (
              <ShortFormVideoShowcase
                videos={SHORT_FORM_VIDEO_MEDIA}
                format={project.videoDetails?.format}
                tools={project.videoDetails?.tools ?? []}
                scrollRootRef={scrollContainerRef}
              />
            ) : isAiCommercialVideos ? (
              <AiCommercialShowcase
                videos={AI_COMMERCIAL_VIDEO_MEDIA}
                format={project.videoDetails?.format}
                tools={project.videoDetails?.tools ?? []}
                scrollRootRef={scrollContainerRef}
              />
            ) : isAiCharacterProjects ? (
              <AiCharacterShowcase
                videos={AI_CHARACTER_VIDEO_MEDIA}
                scrollRootRef={scrollContainerRef}
              />
            ) : (
              project.videoDetails && (
                <div className="bg-[#FFFFFF] rounded-2xl border-2 border-[#2D2424]/10 p-5 sm:p-7 shadow-sm space-y-4">
                <div className="border-b border-[#2D2424]/10 pb-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-lg font-bold text-[#2D2424] flex items-center gap-2">
                      <Video className="w-4 h-4 text-[#E892A2]" />
                      Production Breakdown &amp; Video Workflow
                    </h3>
                    {project.videoDetails.format && (
                      <span className="text-[11px] font-mono bg-[#FFF9E6] px-2.5 py-1 rounded-md border border-[#2D2424]/10 text-[#2D2424]/80">
                        {project.videoDetails.format}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {project.videoDetails.tools.map((t, idx) => (
                      <span
                        key={idx}
                        className="text-[10px] font-mono bg-[#FFF3C7] text-[#2D2424] px-2 py-0.5 rounded font-semibold border border-[#2D2424]/10"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {isVideoScriptResult ? (
                  <VideoScriptResultShowcase
                    ideaImage={VIDEO_SCRIPT_RESULT_MEDIA.ideaImage}
                    scriptTableImage={VIDEO_SCRIPT_RESULT_MEDIA.scriptTableImage}
                    reelVideo={VIDEO_SCRIPT_RESULT_MEDIA.reelVideo}
                    scrollRootRef={scrollContainerRef}
                    onEnlargeImage={setEnlargedImage}
                  />
                ) : (
                  <>
                    {project.videoDetails.scriptConcept && (
                      <div className="p-4 bg-[#FFF9E6] rounded-xl border border-[#2D2424]/10 space-y-2.5">
                        <div className="text-xs font-bold text-[#2D2424]">
                          Script Concept: {project.videoDetails.scriptConcept}
                        </div>
                        {project.videoDetails.scriptText && (
                          <p className="text-xs font-mono text-[#2D2424]/80 whitespace-pre-line bg-[#FFFFFF] p-3 rounded-lg border border-[#2D2424]/10">
                            {project.videoDetails.scriptText}
                          </p>
                        )}
                        {project.videoDetails.visualDirection && (
                          <div className="text-xs text-[#2D2424]/80 leading-relaxed pt-1">
                            <span className="font-bold text-[#2D2424]">Visual Direction: </span>
                            {project.videoDetails.visualDirection}
                          </div>
                        )}
                      </div>
                    )}

                    {project.videoDetails.resultImage && (
                      <div className="rounded-xl overflow-hidden border border-[#2D2424]/10">
                        <img
                          src={project.videoDetails.resultImage}
                          alt={`${project.title} Storyboard & Result`}
                          className="w-full object-cover"
                        />
                      </div>
                    )}
                  </>
                )}

                {project.videoDetails.aiDisclosure && (
                  <div className="p-3 bg-[#2D2424] text-[#FDE047] rounded-xl text-xs flex items-center gap-2">
                    <Bot className="w-4 h-4 shrink-0" />
                    <span>{project.videoDetails.aiDisclosure}</span>
                  </div>
                )}
              </div>
              )
            )}

            {/* 2-Column Details: Objective & Context */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
              <div className="bg-[#FFFFFF] p-6 rounded-2xl border border-[#2D2424]/10 shadow-sm">
                <h3 className="font-display text-lg font-bold text-[#2D2424] mb-2 flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#E892A2]" />
                  Project Objective
                </h3>
                <p className="text-xs sm:text-sm text-[#2D2424]/80 leading-relaxed">
                  {project.objective}
                </p>

                <h4 className="font-display text-base font-bold text-[#2D2424] mt-5 mb-2">
                  Context &amp; Approach
                </h4>
                <p className="text-xs sm:text-sm text-[#2D2424]/80 leading-relaxed">
                  {project.description}
                </p>
              </div>

              {/* Deliverables List */}
              <div className="bg-[#FFFFFF] p-6 rounded-2xl border border-[#2D2424]/10 shadow-sm">
                <h3 className="font-display text-lg font-bold text-[#2D2424] mb-3 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#E892A2]" />
                  {isLeadResearch ? 'Project Scope' : 'Delivered Scope'}
                </h3>
                <ul className="space-y-2.5">
                  {project.deliverables.map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs sm:text-sm text-[#2D2424]/85">
                      <span className="mt-1 w-1.5 h-1.5 rounded-full bg-[#E892A2] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Strategic Execution Highlights */}
            {project.highlights && project.highlights.length > 0 && (
              <div className="bg-[#FFF9E6] p-6 rounded-2xl border border-[#2D2424]/10">
                <h3 className="font-display text-lg font-bold text-[#2D2424] mb-3 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#F8C858]" />
                  Strategic Execution Highlights
                </h3>
                <div
                  className={`grid grid-cols-1 gap-3 ${
                    project.highlights.length === 3 ? 'md:grid-cols-3' : 'sm:grid-cols-2'
                  }`}
                >
                  {project.highlights.map((highlight, i) => {
                    if (typeof highlight === 'string') {
                      return (
                        <div
                          key={i}
                          className="p-3 bg-[#FFFFFF] rounded-xl text-xs sm:text-sm text-[#2D2424]/80 border border-[#2D2424]/5"
                        >
                          {highlight}
                        </div>
                      );
                    }
                    if (highlight.inline) {
                      return (
                        <div
                          key={i}
                          className="p-4 bg-[#FFFFFF] rounded-xl text-xs sm:text-sm text-[#2D2424]/80 leading-relaxed border border-[#2D2424]/5"
                        >
                          <strong className="font-bold text-[#2D2424]">{highlight.title}:</strong>{' '}
                          {highlight.description}
                        </div>
                      );
                    }
                    return (
                      <div
                        key={i}
                        className="p-4 bg-[#FFFFFF] rounded-xl border border-[#2D2424]/5 space-y-1.5"
                      >
                        <h4 className="font-display font-bold text-sm text-[#2D2424]">
                          {highlight.title}
                        </h4>
                        <p className="text-xs sm:text-sm text-[#2D2424]/80 leading-relaxed">
                          {highlight.description}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Related Cross-Links */}
            {project.relatedLinks && project.relatedLinks.length > 0 && onNavigateToProject && (
              <div className="p-4 bg-[#FFFFFF] rounded-2xl border border-[#2D2424]/10">
                <div className="text-xs font-bold text-[#2D2424] mb-2 uppercase tracking-wider">
                  Related Projects &amp; Workflows
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.relatedLinks.map((link, idx) => (
                    <button
                      key={idx}
                      onClick={() => onNavigateToProject(link.targetId, link.targetCategory)}
                      className="px-3.5 py-2 bg-[#FFF9E6] hover:bg-[#FFF3C7] text-[#2D2424] font-semibold text-xs rounded-xl border border-[#2D2424]/15 flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <span>{link.label}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#E892A2]" />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Live website link if available */}
            {project.liveUrl && (
              <div className="flex items-center justify-between p-4 bg-[#FFFFFF] rounded-2xl border border-[#2D2424]/10">
                <div>
                  <div className="text-xs font-bold uppercase text-[#2D2424]/60">Live Experience</div>
                  <div className="text-sm font-semibold text-[#2D2424]">{project.liveUrl}</div>
                </div>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-[#FFF3C7] hover:bg-[#FDE047] text-[#2D2424] font-semibold text-xs sm:text-sm rounded-full transition-colors flex items-center gap-1.5 border border-[#2D2424]/15 cursor-pointer"
                >
                  <span>Visit Website</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            )}

            {/* Footer action */}
            <div className="pt-4 border-t border-[#2D2424]/10 flex flex-col sm:flex-row items-center justify-between gap-4">
              <span className="text-xs text-[#2D2424]/70">
                {isCustomWebApp
                  ? 'Want a workspace built around your business?'
                  : isNotionOs
                    ? 'Want a Notion workspace built around your business?'
                    : 'Interested in similar outcomes for your brand?'}
              </span>
              <div className="flex items-center gap-3 w-full sm:w-auto">
                <button
                  onClick={onClose}
                  className="w-full sm:w-auto px-5 py-2.5 rounded-full border border-[#2D2424]/20 text-xs sm:text-sm font-medium hover:bg-[#FFFFFF] transition-colors cursor-pointer"
                >
                  Close Window
                </button>
                <a
                  href={getSectionHref('contact')}
                  onClick={(e) => {
                    if (isModifiedLinkClick(e)) return;
                    e.preventDefault();
                    onClose();
                    onContactClick();
                  }}
                  className="w-full sm:w-auto px-6 py-2.5 rounded-full bg-[#E892A2] hover:bg-[#db7a8d] text-[#FFFFFF] font-bold text-xs sm:text-sm transition-colors shadow-md flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <span>
                    {isCustomWebApp
                      ? 'Discuss Your Web App'
                      : isNotionOs
                        ? 'Discuss Your Notion Setup'
                        : 'Discuss This Project'}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </motion.div>

        {enlargedImage && (
          <div
            onClick={() => setEnlargedImage(null)}
            className="fixed inset-0 z-[60] bg-[#2D2424]/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 cursor-zoom-out"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl max-h-[92vh] bg-[#FFF3C7] rounded-3xl border-2 border-[#2D2424]/20 p-3 sm:p-4 shadow-2xl flex flex-col cursor-default"
            >
              <div className="flex items-center justify-end gap-2 mb-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setIsImageZoomed((prev) => !prev)}
                  aria-label={isImageZoomed ? 'Zoom out image' : 'Zoom in image'}
                  className="px-3 py-1.5 rounded-full bg-[#FFFFFF] text-[#2D2424]/85 hover:text-[#2D2424] border border-[#2D2424]/15 shadow-sm cursor-pointer flex items-center gap-1.5 text-xs font-semibold"
                >
                  {isImageZoomed ? (
                    <>
                      <ZoomOut className="w-3.5 h-3.5" />
                      <span>Fit View</span>
                    </>
                  ) : (
                    <>
                      <ZoomIn className="w-3.5 h-3.5" />
                      <span>Zoom In</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setEnlargedImage(null)}
                  aria-label="Close enlarged image"
                  className="p-1.5 rounded-full bg-[#FFFFFF] text-[#2D2424]/80 hover:text-[#2D2424] border border-[#2D2424]/15 shadow-sm cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div
                className={`rounded-2xl border border-[#2D2424]/10 bg-[#FFFFFF] ${
                  isImageZoomed
                    ? 'overflow-auto max-h-[78vh] p-2 cursor-zoom-out'
                    : 'overflow-hidden flex items-center justify-center cursor-zoom-in'
                }`}
                onClick={() => setIsImageZoomed((prev) => !prev)}
              >
                <img
                  src={enlargedImage.url}
                  alt={enlargedImage.alt}
                  className={
                    isImageZoomed
                      ? 'w-[180%] sm:w-[150%] max-w-none h-auto block object-contain'
                      : 'max-h-[78vh] w-auto max-w-full object-contain block'
                  }
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </AnimatePresence>
  );
};
