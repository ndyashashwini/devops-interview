# Git Q/A Questions — Trainer Asked

Topic: Git · Class day: Q/A questions
Source: Old Q/A handwritten notes pics in Google Drive folder 'old Q/A' (IMG_8881-IMG_8892). Asked count = times topic/question appears in pics.

## 1. PR — Pull Request
- One-line: PR requests merging code from feature/fork branch into main after review.
- Interview Q: What is PR?
- Speak answer: PR means Pull Request. Developer pushes code to feature branch or fork repo and raises PR to merge into main. Team reviews, checks pipeline, then merges.
- Used for: Code review and safe merge.
- Variations: GitHub PR, GitLab Merge Request (MR).
- Example (Q/A): Example from old notes: Developer pushes code to fork repo.
- Follow-up: Who approves PR? Reviewer / team lead.
- Must know: Yes · Asked: 4 · 📷 Old Q/A pics IMG_8888 (twice), IMG_8890


## 2. git webhook
- One-line: Webhook sends automatic HTTP event to Jenkins when code is pushed.
- Interview Q: What is git webhook?
- Speak answer: Webhook is automatic notification from GitHub to Jenkins on push or PR event. Jenkins receives it and triggers pipeline immediately, no manual build or polling wait.
- Used for: Automatic CI trigger.
- Variations: Poll SCM is Jenkins checking repo again and again.
- Example (Q/A): Example from old notes pic: git webhook listed.
- Follow-up: Webhook vs polling? Webhook instant push, polling periodic check.
- Must know: Yes · Asked: 1 · 📷 Old Q/A pics IMG_8888


## 3. Recover accidentally deleted branch — git reflog
- One-line: git reflog shows old commit positions, branch can be recreated from commit hash.
- Interview Q: Branch accidentally deleted, how to recover?
- Speak answer: I will run git reflog to find last commit hash of deleted branch, then git branch branch-name hash to recreate it. If branch was on remote, fetch or restore from remote also possible.
- Used for: Recovering lost branch/commit.
- Variations: git fsck --lost-found also finds dangling commits.
- Example (Q/A): Example from old notes: git reflog, something sir said.
- Follow-up: Is reflog available forever? No, entries expire, default about 90 days.
- Must know: Yes · Asked: 1 · 📷 Old Q/A pics IMG_8888


## 4. git commit
- One-line: Commit saves staged changes into local repo history with message.
- Interview Q: What is git commit?
- Speak answer: git commit saves staged changes as snapshot in local repository with message. First git add stages files, then git commit -m message. Push sends commits to remote.
- Used for: Saving work history locally.
- Variations: git commit -am for tracked files.
- Example (Q/A): Example from old notes pic: git commit listed.
- Follow-up: Commit vs push? Commit local, push remote.
- Must know: Yes · Asked: 1 · 📷 Old Q/A pics IMG_8883


## 5. git stash
- One-line: Stash temporarily saves uncommitted working changes and cleans working directory.
- Interview Q: What is git stash?
- Speak answer: git stash saves my uncommitted changes temporarily so working directory becomes clean, useful to switch branch urgently. git stash pop brings changes back.
- Used for: Parking work-in-progress.
- Variations: git stash list, git stash apply, git stash pop.
- Example (Q/A): Example from old notes: git stash, track working changes.
- Follow-up: Stash vs commit? Stash temporary, not in history.
- Must know: Yes · Asked: 1 · 📷 Old Q/A pics IMG_8883


## 6. git restore
- One-line: git restore discards working directory changes or unstages files.
- Interview Q: What is git restore?
- Speak answer: git restore file discards changes in working directory and brings last committed version. git restore --staged file removes file from staging area, changes stay.
- Used for: Undoing local changes safely.
- Variations: Old way: git checkout -- file.
- Example (Q/A): Example from old notes pic: git restore listed.
- Follow-up: How to unstage? git restore --staged file.
- Must know: Yes · Asked: 1 · 📷 Old Q/A pics IMG_8883


## 7. Push code to remote — git flow
- One-line: Add, commit, then push sends local commits to remote branch.
- Interview Q: What is flow to push code to remote?
- Speak answer: First git status, git add files, git commit -m message, then git push origin branch-name. First time git push -u origin branch sets upstream.
- Used for: Sharing code to GitHub/remote.
- Variations: git push origin main.
- Example (Q/A): Example from old notes: to remote, git flow.
- Follow-up: What if remote has new commits? Pull first, resolve conflicts, then push.
- Must know: Yes · Asked: 1 · 📷 Old Q/A pics IMG_8883


## 8. git pull vs fetch vs merge
- One-line: Fetch downloads, merge combines, pull is fetch plus merge.
- Interview Q: Difference between git pull, git fetch and git merge?
- Speak answer: git fetch only downloads remote changes, does not change my branch. git merge combines another branch into current. git pull does fetch plus merge in one command.
- Used for: Updating local branch safely.
- Variations: git pull --rebase keeps linear history.
- Example (Q/A): Example from old notes: git pull / git merge (git fetch).
- Follow-up: Which is safer? Fetch first, check, then merge.
- Must know: Yes · Asked: 1 · 📷 Old Q/A pics IMG_8883


## 9. Switch branch — git switch / checkout
- One-line: git switch branch-name changes current working branch.
- Interview Q: Command to switch a branch?
- Speak answer: git switch branch-name, old command git checkout branch-name. New branch and switch together: git switch -c new-branch. Working directory should be clean or changes stashed.
- Used for: Working on feature branches.
- Variations: git branch shows branches, star is current.
- Example (Q/A): Example from old notes pic: Command to switch a branch?
- Follow-up: Create and switch? git switch -c feature.
- Must know: Yes · Asked: 1 · 📷 Old Q/A pics IMG_8883


## 10. Delete branch forcefully — git branch -D
- One-line: git branch -D deletes local branch forcefully even if not merged.
- Interview Q: How to delete branch forcefully?
- Speak answer: git branch -d deletes merged branch safely. git branch -D force deletes even if not merged, changes can be lost. Remote branch: git push origin --delete branch-name.
- Used for: Cleaning old branches.
- Variations: Cannot delete current branch, switch first.
- Example (Q/A): Example from old notes: delete branch forcefully.
- Follow-up: Recover force deleted branch? git reflog.
- Must know: Yes · Asked: 1 · 📷 Old Q/A pics IMG_8883


## 11. Commit history — git log
- One-line: git log shows commit history with hash, author, date, message.
- Interview Q: Command to see commit history?
- Speak answer: git log shows full history. git log --oneline gives short one line per commit. git log -5 shows last five commits.
- Used for: Checking who changed what and when.
- Variations: git show hash shows one commit details.
- Example (Q/A): Example from old notes pic: Command to see commit history?
- Follow-up: See file changes in commit? git show commit-hash.
- Must know: Yes · Asked: 1 · 📷 Old Q/A pics IMG_8883

