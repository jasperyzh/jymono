# Blog Frontmatter Standard Template

## Purpose
This document provides a standardized frontmatter template for blog posts in the jy-- monorepo. The goal is to ensure consistency, improve SEO, and make content management easier.

---

## Schema Overview

### Current Schema (Updated)

Based on `/jycom--/src/content.config.ts`, the current schema supports:

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| `title` | string | Yes | - | Post title |
| `slug` | string | No | auto | Custom URL slug, auto-generated if not provided |
| `description` | string (max 220) | No | - | Post description (for SEO, max 160 chars recommended) |
| `coverImage` | string | No | - | High-quality cover image for featured posts |
| `thumbnail` | string | No | - | Smaller thumbnail for card views |
| `created_date` | date | No | - | When the post was originally written |
| `pubDate` | date | No | - | When the post was published (can differ from created_date) |
| `modDate` | date | No | - | Last modification date |
| `category` | enum | No | - | Main content category (Tech, Art, Life, Share, General) |
| `subcategory` | string | No | - | Optional subcategory for finer organization |
| `tags` | array/string | No | [] | Post tags |
| `keywords` | array | No | [] | SEO keywords (can differ from tags) |
| `draft` | boolean | No | false | Whether post is a draft |
| `readingTime` | number | No | - | Estimated reading time in minutes |
| `featured` | boolean | No | false | Whether to feature this post |
| `relatedPosts` | array | No | [] | Array of post slugs for related content |
| `comments` | boolean | No | true | Enable/disable comments |
| `toc` | boolean | No | true | Show table of contents |

### Date Format Support

The system now supports **both** date formats for backward compatibility:

| Format | Example | Description |
|--------|---------|-------------|
| `YYYY-MM-DD` | `"2026-01-15"` | ISO 8601 format (recommended) |
| `YYMMDD` | `"250217"` | Legacy format (automatically converted) |

Both formats are automatically parsed and converted internally.

### Utility Functions Available

The following utility functions are available in `@jy/util` and `src/util--blog`:

```typescript
// From @jy/util
import { parseDateYYMMDD, formatDateYYMMDD, formatDateISO } from "@jy/util";

// From src/util--blog
import {
  slugify,
  getAllPosts,
  getPostsByTag,
  getAllTags,
  getAllCategories,
  getCategoryUrl,
  getTagUrl,
  calculateReadingTime,
  estimateReadingTime,
  generateSlug,
  getPostSlug,
  getPostUrl,
  getRelatedPosts,
  getTagCounts,
  getCategoryCounts,
  formatDisplayDate,
  getPostSEO
} from "@/util--blog";
```

---

## Recommended Frontmatter Template

### Complete Template (All Fields)

```yaml
---
# Metadata
title: "Your Post Title Here"
slug: "your-post-slug-here"  # Optional: custom URL slug

# SEO
description: "A compelling 150-160 character description that includes main keywords."
keywords:
  - "Keyword1"
  - "Keyword2"

# Images
coverImage: "/assets/blog/cover-images/your-post-slug.jpg"  # High-quality cover image
thumbnail: "/assets/blog/thumbnails/your-post-slug.jpg"    # Smaller thumbnail for cards

# Dates (use YYYY-MM-DD format for clarity)
created_date: "2026-01-15"  # When the post was originally written
pubDate: "2026-01-20"       # When the post was published
modDate: "2026-01-25"       # Last modification date

# Content Organization
category: "Tech"            # Main content category (Tech, Art, Life, Share, General)
subcategory: "Frontend"     # Optional subcategory

# Tags
tags:
  - "Tag1"
  - "Tag2"
  - "Tag3"

# Post Settings
draft: false                # Set to true to hide from public view
readingTime: 5              # Estimated reading time in minutes
featured: false             # Whether to feature this post

# Relationships & Features
relatedPosts:
  - "related-post-slug-1"
  - "related-post-slug-2"
comments: true              # Enable/disable comments
toc: true                   # Show table of contents
---
```

### Minimal Template (Required Fields Only)

```yaml
---
title: "Your Post Title"
description: "A brief description."
created_date: "2026-01-15"
category: "Tech"
tags:
  - "Tag1"
  - "Tag2"
draft: false
---
```

