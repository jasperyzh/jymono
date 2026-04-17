# Git Worktree Guide for jy-- Monorepo

**Purpose:** Isolate feature branches, experiments, and hotfixes without multiple Git clones. Essential for AI-agentic workflows where multiple parallel tasks need isolation.

---

## 🎯 Why Use Git Worktree?

### Problems It Solves
- **AI Agent Parallelism**: Run multiple AI agents on different features simultaneously
- **Experiment Safety**: Break your build without affecting main development
- **Hotfix Speed**: Fix urgent issues without stopping feature work
- **Disk Efficiency**: Multiple worktrees share `.git/` data (~90% space savings vs. clones)

### How It Works
Git worktrees create independent working directories that all point to the same repository. Each worktree is a full branch checkout, but they share:
- `.git/` directory (objects, refs, config)
- Object database
- Remote tracking branches

---

## 📚 Quick Reference

| Command | Purpose |
|---------|---------|
| `git worktree add <path> <branch>` | Create new worktree from branch |
| `git worktree list` | List all worktrees with status |
| `git worktree remove <path>` | Remove worktree (must be detached or on different branch) |
| `git worktree prune` | Clean stale entries from `.git/worktrees/` |
| `git worktree move <old> <new>` | Move worktree location |
| `git worktree lock <path>` | Prevent modifications to worktree |
| `git worktree unlock <path>` | Remove lock |

---

## 🚀 Setup for jy-- Monorepo

### 1. Check Current Worktrees
```bash
cd /home/matsu/Desktop/jy--
git worktree list
```

**Expected Output:**
```
main    /home/matsu/Desktop/jy-- (main)
```

### 2. Create Feature Worktree
```bash
# Create a worktree for a new feature
git worktree add ../jy-feature-branch feature/new-feature
git checkout -b feature/new-feature

# Now you have:
# - jy--/: daily development on main
# - ../jy-feature-branch/: isolated feature work
```

### 3. Create Experiment Worktree
```bash
# Test a new component/library without affecting main
git worktree add ../jy-experiments main
git checkout -b experiment/test-new-thing

# If it works great → merge to main
# If it breaks → just remove worktree
```

---

## 💼 AI-Agent Workflows

### Workflow 1: Parallel Feature Development

```bash
# Main directory: agent working on homepage redesign
# Agent 2 needs to add a new component?

git worktree add ../jy-component-test main
git checkout -b feature/test-button-component
cd ../jy-component-test

# Agent 2 can now:
# - Edit files in worktree
# - Run build/tests in isolation
# - Agent 1 continues work in jy--/ without conflicts
```

### Workflow 2: Hotfix While on Feature Branch

```bash
# You're on feature/booking-system (2 weeks of work)
# Need a quick homepage hotfix?

git worktree add ../jy-hotfix main
git checkout -b hotfix/urgent-fix

# Fix, commit, push
git push origin hotfix/urgent-fix

# Create PR or merge to main
# Return to your feature work
cd /home/matsu/Desktop/jy--
git checkout feature/booking-system
```

### Workflow 3: Safe Refactoring

```bash
# Need to refactor buttons without breaking everything?

git worktree add ../jy-css-refactor main
git checkout -b refactor/button-system

# Refactor main.css safely
# Test thoroughly
# If good → merge to main
# If issues → fix in worktree, no need to merge
```

### Workflow 4: AI Agent Task Isolation

```bash
# Scenario: Multiple AI agents working on different tasks

# Agent 1: Blog content (main directory)
cd /home/matsu/Desktop/jy--
# ... working on blog posts ...

# Agent 2: Component development (worktree)
git worktree add ../jy-agent2-dev main
git checkout -b agent/component-improvements
cd ../jy-agent2-dev
# ... developing components in isolation ...

# Agent 3: Bug fixes (worktree)
git worktree add ../jy-agent3-bugs main
git checkout -b agent/bugfixes
cd ../jy-agent3-bugs
# ... fixing bugs in isolation ...

# All agents work simultaneously without conflicts!
```

---

## 🔧 Monorepo-Specific Workflows

### Development: Running Multiple Dev Servers

```bash
# Main directory: jycom-- dev server (port 4322)
cd /home/matsu/Desktop/jy--/jycom--
npm run dev

# Worktree: exp-- dev server (port 4321)
cd /home/matsu/Desktop/jy--/../jy-feature-branch/exp--
npm run dev
```

### Build Testing

```bash
# Test build in worktree before merging to main
cd /home/matsu/Desktop/jy--/../jy-feature-branch
npm run build

# If successful, merge to main
cd /home/matsu/Desktop/jy--
git merge ../jy-feature-branch
```

