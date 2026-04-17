#!/bin/bash

################################################################################
# migrate-blog-frontmatter.sh
# 
# PURPOSE:
#   Updates existing blog posts with standardized frontmatter fields
#   and migrates from old date format to new YYYY-MM-DD format
#
# USAGE:
#   bash scripts/migrate-blog-frontmatter.sh [--dry-run] [--source-dir <path>]
#
# OPTIONS:
#   --dry-run     Show what would be changed without making changes
#   --source-dir  Specify source directory (default: src/content/blog)
################################################################################

# set -e  # Disabled to prevent early exit on errors

# Default values
DRY_RUN=false
SOURCE_DIR="src/content/blog"

# Parse command line arguments
while [[ $# -gt 0 ]]; do
  case $1 in
    --dry-run)
      DRY_RUN=true
      shift
      ;;
    --source-dir)
      SOURCE_DIR="$2"
      shift 2
      ;;
    *)
      echo "Unknown option: $1"
      exit 1
      ;;
  esac
done

echo "=========================================="
echo "Blog Frontmatter Migration Script"
echo "=========================================="
echo "Source directory: $SOURCE_DIR"
echo "Dry run: $DRY_RUN"
echo ""

# Function to convert YYMMDD to YYYY-MM-DD
convert_yymmdd_to_iso() {
  local date_str="$1"
  
  # If already in YYYY-MM-DD format, return as is
  if [[ "$date_str" =~ ^[0-9]{4}-[0-9]{2}-[0-9]{2}$ ]]; then
    echo "$date_str"
    return
  fi
  
  # If in YYMMDD format, convert to YYYY-MM-DD
  if [[ "$date_str" =~ ^[0-9]{6}$ ]]; then
    local year=$((${date_str:0:2} + 2000))
    local month=${date_str:2:2}
    local day=${date_str:4:2}
    echo "${year}-${month}-${day}"
    return
  fi
  
  # Return original if can't convert
  echo "$date_str"
}

