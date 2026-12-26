# 🌿 Git Day 1 — Detailed Notes 🌈

Topic: Git · Class day: Day 1
Source: Day 1 class recording (Git-Makefiles-Jenkins1.mp4). Examples are as sir showed in class. The opening server-usage doubt before class is not part of this Git day.

**🌟 Today in one line:** One file, many versions — Git remembers every version safely.

- 🔵 **Blue topics** = why we need version control
- 🟢 **Green topics** = repository, add and commit
- 🟠 **Orange topics** = history and switching versions
- 🟣 **Purple topics** = Git architecture and deleting safely

Read one topic at a time. Picture is inside the topic, only where it helps.
Your short Learning / practice points stay separate — your ✓ Learnt / Practised marks will not be erased.

---

## 🔵 Topic 1 — Why do we need version control? 👥

**🏠 Real life first:** Sir gave mobile phone example. First phone had only call and messaging — version 1. Camera added — version 2. Camera, video, Bluetooth added — version 3. Same phone, extra feature each time, new version. All versions are also in market together.

**💻 Technical meaning:**

- In a project there are development team, testing team and DevOps team.
- Developers write source code in some language like C or Java. Hundreds of developers write code in big projects.
- Where do they store it? How do we manage it? Who modified what, when, and why?
- In software company, **file is the product**. Car company product is car; software company product is file, we download and install or use the application.
- So source code files must be organised and tracked properly. For that we use a **version control tool**.

**One file, many versions:**

- Developer writes two lines — first version.
- Adds one more line — version 2. Modifies again — version 3. Deletes few lines — next version.
- File is only one. It has many versions. Tool automatically tracks it; we do not manually write version number.
- We can see who modified each version, what time, what changes, and why — because at modification time they put a comment why they are modifying.
- Thousands of files also have versions like this. New version is created when file is modified and committed.

> 💡 **Remember:** Version control tool = used to track versions of files.

**Tools in market:** SVN was there before, CVS was there. Famous one is **Git**. GitHub, GitLab and Bitbucket are same type of places. Sir will teach Git first, then show how GitHub works.

**Normal Linux file vs version-controlled file:**

- vi and shell script files are normal Linux files. Modify many times, only latest content is seen.
- What did I modify yesterday or last week? Normal file cannot show.
- Version-controlled file: switch to previous version and see old lines. Last month two lines, latest ten lines — go back and check two lines.

📍 Recording 11:53 – 23:53

---

## 🟢 Topic 2 — Repository, git init and .git 📁

**🏠 Real life first:** Repository is like a special box. Normal box only stores things. This special box also remembers every change of things kept inside.

**👣 Steps as sir showed:**

1. Create directory: `mkdir git_project`, go inside. It is empty.
2. Run `git init` — present directory gets converted into Git repository.
3. Run `ls -a` — `.git` hidden directory is created.
4. `.git` there means this directory is now a Git repository. Files here will be tracked.
5. In that repository we can store hundreds of files. Multiple repositories can be created, each one separate.

> ⚠️ **Common mistake:** Manually creating `.git` folder in another directory. It will not track. Tracking logic is inside `.git` created by `git init` — subfolders and files there help to track versions.

- Running `git init` second time in same repository says it is already a Git repository.
- Running Git command outside repository, where `.git` is not there, gives error: **not a git repository**.
- Git tracks **file versions only**, not directory versions. Directory is only to store, segregate and group files. Actual information is in file.

📍 Recording 24:20 – 25:23, 42:36 – 47:12

---

## 🟢 Topic 3 — git status, git add, git commit ✅

**🏠 Real life first:** Think of three rooms. Workspace is your table, staging area is packing box, repository is safe locker. First pack, then lock. Directly locking without packing is not possible.

**👣 Class flow with file1:**

1. Create `file1` with some content.
2. Run `git status` — it says **untracked file**. File is not yet added to repository.
3. Run `git add file1` — file moves to intermediate area, **staging area** (also called index area).
4. Run `git commit -m "Adding file1"` — `-m` means message, why we are adding.
5. Run `git status` again — **nothing to commit, working directory clean**.

> ✅ **Class result:** Version of file1 created only after commit.

> 💡 **Remember:** Add only packs the change. Commit creates the version and commit ID. Only add, no commit = no version, changes not tracked.

**Every modification, same two commands:**

- Modify file1, check status: **changes not staged**.
- `git add file1`, then `git commit -m "Modified file1"`.
- Sir modified file1 second and third time like this. Three commits created.
- Developer also does same: modify, test, if sure about changes, then only add and commit. Unnecessary commits should not be created.

**Adding second file:**

