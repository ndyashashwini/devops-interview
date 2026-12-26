# 🎨 Git Day 3 — Revision Summary

Fast glance, 5 minutes. Full explanation is in Detailed Notes. Short practice points stay separate in Learning.

![Git Recording 3 revision summary](git-day3-revision-summary.png)

## ↩️ Undo — Revert and Reset
- Uncommitted files visible on all branches
- Commit goes to branch we are on at that time
- `git revert HEAD` undo committed, new revert commit
- HEAD = latest commit; revert again = files back
- `git reset HEAD` staging → workspace
- Hard reset: changes gone; Soft: changes to staging

## 🅿️ Stash, Cherry-pick, Rebase
- `git stash` incomplete work to temporary area
- Switch branch, critical fix, `git stash pop` back
- `git cherry-pick commit-id` only one change
- Rebase: branch history added to tip of other
- Squash: club many commits into one commit
- `git rebase -i HEAD~n` pick first, squash rest

## 👥 Central Repository
- Work done only when pushed to central repo
- `git clone` first time, whole repo to local
- Add + commit, then `git push` to central
- `git pull` update existing workspace
- `git init --bare` creates central repository
- No add/commit in central, only push/pull

## 🔍 Fetch vs Pull, Bare Repo
- Pull merges automatically to local repo
- Fetch brings changes, review, merge manually
- Fetched changes stored in `FETCH_HEAD`
- Review there, then `git merge FETCH_HEAD`
- Bare = central, no git operations there
- Clone of bare becomes non-bare local repo
