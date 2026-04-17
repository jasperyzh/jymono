import { defineCollection, z } from "astro:content";
import { file, glob } from "astro/loaders"; // Not available with legacy API
import { parseDateYYMMDD } from "@jy/util";
import { ASSETS_PATH } from "./consts";

// Define blog collection
// Directory Structure:
//   blog--/
//     ├── *.md              → Root-level files (drafts/staging, not published)
//     ├── 2026/             → Published/draft posts by year
//     ├── archived/         → Archived content
//     └── BLOG_*.md         → Planning documents
// Pattern matches all markdown files in subdirectories only
const blog = defineCollection({
  loader: glob({
    pattern: [
      "**/*.md",                     // Include all markdown files
      "!*.md",                       // Exclude root-level markdown files
      "!toolstack--/**",             // Exclude toolstack directory
      "!archived/**",                // Exclude archived directory
      "!archived--/**",              // Exclude archived-- directory
      "!BLOG_*.md",                  // Exclude planning docs
      "!SYNTHESIS_*.md",             // Exclude synthesis docs
      "!SOURCES_*.md",               // Exclude source index docs
      "!TO_REVIEW.md",               // Exclude review checklist
      "!*__*.md",                    // Exclude placeholder files (e.g., 251102-Share__.md)
      "!251102-Share__.md",          // Exclude specific root placeholders
      "!251102-Tech__.md",           // Exclude specific root placeholders
    ],
    base: ASSETS_PATH.blog,
  }),
  schema: z.object({
    // ==========================================================================
    // CORE METADATA
    // ==========================================================================
    title: z
      .string()
      .min(1, "Title is required")
      .max(100, "Title should be under 100 characters"),
    slug: z.string().optional(), // Custom URL slug, auto-generated if not provided
    description: z
      .string()
      .max(
        220,
        "For best SEO results, please keep the description under 160 characters."
      )
      .optional(),

    // ==========================================================================
    // IMAGES
    // ==========================================================================
    coverImage: z.string().optional(), // High-quality cover image for featured posts
    thumbnail: z.string().optional(), // Smaller thumbnail for card views

    // ==========================================================================
    // DATES
    // ==========================================================================
    // Accepts both YYYY-MM-DD and YYMMDD formats for backward compatibility
    created_date: z
      .preprocess(
        (arg) => parseDateYYMMDD(arg as string | number | Date),
        z.date()
      )
      .optional(),
    pubDate: z
      .preprocess(
        (arg) => parseDateYYMMDD(arg as string | number | Date),
        z.date()
      )
      .optional(), // When the post was published (can differ from created_date)
    modDate: z
      .preprocess(
        (arg) => parseDateYYMMDD(arg as string | number | Date),
        z.date()
      )
      .optional(), // Last modification date

    // ==========================================================================
    // CONTENT ORGANIZATION
    // ==========================================================================
    category: z
      .enum(["Tech", "Art", "Life", "Share", "General"], {
        errorMap: () => ({
          message: "Category must be one of: Tech, Art, Life, Share, General"
        })
      })
      .optional(),
    subcategory: z.string().optional(), // Optional subcategory for finer organization
    tags: z
      .union([
        z.array(z.string()),
        z.string().transform((value) =>
          value
            .split(" ")
            .filter((tag) => tag.startsWith("#"))
            .map((tag) => tag.substring(1))
        ),
      ])
      .optional(), // Accepts both array of strings or hashtag format
    keywords: z.array(z.string()).optional(), // SEO keywords (can differ from tags)

    // ==========================================================================
    // POST SETTINGS
    // ==========================================================================
    draft: z
      .union([z.boolean(), z.number()])
      .transform((value) => Boolean(value))
      .default(false),
    readingTime: z.number().optional(), // Estimated reading time in minutes
    featured: z.boolean().default(false), // Whether to feature this post

    // ==========================================================================
    // RELATIONSHIPS & METADATA
    // ==========================================================================
    relatedPosts: z.array(z.string()).optional(), // Array of post slugs
    comments: z.boolean().default(true), // Enable/disable comments
    toc: z.boolean().default(true), // Show table of contents
  }),
});

export const collections = { blog };
