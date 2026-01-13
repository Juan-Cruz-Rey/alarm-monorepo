/**
 * Global types shared across the monorepo
 */

// Site configuration
export interface SiteConfig {
  domain: string;
  name: string;
  languages: string[];
  defaultLanguage: string;
  verticals: VerticalsConfig;
  seo: SEOConfig;
  analytics?: AnalyticsConfig;
  features?: FeaturesConfig;
}

export interface VerticalsConfig {
  alarm?: VerticalConfig;
  timer?: VerticalConfig;
  stopwatch?: VerticalConfig;
  countdown?: VerticalConfig;
  clock?: VerticalConfig;
  dateCalculator?: VerticalConfig;
  hoursCalculator?: VerticalConfig;
  ageCalculator?: VerticalConfig;
  worldClock?: VerticalConfig;
  weekNumber?: VerticalConfig;
}

export interface VerticalConfig {
  enabled: boolean;
  priority?: number;
  featured?: boolean;
  showInNav?: boolean;
}

export interface SEOConfig {
  titleTemplate?: string;
  defaultTitle: string;
  defaultDescription: string;
  openGraph?: {
    type: string;
    locale: string;
    url: string;
    siteName: string;
  };
  twitter?: {
    handle?: string;
    cardType: string;
  };
}

export interface AnalyticsConfig {
  googleAnalytics?: string;
  googleTagManager?: string;
}

export interface FeaturesConfig {
  darkMode?: boolean;
  newsletter?: boolean;
  comments?: boolean;
}

// Language configuration
export interface LanguageConfig {
  code: string;
  name: string;
  nativeName: string;
  enabled: boolean;
  priority: number;
  status: 'complete' | 'partial' | 'machine';
  targetMarkets?: string[];
}

// Tool types
export type ToolVertical =
  | 'alarm'
  | 'timer'
  | 'stopwatch'
  | 'countdown'
  | 'clock'
  | 'calculator'
  | 'worldClock'
  | 'weekNumber';

export interface ToolMetadata {
  title: string;
  slug: string;
  description: string;
  seo: ToolSEO;
  vertical: ToolVertical;
  category: string;
  tags: string[];
  language: string;
  translationKey: string;
  publishDate: Date;
  updateDate?: Date;
  featured?: boolean;
  relatedTools?: string[];
}

export interface ToolSEO {
  title: string;
  description: string;
  keywords: string[];
  ogImage?: string;
  noindex?: boolean;
}

// Alternate language link
export interface AlternateLanguage {
  lang: string;
  url: string;
}
