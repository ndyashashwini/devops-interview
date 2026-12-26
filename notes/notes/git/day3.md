# ↩️ Git Day 3 — Detailed Notes 🌈

Topic: Git · Day 3 (undo commands and central repository)
Source: Recording 3 class recording only. Examples are as sir showed in class. The opening recap of branch and tag is not part of these new notes. Sir said GitHub will be shown tomorrow.

**🌟 Today in one line:** Undo wrong work safely (revert, reset, stash), pick only needed change (cherry-pick, rebase), and share work through central repository (clone, push, pull, fetch).

- 🔵 **Blue topics** = uncommitted files, revert and HEAD
- 🟢 **Green topics** = reset types and stash
- 🟠 **Orange topics** = cherry-pick, rebase and squash
- 🟣 **Purple topics** = central repository, clone / push / pull / fetch

Read one topic at a time. Picture is inside the topic, only where it helps.
Your short Learning / practice points stay separate — your ✓ Learnt / Practised marks will not be erased.

---

## 🔵 Topic 1 — Uncommitted files are visible on all branches 👀

**🏠 Real life first:** Paper kept loose on table is seen from every side. Only after filing it in one folder, it belongs to that folder.

**👣 What sir showed:**

1. Sir was on **master** branch, created `c1`, `c2`, `c3` files. Files were visible.
2. Switched to **branch1**. `c1`, `c2`, `c3` were still visible there.
3. Why? Sir said: **they are local files, I am not committed to this branch.** I just created them.
4. Workspace files are normal Linux files, **untracked files** in `git status`. They will be visible everywhere, on all branches.
5. `git add` moves files workspace → staging area. Even in staging area, files are available in all branches.
6. **Till you commit**, files are available in all branches.
7. Once you commit, files get committed to **that particular branch you are on** at commit time.
8. It does not matter in which branch you created the file. Created on master, committed from branch1 = committed to branch1.

> ⚠️ **Common mistake:** Thinking file created on master belongs to master. No — branch is decided at **commit** time, so check which branch you are on before commit.

📍 Recording 04:26 – 09:48

---

## 🔵 Topic 2 — git revert: undo committed changes, HEAD = latest commit ↩️

**🏠 Real life first:** Wrong entry written in notebook and already saved. Revert is writing opposite entry to cancel it — history shows both entries.

**HEAD first:**

- Repository has many commit IDs.
- **HEAD always points to latest commit ID.**
- New commit created → HEAD moves to new commit, not old one.
- Sir said HEAD is like a default tag always pointing to latest commit.

**👣 Revert steps as sir showed:**

1. Sir added and committed `c1`, `c2`, `c3` on master. `git log` showed "added c files" commit.
2. By mistake committed on this branch. Want to undo this commit.
3. Command: `git revert HEAD` — revert latest commit.
4. Git asks **message why you reverted**. Give message and save.
5. Result: `c1`, `c2`, `c3` files are **not seen** now.
6. `git log` shows new **reverted commit on top**, above the added commit.
7. Whatever changes were in that commit are undone — files added there are removed, so no difference between reverted commit and previous commit.
8. Files do **not** move to staging area or workspace. Revert happens in git repo itself, from one commit to another commit.

**Revert again:**

- Sir reverted the revert commit again.
- `c1`, `c2`, `c3` **came back**. It is like undo of undo.
- If commit removed files, reverting it adds them back.

> 💡 **Remember:** Revert = undo committed changes only. It is not for moving files between workspace and staging.

📍 Recording 09:48 – 17:14

---

## 🟢 Topic 3 — git reset: hard, soft and normal 🔄

**🏠 Real life first:** Moving papers back between table (workspace), tray (staging) and file cabinet (repo), or removing last filed pages completely.

**Normal reset — staging back to workspace:**

1. Sir created test files, ran `git add` — files moved to staging area.
2. Ran `git reset HEAD`.
3. `git status` showed files **moved back to workspace** as untracked.
4. Same demo later with `g1`, `g2`, `g3`.
5. Sir also called this **mixed** reset.

**Hard reset — reset everything to a point:**

1. Take commit ID of point where you want to reset.
2. Sir showed `git reset --hard` with that commit ID.
3. HEAD resets to that commit. `git log` showed only two commits.
4. Commits above that point and their changes are **not visible anywhere** — not in repo, not in workspace, not in staging.
5. No clue that you committed those changes.
6. Reset to latest commit ID again — all files and commits were there. We can reset to any point; that point becomes latest.

**Soft reset — commits gone, changes safe in staging:**

1. Commit ID resets to that point, commits above not visible in `git log`.
2. But **changes in those commits move back to staging area**.
3. From staging back to workspace, use `git reset HEAD` — already known.

**Summary sir gave:**

| Reset type | Commits above point | Changes |
|---|---|---|
| Hard | Not visible | Not visible anywhere |
| Soft | Not visible | Move to staging area |
| Normal / mixed `git reset HEAD` | — | Staging → workspace |

