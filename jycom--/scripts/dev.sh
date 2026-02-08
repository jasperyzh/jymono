#!/bin/bash

################################################################################
# dev.sh - Development Environment Setup
################################################################################
# 
# PURPOSE:
#   Prepares the development environment by creating symlinks from the project
#   to the Obsidian vault. This enables live editing - changes made in Obsidian
#   are immediately reflected in the dev server without manual syncing.
#
# USAGE:
#   Called automatically by: npm run dev
#   Manual execution: bash scripts/dev.sh
#
# BEHAVIOR:
#   - If Obsidian vault exists: Creates symlinks for live editing
#   - If vault not found: Uses existing files in repository
#
# DIRECTORIES:
#   Source: ~/Documents/Journal__/jycom--/ (configurable via JOURNAL_BASE_PATH)
#   Targets:
#     - public/assets/assets-- (images, videos, etc.)
#     - src/content/blog (blog posts from draft--, portfolio--, etc.)
#     - src/content/toolstack (toolstack documentation)
#
################################################################################

# Use JOURNAL_BASE_PATH env var or default to local path
JOURNAL_BASE_PATH="${JOURNAL_BASE_PATH:-/home/matsu/Documents/Journal__}"
JOURNAL_JYCOM="${JOURNAL_BASE_PATH}/jycom--"

OBSIDIAN_ASSETS="${JOURNAL_JYCOM}/assets--"
REPO_ASSETS="public/assets/assets--"

OBSIDIAN_BLOG="${JOURNAL_JYCOM}"
REPO_BLOG="src/content/blog"

OBSIDIAN_TOOLSTACK="${JOURNAL_JYCOM}/toolstack--"
REPO_TOOLSTACK="src/content/toolstack"

# Function to setup a directory (symlink or use existing files)
setup_directory() {
  local SOURCE=$1
  local TARGET=$2
  local NAME=$3

  # Remove existing directory/symlink
  if [ -e "$TARGET" ] || [ -L "$TARGET" ]; then
    rm -rf "$TARGET"
  fi

  # Check if source exists (local development)
  if [ -d "$SOURCE" ]; then
    echo "Obsidian vault found - creating ${NAME} symlink for local development..."
    ln -s "$SOURCE" "$TARGET"
    echo "✓ Symlink created: $TARGET -> $SOURCE"
    echo "  ${NAME} will auto-update during development"
  else
    echo "Obsidian vault not found - using copied ${NAME} files from repo..."
    # Ensure directory exists (files should be in git)
    if [ ! -d "$TARGET" ]; then
      mkdir -p "$TARGET"
      echo "⚠ Warning: ${NAME} directory not found. Run 'npm run sync' to copy ${NAME}."
    else
      echo "✓ Using copied ${NAME} from repository"
    fi
  fi
}

# Setup assets
setup_directory "$OBSIDIAN_ASSETS" "$REPO_ASSETS" "Assets"

# Setup blog content
setup_directory "$OBSIDIAN_BLOG" "$REPO_BLOG" "Blog"

# Setup toolstack content
setup_directory "$OBSIDIAN_TOOLSTACK" "$REPO_TOOLSTACK" "Toolstack"

echo ""
echo "Development environment ready."