---

## Example: Complete Blog Post

```markdown
---
# Metadata
title: "The Art of Minimalist Web Design"
slug: "art-of-minimalist-web-design"
description: "Exploring how minimalist design principles can create powerful, user-friendly web experiences without clutter."
coverImage: "/assets/blog/minimalist-design-cover.jpg"
thumbnail: "/assets/blog/minimalist-design-thumb.jpg"

# Dates
created_date: "2026-01-15"
pubDate: "2026-01-20"
modDate: "2026-01-25"

# Content Organization
category: "Art"
tags:
  - "Web Design"
  - "Minimalism"
  - "UX"

# Post Settings
draft: false
readingTime: 8
---

# The Art of Minimalist Web Design

Your blog post content here...
```

---

## Date Format Recommendations

### Supported Formats

The system now supports **both** date formats with automatic conversion:

#### Format 1: YYYY-MM-DD (ISO 8601) - Recommended
```yaml
created_date: "2026-01-15"  # January 15, 2026
```

**Pros:**
- Human-readable
- ISO 8601 standard
- Works with modern date parsing libraries
- Clear and unambiguous

**Cons:**
- Slightly longer format

#### Format 2: YYMMDD (Legacy) - Still Supported
```yaml
created_date: "260115"  # January 15, 2026
```

**Pros:**
- Short and concise
- Sorts correctly when sorted alphabetically
- Backward compatible with existing content

**Cons:**
- Less human-readable
- Can be confusing (which year?)
- Not ISO standard

### Automatic Conversion

Both formats are automatically parsed and converted internally:

```typescript
import { parseDateYYMMDD } from "@jy/util";

// Both work and return the same Date object
const date1 = parseDateYYMMDD("2026-01-15");  // ISO format
const date2 = parseDateYYMMDD("260115");      // YYMMDD format

// Both return the same result
console.log(date1 === date2);  // true
```

---

## Tag Best Practices

### Recommended Tag Categories

| Category | Description | Example Tags |
|----------|-------------|-------------|
| **Tech** | Technical tutorials, tools, development | WebDev, Astro, TypeScript, Linux, DevOps |
| **Art** | Design, creativity, visual arts | Design, Creativity, Music, Photography |
| **Life** | Philosophy, learning, personal growth | Philosophy, Learning, Productivity, Habits |
| **Share** | Tutorials, open source, resources | Tutorials, OpenSource, Tips, Resources |
| **General** | Uncategorized content | - |

### Tag Naming Convention
- Use **camelCase** for consistency (e.g., `WebDev`, `TypeScript`)
- Avoid special characters and spaces
- Keep tags short and descriptive (1-3 words)
- Use plural form for categories (e.g., `Technologies` not `Technology`)
- Create a tag taxonomy document for reference

### Tags vs Keywords

| Tags | Keywords |
|------|----------|
| Used for content organization | Used for SEO |
| Visible to users | Hidden from users |
| Lowercase, camelCase | Can include phrases |
| Example: `"Astro"` | Example: `"static site generator"` |

### Example Tag Usage
```yaml
tags:
  - "WebDev"
  - "Astro"
  - "Frontend"

keywords:
  - "static site generator"
  - "TypeScript"
  - "content collections"
```

---

## Image Path Convention

### Recommended Structure
```
assets/
├── blog/
│   ├── cover-images/      # High-quality cover images (1200x630)
│   ├── thumbnails/        # Smaller thumbnails for cards (400x300)
│   └── featured-images/   # In-article featured images
└── other-assets/
```

### Image Specifications

| Field | Purpose | Recommended Size | Format |
|-------|---------|------------------|--------|
| `coverImage` | Featured/post preview | 1200x630px | JPG/WebP |
| `thumbnail` | Card/grid view | 400x300px | JPG/WebP |

### Image Path Examples
```yaml
coverImage: "/assets/blog/cover-images/minimalist-design.jpg"
thumbnail: "/assets/blog/thumbnails/minimalist-design.jpg"
```

### Image Naming Convention
```
{category}-{post-slug}-{type}.{ext}

Examples:
- tech-astro-tutorial-cover.jpg
- art-minimalist-design-thumb.jpg
- life-productivity-guide-cover.jpg
```

