import { getCollection } from "astro:content";
import { parseDateYYMMDD, formatDateISO } from "./util--date";

/**
 * Formats a string for use in URLs:
 * - Converts to lowercase
 * - Replaces spaces with dashes
 * - Removes special characters
 * - Handles multiple consecutive spaces/dashes
 *
 * @param text The text to format
 * @returns URL-friendly string
 */
export function slugify(text: string): string {
  return text
    // .toLowerCase() // Convert to lowercase
    // .trim() // Remove leading/trailing spaces
    // .replace(/[\s_]+/g, "-") // Replace spaces and underscores with single dash
    // .replace(/[^\w\-]+/g, "") // Remove all non-word chars except dashes

    // .replace(/\-\-+/g, "-") // Replace multiple dashes with single dash
    // .replace(/^-+/, "") // Remove leading dashes
    // .replace(/-+$/, ""); // Remove trailing dashes

    // slugify
    .toLowerCase()
    .trim()
    // Remove all characters except word chars, spaces, and hyphens (i.e., remove punctuation and symbols)
    .replace(/[^\w\s-]/g, "")
    // Replace one or more spaces, underscores, or hyphens with a single hyphen
    .replace(/[\s_-]+/g, "-")
    // Remove leading and trailing hyphens
    .replace(/^-+|-+$/g, "");
}

/**
 * Fetches all blog posts, sorts them by date, and filters out drafts.
 */
export async function getAllPosts() {
  const allPosts = await getCollection("blog");

  const sortedPosts = allPosts.sort((a, b) => {
    const dateA = parseDateYYMMDD(a.data.pubDate || new Date());
    const dateB = parseDateYYMMDD(b.data.pubDate || new Date());
    return dateB.getTime() - dateA.getTime();
  });

  const publishedPosts = sortedPosts.filter((post) => !post.data.draft);
  return publishedPosts;
}

/**
 * Gets all posts with a specific tag.
 * @param {string} tag - The tag to filter by.
 */
export async function getPostsByTag(tag: string) {
  const allPosts = await getAllPosts();
  const lowercaseTag = tag.toLowerCase();
  return allPosts.filter(
    (post) =>
      post.data.tags &&
      post.data.tags.some((t) => t.toLowerCase() === lowercaseTag)
  );
}

/**
 * Generates a sorted list of unique tags with their counts.
 */
export async function getAllTags() {
  const allPosts = await getAllPosts();
  const allTags = allPosts.flatMap((post) => post.data.tags || []);

  const tagCounts: Record<string, number> = {};
  allTags.forEach((tag) => {
    tagCounts[tag] = (tagCounts[tag] || 0) + 1;
  });

  return Object.entries(tagCounts)
    .sort(([a], [b]) => a.localeCompare(b))
    .reduce((acc, [tag, count]) => ({ ...acc, [tag]: count }), {});
}

import type { CollectionEntry } from "astro:content";

/**
 * Gets the filename from a blog entry
 * @param entry The blog collection entry
 * @returns The filename (e.g., "250410-things-to-consider-web-design")
 */
export function getBlogFilename(entry: CollectionEntry<"blog">): string {
  const parts = entry.id.split("/");
  return parts[parts.length - 1]; // Last part is the filename
}

/**
 * Generates the full URL for a blog post
 * @param entry The blog collection entry
 * @returns The full URL path (e.g., "/blog/250410-things-to-consider-web-design")
 */
export function getBlogFullUrl(entry: CollectionEntry<"blog">): string {
  return `/blog/${getBlogFilename(entry)}`;
}

/**
 * Parses a blog URL to get the filename
 * @param url The blog URL
 * @returns The filename
 */
export function parseBlogUrl(url: string): string {
  const parts = url.split("/");
  return parts[parts.length - 1];
}

/**
 * Gets all unique categories from blog entries
 * @param posts Array of blog entries
 * @returns Array of unique categories
 */
export function getAllCategories(posts: CollectionEntry<"blog">[]): string[] {
  const categories = posts.map((post) => post.data.category);
  return [...new Set(categories)].sort();
}

/**
 * Gets all unique tags from blog entries
 * @param posts Array of blog entries
 * @returns Array of unique tags
 */
/* export function getAllTags(posts: CollectionEntry<"blog">[]): string[] {
  const tags = posts.flatMap((post) => post.data.tags || []);
  return [...new Set(tags)].sort();
} */

/**
 * Gets the category URL
 * @param category The category name
 * @returns The category URL path
 */
export function getCategoryUrl(category: string): string {
  return `/blog/category/${slugify(category)}`;
}

/**
 * Gets the tag URL
 * @param tag The tag name
 * @returns The tag URL path
 */
export function getTagUrl(tag: string): string {
  return `/blog/tag/${slugify(tag)}`;
}

/**
 * Calculates the estimated reading time for a post based on word count.
 * Average reading speed is approximately 200 words per minute.
 * @param wordCount The number of words in the post
 * @returns The estimated reading time in minutes
 */
export function calculateReadingTime(wordCount: number): number {
  return Math.ceil(wordCount / 200);
}

/**
 * Estimates reading time from raw content string.
 * @param content The raw content string
 * @returns The estimated reading time in minutes
 */
