#!/bin/bash
# Setup: Symlink assets folder from Obsidian vault to public folder
# This enables images in your markdown to load correctly

VAULT_PATH="${VAULT_PATH:-$(grep VAULT_PATH .env | cut -d '=' -f2)}"

if [ -z "$VAULT_PATH" ]; then
  echo "Error: VAULT_PATH not set in .env"
  exit 1
fi

ASSETS_SOURCE="${VAULT_PATH}/assets--"
ASSETS_TARGET="public/assets/blog--"

# Remove existing directory/symlink
if [ -e "$ASSETS_TARGET" ] || [ -L "$ASSETS_TARGET" ]; then
  rm -rf "$ASSETS_TARGET"
fi

# Create symlink if assets folder exists
if [ -d "$ASSETS_SOURCE" ]; then
  ln -s "$ASSETS_SOURCE" "$ASSETS_TARGET"
  echo "✓ Assets symlinked: public/assets/blog-- -> $ASSETS_SOURCE"
else
  mkdir -p "$ASSETS_TARGET"
  echo "⚠ Assets folder not found in vault. Created empty folder at $ASSETS_TARGET"
fi