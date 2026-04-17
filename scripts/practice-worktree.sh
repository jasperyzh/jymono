#!/usr/bin/env bash
# Git Worktree Practice Script
# Run this script to practice git worktree hands-on

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Navigate to jy-- monorepo
JY_DIR="/home/matsu/Desktop/jy--"
PRACTICE_DIR="../jy-practice-worktree"

echo -e "${BLUE}╔═══════════════════════════════════════════════════════════╗${NC}"
echo -e "${BLUE}║      Git Worktree Practice Script                        ║${NC}"
echo -e "${BLUE}║      Run this to learn git worktrees hands-on           ║${NC}"
echo -e "${BLUE}╚═══════════════════════════════════════════════════════════╝${NC}"
echo ""

# Step 1: Check current state
echo -e "${YELLOW}Step 1: Checking current git state...${NC}"
cd "$JY_DIR"
git status
echo ""
git worktree list
echo ""

# Step 2: Create practice worktree
echo -e "${YELLOW}Step 2: Creating practice worktree...${NC}"
read -p "Press Enter to create worktree at $PRACTICE_DIR..."
git worktree add "$PRACTICE_DIR" main
echo ""
echo "Worktree created! Navigate to it:"
echo "  cd $PRACTICE_DIR"
echo ""

# Step 3: Make a change in worktree
echo -e "${YELLOW}Step 3: Making a change in the worktree...${NC}"
read -p "Press Enter to make a practice change..."
cd "$PRACTICE_DIR"
echo "# Practice Worktree" > PRACTICE.md
git add PRACTICE.md
git commit -m "Practice: Added PRACTICE.md"
echo ""
echo "Change committed in worktree!"
echo ""

# Step 4: Verify isolation
echo -e "${YELLOW}Step 4: Verifying change isolation...${NC}"
cd "$JY_DIR"
if [ -f "PRACTICE.md" ]; then
    echo -e "${RED}ERROR: Change leaked to main!${NC}"
else
    echo -e "${GREEN}✓ Isolation works! Change is only in worktree.${NC}"
fi
echo ""

# Step 5: Show worktree list
echo -e "${YELLOW}Step 5: Listing all worktrees...${NC}"
git worktree list
echo ""

# Step 6: Merge practice changes
echo -e "${YELLOW}Step 6: Merging practice changes to main...${NC}"
read -p "Press Enter to merge the practice changes..."
git merge "$PRACTICE_DIR" --allow-unrelated-histories || true
echo ""
echo "Merge completed!"
echo ""

# Step 7: Cleanup (optional)
echo -e "${YELLOW}Step 7: Cleanup options...${NC}"
echo "To remove the practice worktree:"
echo "  cd $JY_DIR"
echo "  git worktree remove $PRACTICE_DIR"
echo "  rm -rf $PRACTICE_DIR"
echo "  git worktree prune"
echo ""

echo -e "${GREEN}╔═══════════════════════════════════════════════════════════╗${NC}"
echo -e "${GREEN}║      Practice session complete!                          ║${NC}"
echo -e "${GREEN}║      Remember to run: git worktree prune                 ║${NC}"
echo -e "${GREEN}╚═══════════════════════════════════════════════════════════╝${NC}"
