import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Calendar, Workflow, X, ZoomIn, ZoomOut } from 'lucide-react';

interface SystemsDeepDiveProps {
  onOpenProject?: (projectId: string) => void;
}

interface WorkflowStep {
  number: string;
  title: string;
  description: string;
}

interface AppScreenshot {
  id: string;
  label: string;
  image: string;
  alt: string;
}

interface AppPreview {
  id: 'workspace' | 'social-command-center';
  name: string;
  label: string;
  description: string;
  previewLabel?: string;
  screenshots: AppScreenshot[];
}

interface AdditionalSupportItem {
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string; 'aria-hidden'?: boolean }>;
  cardClassName: string;
  iconWrapperClassName: string;
}

const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    number: '01',
    title: 'Discover & scope',
    description:
      'I learn what you want to achieve, review what’s already in place, and agree with you on what I’ll deliver, when, and who needs to be involved.',
  },
  {
    number: '02',
    title: 'Strategy & planning',
    description:
      'I turn the brief into a plan we can work from, whether that’s a content strategy, a visual concept, a website outline, or a workflow map.',
  },
  {
    number: '03',
    title: 'Create & build',
    description:
      'Depending on the project, I write and repurpose content, design visuals, edit short-form videos, build web pages, or set up tools for tracking and reporting.',
  },
  {
    number: '04',
    title: 'Review & deliver',
    description:
      'I check the work before sharing it, revise it based on your feedback, and get your approval before publishing, launching, or handing it over.',
  },
  {
    number: '05',
    title: 'Results & next steps',
    description:
      'For ongoing projects, I share what went live, what we learned, and what I’d adjust next. For one-off projects, I provide a short guide so your team can use and maintain the finished work.',
  },
];

const APP_PREVIEWS: AppPreview[] = [
  {
    id: 'workspace',
    name: 'Workspace',
    label: 'Client Dashboard',
    description:
      'See what clients see when they log in, from onboarding and upcoming decisions to project updates and reports.',
    previewLabel: 'Demo workspace',
    screenshots: [
      {
        id: 'dashboard',
        label: 'Dashboard',
        image: './assets/aistudio/Client_Overview_Header_Cleanup-2_ab6b41ec.png',
        alt: 'Alderfield Studio demo workspace client dashboard showing onboarding link, items needing attention, next milestone, next meeting, latest report, daily check-in, and task lists',
      },
      {
        id: 'onboarding',
        label: 'Onboarding',
        image: './assets/aistudio/Dashboard_header_badge_cleanup-4_59cc112f.png',
        alt: 'Alderfield Studio demo workspace onboarding view showing the Client Welcome Guide and December Launch Scope documents',
      },
      {
        id: 'reports',
        label: 'Reports',
        image: './assets/aistudio/Dashboard_header_with_portfolio_badges_removed-6_bba0d006.png',
        alt: 'Alderfield Studio demo workspace reports view showing the Launch Readiness Update with completed work, open tasks, deliverables awaiting review, and upcoming milestones',
      },
    ],
  },
  {
    id: 'social-command-center',
    name: 'Social Media Command Center',
    label: 'Social Media Management App',
    description:
      'See how I plan content, organize the publishing calendar, and turn post performance into monthly reports.',
    screenshots: [
      {
        id: 'overview',
        label: 'Overview',
        image: './assets/aistudio/Screenshot_2026-12-02_at_11.44.54_baa80540.png',
        alt: 'Social Media Command Center overview dashboard displaying 30-day views, engagement, followers, posts published, weekly views chart, best day to post, posting consistency, and audience by platform',
      },
      {
        id: 'content-calendar',
        label: 'Content Calendar',
        image: './assets/aistudio/Screenshot_2026-12-02_at_11.46.02_2f1811dc.png',
        alt: 'Social Media Command Center content calendar view with pipeline status counts, month, pipeline, and list view switches, and a monthly publishing calendar synced with Notion',
      },
    ],
  },
];

