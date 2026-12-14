/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { RetroCursor } from './components/RetroCursor';
import { TopNav } from './components/TopNav';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { PillarsSection } from './components/PillarsSection';
import { PortfolioArchive } from './components/PortfolioArchive';
import { SystemsDeepDive } from './components/SystemsDeepDive';
import { ToolsSection } from './components/ToolsSection';
import { ContactSection } from './components/ContactSection';
import { CaseStudyModal } from './components/CaseStudyModal';
import { PortfolioCategory, ProjectItem } from './types';
import { PROJECTS } from './data/portfolioData';
import {
  getFolderHref,
  getRootHref,
  getSectionHref,
  getStickyHeaderHeight,
  parseLocationState,
  scrollToPageTop,
  scrollToSectionId,
  SectionId,
} from './utils/navigation';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>(
    () => parseLocationState().category
  );
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const lastLocationRef = useRef<{ search: string; hash: string }>({
    search: typeof window !== 'undefined' ? window.location.search : '',
    hash: typeof window !== 'undefined' ? window.location.hash : '',
  });

  const pushUrl = useCallback((href: string) => {
    if (typeof window === 'undefined') return;
    const resolved = new URL(href, window.location.href);
    const currentHref = `${window.location.pathname}${window.location.search}${window.location.hash}`;
    const nextHref = `${resolved.pathname}${resolved.search}${resolved.hash}`;

    if (currentHref !== nextHref) {
      window.history.pushState(null, '', nextHref);
    }
    lastLocationRef.current = {
      search: resolved.search,
      hash: resolved.hash,
    };
  }, []);

  // On fresh visit or reload, scroll immediately to the target section once React renders it
  useEffect(() => {
    const { targetSection } = parseLocationState();
    if (!targetSection) return;

    let userInteracted = false;
    let rafId = 0;

    const markInteracted = () => {
      userInteracted = true;
    };

    const alignTarget = () => {
      if (userInteracted) return;
      scrollToSectionId(targetSection, 'instant');
    };

    window.addEventListener('wheel', markInteracted, { passive: true, once: true });
    window.addEventListener('touchstart', markInteracted, { passive: true, once: true });
    window.addEventListener('pointerdown', markInteracted, { passive: true, once: true });
    window.addEventListener('keydown', markInteracted, { passive: true, once: true });

    rafId = window.requestAnimationFrame(() => {
      alignTarget();
    });

    const t1 = window.setTimeout(alignTarget, 120);
    const t2 = window.setTimeout(alignTarget, 450);

    const handleLoad = () => {
      alignTarget();
    };
    window.addEventListener('load', handleLoad, { once: true });

    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        alignTarget();
      });
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.removeEventListener('wheel', markInteracted);
      window.removeEventListener('touchstart', markInteracted);
      window.removeEventListener('pointerdown', markInteracted);
      window.removeEventListener('keydown', markInteracted);
      window.removeEventListener('load', handleLoad);
    };
  }, []);

  // Restore section and Selected Work folder when navigating with browser Back/Forward or hash changes
  useEffect(() => {
    const syncFromUrl = () => {
      const prev = lastLocationRef.current;
      const nextSearch = window.location.search;
      const nextHash = window.location.hash;

      if (prev.search === nextSearch && prev.hash === nextHash) {
        return;
      }

      lastLocationRef.current = { search: nextSearch, hash: nextHash };
      const { category, targetSection } = parseLocationState();
      setActiveCategory(category);

      if (targetSection) {
        const sameSectionWorksSwitch =
          prev.hash.toLowerCase() === '#works' && targetSection === 'works';

        window.requestAnimationFrame(() => {
          if (sameSectionWorksSwitch) {
            const worksEl = document.getElementById('works');
            if (worksEl) {
              const offset = Math.abs(worksEl.getBoundingClientRect().top - getStickyHeaderHeight());
              if (offset > 160) {
                scrollToSectionId('works', 'smooth');
              }
            }
          } else {
            scrollToSectionId(targetSection, 'smooth');
          }
        });
      } else if (!nextSearch && !nextHash) {
        window.requestAnimationFrame(() => {
          scrollToPageTop('smooth');
        });
      }
    };

    window.addEventListener('popstate', syncFromUrl);
    window.addEventListener('hashchange', syncFromUrl);
    return () => {
      window.removeEventListener('popstate', syncFromUrl);
      window.removeEventListener('hashchange', syncFromUrl);
    };
  }, []);

  const handleNavigateSection = useCallback(
    (sectionId: SectionId) => {
      if (sectionId === 'works') {
        setActiveCategory('social');
      }
      pushUrl(getSectionHref(sectionId));
      window.requestAnimationFrame(() => {
        scrollToSectionId(sectionId, 'smooth');
      });
    },
    [pushUrl]
  );

  const handleNavigateHome = useCallback(() => {
    pushUrl(getRootHref());
    scrollToPageTop('smooth');
  }, [pushUrl]);

  const handleFolderTabChange = useCallback(
    (category: PortfolioCategory) => {
      setActiveCategory(category);
      pushUrl(getFolderHref(category));
    },
    [pushUrl]
  );

  const handlePillarSelectCategory = useCallback(
    (category: 'social' | 'web' | 'systems') => {
      setActiveCategory(category);
      pushUrl(getFolderHref(category));
      window.requestAnimationFrame(() => {
        scrollToSectionId('works', 'smooth');
      });
    },
    [pushUrl]
  );

  const handleNavigateToProject = (projectId: string, category?: PortfolioCategory) => {
    const found = PROJECTS.find((p) => p.id === projectId);
    if (found) {
      if (category) {
        setActiveCategory(category);
      } else if (found.category) {
        setActiveCategory(found.category);
      }
      setSelectedProject(found);
    }
  };

  const handleOpenProjectById = (projectId: string) => {
    handleNavigateToProject(projectId);
  };

  const scrollToContact = useCallback(() => {
    handleNavigateSection('contact');
  }, [handleNavigateSection]);

  const scrollToWorks = useCallback(() => {
    handleNavigateSection('works');
  }, [handleNavigateSection]);

  const scrollToAbout = useCallback(() => {
    handleNavigateSection('about');
  }, [handleNavigateSection]);

  return (
    <div className="min-h-screen bg-[#E892A2] text-[#2D2424] selection:bg-[#FFF3C7] selection:text-[#2D2424] relative overflow-x-hidden">
      {/* Custom Retro Pixel Cursor for Desktop */}
      <RetroCursor />

      {/* Mac Window Sticky Top Bar Navigation */}
      <TopNav
        onNavigateSection={handleNavigateSection}
        onNavigateHome={handleNavigateHome}
      />

      {/* Main Page Sections */}
      <main>
        {/* Section 1: Hero */}
        <HeroSection
          onExploreWork={scrollToWorks}
          onReadStory={scrollToAbout}
        />

        {/* Section 2: About / The Grounded Story */}
        <AboutSection />

        {/* Section 3: Three Core Pillars */}
        <PillarsSection onSelectCategory={handlePillarSelectCategory} />

        {/* Section 4: Interactive Portfolio Archive (Folder Tabs) */}
        <PortfolioArchive
          activeTab={activeCategory}
          onTabChange={handleFolderTabChange}
          onSelectProject={setSelectedProject}
        />

        {/* Systems & Operations Deep Dive */}
        <SystemsDeepDive
          onOpenProject={handleOpenProjectById}
        />

        {/* Section 5: Tools & Daily Stack */}
        <ToolsSection />

        {/* Section 6: Contact & Footer */}
        <ContactSection />
      </main>

      {/* Interactive Case Study Detail Modal */}
      <CaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onContactClick={scrollToContact}
        onNavigateToProject={handleNavigateToProject}
      />
    </div>
  );
}
