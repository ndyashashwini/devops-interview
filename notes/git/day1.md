# Git Day 1 — Learning List

Topic: Git · Class day: Day 1
Source: Day 1 class recording only (Git-Makefiles-Jenkins1.mp4). Examples below are as sir showed in class. The opening server-usage doubt before class is not included in this Git day.

## 1. Why version control is needed
- One-line: Hundreds of developers write code together, so we must track who changed what, when and why.
- Interview Q: Why do we need a version control tool?
- Speak answer: In a project there are development, testing and DevOps teams. Hundreds of developers write source code and store it somewhere. We need to organise those files and track who modified what, when they modified and why they modified. For that we use a version control tool.
- Used for: Organising and tracking source code written by many developers.
- Example (class): Multiple releases in market, like latest Android/iOS version and previous version also in market.
- Follow-up: What all teams are there in a project? Development, testing and DevOps.
- Must know: Yes · Asked: 0 · 📍 Recording 11:53

## 2. Version example — mobile phone
- One-line: Same product, extra features added step by step, becomes new versions.
- Interview Q: What is a version? Give an example.
- Speak answer: Initially phone had only incoming/outgoing call and messaging, that is version 1. They added camera, version 2. They added camera, video and Bluetooth, version 3. Same basic code, extra feature added each time, new version created.
- Used for: Understanding how versions grow.
- Example (class): Mobile phone versions 1, 2, 3 and 4, all versions also in market.
- Must know: Yes · Asked: 0 · 📍 Recording 14:38

## 3. Software product is a file
- One-line: In software company, file is the product; we download and install or use the application.
- Interview Q: What is a software product?
- Speak answer: If you go to car company, car is their product. In software company, file is the product. We just give you the file, you download and install it or use the application. So we must track that source code file properly.
- Used for: Understanding why source code files are important.
- Example (class): Car company product vs software company file product.
- Must know: Yes · Asked: 0 · 📍 Recording 16:03

## 4. One file, many versions — tool tracks automatically
- One-line: File is only one, it has many versions; when we modify, tool automatically tracks the new version.
- Interview Q: How does version control track a file?
- Speak answer: Developer writes two lines, first version. He adds one more line, version 2. He modifies again, version 3. He deletes few lines, next version. We do not manually mention version; tool automatically tracks it. We can see who modified, what time, what changes, and why, because at modification time they put a comment why they are modifying.
- Used for: Seeing full history of one file.
- Example (class): One developer file modified again and again, versions created each time; thousands of files also have versions like this.
- Follow-up: When is new version created? When file is modified and committed.
- Must know: Yes · Asked: 0 · 📍 Recording 17:03

## 5. Version control tools — Git, GitHub, GitLab, Bitbucket
- One-line: SVN and CVS were there before; famous one is Git, and GitHub/GitLab/Bitbucket are similar places.
- Interview Q: Name some version control tools.
- Speak answer: There are many version control tools in market. SVN was there before, CVS was there. Famous one is Git. In Git itself we have GitLab, GitHub and Bitbucket, these things are same type. Sir will teach Git and then GitHub.
- Used for: Choosing tool to track source code.
- Example (class): Sir said he will teach Git, then show how GitHub works.
- Must know: Yes · Asked: 0 · 📍 Recording 20:58

## 6. Normal Linux file vs version-controlled file
- One-line: Normal file shows only latest content; version-controlled file can switch to previous version and see old lines.
- Interview Q: Why can't we track version of a normal Linux file?
- Speak answer: Files we create with vi and shell scripting are normal Linux files. If we modify multiple times, we can see only latest one. We cannot see what we modified last week or yesterday. Using version control tool, we can switch to previous version and see how many lines were there in that version.
- Used for: Checking old changes.
- Example (class): Last month file had two lines, latest version has ten lines; switch back and see two lines.
- Must know: Yes · Asked: 0 · 📍 Recording 21:23

## 7. git init — convert directory into Git repository
- One-line: git init converts present directory into a Git repository; .git hidden directory gets created.
- Interview Q: How do you create a Git repository?
- Speak answer: Create a directory, go inside, run git init. Present directory gets converted into Git repository and .git hidden directory is created. That means files here will be tracked. In that repository we can store hundreds of files.
- Used for: Starting version tracking for a project directory.
- Example (class): mkdir git_project, go inside, git init, ls -a showed .git.
- Follow-up: How do you confirm repository created? .git folder is there.
- Must know: Yes · Asked: 0 · 📍 Recording 24:20

## 8. git status — untracked file
- One-line: New file in repository first shows as untracked file in git status.
- Interview Q: What does git status show for a new file?
- Speak answer: Create file1 inside repository and run git status. It says untracked file, because file is not yet added to Git repository. We need to add it using git add.
- Used for: Checking file state before adding.
- Example (class): file1 created, git status showed untracked file.
- Must know: Yes · Asked: 0 · 📍 Recording 26:03