### Image Optimization Tips
1. Use WebP format for better compression
2. Keep file sizes under 200KB
3. Use tools like [Squoosh](https://squoosh.app/) or [ImageOptim](https://imageoptim.com/) to optimize
4. Consider using [Sharp](https://sharp.pixelplumbing.com/) for automated optimization in build scripts

---

## Description Best Practices

### SEO-Friendly Description Guidelines
1. **Length**: Keep between 150-160 characters (Google's typical display limit)
2. **Keywords**: Include main keywords naturally
3. **Action-oriented**: Use verbs like "learn", "discover", "explore"
4. **Value proposition**: What will readers gain?

### Examples

**Good:**
```yaml
description: "Learn how to build fast, SEO-friendly websites with Astro's new content collections and static site generation features."
```

**Bad:**
```yaml
description: "This is a blog post about Astro."
# Too short, no keywords, no value proposition
```

---

## Category System

### Recommended Categories

| Category | Description | URL Path |
|----------|-------------|----------|
| `Tech` | Technical tutorials, tools, development | `/blog/category/tech` |
| `Art` | Design, creativity, visual arts | `/blog/category/art` |
| `Life` | Philosophy, learning, personal growth | `/blog/category/life` |
| `Share` | Tutorials, open source, resources | `/blog/category/share` |
| `General` | Uncategorized content | `/blog/category/general` |

### Category Configuration
```yaml
category: "Tech"           # Main category
subcategory: "Frontend"    # Optional subcategory
```

### Why Categories Matter
1. **Navigation**: Helps users find related content
2. **SEO**: Organized content structure improves search rankings
3. **Analytics**: Track which topics perform best
4. **Archive**: Create category-specific archives
5. **Content Planning**: Identify gaps in your content strategy

### Category Best Practices
1. Use consistent naming (camelCase)
2. Keep categories broad enough to accommodate future content
3. Don't over-categorize - use subcategories when needed
4. Review categories periodically to ensure they're still relevant

### Category URL Generation
```typescript
import { getCategoryUrl } from "@/util--blog";

const url = getCategoryUrl("Tech");  // "/blog/category/tech"
```

---

## Reading Time Calculation

### Formula
```
readingTime = wordCount / 200  # Average reading speed: 200 words/minute
```

### Automatic Calculation

The system provides two utility functions for reading time calculation:

```typescript
import {
  calculateReadingTime,
  estimateReadingTime
} from "@/util--blog";

// Calculate from word count
const readingTime = calculateReadingTime(1600);  // Returns 8

// Estimate from raw content
const readingTime = estimateReadingTime(content);  // Returns estimated minutes
```

---

## Draft Status

### When to Use Drafts
- Writing in progress
- Content not ready for public view
- Testing purposes

### Draft vs Published
```yaml
draft: false  # Visible to all users
draft: true   # Only visible to you (if configured)
```

---

## Migration Guide for Existing Posts

### Migration Script

A migration script is provided to automatically update existing blog posts:

```bash
# Preview changes (dry run)
bash scripts/migrate-blog-frontmatter.sh --dry-run

# Apply changes
bash scripts/migrate-blog-frontmatter.sh
```

### What the Migration Script Does

1. **Adds missing fields** with sensible defaults:
   - `slug`: Auto-generated from filename
   - `coverImage` / `thumbnail`: Uses existing image field
   - `category`: Auto-detected from tags/filename
   - `readingTime`: Set to 5 minutes default
   - `pubDate`: Uses created_date as default
   - `modDate`: Uses created_date as default
   - `featured`: Set to false
   - `comments`: Set to true
   - `toc`: Set to true

2. **Converts date formats**:
   - Automatically converts `YYMMDD` format to `YYYY-MM-DD`
   - Existing `YYYY-MM-DD` dates are preserved

3. **Standardizes format**:
   - Adds comments for organization
   - Ensures consistent YAML structure

### Manual Migration (If Needed)

For posts that need special handling, manually update the frontmatter:

```yaml
---
title: "Your Post Title"
slug: "your-custom-slug"  # Optional: customize URL
description: "Your description."
coverImage: "/assets/blog/your-post-cover.jpg"
thumbnail: "/assets/blog/your-post-thumb.jpg"
created_date: "2026-01-15"
pubDate: "2026-01-20"
modDate: "2026-01-25"
category: "Tech"
subcategory: "Frontend"
tags:
  - "Tag1"
  - "Tag2"
keywords:
  - "keyword1"
  - "keyword2"
draft: false
readingTime: 8
featured: false
relatedPosts:
  - "related-post-1"
  - "related-post-2"
comments: true
toc: true
---
```

---

## Future Enhancements

### 1. Extended Schema (Already Implemented)

The schema has been extended with the following fields:

```typescript
schema: z.object({
  // Core Metadata
  title: z.string().min(1).max(100),
  slug: z.string().optional(),
  description: z.string().max(220).optional(),
  
  // Images
  coverImage: z.string().optional(),
  thumbnail: z.string().optional(),
  
  // Dates
  created_date: z.preprocess(parseDateYYMMDD, z.date()).optional(),
  pubDate: z.preprocess(parseDateYYMMDD, z.date()).optional(),
  modDate: z.preprocess(parseDateYYMMDD, z.date()).optional(),
  
  // Content Organization
  category: z.enum(["Tech", "Art", "Life", "Share", "General"]).optional(),
  subcategory: z.string().optional(),
  tags: z.union([...]).optional(),
  keywords: z.array(z.string()).optional(),
  
  // Post Settings
  draft: z.boolean().default(false),
  readingTime: z.number().optional(),
  featured: z.boolean().default(false),
  
  // Relationships & Features
  relatedPosts: z.array(z.string()).optional(),
  comments: z.boolean().default(true),
  toc: z.boolean().default(true),
});
```

### 2. Content Collections (TypeScript Type Safety)

For better type safety, consider using Astro's content collections:

```typescript
// src/content/blog/_index.ts
import { z } from "zod";
import { defineCollection, reference } from "astro:content";

export const blog = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    description: z.string().max(220).optional(),
    // ... all other fields
  }),
});
```

This provides:
- TypeScript type inference
- Better IDE autocomplete
- Compile-time validation

### 3. New Utility Functions

The following utility functions are now available in `src/util--blog`:

```typescript
// Reading time
import { calculateReadingTime, estimateReadingTime } from "@/util--blog";

// Slug generation
import { generateSlug, getPostSlug, getPostUrl } from "@/util--blog";

// Related posts
import { getRelatedPosts } from "@/util--blog";

// Count helpers
import { getTagCounts, getCategoryCounts } from "@/util--blog";

// Date formatting
import { formatDisplayDate } from "@/util--blog";

// SEO
import { getPostSEO } from "@/util--blog";
```

### 4. Component Ideas

#### Tag Cloud Component
```astro
---
import { getTagCounts } from "@/util--blog";
import { getAllPosts } from "@/util--blog";

const posts = await getAllPosts();
const tagCounts = getTagCounts(posts);
---

<!-- Display tags with counts -->
```

#### Category Archive Component
```astro
---
import { getCategoryCounts } from "@/util--blog";
import { getAllPosts } from "@/util--blog";

const posts = await getAllPosts();
const categoryCounts = getCategoryCounts(posts);
---

<!-- Display category archives -->
```

#### Related Posts Component
```astro
---
import { getRelatedPosts } from "@/util--blog";
import CardPost from "@/components/blog--post_card.astro";

const relatedPosts = await getRelatedPosts(currentSlug, 5);
---

<!-- Display related posts -->
```

### 5. Author Information (Future)

For multi-author blogs, consider adding:

```yaml
author:
  name: "Your Name"
  avatar: "/assets/author.jpg"
  bio: "Your bio here"
  social:
    twitter: "@yourhandle"
    github: "yourusername"
    website: "https://yourwebsite.com"
```

### 6. Comments System Integration

Consider integrating with a comments system:
- [Giscus](https://giscus.app/) - GitHub Discussions-based
- [Utterances](https://utteranc.es/) - GitHub Issues-based
- [Commento](https://commento.io/) - Self-hosted
- [Disqus](https://disqus.com/) - Third-party

---

## Quick Reference Card

### Complete Template (Copy & Paste)

```yaml
---
# Metadata
title: "Your Post Title Here"
slug: "your-post-slug-here"  # Optional: custom URL slug

# SEO
description: "A compelling 150-160 character description that includes main keywords."
keywords:
  - "Keyword1"
  - "Keyword2"

# Images
coverImage: "/assets/blog/cover-images/your-post-slug.jpg"  # High-quality cover image
thumbnail: "/assets/blog/thumbnails/your-post-slug.jpg"    # Smaller thumbnail for cards

# Dates (use YYYY-MM-DD format for clarity)
created_date: "2026-01-15"  # When the post was originally written
pubDate: "2026-01-20"       # When the post was published
modDate: "2026-01-25"       # Last modification date

# Content Organization
category: "Tech"            # Main content category (Tech, Art, Life, Share, General)
subcategory: "Frontend"     # Optional subcategory

# Tags
tags:
  - "Tag1"
  - "Tag2"
  - "Tag3"

# Post Settings
draft: false                # Set to true to hide from public view
readingTime: 5              # Estimated reading time in minutes
featured: false             # Whether to feature this post

# Relationships & Features
relatedPosts:
  - "related-post-slug-1"
  - "related-post-slug-2"
comments: true              # Enable/disable comments
toc: true                   # Show table of contents
---
```

### Minimal Template (Required Fields Only)

```yaml
---
title: "Your Post Title"
description: "A brief description."
created_date: "2026-01-15"
category: "Tech"
tags:
  - "Tag1"
  - "Tag2"
draft: false
---
```

---

## Conclusion

Standardizing your blog frontmatter will:
1. **Improve consistency** across all posts
2. **Enhance SEO** with better metadata
3. **Make content management** easier
4. **Enable future features** like tag clouds, category archives, related posts, etc.
5. **Improve user experience** with reading time estimates and table of contents
6. **Enable better analytics** with proper categorization

---

## Testing Your Blog After Migration

### Steps to Verify Migration

1. **Run the dev server:**
   ```bash
   cd jycom--
   npm run dev
   ```

2. **Check all blog posts load correctly:**
   - Visit `http://localhost:4323/blog`
   - Click through to individual posts
   - Verify dates display correctly

3. **Check category pages:**
   - Visit `http://localhost:4323/blog/category/tech`
   - Visit `http://localhost:4323/blog/category/art`
   - Visit `http://localhost:4323/blog/category/life`
   - Visit `http://localhost:4323/blog/category/share`

4. **Check tag pages:**
   - Visit `http://localhost:4323/blog/tag/webdev`
   - Visit `http://localhost:4323/blog/tag/astro`

5. **Verify pagination:**
   - Visit `http://localhost:4323/blog/2`
   - Check pagination controls

6. **Check SEO metadata:**
   - View page source
   - Verify title, description, and canonical URL

### Common Issues & Solutions

| Issue | Solution |
|-------|----------|
| Posts not appearing | Check that `draft: false` is set |
| Wrong dates | Ensure dates are in `YYYY-MM-DD` or `YYMMDD` format |
| Missing images | Verify image paths exist |
| Category pages 404 | Ensure category is one of: Tech, Art, Life, Share, General |

---

## Summary

This document provides a comprehensive guide for standardizing blog frontmatter in the jy-- monorepo. By following these guidelines, you'll ensure consistency, improve SEO, and enable powerful features like related posts, tag clouds, and category archives.

### Quick Checklist for New Posts

- [ ] Set `title`
- [ ] Set `description` (150-160 characters)
- [ ] Set `created_date` in `YYYY-MM-DD` format
- [ ] Set `category`
- [ ] Add `tags`
- [ ] Set `draft: false` for published posts
- [ ] (Optional) Add `coverImage` and `thumbnail`
- [ ] (Optional) Add `keywords` for SEO
- [ ] (Optional) Add `readingTime`

### Resources

- **Migration Script:** `scripts/migrate-blog-frontmatter.sh`
- **Template:** `templates/blog-post-template.md`
- **Utilities:** `packages--/util/util--date.ts`, `jycom--/src/util--blog.ts`
- **Schema:** `jycom--/src/content.config.ts`

---

*Last updated: $(date +%Y-%m-%d)*