> 💡 **Remember:** Sir said we don't normally use all these things. Concept is: move files workspace ↔ staging ↔ repo, and reset HEAD to any point. Revert is different — revert only undoes committed changes.

📍 Recording 17:14 – 24:57

---

## 🟢 Topic 4 — git stash: park incomplete work in temporary area 🅿️

**🏠 Real life first:** Half-written work on desk, urgent work comes for another desk. Put half work in a drawer, finish urgent work, take half work out and continue.

**Situation sir gave:**

- I am on master, created some files, **work is incomplete**.
- Critical bug work comes, needs fix on branch1.
- If I switch to branch1, local files will be visible there also (Topic 1).
- I cannot commit incomplete files — unnecessary commit. By mistake committing them to branch1 will be **wrong commit**.

**👣 Steps as sir showed:**

1. Incomplete files `g1`, `g2`, `g3` added, **not committed**.
2. Run `git stash`.
3. Files move to **temporary area** — outside workspace, staging area and git repo.
4. Now `g1`, `g2`, `g3` not seen, nothing in staging, `git status` = nothing to commit.
5. Switch to another branch, do critical work, add and commit safely. Incomplete files will not get committed, they are in temporary area.
6. Come back to master branch.
7. Run `git stash pop` — incomplete work comes back as untracked files. Continue work.
8. If files come in staging area, `git reset` moves them back to workspace.

![Stash incomplete work, fix critical bug, pop back](git-day3-stash.png)

> ✅ **Class result:** Incomplete work parked, critical work committed on other branch, incomplete work brought back with pop.
> ⚠️ **Common mistake:** Committing incomplete work just to switch branch. Stash is for exactly this — no unnecessary commit.

Sir asked students to check `git stash` options like list and drop themselves; those options were not taught in this recording.

📍 Recording 24:57 – 36:01

---

## 🟠 Topic 5 — git cherry-pick: merge only one particular commit 🍒

**🏠 Real life first:** Full notebook joining is merge. Copying only one page from other notebook is cherry-pick.

**👣 Steps as sir showed:**

1. Master has many changes/commits. Branch1 does not have them.
2. `git merge master` on branch1 would merge **everything**. Sir did not want all things.
3. Each commit indicates one change / one version. Sir wanted **only one particular commit**.
4. Run `git log` on master, note commit ID of needed change.
5. Switch to branch1.
6. Run `git cherry-pick` with that commit ID.
7. Result: only `c1`, `c2`, `c3` files got merged to branch1. Other files did not get merged.

**More points:**

- Two or three commit IDs can be given together: commit ID one, two, three — those changes get merged.
- If many commits / whole branch is needed, use **merge** command, no difference then.
- Cherry-pick = merge, but only particular commit gets merged.
- Student asked: can tag name be used instead of commit ID? Sir tried it on screen; result was not clear in recording.

> 💡 **Remember:** Whole branch = merge. Only one change = cherry-pick commit ID, while standing on branch where change should come.

📍 Recording 36:01 – 42:37

---

## 🟠 Topic 6 — git rebase and squash: history to tip, many commits to one 🧩

**Rebase for merging branches:**

- **Git rebase is nothing but a merge.**
- Take master and branch1. Like merge, stand on one branch, mention other branch name, instead of merge give rebase.
- **Whole branch gets added to tip of another branch, history also gets added.**
- In merge: latest changes/commits get merged, new commit gets created.
- In rebase: other branch history also gets added, all commits present as in that branch.
- Exact rebase branch command was shown on screen, not clearly spoken in recording.

**Squash — club multiple commits into one:**

**🏠 Real life first:** Many small receipt slips for one work — club them into one single bill. Amount same, slips become one.

1. Branch1 `git log` had many commits.
2. Sir did not want so many commits; all changes should be under **one commit** only.
3. Command: `git rebase -i HEAD~` + number, like `HEAD~10` to squash 10 commits.
4. Tilde `~` key is below escape key; hold shift and press it.
5. Commit list opens: first one keep as **pick**, rest mark **s** for squash.
6. Result: changes are there as it is, no difference in changes, but `git log` showed only two commits.
7. Squash is **not deleting changes** — changes get added to one commit. Only multiple commit IDs become one commit ID, history becomes clean.

**Two purposes of rebase (sir summary):**

1. Between two branches — merge one branch to tip of another, history added.
2. On single branch — squash multiple commits into single commit.

> ⚠️ **Common mistake:** Thinking squash deletes work. Changes stay; only commit count reduces.

📍 Recording 43:52 – 55:00

---

## 🟣 Topic 7 — Central repository: clone, push, pull 👥

**🏠 Real life first:** One main library book kept in centre. Every student takes copy home, writes, returns updated copy to library. Only then other students get new pages.

**Why central repository:**

- Till now: single developer, one server, add / commit / branch alone.
- In company: **central repository**, also called **remote repository**. Each project has one.
- Hundreds of developers: dev1, dev2, dev3, each on different server/workspace.
- Developer brings repository to local workspace, adds file, puts it back to central. Then only other developer can take that file.
- **Work is considered done only when pushed to central repository.** Keeping in local workspace is not done. Push is mandatory.
- Developers do not share code directly dev-to-dev; everything goes through central.

