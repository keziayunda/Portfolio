/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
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

export default function App() {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>('social');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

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

  const scrollToContact = () => {
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToWorks = () => {
    const worksEl = document.getElementById('works');
    if (worksEl) {
      worksEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToAbout = () => {
    const aboutEl = document.getElementById('about');
    if (aboutEl) {
      aboutEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#E892A2] text-[#2D2424] selection:bg-[#FFF3C7] selection:text-[#2D2424] relative overflow-x-hidden">
      {/* Custom Retro Pixel Cursor for Desktop */}
      <RetroCursor />

      {/* Mac Window Sticky Top Bar Navigation */}
      <TopNav onContactClick={scrollToContact} />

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
        <PillarsSection
          onSelectCategory={(cat) => {
            setActiveCategory(cat);
          }}
        />

        {/* Section 4: Interactive Portfolio Archive (Folder Tabs) */}
        <PortfolioArchive
          activeTab={activeCategory}
          onTabChange={setActiveCategory}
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
