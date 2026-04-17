# Git Worktree Practice Guide

## 🎯 Learning Objectives

By the end of this guide, you will:
1. Understand how git worktrees work internally
2. Be able to create and manage worktrees
3. Know when to use worktrees vs. normal branches
4. Feel confident using worktrees in AI-agentic workflows

---

## 📚 Part 1: Theory (5 minutes)

### What is a Git Worktree?

A git worktree is like a "clone without the clone" — it's a separate working directory that shares the same `.git/` directory with your main repository.

**Key Concept:** Think of it like having multiple windows into the same document. Each window shows the same content, but you can make changes in one window without affecting the others.

### Why Not Just Clone?

| Clone | Worktree |
|-------|----------|
| Full copy of `.git/` (~50MB+) | Shares `.git/` (~5MB) |
| Independent history | Same history |
| Separate remotes | Same remotes |
| Full disk usage | ~10% of clone size |

### Anatomy of a Worktree

```
Repository (.git/)
├── objects/         ← Shared by ALL worktrees
├── refs/            ← Shared by ALL worktrees
├── worktrees/       ← Per-worktree metadata
│   ├── main/
│   │   ├── head
│   │   └── index
│   └── feature-test/
│       ├── head
│       └── index
├── HEAD             ← Points to current branch
└── config

Working Directory (main) → /home/matsu/Desktop/jy--
Working Directory (feature) → /home/matsu/Desktop/jy-feature-branch
```

---

## 🛠️ Part 2: Hands-On Practice (30 minutes)

### Exercise 1: Create Your First Worktree

```bash
# Navigate to your monorepo
cd /home/matsu/Desktop/jy--

# Check current status
git status
git worktree list

# Create a worktree for a feature branch
git worktree add ../jy-practice-feature feature/practice-worktree
cd ../jy-practice-feature

# Verify you're in a different location
pwd
git status
git log --oneline -3
```

**Expected Output:**
```
/home/matsu/Desktop/jy-practice-feature
On branch feature/practice-worktree
No commits yet
```

### Exercise 2: Make Changes in Worktree

```bash
# Make a change in the worktree
echo "This is a worktree experiment" >> README.md

# Commit the change
git add README.md
git commit -m "Practice worktree change"

# Verify the change is isolated
cd /home/matsu/Desktop/jy--
cat README.md  # Should NOT contain the worktree change
```

### Exercise 3: Switch Between Worktrees

```bash
# From worktree, switch back to main
cd /home/matsu/Desktop/jy--

# Check that your worktree changes are isolated
git status

# Go back to worktree
cd ../jy-practice-feature

# Switch to main branch in worktree
git checkout main

# Now you can merge your worktree changes
git merge feature/practice-worktree
```

### Exercise 4: Create Multiple Worktrees

```bash
# Go back to main
cd /home/matsu/Desktop/jy--

# Create a hotfix worktree
git worktree add ../jy-practice-hotfix main
git checkout -b hotfix/practice-hotfix
cd ../jy-practice-hotfix

# Create an experiment worktree
cd /home/matsu/Desktop/jy--
git worktree add ../jy-practice-experiment main
git checkout -b experiment/practice-test
cd ../jy-practice-experiment
```

### Exercise 5: List and Manage Worktrees

```bash
# List all worktrees
git worktree list

# Expected output:
# main    /home/matsu/Desktop/jy-- (main)
# hotfix/practice-hotfix    /home/matsu/Desktop/jy-practice-hotfix (hotfix/practice-hotfix)
# experiment/practice-test    /home/matsu/Desktop/jy-practice-experiment (experiment/practice-test)

# View detailed worktree info
git worktree list --verbose

# Prune stale worktrees (after removing directories)
git worktree prune
```

---

## 🎮 Part 3: AI-Agent Simulation (15 minutes)

### Scenario: Multi-Agent Development

Imagine three AI agents working on your monorepo:

```bash
# Agent 1: Blog content (main directory)
cd /home/matsu/Desktop/jy--/jycom--
# ... writes blog post ...

# Agent 2: Component development (worktree)
git worktree add ../jy-agent2-dev main
git checkout -b agent/component-dev
cd ../jy-agent2-dev
# ... develops components ...

# Agent 3: Bug fixes (worktree)
cd /home/matsu/Desktop/jy--
git worktree add ../jy-agent3-bugs main
git checkout -b agent/bugfixes
cd ../jy-agent3-bugs
# ... fixes bugs ...

# Agent 1 continues work
cd /home/matsu/Desktop/jy--/jycom--
# ... more blog posts ...
```

**Question:** What happens if Agent 1 and Agent 2 both modify the same file?