## 9. git add — move to staging area
- One-line: git add stores the file/change in intermediate staging area, before commit.
- Interview Q: What does git add do?
- Speak answer: git add file1 moves file to intermediate area, called staging area or index area. Version is not created yet here. From staging area only we need to commit.
- Used for: Preparing changes for commit.
- Example (class): git add file1 after untracked status.
- Follow-up: Can we directly commit without add? No, add first, then commit.
- Must know: Yes · Asked: 0 · 📍 Recording 26:18

## 10. git commit -m — create the version
- One-line: git commit -m "message" commits staged changes; only then version/commit ID is created.
- Interview Q: When is a version created in Git?
- Speak answer: Run git commit -m with message, -m means message, why we are adding or modifying. Once we commit, version of that file gets created and added to Git repository. If we only add and do not commit, commit ID will not get created and changes will not be tracked.
- Used for: Saving a version permanently in repository.
- Example (class): git commit -m "Adding file1", then git status said nothing to commit, working directory clean.
- Must know: Yes · Asked: 0 · 📍 Recording 26:23

## 11. git log — history, latest on top
- One-line: git log shows history of repository; each commit has its own alphanumeric commit ID, latest commit on top.
- Interview Q: How do you check history of the repository?
- Speak answer: Run git log. It shows commits with commit ID. System gives its own alphanumeric ID, not 1, 2, 3; sir wrote 1, 2, 3 on board only for understanding. Latest commit will be there on top, then second latest, like that.
- Used for: Seeing all versions/commits.
- Example (class): After first commit, git log showed one commit; after modifying file1 and committing again, two commits, latest on top.
- Must know: Yes · Asked: 0 · 📍 Recording 28:10

## 12. Modify file — add and commit every time
- One-line: Every modification needs git add and git commit again, otherwise new version will not be created.
- Interview Q: I modified a committed file. What should I do?
- Speak answer: Check git status, it shows changes not staged. Run git add file1, then git commit -m with message like "Modified file1". Then git status says nothing to commit, working directory clean, and git log shows new commit. Each time we modify, we need to run these two commands.
- Used for: Creating next version after every change.
- Example (class): file1 modified second and third time, three commits in git log.
- Must know: Yes · Asked: 0 · 📍 Recording 28:58

## 13. git checkout commit-id — switch to old version
- One-line: git checkout with commit ID switches to that previous version; file shows old content only.
- Interview Q: How do you switch to a previous version?
- Speak answer: Take commit ID from git log and run git checkout with that ID. Checkout means switch to that version. File will show content of that commit only, and git log will show only commits up to that point.
- Used for: Seeing how file was in old version.
- Example (class): Switched to first commit, file1 showed only one line, git log showed one commit.
- Must know: Yes · Asked: 0 · 📍 Recording 32:49

## 14. git checkout master — come back to latest
- One-line: git checkout master comes back to latest version with all files and all commits.
- Interview Q: How do you come back to latest version?
- Speak answer: Run git checkout master. It comes to latest one. File shows latest content and git log shows all commits again. Whatever commit ID we mention in checkout, it will go to that; master means latest.
- Used for: Returning from old version to latest.
- Example (class): From first commit, git checkout master, file1 latest content, three commits in log.
- Must know: Yes · Asked: 0 · 📍 Recording 34:12

## 15. Adding second file — status shows only new file
- One-line: Already committed file does not show in status; only new untracked file shows.
- Interview Q: I added file2 in repository. What will git status show?
- Speak answer: git status shows file2 as untracked file. It does not show file1, because file1 is already in repository. Then git add file2 and git commit -m "Adding file2". After that status is clean.
- Used for: Adding more files to same repository.
- Example (class): file2 added, status showed only file2; switching to previous commit, file2 was not visible because it was not there in that commit.
- Must know: Yes · Asked: 0 · 📍 Recording 35:05

## 16. Committed version is read-only
- One-line: Once committed, we cannot add or modify anything in that commit; new change means new commit.
- Interview Q: Can I add a file to an old commit?
- Speak answer: No. Once it is committed, it is read-only. We cannot change that commit or add file in that commit. If we do anything new, new commit will get created and changes will be there in new commit. Only commit message can be modified, sir mentioned amend for that.
- Used for: Protecting old versions.
- Example (class): In second-last commit file2 was not there; adding file there is impossible.
- Must know: Yes · Asked: 0 · 📍 Recording 37:58

## 17. git log file — history of one file
- One-line: git log shows whole repository history; git log file1 shows history of that file only.
- Interview Q: How do you see history of one file?
- Speak answer: git log means for all files, whole repository, how many commits we have. git log file1 shows commits of file1 only, git log file2 shows commits of file2 only. Latest one shows first.
- Used for: Checking one file's versions.
- Example (class): file1 had three commits, file2 had one commit.
- Must know: Yes · Asked: 0 · 📍 Recording 40:35

## 18. Directory version is not tracked, file version is tracked
- One-line: Git tracks file versions only; directory is only to store, segregate and group files.
- Interview Q: Does Git track directory versions?
- Speak answer: We track only file version, not directory version. Directory is just to store files, to segregate and group files. Actual information is stored in file, so versions of files are tracked.
- Used for: Understanding what Git tracks.
- Example (class): Create directory, put file inside, file commits are tracked.
- Must know: Yes · Asked: 0 · 📍 Recording 42:36