const ADDITIONAL_SUPPORT_ITEMS: AdditionalSupportItem[] = [
  {
    title: 'Virtual Assistance',
    description:
      'I keep your calendar, meeting notes, and follow-ups organized so you know what needs attention next.',
    icon: Calendar,
    cardClassName: 'bg-[#FFFDF5] border-[#D8C7A6]/60',
    iconWrapperClassName: 'bg-[#FFF3C7] border-[#D8C7A6]/60 text-[#7C5F2B]',
  },
  {
    title: 'CRM Setup & Support',
    description:
      'I organize your HubSpot contacts and set up a pipeline so you can see who owns each inquiry and when to follow up.',
    icon: Workflow,
    cardClassName: 'bg-[#FFFDF5] border-[#D8C7A6]/60',
    iconWrapperClassName: 'bg-[#FFF3C7] border-[#D8C7A6]/60 text-[#7C5F2B]',
  },
];

const REVEAL_TRANSITION = {
  duration: 0.3,
  ease: [0.22, 1, 0.36, 1] as const,
};

const WORKFLOW_LIST_VARIANTS = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.05,
    },
  },
};

const WORKFLOW_STEP_VARIANTS = {
  hidden: { opacity: 0, y: 8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: REVEAL_TRANSITION,
  },
};

export const SystemsDeepDive: React.FC<SystemsDeepDiveProps> = () => {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [activeAppId, setActiveAppId] = useState<AppPreview['id']>('workspace');
  const [activeScreenshotId, setActiveScreenshotId] = useState<string>(
    APP_PREVIEWS[0].screenshots[0]?.id ?? ''
  );
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [isZoomed, setIsZoomed] = useState(false);
  const appTabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const screenshotTabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  const activeApp = APP_PREVIEWS.find((app) => app.id === activeAppId) ?? APP_PREVIEWS[0];
  const activeScreenshot =
    activeApp.screenshots.find((shot) => shot.id === activeScreenshotId) ??
    activeApp.screenshots[0] ??
    null;

  const selectApp = (nextApp: AppPreview) => {
    setActiveAppId(nextApp.id);
    setActiveScreenshotId(nextApp.screenshots[0]?.id ?? '');
    screenshotTabRefs.current.length = nextApp.screenshots.length;
  };

  // Warm the image cache so mouse and keyboard app and screenshot crossfades transition smoothly
  useEffect(() => {
    APP_PREVIEWS.forEach((app) => {
      app.screenshots.forEach((shot) => {
        const preload = new Image();
        preload.src = shot.image;
      });
    });
  }, []);

  useEffect(() => {
    if (!isLightboxOpen) {
      setIsZoomed(false);
      return;
    }

    closeButtonRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsLightboxOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isLightboxOpen]);

  const getNextTabIndex = (key: string, currentIndex: number, count: number): number | null => {
    if (count <= 1) return null;
    if (key === 'ArrowRight') return (currentIndex + 1) % count;
    if (key === 'ArrowLeft') return (currentIndex - 1 + count) % count;
    if (key === 'Home') return 0;
    if (key === 'End') return count - 1;
    return null;
  };

  const handleAppTabKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    currentIndex: number
  ) => {
    const nextIndex = getNextTabIndex(event.key, currentIndex, APP_PREVIEWS.length);
    if (nextIndex !== null) {
      event.preventDefault();
      selectApp(APP_PREVIEWS[nextIndex]);
      appTabRefs.current[nextIndex]?.focus();
    }
  };

  const handleScreenshotTabKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    currentIndex: number
  ) => {
    const nextIndex = getNextTabIndex(event.key, currentIndex, activeApp.screenshots.length);
    if (nextIndex !== null) {
      event.preventDefault();
      setActiveScreenshotId(activeApp.screenshots[nextIndex].id);
      screenshotTabRefs.current[nextIndex]?.focus();
    }
  };

  const lightboxCaption = activeScreenshot
    ? activeApp.previewLabel
      ? `${activeScreenshot.label} · ${activeApp.previewLabel}`
      : `${activeApp.name} · ${activeScreenshot.label}`
    : '';

  return (
    <section id="systems" className="py-12 sm:py-20 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={prefersReducedMotion ? { duration: 0 } : REVEAL_TRANSITION}
          className="text-center max-w-2xl mx-auto mb-8 sm:mb-10"
        >
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#FFFFFF] mb-3">
            Behind the Work
          </h2>
          <p className="text-base sm:text-lg text-[#FFFFFF]/90 font-normal leading-relaxed">
            How I work with clients, from the first conversation to delivery and follow-up.
          </p>
        </motion.div>

        {/* Pale Yellow Main Panel */}
        <div className="bg-[#FFF3C7] rounded-3xl p-6 sm:p-10 md:p-12 lg:p-14 border-2 border-[#2D2424]/10 butter-card-shadow text-[#2D2424]">
          {/* Two-column desktop layout: Workflow (left) + Workspace preview (right) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Column: Five Always-Visible Workflow Steps */}
            <div className="lg:col-span-5">
              <motion.ol
                initial={prefersReducedMotion ? false : 'hidden'}
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                variants={prefersReducedMotion ? undefined : WORKFLOW_LIST_VARIANTS}
                className="divide-y divide-[#2D2424]/12"
              >
                {WORKFLOW_STEPS.map((step) => (
                  <motion.li
                    key={step.number}
                    variants={prefersReducedMotion ? undefined : WORKFLOW_STEP_VARIANTS}
                    className="py-5 first:pt-0 last:pb-0"
                  >
                    <div className="flex items-baseline gap-3.5">
                      <span
                        aria-hidden="true"
                        className="font-editorial italic text-lg font-semibold text-[#B45368] shrink-0 tabular-nums"
                      >
                        {step.number}
                      </span>
                      <div>
                        <h3 className="font-display text-lg sm:text-xl font-bold text-[#2D2424] leading-snug mb-1.5">
                          {step.title}
                        </h3>
                        <p className="text-sm text-[#2D2424]/80 leading-relaxed">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  </motion.li>
                ))}
              </motion.ol>
            </div>

            {/* Right Column: Interactive App Preview Panel */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={prefersReducedMotion ? { duration: 0 } : REVEAL_TRANSITION}
              className="lg:col-span-7 space-y-4 sm:space-y-5"
            >
              <div className="space-y-3.5">
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#2D2424] leading-tight">
                  A look inside my apps
                </h3>

                {/* Main App Tabs */}
                <div
                  role="tablist"
                  aria-label="Portfolio apps"
                  className="inline-flex flex-wrap items-stretch gap-1.5 p-1.5 rounded-2xl bg-[#FFF9E6] border border-[#2D2424]/12 max-w-full"
                >
                  {APP_PREVIEWS.map((app, index) => {
                    const isActive = app.id === activeApp.id;
                    return (
                      <button
                        key={app.id}
                        ref={(el) => {
                          appTabRefs.current[index] = el;
                        }}
                        type="button"
                        role="tab"
                        id={`app-tab-${app.id}`}
                        aria-selected={isActive}
                        aria-controls={`app-panel-${app.id}`}
                        tabIndex={isActive ? 0 : -1}
                        onClick={() => selectApp(app)}
                        onKeyDown={(event) => handleAppTabKeyDown(event, index)}
                        className={`px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-normal text-left sm:text-center leading-snug transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D2424]/50 focus-visible:ring-offset-1 ${
                          isActive
                            ? 'bg-[#2D2424] text-[#FFF3C7] shadow-xs'
                            : 'text-[#2D2424]/75 hover:text-[#2D2424] hover:bg-[#FFF3C7]/70'
                        }`}
                      >
                        {app.name}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Active App Panel */}
              <div
                role="tabpanel"
                id={`app-panel-${activeApp.id}`}
                aria-labelledby={`app-tab-${activeApp.id}`}
                className="space-y-4"
              >
                {/* Reserve height across all app descriptions to keep preview position stable */}
                <div className="grid">
                  {APP_PREVIEWS.map((app) => (
                    <div
                      key={`spacer-${app.id}`}
                      aria-hidden="true"
                      className="col-start-1 row-start-1 invisible pointer-events-none select-none"
                    >
                      <p className="text-xs font-semibold uppercase tracking-wider mb-1">
                        {app.label}
                      </p>
                      <p className="text-sm sm:text-[15px] leading-relaxed">{app.description}</p>
                    </div>
                  ))}

                  {prefersReducedMotion ? (
                    <div key={activeApp.id} className="col-start-1 row-start-1">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#B45368] mb-1">
                        {activeApp.label}
                      </p>
                      <p className="text-sm sm:text-[15px] text-[#2D2424]/80 leading-relaxed">
                        {activeApp.description}
                      </p>
                    </div>
                  ) : (
                    <AnimatePresence initial={false}>
                      <motion.div
                        key={activeApp.id}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2, ease: 'easeOut' }}
                        className="col-start-1 row-start-1"
                      >
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#B45368] mb-1">
                          {activeApp.label}
                        </p>
                        <p className="text-sm sm:text-[15px] text-[#2D2424]/80 leading-relaxed">
                          {activeApp.description}
                        </p>
                      </motion.div>
                    </AnimatePresence>
                  )}
                </div>

                {/* Screenshot Gallery (rendered only when the selected app has screenshots) */}
                {activeScreenshot && (
                  <div className="bg-[#FFFFFF] rounded-2xl border border-[#2D2424]/12 p-3 sm:p-4 shadow-sm space-y-3">
                    {(activeApp.screenshots.length > 1 || activeApp.previewLabel) && (
                      <div className="flex flex-wrap items-center justify-between gap-2.5">
                        {activeApp.screenshots.length > 1 && (
                          <div
                            role="tablist"
                            aria-label={`${activeApp.name} screenshots`}
                            className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#FFF9E6] border border-[#2D2424]/10 max-w-full"
                          >
                            {activeApp.screenshots.map((shot, index) => {
                              const isActive = shot.id === activeScreenshot.id;
                              return (
                                <button
                                  key={shot.id}
                                  ref={(el) => {
                                    screenshotTabRefs.current[index] = el;
                                  }}
                                  type="button"
                                  role="tab"
                                  id={`${activeApp.id}-tab-${shot.id}`}
                                  aria-selected={isActive}
                                  aria-controls={`${activeApp.id}-panel-${shot.id}`}
                                  tabIndex={isActive ? 0 : -1}
                                  onClick={() => setActiveScreenshotId(shot.id)}
                                  onKeyDown={(event) => handleScreenshotTabKeyDown(event, index)}
                                  className={`px-3 sm:px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold whitespace-normal text-left sm:text-center leading-snug transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D2424]/50 focus-visible:ring-offset-1 ${
                                    isActive
                                      ? 'bg-[#FFF3C7] text-[#2D2424] border border-[#2D2424]/15 shadow-xs'
                                      : 'text-[#2D2424]/70 hover:text-[#2D2424] border border-transparent'
                                  }`}
                                >
                                  {shot.label}
                                </button>
                              );
                            })}
                          </div>
                        )}

                        {activeApp.previewLabel && (
                          <span className="text-xs font-medium text-[#2D2424]/65 tracking-wide ml-auto">
                            {activeApp.previewLabel}
                          </span>
                        )}
                      </div>
                    )}

                    {/* Active Uncropped Screenshot Frame with Reserved Aspect Ratio */}
                    <div
                      role={activeApp.screenshots.length > 1 ? 'tabpanel' : undefined}
                      id={
                        activeApp.screenshots.length > 1
                          ? `${activeApp.id}-panel-${activeScreenshot.id}`
                          : undefined
                      }
                      aria-labelledby={
                        activeApp.screenshots.length > 1
                          ? `${activeApp.id}-tab-${activeScreenshot.id}`
                          : undefined
                      }
                      tabIndex={activeApp.screenshots.length > 1 ? 0 : undefined}
                      className="rounded-xl overflow-hidden border border-[#2D2424]/10 bg-[#FFFFFF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E892A2]"
                    >
                      <button
                        type="button"
                        onClick={() => setIsLightboxOpen(true)}
                        aria-label={`Enlarge ${activeScreenshot.label} preview of ${activeApp.name}`}
                        className="relative w-full aspect-[1394/1128] block bg-[#FFFFFF] cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#E892A2]"
                      >
                        {prefersReducedMotion ? (
                          <img
                            key={`${activeApp.id}-${activeScreenshot.id}`}
                            src={activeScreenshot.image}
                            alt={activeScreenshot.alt}
                            className="absolute inset-0 w-full h-full block object-contain bg-[#FFFFFF]"
                          />
                        ) : (
                          <AnimatePresence initial={false}>
                            <motion.img
                              key={`${activeApp.id}-${activeScreenshot.id}`}
                              src={activeScreenshot.image}
                              alt={activeScreenshot.alt}
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              exit={{ opacity: 0 }}
                              transition={{ duration: 0.2, ease: 'easeOut' }}
                              className="absolute inset-0 w-full h-full block object-contain bg-[#FFFFFF]"
                            />
                          </AnimatePresence>
                        )}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </div>

          {/* Additional Support Row */}
          <div className="mt-10 sm:mt-12 pt-8 sm:pt-10 border-t border-[#2D2424]/12">
            <motion.h3
              initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={prefersReducedMotion ? { duration: 0 } : REVEAL_TRANSITION}
              className="font-display text-xl sm:text-2xl font-bold text-[#2D2424] mb-4 sm:mb-5"
            >
              Additional Support
            </motion.h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 items-stretch">
              {ADDITIONAL_SUPPORT_ITEMS.map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.title}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : { ...REVEAL_TRANSITION, delay: index * 0.08 }
                    }
                    className={`h-full flex flex-col rounded-2xl border p-5 sm:p-6 shadow-sm ${item.cardClassName}`}
                  >
                    <div className="flex items-center gap-3 mb-2.5">
                      <span
                        aria-hidden="true"
                        className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 shadow-xs ${item.iconWrapperClassName}`}
                      >
                        <Icon className="w-4 h-4" aria-hidden={true} />
                      </span>
                      <h4 className="font-display text-base sm:text-lg font-bold text-[#2D2424] leading-snug">
                        {item.title}
                      </h4>
                    </div>
                    <p className="text-sm text-[#2D2424]/80 leading-relaxed">
                      {item.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={prefersReducedMotion ? { duration: 0 } : REVEAL_TRANSITION}
              className="text-xs sm:text-sm text-[#2D2424]/75 mt-4 leading-relaxed"
            >
              Add either service to your project, or book CRM setup on its own.
            </motion.p>
          </div>
        </div>
      </div>

      {/* Enlarged Preview Dialog */}
      {isLightboxOpen && activeScreenshot && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxCaption}
          onClick={() => setIsLightboxOpen(false)}
          className="fixed inset-0 z-[60] bg-[#2D2424]/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 cursor-zoom-out"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="relative w-full max-w-5xl max-h-[92vh] bg-[#FFF3C7] rounded-3xl border-2 border-[#2D2424]/20 p-3 sm:p-4 shadow-2xl flex flex-col cursor-default"
          >
            <div className="flex items-center justify-between gap-2 mb-2 shrink-0">
              <span className="text-xs font-medium text-[#2D2424]/75 pl-1">
                {lightboxCaption}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsZoomed((prev) => !prev)}
                  aria-label={isZoomed ? 'Fit preview to window' : 'Zoom in preview'}
                  className="px-3 py-1.5 rounded-full bg-[#FFFFFF] text-[#2D2424]/85 hover:text-[#2D2424] border border-[#2D2424]/15 shadow-sm cursor-pointer flex items-center gap-1.5 text-xs font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D2424]/50"
                >
                  {isZoomed ? (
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
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => setIsLightboxOpen(false)}
                  aria-label="Close enlarged preview"
                  className="p-1.5 rounded-full bg-[#FFFFFF] text-[#2D2424]/80 hover:text-[#2D2424] border border-[#2D2424]/15 shadow-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D2424]/50"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div
              onClick={() => setIsZoomed((prev) => !prev)}
              className={`rounded-2xl border border-[#2D2424]/10 bg-[#FFFFFF] ${
                isZoomed
                  ? 'overflow-auto max-h-[78vh] p-2 cursor-zoom-out'
                  : 'overflow-hidden flex items-center justify-center cursor-zoom-in'
              }`}
            >
              <img
                src={activeScreenshot.image}
                alt={activeScreenshot.alt}
                className={
                  isZoomed
                    ? 'w-[180%] sm:w-[150%] max-w-none h-auto block object-contain'
                    : 'max-h-[78vh] w-auto max-w-full object-contain block'
                }
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