**Answer:** They're on different branches, so no merge conflicts until someone tries to merge both. Each worktree is completely isolated.

---

## 🔍 Part 4: Understanding Internals (10 minutes)

### Explore the .git/worktrees Directory

```bash
# Go to main worktree
cd /home/matsu/Desktop/jy--

# Check worktree metadata
ls -la .git/worktrees/

# View worktree config
cat .git/worktrees/main/config

# View worktree head
cat .git/worktrees/main/head
```

### Compare with Normal Clone

```bash
# Create a normal clone (for comparison)
cd /home/matsu/Desktop
git clone /home/matsu/Desktop/jy-- jy-clone

# Compare sizes
du -sh /home/matsu/Desktop/jy--/.git
du -sh /home/matsu/Desktop/jy-clone/.git

# Cleanup
rm -rf /home/matsu/Desktop/jy-clone
```

**Expected:** Worktree uses ~10% of the disk space of a clone!

---

## 📝 Part 5: Real-World Scenarios (10 minutes)

### Scenario 1: Safe Dependency Update

```bash
# Create worktree for dependency update
cd /home/matsu/Desktop/jy--
git worktree add ../jy-dep-update main
git checkout -b chore/dependency-update
cd ../jy-dep-update

# Update dependencies safely
npm update
npm run test
npm run build

# If tests pass, merge; if not, remove worktree
```

### Scenario 2: Parallel Dev Environments

```bash
# Main: jycom-- dev (port 4322)
cd /home/matsu/Desktop/jy--/jycom--
npm run dev

# Worktree: exp-- dev (port 4321)
cd /home/matsu/Desktop/jy--/../jy-feature-branch/exp--
npm run dev
```

### Scenario 3: Hotfix During Feature Development

```bash
# You're on feature/booking-system
cd /home/matsu/Desktop/jy--/jycom--
git checkout feature/booking-system

# Need urgent fix? Create worktree!
cd /home/matsu/Desktop/jy--
git worktree add ../jy-hotfix main
git checkout -b hotfix/urgent-fix
cd ../jy-hotfix

# Fix, commit, push
# Then return to feature work
```

---

## 🧪 Part 6: Challenge Exercises

### Challenge 1: The Isolation Test

1. Create a worktree
2. Make a change in the worktree
3. Switch back to main and verify the change is NOT visible
4. Switch back to worktree and verify the change IS visible

### Challenge 2: The Merge Conflict Test

1. Create a worktree from main
2. In main, modify line 10 of a file
3. In worktree, modify line 10 of the same file
4. Try to merge worktree into main
5. Resolve the conflict

### Challenge 3: The Cleanup Test

1. Create 3 worktrees
2. Delete one of the worktree directories manually
3. Run `git worktree list` — what happens?
4. Run `git worktree prune`
5. Run `git worktree list` again

---

## 🎓 Part 7: Quiz

### Question 1: When should you use a worktree vs. a normal branch?

<details>
<summary>Answer</summary>
Use a worktree when you need isolation (experiments, safe refactoring, parallel AI agents). Use a normal branch for long-term feature development that will be merged eventually.
</details>

### Question 2: What happens to the .git/ directory when you create a worktree?

<details>
<summary>Answer</summary>
The .git/ directory is shared between all worktrees. Each worktree only has its own metadata in .git/worktrees/<name>/
</details>

### Question 3: Can you run dev servers from multiple worktrees simultaneously?

<details>
<summary>Answer</summary>
Yes! Since each worktree is a full checkout, you can run npm run dev from any worktree. Just ensure ports don't conflict.
</details>

### Question 4: How do you clean up a worktree?

<details>
<summary>Answer</summary>
1. `git worktree remove <path>` - removes the worktree from git
2. `rm -rf <path>` - deletes the directory
3. `git worktree prune` - cleans up stale entries
</details>

---

## ✅ Completion Checklist

- [ ] Created first worktree
- [ ] Made changes in worktree
- [ ] Verified changes are isolated
- [ ] Switched between worktrees
- [ ] Created multiple worktrees
- [ ] Listed and managed worktrees
- [ ] Understood .git/worktrees structure
- [ ] Completed at least 2 challenge exercises

---

## 🚀 Next Steps

Now that you've learned git worktree, here's how to use it in practice:

1. **For AI Agent Workflows**: Create a worktree for each agent task
2. **For Experiments**: Always use a worktree, remove if it breaks
3. **For Hotfixes**: Quick worktree on main, fix, merge, done
4. **For Safe Refactoring**: Refactor in worktree, test, merge if good

---

**Last Updated:** 2026-04-15  
**Author:** KISE Engineer (AI Agent)
