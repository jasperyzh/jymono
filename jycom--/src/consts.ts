/**
 * Site Configuration
 * Place all global site data in this file.
 * Import throughout the site: import { SITE_CONFIG } from '@/consts';
 *
 * Usage:
 * const siteTitle = SITE_CONFIG.site.title;
 * const githubUrl = SITE_CONFIG.social.github;
 */

import type { SiteConfig } from "@/index";

const JOURNAL_BASE_PATH = import.meta.env.JOURNAL_BASE_PATH;

// Asset URL paths (for browser/client-side)
// Note: These map to symlinked directories in public/assets for local dev,
// or synced content in src/content/* for CI/CD builds
export const ASSETS_PATH = {
  // basePath: "/assets",
  // Use symlink path if JOURNAL_BASE_PATH is set (local dev), otherwise use synced content (CI/CD)
  blog: JOURNAL_BASE_PATH
    ? `${JOURNAL_BASE_PATH}/jycom--`
    : "src/content/blog",
  toolstack: JOURNAL_BASE_PATH
    ? `${JOURNAL_BASE_PATH}/jycom--/toolstack--`
    : "src/content/toolstack",
  images: "/assets/assets--",
  // logos: "/assets",
  // fonts: "/assets/fonts",
} as const;


export const SITE_CONFIG: SiteConfig = {
  site: {
    title: "JasperYong.com",
    description:
      "A portfolio site of Jasper's work. Based in KL, Malaysia. Currently Freelancing around town.",
  },
  social: {
    facebook: "https://www.facebook.com/jasp.yzh",
    instagram: "https://www.instagram.com/jasperyzh/",
    linkedin: "https://www.linkedin.com/in/jaspery/",
    github: "https://github.com/jasperyzh",
  },
  blog: {
    posts_per_page: 10,
  },
};


/**
 * Site configuration type definitions
 * Defines the structure for site-wide configuration
 */
export interface SiteConfig {
  site: {
    title: string;
    description: string;
  };
  social: {
    facebook: string;
    instagram: string;
    linkedin: string;
    github: string;
  };
  blog: {
    posts_per_page: number;
  };
}
export interface SEOConfig {
  title: string;
  description: string;
  image?: string;
  url?: string;
}
/**
 * Blog-related type definitions
 * Centralizes all blog post, category, and tag types
 */
export interface BlogPost {
  title: string;
  description?: string;
  pubDate: Date;
  modDate?: Date;
  tags?: string[];
  category?: string;
  thumbnail?: string;
  draft?: boolean;
}
export interface BlogPostMeta {
  id: string;
  slug: string;
  url: string;
}
export interface Category {
  name: string;
  slug: string;
  count: number;
}
export interface Tag {
  name: string;
  slug: string;
  count: number;
}
export interface BlogStats {
  totalPosts: number;
  totalCategories: number;
  totalTags: number;
  lastUpdated: Date;
}
