/**
 * Site Configuration
 * Place all global site data in this file.
 * Import throughout the site: import { SITE_CONFIG } from '@/consts';
 */

// import type { SiteConfig } from "./types.ts";

export const ASSETS_PATH = "/assets";

/**
 * Extract filename from import.meta.url
 * @param {string} url - import.meta.url
 * @returns {string} Filename without extension
 */
export function getFilename(url: string): string {
  const pathname = new URL(url).pathname;
  return (
    pathname
      .split("/")
      .pop()
      ?.replace(/\.astro$/, "") || ""
  );
}

// export const SITE_CONFIG: SiteConfig = {
//   site: {
//     title: "JasperYong.com",
//     description:
//       "A portfolio site of Jasper's work. Based in KL, Malaysia. Currently Freelancing around town.",
//     year: 2026,
//   },
//   social: {
//     facebook: "https://www.facebook.com/jasp.yzh",
//     instagram: "https://www.instagram.com/jasperyzh/",
//     linkedin: "https://www.linkedin.com/in/jaspery/",
//     github: "https://github.com/jasperyzh",
//   },
//   blog: {
//     posts_per_page: 5,
//   },
// };