**Three commands:**

- **`git clone`** — bring whole repository to local workspace **first time**. New developer joined = clone.
- **`git push`** — after `git add` + `git commit` in local, push work back to central. Push again with nothing new = **everything up to date**.
- **`git pull`** — update existing workspace with new changes from central. Clone only first time; next time pull, every time update is needed.

**Class example:** Dev1 clones empty central, adds f1, pushes. Dev2 clones, gets f1, adds f2, pushes — central has f1, f2. Dev1 pulls, f2 visible. Dev3 clones f1, f2, adds f3, pushes; dev1 and dev2 pull, f3 visible.

**Create central repository:**

1. Sir created folder `central` (can be in different server), plus `dev1` and `dev2` workspace folders on same server for class.
2. Convert central folder: `git init --bare`.
3. No separate `.git` folder there — whatever is inside `.git` repo is created **here itself**. This is central repository.
4. Dev1 clones by giving **complete path** of central repository (path shown on screen). Clone copied whole repository; inside, `ls` showed nothing first because central was empty.
5. **Clone becomes local repository automatically** — all git operations can run there.
6. In central: **cannot add, cannot commit, cannot run git operations.** Only push and pull. No direct changes in central.
7. Clone folder name: by default folder gets central repository name. Give space + own name, like `project1`, folder is created with that name and code pulled into it.

![Central repository clone push pull flow](git-day3-central-repo.png)

**Dev1–Dev2 practical result:**

- Dev1 added `file1`, add, commit, push. In central folder, pushed file **cannot be seen**; running git there gives error that operation must run in work tree. File is there, but not visible.
- Dev2 cloned into `project1`, saw `file1`, added `file2`, committed, pushed.
- Dev1 had only `file1` — workspace not updated. **Pull** → two files seen.
- Dev1 added line in `file1` ("this line is from dev1"), committed, pushed.
- Dev2 `file1` still single line — not updated. **Pull** → changes merged to local repo, `file1` lines updated.
- Push/pull and branch doubt: pull merges into checked-out local branch; while pushing, sir said specify to which branch in central we are pushing, like master to master. Exact syntax was not clearly spoken.

> 💡 **Remember:** Clone = first time, Pull = update existing, Push = send committed work to central. Work in local clone only, never directly in central.

📍 Recording 56:06 – 79:17

---

## 🟣 Topic 8 — git fetch vs pull, FETCH_HEAD, bare vs non-bare 🔍

**🏠 Real life first:** Pull = new pages directly pasted into your notebook. Fetch = new pages kept in separate cover, you read first, then paste if good.

**Why fetch:**

- Pull brings all changes and **merges automatically** to local repo.
- Developer may not want automatic merge — bring changes, **verify if required, then merge**.
- Command: `git fetch`. Fetch brings all changes, stores in **separate area/branch**. Review, if required merge manually.

**Formula sir gave (for understanding only):**

- **Pull = fetch + merge.**
- Sir clearly said: don't tell formula in interview; formula is only for our understanding. Explain in words.
- Pull: brings changes from central, merges automatically.
- Fetch: brings changes to local workspace, stores separate, review, merge if required. Fetch alone will not merge.
- **DevOps engineer normally pulls directly.** Developers fetch because pull may overwrite their local changes; they review first.

**👣 Fetch demo as sir showed:**

1. Dev2 added `t1`, `t2`, add, commit, push to central.
2. Dev1 did **fetch instead of pull**.
3. Files did **not** get merged — still `file1`, `file2` only on master.
4. Fetched changes are stored in **`FETCH_HEAD`**, separate temporary area.
5. Switch to `FETCH_HEAD` — `t1`, `t2` seen there. Review files, required or not.
6. Checkout master, merge manually: `git merge FETCH_HEAD`. Now merged, files seen on master.
7. If multiple commits and only one change wanted, cherry-pick also can be done from fetched changes.

**Bare vs non-bare (closing difference):**

- **Bare repository** = central repository. No git operations can run there.
- **Non-bare repository** = local repository. All git operations can run.
- Bare repository when cloned **automatically becomes non-bare**.
- Branches and tags also: create in local workspace, push to central. Hundreds of developers interact with central only by push and pull.

> ✅ **Class result:** Fetch reviewed in FETCH_HEAD first, merged manually only after review. Pull would have merged directly.
> 🎓 **Sir's closing instruction:** Go through these things and come tomorrow; tomorrow GitHub will be shown. Assignment: create central repository, dev1 clones, adds `big3.c` (biggest of three numbers C code, copy from Google) and pushes; dev2 clones, adds `fact.c`, pushes; dev1 pulls, adds `rev.c` (reverse), pushes; dev2 fetches, reviews and merges. Student doubt on server access for cloning in real world: sir said access will be given, and he will show how to interact with it.

📍 Recording 79:17 – 91:20
