import type React from 'react';
import type { PortfolioCategory } from '../types';

export type SectionId = 'about' | 'pillars' | 'works' | 'systems' | 'tools' | 'contact';

export const VALID_SECTION_IDS: readonly SectionId[] = [
  'about',
  'pillars',
  'works',
  'systems',
  'tools',
  'contact',
] as const;

export const FOLDER_TO_CATEGORY: Record<string, PortfolioCategory> = {
  'social-content-strategy': 'social',
  'writing-seo': 'writing',
  'brand-web-design': 'web',
  'video-ai-content': 'video',
  'systems-operations': 'systems',
};

export const CATEGORY_TO_FOLDER: Record<PortfolioCategory, string> = {
  social: 'social-content-strategy',
  writing: 'writing-seo',
  web: 'brand-web-design',
  video: 'video-ai-content',
  systems: 'systems-operations',
};

export function getBasePath(): string {
  if (typeof window === 'undefined') return './';
  const pathname = window.location.pathname || '/';
  if (pathname.endsWith('/') || pathname.endsWith('.html')) {
    return pathname;
  }
  return `${pathname}/`;
}

export function getRootHref(): string {
  return getBasePath();
}

export function getSectionHref(sectionId: SectionId): string {
  return `${getBasePath()}#${sectionId}`;
}

export function getFolderHref(category: PortfolioCategory): string {
  const slug = CATEGORY_TO_FOLDER[category];
  return `${getBasePath()}?folder=${slug}#works`;
}

export function isModifiedLinkClick(event: React.MouseEvent<HTMLAnchorElement>): boolean {
  return (
    event.defaultPrevented ||
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey
  );
}

export function parseLocationState(): {
  category: PortfolioCategory;
  hasValidFolderParam: boolean;
  targetSection: SectionId | null;
} {
  if (typeof window === 'undefined') {
    return { category: 'social', hasValidFolderParam: false, targetSection: null };
  }

  const params = new URLSearchParams(window.location.search);
  const rawFolder = params.get('folder')?.trim().toLowerCase() ?? '';
  const mappedCategory = FOLDER_TO_CATEGORY[rawFolder];
  const hasValidFolderParam = Boolean(mappedCategory);
  const category: PortfolioCategory = mappedCategory ?? 'social';

  const rawHash = window.location.hash.replace(/^#/, '').trim().toLowerCase();
  const isValidSection = (VALID_SECTION_IDS as readonly string[]).includes(rawHash);
  const targetSection: SectionId | null = isValidSection
    ? (rawHash as SectionId)
    : hasValidFolderParam
      ? 'works'
      : null;

  return { category, hasValidFolderParam, targetSection };
}

export function getStickyHeaderHeight(): number {
  if (typeof document === 'undefined') return 88;
  const header = document.querySelector('header');
  const nav = header?.querySelector('nav');
  if (nav) {
    // Use the nav bar height plus vertical header padding (py-2.5 = 20px)
    // so an open mobile dropdown never inflates the offset.
    return Math.ceil(nav.getBoundingClientRect().height) + 20;
  }
  if (header) {
    return Math.ceil(header.getBoundingClientRect().height);
  }
  return 88;
}

export function scrollToSectionId(
  sectionId: SectionId,
  behavior: 'smooth' | 'instant' = 'smooth'
): boolean {
  if (typeof document === 'undefined') return false;
  const element = document.getElementById(sectionId);
  if (!element) return false;

  const headerOffset = getStickyHeaderHeight();
  const targetTop = Math.max(
    0,
    Math.round(window.scrollY + element.getBoundingClientRect().top - headerOffset)
  );

  if (behavior === 'instant') {
    const html = document.documentElement;
    const prevScrollBehavior = html.style.scrollBehavior;
    html.style.scrollBehavior = 'auto';
    window.scrollTo(0, targetTop);
    requestAnimationFrame(() => {
      html.style.scrollBehavior = prevScrollBehavior;
    });
  } else {
    window.scrollTo({ top: targetTop, behavior: 'smooth' });
  }

  return true;
}

export function scrollToPageTop(behavior: 'smooth' | 'instant' = 'smooth'): void {
  if (typeof document === 'undefined') return;

  if (behavior === 'instant') {
    const html = document.documentElement;
    const prevScrollBehavior = html.style.scrollBehavior;
    html.style.scrollBehavior = 'auto';
    window.scrollTo(0, 0);
    requestAnimationFrame(() => {
      html.style.scrollBehavior = prevScrollBehavior;
    });
  } else {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
