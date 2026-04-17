# Blog Frontmatter Migration Guide

## Overview

This document provides a comprehensive guide for migrating your blog posts to the new standardized frontmatter format. The migration adds significant new features and improves content organization.

---

## What's Changed

### New Frontmatter Fields

| Field | Type | Purpose | Default |
|-------|------|---------|---------|
| `slug` | string | Custom URL slug | auto-generated |
| `coverImage` | string | High-quality cover image | - |
| `pubDate` | date | Publication date | - |
| `category` | enum | Content category | - |
| `subcategory` | string | Subcategory | - |
| `keywords` | array | SEO keywords | [] |
| `readingTime` | number | Reading time estimate | - |
| `featured` | boolean | Feature this post | false |
| `relatedPosts` | array | Related post slugs | [] |
| `comments` | boolean | Enable comments | true |
| `toc` | boolean | Show table of contents | true |

### New Utility Functions

#### From `@jy/util` (packages--/util/)

```typescript
// Date parsing - supports both YYYY-MM-DD and YYMMDD
import { parseDateYYMMDD, formatDateYYMMDD, formatDateISO } from "@jy/util";

// formatDateISO now available
console.log(formatDateISO(new Date())); // "2026-01-15"
```

#### From `src/util--blog.ts`

```typescript
import {
  // Slug & URL helpers
  slugify,
  generateSlug,
  getPostSlug,
  getPostUrl,
  
  // Reading time
  calculateReadingTime,
  estimateReadingTime,
  
  // Content helpers
  getAllPosts,
  getPostsByTag,
  getAllTags,
  getAllCategories,
  getTagCounts,
  getCategoryCounts,
  
  // Related posts
  getRelatedPosts,
  
  // Date formatting
  formatDisplayDate,
  
  // SEO
  getPostSEO,
} from "@/util--blog";
```

---

## Migration Process

### Option 1: Automatic Migration (Recommended)

Run the migration script:

```bash
# Preview changes (dry run)
bash scripts/migrate-blog-frontmatter.sh --dry-run

# Apply changes
bash scripts/migrate-blog-frontmatter.sh
```

**What the script does:**
- Adds all missing fields with sensible defaults
- Converts `YYMMDD` dates to `YYYY-MM-DD`
- Auto-detects category from tags/filename
- Sets `readingTime: 5` as default
- Generates `slug` from filename

### Option 2: Manual Migration

For posts that need special handling, manually update the frontmatter:

```yaml
---
# Metadata
title: "Your Post Title"
slug: "your-custom-slug"

# SEO
description: "Your description."
keywords:
  - "keyword1"
  - "keyword2"

# Images
coverImage: "/assets/blog/cover-images/your-post-slug.jpg"
thumbnail: "/assets/blog/thumbnails/your-post-slug.jpg"

# Dates
created_date: "2026-01-15"
pubDate: "2026-01-20"
modDate: "2026-01-25"

# Content Organization
category: "Tech"
subcategory: "Frontend"

# Tags
tags:
  - "Tag1"
  - "Tag2"
  - "Tag3"

# Post Settings
draft: false
readingTime: 8
featured: false

# Relationships & Features
relatedPosts:
  - "related-post-1"
  - "related-post-2"
comments: true
toc: true
---
```

---

## Testing After Migration

### 1. Run the Dev Server

```bash
cd jycom--
npm run dev
```

### 2. Verify Blog Pages

- **Blog index:** `http://localhost:4323/blog`
- **Category pages:**
  - `http://localhost:4323/blog/category/tech`
  - `http://localhost:4323/blog/category/art`
  - `http://localhost:4323/blog/category/life`
  - `http://localhost:4323/blog/category/share`
- **Tag pages:**
  - `http://localhost:4323/blog/tag/webdev`
  - `http://localhost:4323/blog/tag/astro`
- **Pagination:**
  - `http://localhost:4323/blog/2`

### 3. Check Individual Posts

- Click through to individual posts
- Verify dates display correctly
- Check that images load
- Verify tags and categories are displayed

### 4. Verify SEO Metadata

- View page source
- Check `<title>` tag
- Check `<meta name="description">`
- Verify canonical URL

---

## Common Issues & Solutions

| Issue | Solution |
|-------|----------|
| Posts not appearing | Check that `draft: false` is set |
| Wrong dates | Ensure dates are in `YYYY-MM-DD` or `YYMMDD` format |
| Missing images | Verify image paths exist in `/assets/blog/` |
| Category pages 404 | Ensure category is one of: Tech, Art, Life, Share, General |
| Tag pages not working | Ensure tags are lowercase and use proper slugify |
| Build errors | Check YAML syntax in frontmatter |

---

## File Structure

```
jy--/
├── docs/
│   ├── BLOG-FRONTMATTER-STANDARD.md    # Complete documentation
│   ├── BLOG-MIGRATION-README.md        # This file
│   └── BLOG-TEMPLATE.md                 # Template file
├── scripts/
│   └── migrate-blog-frontmatter.sh      # Migration script
├── templates/
│   └── blog-post-template.md            # New post template
├── packages--/util/
│   ├── util--date.ts                    # Date utilities
│   └── index.js                         # Export utilities
└── jycom--/
    ├── src/
    │   ├── content.config.ts            # Content schema
    │   └── util--blog.ts                # Blog utilities
    └── scripts/
        └── dev.sh                       # Development setup
```

---

## Migration Checklist

- [ ] Run migration script with `--dry-run` to preview changes
- [ ] Review changes in git diff
- [ ] Run migration script without `--dry-run` to apply changes
- [ ] Run `npm run dev` to start development server
- [ ] Test blog index page
- [ ] Test category pages
- [ ] Test tag pages
- [ ] Test individual posts
- [ ] Test pagination
- [ ] Verify SEO metadata
- [ ] Add custom slugs for important posts
- [ ] Add cover images and thumbnails
- [ ] Update reading times based on actual content length
- [ ] Add related posts where appropriate

---

## Benefits of Migration

1. **Better SEO**: More comprehensive metadata for search engines
2. **Improved Navigation**: Categories and tags help users find content
3. **Reading Time**: Helps users estimate time commitment
4. **Featured Posts**: Ability to highlight important content
5. **Related Posts**: Increases engagement and time on site
6. **Better Analytics**: Proper categorization enables better content analysis
7. **Future-Proof**: Ready for advanced features like tag clouds, archives, etc.

---

## Additional Resources

- [Complete Frontmatter Standard](./BLOG-FRONTMATTER-STANDARD.md)
- [Date Utility Functions](../packages--/util/util--date.ts)
- [Blog Utility Functions](../jycom--/src/util--blog.ts)
- [Content Configuration](../jycom--/src/content.config.ts)

---

*Last updated: 2026-01-15*
