# Git Worktree Quick Reference Card

## 🎯 One-Liners

```bash
# Create worktree
git worktree add ../path branch-name

# List worktrees
git worktree list

# Remove worktree
git worktree remove ../path

# Prune stale entries
git worktree prune

# Move worktree
git worktree move old-path new-path
```

---

## 📋 Common Workflows

### Feature Development
```bash
git worktree add ../jy-feature main
git checkout -b feature/my-feature
# ... develop ...
git push origin feature/my-feature
# Return to main
cd /home/matsu/Desktop/jy--
git checkout main
```

### Hotfix
```bash
git worktree add ../jy-hotfix main
git checkout -b hotfix/fix
# ... fix ...
git commit -m "fix: urgent fix"
git push origin hotfix/fix
# Merge to main
cd /home/matsu/Desktop/jy--
git merge ../jy-hotfix
```

### Experiment
```bash
git worktree add ../jy-experiment main
git checkout -b experiment/test
# ... test ...
# Success? Merge!
# Failure? Remove and start over
```

---

## 🧹 Cleanup

```bash
# Remove worktree
git worktree remove /path/to/worktree

# Delete directory
rm -rf /path/to/worktree

# Clean stale entries
git worktree prune
```

---

## 🔍 Check Status

```bash
# List all worktrees
git worktree list

# Verbose list
git worktree list --verbose

# Check worktree health
git worktree list --health-check
```

---

## 🎓 When to Use What

| Use Case | Solution |
|----------|----------|
| Daily work | Main directory |
| Quick fix | Worktree on main |
| Feature dev | Worktree with new branch |
| Experiment | Worktree, remove if done |
| Long-term feature | Normal branch |
| AI agent task | Worktree per agent |

---

## 💡 Pro Tips

1. **Always use descriptive names**: `jy-feature-[name]`, `jy-hotfix-[issue]`
2. **Remove worktrees when done** — they take disk space
3. **Use worktrees for experiments** — no risk of breaking main
4. **Main directory should always have active work** — don't leave it detached

---

**Quick Command Cheat Sheet:**
- `add` → create
- `list` → view
- `remove` → delete (git side)
- `prune` → cleanup
- `move` → relocate
- `lock` → protect
- `unlock` → allow edits
