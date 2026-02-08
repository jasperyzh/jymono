#!/bin/bash

################################################################################
# postbuild.sh - Post-Build Cloudflare Configuration
################################################################################
# 
# PURPOSE:
#   Configures the build output for Cloudflare deployment by creating a
#   .assetsignore file to exclude server-side code from static asset uploads.
#
# USAGE:
#   Called automatically by: npm run build (postbuild hook)
#   Manual execution: bash scripts/postbuild.sh
#
# BEHAVIOR:
#   Creates dist/.assetsignore file containing:
#     _worker.js
#
#   This prevents Cloudflare from uploading _worker.js as a static asset,
#   ensuring it runs as the main entry point (Workers) or Pages Function (Pages).
#
# CLOUDFLARE DEPLOYMENT:
#   - Cloudflare Pages: _worker.js runs as a Pages Function
#   - Cloudflare Workers: _worker.js runs as the main worker script
#
################################################################################

DIST_DIR="dist"
ASSETSIGNORE_FILE="${DIST_DIR}/.assetsignore"

# Ensure dist directory exists
if [ ! -d "$DIST_DIR" ]; then
  echo "Warning: dist directory not found. Build may have failed."
  exit 1
fi

# Ensure _worker.js directory exists (should be created by Astro build)
if [ ! -d "${DIST_DIR}/_worker.js" ]; then
  echo "Warning: _worker.js directory not found in dist. Worker may not be built correctly."
fi

# Create .assetsignore file with _worker.js exclusion
# This prevents _worker.js from being served as static assets
echo "_worker.js" > "$ASSETSIGNORE_FILE"

echo "✓ Created .assetsignore file in dist directory"
echo "  Excluded _worker.js from static asset uploads"
echo "  Worker script will be deployed as main entry point (Workers) or Pages Function (Pages)"