### Dependency Updates

```bash
# Test npm update in worktree
git worktree add ../jy-dep-update main
git checkout -b chore/update-dependencies
cd ../jy-dep-update

npm update
npm run test
npm run build

# If all green, merge; if not, remove worktree
```

---

## 📋 Best Practices

### ✅ DO
- Use worktrees for isolated experiments
- Keep main directory for daily development
- Remove worktrees when done: `git worktree remove ../path`
- Document worktrees in a `WORKTREES.md` file if team collaboration
- Use descriptive names: `jy-feature-[name]`, `jy-hotfix-[issue]`, `jy-experiment-[topic]`

### ❌ DON'T
- Forget to remove old worktrees (they take disk space)
- Use worktrees for long-term feature branches (use normal branches)
- Run multiple Vite/Astro servers from same worktree without port changes
- Modify worktree while it's locked

---

## 🧹 Cleanup

### List All Worktrees
```bash
git worktree list
```

**Example Output:**
```
main    /home/matsu/Desktop/jy-- (main)
feature/test-component    /home/matsu/Desktop/jy/../jy-feature-branch (feature/test-component)
```

### Remove Worktree
```bash
# Remove worktree (must be on different branch or detached)
git worktree remove /home/matsu/Desktop/jy/../jy-feature-branch

# Or from the worktree itself (detached HEAD)
cd /home/matsu/Desktop/jy/../jy-feature-branch
git worktree remove .
```

### Prune Stale Worktrees
```bash
# Clean entries from .git/worktrees/ for deleted worktrees
git worktree prune

# Verify
git worktree list
```

### Delete Leftover Directories
```bash
# Manually remove the worktree directory if it still exists
rm -rf /home/matsu/Desktop/jy/../jy-feature-branch
```

---

## 🔧 Advanced: Multiple Vite/Astro Instances

If you need to run dev servers in multiple worktrees simultaneously:

```bash
# Main directory (port 4322 for jycom--)
cd /home/matsu/Desktop/jy--/jycom--
npm run dev

# Worktree (port 4323)
cd /home/matsu/Desktop/jy--/../jy-feature-branch/jycom--
npm run dev -- --port 4323
```

**Note:** Since both worktrees share the same source files, changes in one will affect the other. Use worktrees for isolation, not simultaneous editing.

---

## 📊 Example Project Structure

```
/home/matsu/Desktop/jy--/
├── .git/              # Shared Git data (same for all worktrees)
│   ├── worktrees/     # Worktree-specific metadata
│   │   ├── main/
│   │   └── feature-test-component/
├── jycom--/           # Main worktree - daily dev
├── exp--/
├── packages--/
└── docs/

/home/matsu/Desktop/jy-feature-branch/  # Feature worktree
├── jycom--/
├── exp--/
└── packages--/

/home/matsu/Desktop/jy-hotfix/          # Hotfix worktree
├── jycom--/
├── exp--/
└── packages--/
```

All worktrees share the same `.git/` directory, saving significant disk space.

---

## 🎓 Decision Matrix

| Scenario | Solution |
|----------|----------|
| Daily development | Main directory (`/home/matsu/Desktop/jy--`) |
| Quick hotfix | Worktree on `main` |
| Feature branch | Worktree with new branch |
| Experiment | Worktree, remove if successful |
| Long-term feature | Normal branch (no worktree needed) |
| AI agent parallelism | Multiple worktrees, one per agent |
| Safe refactoring | Worktree for isolation |
| Dependency updates | Worktree to test changes |

---

## 📖 Resources

- [Git Worktree Documentation](https://git-scm.com/docs/git-worktree)
- [Pro Git: Worktrees](https://git-scm.com/book/en/v2/Git-Tools-Alternatives-to-Cloning)
- [GitHub: When to Use Git Worktrees](https://github.com/git/git/blob/master/Documentation/git-worktree.txt)

---

## 🔗 Integration with Other Tools

### VS Code Multi-Root Workspaces

```json
// .vscode/workspace.code-workspace
{
  "folders": [
    { "name": "jy-- (main)", "path": "/home/matsu/Desktop/jy--" },
    { "name": "jy-feature-branch", "path": "/home/matsu/Desktop/jy-feature-branch" }
  ],
  "settings": {}
}
```

### Docker Integration (if needed)

```bash
# Run Docker containers from main directory
cd /home/matsu/Desktop/jy--
docker-compose up -d

# Worktrees share the same Docker environment
# Changes in any worktree affect the running containers
```

---

**Last Updated:** 2026-04-15  
**Author:** KISE Engineer (AI Agent)