## 19. .git folder logic — manual .git will not track
- One-line: Tracking logic is inside .git created by git init; manually creating .git folder will not track versions.
- Interview Q: If I manually create .git folder, will it track?
- Speak answer: No. When we run git init, .git is created with subfolders and files which help to track versions. That logic is there in .git. If we go to another folder and manually create .git, it will not track. Running git init second time says it is already a Git repository.
- Used for: Understanding repository creation.
- Example (class): git init again in same repository, already a Git repository message.
- Must know: Yes · Asked: 0 · 📍 Recording 45:15

## 20. Not a git repository error
- One-line: Running Git command outside repository gives "not a git repository" error.
- Interview Q: What happens if we run git add outside a repository?
- Speak answer: Go to any other folder where .git is not there and run git add. It says not a git repository. Git commands work only inside Git repository. Multiple repositories can be created, each one separate.
- Used for: Knowing where Git commands work.
- Example (class): Outside git_project, git add gave not a git repository.
- Must know: Yes · Asked: 0 · 📍 Recording 46:55

## 21. Git architecture — workspace, staging, repository
- One-line: Workspace to staging area by git add, staging to Git repository by git commit.
- Interview Q: Explain Git architecture.
- Speak answer: First is workspace, where we create or modify files; here version is not tracked, it is like normal Linux file, status shows untracked or changes not staged. git add moves changes to staging area, also called index area, intermediate area; here also version is not created. git commit adds it to Git repository, commit gets created and version is tracked. Developer modifies, tests, and if sure about changes, then only he adds and commits.
- Used for: Understanding full Git flow.
- Example (class): test1 untracked, file2 modified not staged, git add * moved all to staging, commit made status clean.
- Follow-up: Which command checks where file is? git status.
- Must know: Yes · Asked: 0 · 📍 Recording 51:35

## 22. git status states and git add *
- One-line: Untracked, changes not staged, changes to be committed, and nothing to commit clean are the status states; git add * adds everything.
- Interview Q: What are the states shown by git status?
- Speak answer: New file shows untracked files. Modified committed file shows changes not staged for commit, still in workspace. After git add, it shows changes to be committed, meaning files are in staging area. git add * means add all, everything. After commit, git status says nothing to commit, working directory clean.
- Used for: Knowing next command from status output.
- Example (class): a1, a2, test1 untracked and file2 modified; git add * moved all to staging area.
- Must know: Yes · Asked: 0 · 📍 Recording 54:19

## 23. git log -1, git log -2 — latest few commits
- One-line: git log -1 shows latest one commit, -2 latest two; same with file name for that file.
- Interview Q: How do you see only latest two commits?
- Speak answer: git log shows all commits, latest first. If I want latest two commits only, git log -2. For one file, git log file1 shows file history, and with -1 it shows only latest one commit of that file.
- Used for: Quick history check.
- Example (class): Latest two/three commits, and file2 latest one commit with -1.
- Must know: Yes · Asked: 0 · 📍 Recording 59:25

## 24. One commit, many files — commit for an issue
- One-line: Many files changed for one bug fix or feature go in one commit with same commit ID and message.
- Interview Q: If I commit five files together, what commit ID will each file show?
- Speak answer: Same commit ID and same message will show for all files in that commit. In real environment we work for an issue: this bug is fixed, or this feature is added. To fix that bug we may change five files, we add all and commit under that one commit. If we want individual tracking, we do individual commits. Without any change, we cannot create a commit.
- Used for: Committing related changes together.
- Example (class): Five files changed to fix one bug, one commit.
- Must know: Yes · Asked: 0 · 📍 Recording 61:17

## 25. Delete file — git rm and commit
- One-line: Simply rm deleting file is not enough; use git rm, then commit, deletion becomes new version.
- Interview Q: How do you delete a file from Git repository?
- Speak answer: If we simply rm a1 and a2, files get deleted from workspace but they are still in repository, status shows deleted not staged, commit will not get created properly. We need to use git rm command, then add/commit. After commit, latest version will not show a1 and a2, but previous commit checkout will still show them.
- Used for: Deleting files with version history safe.
- Example (class): a1 and a2 deleted with git rm and committed; previous commit still had a1 and a2.
- Must know: Yes · Asked: 0 · 📍 Recording 64:06

## 26. Committed copy is safe — change means next version
- One-line: Once committed it is stored read-only; delete or modify creates next version, old version stays safe.
- Interview Q: If somebody deletes code, is it lost?
- Speak answer: No. Once code is committed in version control tool, it is stored in that commit. If somebody deletes, deletion has to be committed also, and deleted files will be there in previous version. Changes we make are for next commit only, not for existing commit. That is how code developed for months is secured. By default we always see latest commit and latest content; if we want previous one, checkout and go back.
- Used for: Protecting source code from accidental delete.
- Example (class): a1 and a2 deleted in latest commit, still present in previous commit.
- Follow-up: What did sir ask to do after class? Practice these basics and come tomorrow, otherwise tomorrow's class will not be understood.
- Must know: Yes · Asked: 0 · 📍 Recording 69:28