export function estimateReadingTime(content: string): number {
  // Remove markdown syntax and count words
  const plainText = content
    .replace(/```[\s\S]*?```/g, '') // Remove code blocks
    .replace(/`[^`]*`/g, '') // Remove inline code
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1') // Replace links with text
    .replace(/!\[[^\]]*\]\([^)]+\)/g, '') // Remove images
    .replace(/#{1,6}\s+/g, '') // Remove heading markers
    .replace(/\*{1,3}([^*]+)\*{1,3}/g, '$1') // Remove bold/italic markers
    .replace(/\|[^|]*\|/g, '') // Remove table rows
    .replace(/^[\-\*]\s+/gm, '') // Remove list markers
    .replace(/^[0-9]+\.\s+/gm, '') // Remove numbered list markers
    .replace(/\n\n+/g, '\n') // Replace multiple newlines with single
    .trim();
  
  const wordCount = plainText.split(/\s+/).filter(word => word.length > 0).length;
  return calculateReadingTime(wordCount);
}

/**
 * Generates a slug from a title if not provided.
 * @param title The title to convert to slug
 * @param existingSlug Optional existing slug to use
 * @returns The slug
 */
export function generateSlug(title: string, existingSlug?: string): string {
  return existingSlug || slugify(title);
}

/**
 * Gets the post slug from a blog entry.
 * @param entry The blog collection entry
 * @returns The slug
 */
export function getPostSlug(entry: CollectionEntry<"blog">): string {
  return entry.data.slug || generateSlug(entry.data.title || '');
}

/**
 * Gets the post URL from a blog entry.
 * @param entry The blog collection entry
 * @returns The post URL path
 */
export function getPostUrl(entry: CollectionEntry<"blog">): string {
  const slug = getPostSlug(entry);
  return `/blog/${slug}`;
}

/**
 * Gets related posts based on tags.
 * @param currentPostSlug The slug of the current post
 * @param allPosts Array of all blog posts
 * @param maxResults Maximum number of related posts to return
 * @returns Array of related post entries
 */
export async function getRelatedPosts(
  currentPostSlug: string,
  maxResults: number = 5
): Promise<CollectionEntry<"blog">[]> {
  const allPosts = await getAllPosts();
  const currentPost = allPosts.find(post => getPostSlug(post) === currentPostSlug);
  
  if (!currentPost || !currentPost.data.tags) {
    return [];
  }
  
  const currentTags = new Set(currentPost.data.tags.map(t => t.toLowerCase()));
  
  const scoredPosts = allPosts
    .filter(post => getPostSlug(post) !== currentPostSlug)
    .map(post => {
      if (!post.data.tags) return null;
      
      const postTags = new Set(post.data.tags.map(t => t.toLowerCase()));
      const matchCount = [...currentTags].filter(tag => postTags.has(tag)).length;
      
      return {
        post,
        score: matchCount,
      };
    })
    .filter(item => item !== null)
    .sort((a, b) => b.score - a.score)
    .slice(0, maxResults)
    .map(item => item!.post);
  
  return scoredPosts;
}

/**
 * Gets all unique tags with their counts from posts.
 * @param posts Array of blog posts
 * @returns Record of tag names to their counts
 */
export function getTagCounts(posts: CollectionEntry<"blog">[]): Record<string, number> {
  const allTags = posts.flatMap((post) => post.data.tags || []);
  
  const tagCounts: Record<string, number> = {};
  allTags.forEach((tag) => {
    tagCounts[tag] = (tagCounts[tag] || 0) + 1;
  });
  
  return tagCounts;
}

/**
 * Gets all unique categories with their counts from posts.
 * @param posts Array of blog posts
 * @returns Record of category names to their counts
 */
export function getCategoryCounts(posts: CollectionEntry<"blog">[]): Record<string, number> {
  const allCategories = posts
    .map((post) => post.data.category || 'General')
    .filter(Boolean);
  
  const categoryCounts: Record<string, number> = {};
  allCategories.forEach((category) => {
    categoryCounts[category] = (categoryCounts[category] || 0) + 1;
  });
  
  return categoryCounts;
}

/**
 * Formats a date for display, with fallback options.
 * @param date The date to format
 * @param format The desired format ('iso', 'yyymmdd', or 'human')
 * @returns The formatted date string
 */
export function formatDisplayDate(date: Date | null | undefined, format: 'iso' | 'yyymmdd' | 'human' = 'iso'): string {
  if (!date) return '';
  
  switch (format) {
    case 'iso':
      return formatDateISO(date);
    case 'yyymmdd':
      return formatDateYYMMDD(date);
    case 'human':
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
    default:
      return formatDateISO(date);
  }
}

/**
 * Gets the post metadata for SEO purposes.
 * @param entry The blog collection entry
 * @returns Object containing SEO metadata
 */
export function getPostSEO(entry: CollectionEntry<"blog">) {
  return {
    title: entry.data.title || '',
    description: entry.data.description || '',
    image: entry.data.coverImage || entry.data.thumbnail || '',
    date: entry.data.pubDate || entry.data.created_date,
    modifiedDate: entry.data.modDate,
    tags: entry.data.tags || [],
    keywords: entry.data.keywords || [],
  };
}
