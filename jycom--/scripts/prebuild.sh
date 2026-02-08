#!/bin/bash

################################################################################
# prebuild.sh - Pre-Build Content Sync
################################################################################
# 
# PURPOSE:
#   Prepares content for production build by:
#   1. Syncing files from Obsidian vault to repository (if available)
#   2. Ensuring required directories exist (for CI/CD environments)
#
# USAGE:
#   Called automatically by: npm run build (prebuild hook)
#   Manual execution: npm run sync OR bash scripts/prebuild.sh
#
# BEHAVIOR:
#   - If target is symlink: Skip sync (already live-linked to Obsidian)
#   - If Obsidian vault exists: Copy files using rsync
#   - If vault not found: Create empty directories (for CI/CD)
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

# Function to sync a directory
sync_directory() {
  local SOURCE=$1
  local TARGET=$2
  local NAME=$3

  # Check if target is a symlink (local development mode)
  if [ -L "$TARGET" ]; then
    echo "${NAME} directory is a symlink - skipping sync."
    echo "  ${NAME} is already live-linked to Obsidian vault."
    return 0
  fi

  # Check if source exists
  if [ -d "$SOURCE" ]; then
    # Sync from Obsidian to files
    echo "Syncing ${NAME} from Obsidian vault to repository..."
    mkdir -p "$TARGET"
    rsync -av --delete "$SOURCE/" "$TARGET/"
    echo "✓ ${NAME} synced successfully!"
  else
    # Create empty directory (CI/CD fallback)
    echo "Obsidian vault not found - ensuring ${NAME} directory exists..."
    mkdir -p "$TARGET"
    echo "✓ ${NAME} directory created (empty - expected for CI/CD)"
  fi
}

# Sync all content directories
sync_directory "$OBSIDIAN_ASSETS" "$REPO_ASSETS" "Assets"
sync_directory "$OBSIDIAN_BLOG" "$REPO_BLOG" "Blog"
sync_directory "$OBSIDIAN_TOOLSTACK" "$REPO_TOOLSTACK" "Toolstack"

echo ""
echo "Pre-build content sync complete."
