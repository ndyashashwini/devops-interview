# 🎨 Git Day 2 — Revision Summary

Fast glance, 5 minutes. Full explanation is in Detailed Notes. Short practice points stay separate in Learning.

![Git Recording 2 revision summary](git-day2-revision-summary.png)

## 👥 Branch
- Copy of code under different name, for parallel development
- master = default branch, no special feature
- `git branch` list, `*` current; `git branch branch1` create
- `git checkout branch1` switch; b1 b2 b3 not in master

## 🔀 Merge
- `git checkout master`, then `git merge branch1`
- b1 b2 b3 and new file lines come to master
- Merge again = already up to date
- Branch from branch: `git branch branch2 branch1`

## ⚠️ Merge Conflict
- Same line changed differently on two branches
- Automatic merge failed, fix conflict and commit
- `git log file1` on both branches = who + email
- Contact developers, keep decided change, add + commit
- Delete branch: `git branch -D branch3`, cannot restore

## 🏷️ Tag
- Name given to commit, milestone, easy to remember
- `git tag release_1.0` create, `git tag` list
- `git checkout release_1.0` instead of commit ID
- Tag only working good code, not every commit
- Branch from tag: `git branch branch4 release_1.0`
