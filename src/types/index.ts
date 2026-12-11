export type PortfolioCategory = 'social' | 'writing' | 'web' | 'video' | 'systems';

export interface ProjectItem {
  id: string;
  title: string;
  category: PortfolioCategory;
  categoryLabel: string;
  client: string;
  year: string;
  location?: string;
  tagline: string;
  image: string;
  fallbackGradient?: string;
  accentColor: string;
  tags?: string[];
  summaryBadge?: string;
  deliverables: string[];
  objective: string;
  description: string;
  highlights: (string | { title: string; description: string; inline?: boolean })[];
  metrics?: { label: string; value: string; description?: string }[];
  liveUrl?: string;
  mockupType: 'mobile-carousel' | 'desktop-web' | 'dashboard' | 'editorial' | 'video' | 'writing' | 'merriespace' | 'studio-merisse';
  galleryImages?: { url: string; caption: string }[];
  clientTestimonial?: { quote: string; author: string; role: string };
  role?: string;
  collaborationNote?: string;
  isAiGenerated?: boolean;
  readingSamples?: { title: string; type: string; excerpt: string; url?: string }[];
  carouselSets?: {
    title: string;
    description: string;
    slides: { url: string; caption?: string }[];
  }[];
  calendarExample?: {
    topic: string;
    pillar: string;
    platform: string;
    format: string;
    caption: string;
    status: string;
    publishDate: string;
    liveLink?: string;
  };
  repurposingFlow?: {
    originalSource: string;
    selectedAngle: string;
    matchingAsset: string;
    ratio: string;
  };
  engagementDetails?: {
    purpose: string;
    activities: string[];
    examples: { platform: string; context: string; interaction: string }[];
    activityTracking: string;
    outcomes: { label: string; value: string }[];
  };
  videoDetails?: {
    format: string;
    tools: string[];
    scriptConcept?: string;
    scriptText?: string;
    visualDirection?: string;
    resultImage?: string;
    aiDisclosure?: string;
  };
  brandGuideDetails?: {
    brandName: string;
    scope: string[];
    pages: { title: string; description: string; previewUrl?: string }[];
    practicalApplication: string;
  };
  relatedLinks?: {
    label: string;
    targetId: string;
    targetCategory: PortfolioCategory;
  }[];
  buttonLabel?: string;
  webShowcaseProjects?: {
    id: string;
    title: string;
    client: string;
    year: string;
    description: string;
    image: string;
    liveUrl?: string;
    role: string;
    highlights: string[];
    metrics?: { label: string; value: string }[];
  }[];
}

export interface PillarItem {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  capabilities: string[];
  deliverables: string[];
  badge: string;
}

export interface ToolItem {
  name: string;
  category:
    | 'DESIGN'
    | 'VIDEO'
    | 'COORDINATION'
    | 'CLIENT OPERATIONS'
    | 'PRODUCTIVITY'
    | 'CRM'
    | 'SOCIAL MEDIA'
    | 'AI';
  description: string;
  iconName: string;
}
