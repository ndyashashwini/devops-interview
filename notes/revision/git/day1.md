# 🎨 Git Day 1 — Revision Summary

Fast glance, 5 minutes. Full explanation is in Detailed Notes. Short practice points stay separate in Learning.

![Git Day 1 revision summary](git-day1-revision-summary.png)

## 👥 Why Git
- Hundreds of developers, track who changed what, when, why
- Phone example: call/msg v1, camera v2, video+Bluetooth v3
- One file, many versions, tool tracks automatically

## 📁 Repository
- `git init` = directory becomes repository, `.git` created
- Outside repository: not a git repository error
- File version tracked, directory version not tracked

## ✅ Add + Commit
- Workspace → `git add` → staging → `git commit -m` → repository
- Version/commit ID created only on commit
- `git status`: untracked / not staged / to be committed / clean

## 🕘 History + Switch
- `git log` latest on top, `git log file1` one file, `git log -1` latest one
- `git checkout <id>` old version, `git checkout master` latest
- Old commit read-only, new change = new commit
- Delete: `git rm` + commit, old commit still has file
