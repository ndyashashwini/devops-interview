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

## 12. Git vs GitHub — tool vs hosting platform
- One-line: Git is the version control tool on our machine; GitHub is the online hosting platform for Git repositories.
- Interview Q: What is the difference between Git and GitHub?
- Speak answer: Git is a tool. It tracks every change in our local repository, branches and history. GitHub is a hosting platform where we keep the remote Git repository online. GitHub gives extra features like pull request, code review and issues. Git can work without GitHub, but GitHub needs Git.
- Used for: Basic theory question, asked with scenario style.
- Variations: GitLab and Bitbucket are also hosting platforms like GitHub.
- Example (Q/A): Sir explained Git is the tool and GitHub is the platform where the repository is hosted, with PR and code review.
- Follow-up: Can we use Git without GitHub? Yes, local repository works.
- Must know: Yes · Asked: 1 · Only Q/A · 📍 Dec 28 Q/A recording 04:14

## 13. PR vs MR — pull request vs merge request
- One-line: PR and MR are the same idea; GitHub calls it Pull Request, GitLab calls it Merge Request.
- Interview Q: Where does PR come and where does MR come?
- Speak answer: PR means Pull Request, this name is used in GitHub. MR means Merge Request, this name is used in GitLab. Both mean the same work: I request to merge my branch into another branch, reviewer checks the code, then merge happens.
- Used for: Code review before merging to main or dev branch.
- Variations: Bitbucket also uses Pull Request name.
- Example (Q/A): Sir told to study where PR will come and where MR will come.
- Follow-up: Who merges after review? Reviewer or approver.
- Must know: Yes · Asked: 1 · Only Q/A · 📍 Dec 28 Q/A recording 07:27

## 14. .gitignore — files Git should not track
- One-line: .gitignore lists files and folders Git should ignore and not commit.
- Interview Q: What is .gitignore?
- Speak answer: .gitignore is a file where we write file names and patterns that Git should not track. Example temporary files, log files, target folder, and credential or password files. Those files will not come in git status and will not be committed. It keeps repository clean and safe.
- Used for: Keeping unwanted and secret files out of repository.
- Variations: Already tracked file will not become ignored only by adding in .gitignore; first remove it from tracking with git rm --cached.
- Example (Q/A): Student answer: temporary files and credential files should not be built or committed.
- Follow-up: Password file already pushed, what to do? Remove it, rotate the password, then add in .gitignore.
- Must know: Yes · Asked: 1 · Only Q/A · 📍 Dec 28 Q/A recording 30:29

## 15. Commit ID / Git SHA — unique ID of every commit
- One-line: Every commit gets a unique SHA ID; with that ID we can find, checkout, cherry-pick or revert that exact change.
- Interview Q: What is commit ID or Git SHA? Why is it important?
- Speak answer: When we commit, Git generates a unique commit ID, also called SHA. No two commits have the same ID. In company work this ID helps to know exactly which code version is deployed, check logs for that version, cherry-pick one commit, or revert one commit. Image tag also often uses commit ID, so we pull that exact image from registry and deploy.
- Used for: Tracking exact code version in deployment and debugging.
- Variations: git log --oneline shows short commit ID.
- Example (Q/A): Sir explained commit ID and SHA help to pull the exact image from ECR and deploy, and to check logs.
- Follow-up: How to see commit IDs? git log --oneline.
- Must know: Yes · Asked: 1 · Only Q/A · 📍 Dec 28 Q/A recording 38:12

## 16. Push rejected — non-fast-forward, fix it
- One-line: Push is rejected when remote branch has commits we do not have locally; first pull, resolve conflict if any, then push again.
- Interview Q: Your push is rejected as non-fast-forward. What do you do?
- Speak answer: This happens when remote branch has new commits which are not in my local branch. Git rejects my push to protect those commits. First I run git pull to bring remote changes, resolve merge conflict if it comes, test, then git push again. I will not force push on a shared branch.
- Used for: Daily team work scenario question.
- Variations: Force push can overwrite team work, so avoid on shared branches.
- Example (Q/A): Sir explained remote branch has commits we do not have locally, so pull first, resolve conflict, then push back.
- Follow-up: Why not git push --force? It can delete others' commits on shared branch.
- Must know: Yes · Asked: 1 · Only Q/A · 📍 Dec 28 Q/A recording 46:25