- Create `file2`, run status: only file2 shows as untracked. file1 does not show, because file1 is already in repository.
- `git add file2`, `git commit -m "Adding file2"`, status clean again.

📍 Recording 26:03 – 30:04, 35:05

---

## 🟠 Topic 4 — git log and commit ID 🕘

**🏠 Real life first:** git log is like history book of the repository. Latest page is on top.

**💻 Technical meaning:**

- `git log` shows history of whole repository, all files, all commits.
- Each commit has its own **commit ID**, alphanumeric ID given by system. Sir wrote 1, 2, 3 on board only for understanding; system will not give 1, 2, 3.
- **Latest commit on top**, then second latest, then third latest.
- `git log file1` shows history of file1 only. `git log file2` shows file2 only.
  - Class result: file1 had three commits, file2 had one commit.
- `git log -1` shows latest one commit only. `git log -2` latest two, `-3` latest three. Same with file name for that file's latest commits.

![One file, many versions](git-day1-versions.png)

📍 Recording 28:10, 40:35, 59:25

---

## 🟠 Topic 5 — git checkout: go to old version, come back 🔙

**🏠 Real life first:** Like opening old photo of same file. File is same, you are seeing how it was that day.

**👣 Steps as sir showed:**

1. Take commit ID from `git log`.
2. Run `git checkout <commit-id>` — checkout means switch to that version.
3. Class result: switched to first commit, `file1` showed only one line. `git log` showed only one commit.
4. Run `git checkout master` — come back to latest version. Latest content, all commits again.
5. Whatever commit ID we mention, checkout goes to that. Master means latest. We can switch second to first, first to third, back to latest — just switch.

**Old commit is read-only:**

- In second-last commit, file2 was not there, so `ls` did not show file2. Whatever is there in that commit, only that shows.
- Can we add a file to that old commit? No, impossible. Once committed, it is read-only, cannot modify that commit.
- New change means new commit will get created. Only commit message can be modified; sir mentioned amend for that.
- By default we always see latest commit and latest content. Want previous one, checkout and go back.

> ⚠️ **Common mistake:** Thinking old version is deleted. It is safe in its commit; checkout only switches what we see.

📍 Recording 32:14 – 38:24

---

## 🟣 Topic 6 — Git architecture: workspace → staging → repository 🏗️

**🏠 Real life first:** Table → packing box → safe locker. Status tells in which room your file is standing now.

**💻 Three areas:**

1. **Workspace** — create or modify files here. Version not tracked, like normal Linux file.
   - New file: status shows **untracked files**.
   - Modified committed file: status shows **changes not staged for commit**.
2. **Staging area / index area** — intermediate area. `git add` moves changes here.
   - Status shows **changes to be committed**.
   - Here also version is not created yet.
3. **Git repository** — `git commit` adds changes here. Commit ID and version created, tracked safely.
   - Status shows **nothing to commit, working directory clean**.

![Git architecture three areas](git-day1-architecture.png)

**Class demo:** `test1` untracked, `file2` modified not staged, `a1` and `a2` created untracked. Sir ran `git add *` — `*` means all, add everything. All files moved to staging area. Then commit with message, status clean, `git log` showed that commit message.

> 💡 **Remember:** Direct commit without add? No. Add first, then commit. `git status` checks whether file is in workspace, staging area or repository.

**One commit, many files:**

- Change five files for one bug fix, add all, one commit. Same commit ID and same message shows for each file.
- In real work we commit for an issue: this bug is fixed, this feature is added.
- Want individual tracking, do individual commits. No change means no commit can be created.

📍 Recording 51:35 – 63:57

---

## 🟣 Topic 7 — Delete file safely with git rm 🗑️

**🏠 Real life first:** Deleting from table is not deleting from locker record. Locker record also must know, with reason.

**👣 Class flow with a1 and a2:**

1. Simply `rm a1 a2` — files deleted from workspace, but still there in repository.
2. `git status` shows deleted, not staged. Commit does not get created properly like this.
3. Use `git rm a1` (and a2), then commit with message like "Deleted a1 and a2".
4. Latest version: a1 and a2 not seen. Previous commit checkout: a1 and a2 still there.

> ✅ **Class result:** Deleted in latest commit, safe in previous commit.

**Why this protects code:**

- Once committed, it is stored read-only in that commit. Nobody can modify that version.
- Delete or modify means next version will get created, another copy. Existing commit stays safe.
- Code developed for months with lot of money: if somebody deletes, previous version still has it, and deletion also needs commit with reason.
- Without version control, storing in a folder, somebody deletes everything — gone. With version control, safe.

> 🎓 **Sir's closing instruction:** Practice these basics and come tomorrow. If you do not practice, tomorrow's class will not be understood.

📍 Recording 64:06 – 73:06