# Function to update frontmatter of a single file
update_frontmatter() {
  local file="$1"
  
  # Skip if not a markdown file
  if [[ ! "$file" =~ \.md$ ]]; then
    return
  fi
  
  # Check if file already has proper frontmatter
  if ! head -1 "$file" | grep -q "^---$"; then
    echo "⚠ Skipping $file (no frontmatter found)"
    return
  fi
  
  # Extract current frontmatter
  local in_frontmatter=false
  local frontmatter_lines=()
  local content_lines=()
  local current_line=""
  
  while IFS= read -r line || [[ -n "$line" ]]; do
    if [[ "$line" == "---" ]]; then
      if [[ "$in_frontmatter" == false ]]; then
        in_frontmatter=true
      else
        # Frontmatter ended, collect rest of content
        while IFS= read -r remaining_line || [[ -n "$remaining_line" ]]; do
          content_lines+=("$remaining_line")
        done
        break
      fi
    elif [[ "$in_frontmatter" == true ]]; then
      frontmatter_lines+=("$line")
    else
      # This shouldn't happen, but collect just in case
      content_lines+=("$line")
    fi
  done < "$file"
  
  # Skip if no frontmatter found
  if [[ ${#frontmatter_lines[@]} -eq 0 ]]; then
    echo "⚠ Skipping $file (no frontmatter found)"
    return
  fi
  
  # Parse current values from frontmatter
  local title=""
  local description=""
  local created_date=""
  local current_tags=""
  local draft="false"
  local category=""
  local cover_image=""
  local thumbnail=""
  
  for line in "${frontmatter_lines[@]}"; do
    if [[ "$line" =~ ^title: ]]; then
      title=$(echo "$line" | sed 's/^title: *//')
    elif [[ "$line" =~ ^description: ]]; then
      description=$(echo "$line" | sed 's/^description: *//')
    elif [[ "$line" =~ ^created_date: ]]; then
      created_date=$(echo "$line" | sed 's/^created_date: *//')
    elif [[ "$line" =~ ^draft: ]]; then
      draft=$(echo "$line" | sed 's/^draft: *//')
    elif [[ "$line" =~ ^image: ]]; then
      cover_image=$(echo "$line" | sed 's/^image: *//')
    fi
  done
  
  # Extract tags
  local in_tags=false
  for line in "${frontmatter_lines[@]}"; do
    if [[ "$line" =~ ^tags: ]]; then
      in_tags=true
    elif [[ "$in_tags" == true ]]; then
      if [[ "$line" =~ ^[[:space:]]*-[[:space:]]* ]]; then
        current_tags+="$line"$'\n'
      elif [[ "$line" =~ ^[[:space:]]*$ ]]; then
        continue
      else
        in_tags=false
      fi
    fi
  done
  
  # Set defaults
  [[ -z "$title" ]] && title="Untitled Post"
  [[ -z "$description" ]] && description="No description provided"
  [[ -z "$created_date" ]] && created_date="2026-01-01"
  [[ -z "$draft" ]] && draft="false"
  
  # Convert date to ISO format
  created_date=$(convert_yymmdd_to_iso "$created_date")
  
  # Generate slug from filename
  local filename=$(basename "$file" .md)
  local slug=$(echo "$filename" | sed 's/[^a-zA-Z0-9]//g' | tr '[:upper:]' '[:lower:]')
  
  # Determine category based on filename or tags
  category="General"
  if echo "$current_tags" | grep -qi "Tech"; then
    category="Tech"
  elif echo "$current_tags" | grep -qi "Art"; then
    category="Art"
  elif echo "$current_tags" | grep -qi "Life"; then
    category="Life"
  elif echo "$current_tags" | grep -qi "Share"; then
    category="Share"
  fi
  
  # Create new frontmatter
  local new_frontmatter="---"
  new_frontmatter+=$'\n# Metadata'
  new_frontmatter+=$'\ntitle: "'"$title"'"'
  new_frontmatter+=$'\nslug: "'"$slug"'"'
  new_frontmatter+=$'\ndescription: "'"$description"'"'
  new_frontmatter+=$'\ncoverImage: "'"$cover_image"'"'
  new_frontmatter+=$'\nthumbnail: "'"$cover_image"'"'
  new_frontmatter+=$'\n'
  new_frontmatter+=$'\n# Dates'
  new_frontmatter+=$'\ncreated_date: "'"$created_date"'"'
  new_frontmatter+=$'\npubDate: "'"$created_date"'"'
  new_frontmatter+=$'\nmodDate: "'"$created_date"'"'
  new_frontmatter+=$'\n'
  new_frontmatter+=$'\n# Content Organization'
  new_frontmatter+=$'\ncategory: "'"$category"'"'
  new_frontmatter+=$'\ntags:'
  
  # Process tags
  echo "$current_tags" | grep "^  -" | while read -r tag; do
    tag_value=$(echo "$tag" | sed 's/^[^"]*"\([^"]*\)".*/\1/')
    new_frontmatter+=$'\n  - "'"$tag_value"'"'
  done
  
  new_frontmatter+=$'\n'
  new_frontmatter+=$'\n# Post Settings'
  new_frontmatter+=$'\ndraft: '$draft
  new_frontmatter+=$'\nreadingTime: 5'
  new_frontmatter+=$'\nfeatured: false'
  new_frontmatter+=$'\ncomments: true'
  new_frontmatter+=$'\ntoc: true'
  new_frontmatter+=$'\n---'
  
  # Combine new frontmatter with content
  local new_content="$new_frontmatter"$'\n\n'
  for line in "${content_lines[@]}"; do
    new_content+="$line"$'\n'
  done
  
  if [ "$DRY_RUN" = true ]; then
    echo "📄 Would update: $file"
    echo "  Title: $title"
    echo "  Slug: $slug"
    echo "  Category: $category"
    echo "  Date: $created_date"
    echo ""
  else
    # Write new content to file
    printf '%s' "$new_content" > "$file"
    echo "✅ Updated: $file"
  fi
}

# Find all markdown files (follow symlinks)
echo "Searching for blog posts in $SOURCE_DIR..."
echo ""

total_files=0
updated_files=0

# Read files into an array first to avoid subshell issues
mapfile -d '' files < <(find -L "$SOURCE_DIR" -type f -name "*.md" -print0)

for file in "${files[@]}"; do
  if [[ -n "$file" ]]; then
    ((total_files++))
    update_frontmatter "$file"
    if [ $? -eq 0 ]; then
      ((updated_files++))
    fi
  fi
done

echo ""
echo "=========================================="
echo "Migration Summary"
echo "=========================================="
echo "Total files found: $total_files"
echo "Files processed: $updated_files"
echo ""

if [ "$DRY_RUN" = true ]; then
  echo "This was a DRY RUN. No files were actually modified."
  echo "Run without --dry-run to apply changes."
else
  echo "Migration complete!"
  echo ""
  echo "Next steps:"
  echo "1. Review the changes made to each file"
  echo "2. Update cover images and thumbnails as needed"
  echo "3. Add readingTime based on actual word count"
  echo "4. Run 'npm run dev' to test the blog"
fi
