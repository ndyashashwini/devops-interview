# 🌿 Git Day 2 — Detailed Notes 🌈

Topic: Git · Day 2 (branch and tag)
Source: Recording 2 class recording only. Examples are as sir showed in class. The opening revision of git add, git commit, git log, git status and Git architecture is not part of these new branch and tag notes.

**🌟 Today in one line:** Branch for parallel work, merge to join, tag to remember working release.

- 🔵 **Blue topics** = what is branch and why
- 🟢 **Green topics** = create, switch and merge branch
- 🟠 **Orange topics** = merge conflict and deleting branch
- 🟣 **Purple topics** = tag, release name

Read one topic at a time. Picture is inside the topic, only where it helps.
Your short Learning / practice points stay separate — your ✓ Learnt / Practised marks will not be erased.

---

## 🔵 Topic 1 — What is a branch? Parallel development 👥

**🏠 Real life first:** Sir gave phone example. Incoming and outgoing call code is ready to install to phone. Camera and Bluetooth are being integrated. For Wi-Fi, they branch out and develop separately. If it is working fine, they integrate with main branch by merging.

**💻 Technical meaning:**

- Hundreds of files are there, file1, file2, file3, each with versions.
- I want **similar copy under a different name**. That copy is called **branch**.
- Same code is copied. We make changes there.
- Changes in branch1 will **not reflect** in master. Master changes will not reflect in branch1.
- Want changes in other branch? **Merge** is needed.
- **Branch is for parallel development:** two people or two teams work on same piece of code for different features, later integrate by merging.
- If other team modifies same branch directly, it may affect current development. So separate branch is safe.

**Master branch:**

- By default **master** branch will be there. It is default branch.
- Master has **no special feature** at all. Branch1, branch2, branch3 are same type, only name different.
- Branch can be created at any point, from any branch: branch2 from branch1, branch3 from master.

> 💡 **Remember:** Branch = complete files taken under a different name for parallel development.

📍 Recording 07:58 – 13:16

---

## 🟢 Topic 2 — Create branch, switch branch, see difference ✅

**🏠 Real life first:** Like making a photocopy set of files with a new name on the cover. Writing in copy set does not change original set.

**👣 Steps as sir showed:**

1. Run `git branch` — lists all branches. First only master was there. **Star `*`** shows which branch we are on.
2. Run `git branch branch1` — branch1 created from master, from **latest commit**. Whatever is in master is copied. Any name can be given.
3. Run `git checkout branch1` — switch to branch1. Star moves to branch1.
4. `ls` shows branch1 files. `git log` shows commits copied completely.
5. Create `b1`, `b2`, `b3` on branch1, add and commit.
6. Run `git checkout master`, then `ls` — **b1, b2, b3 are not seen** in master, because they were added on branch1, not master.

> ✅ **Class result:** Same repository, different branch, different files seen.

**Branch from another branch:**

- Files in branch2 created from branch1 will **not come automatically** to branch1. Merge is needed.
- If I am on branch1 and create new branch, it creates from branch1, the checked-out branch.
- If I am on master and want branch2 from branch1: `git branch branch2 branch1`
  - First name = new branch, second name = source branch.
  - If second name not given, it creates from checked-out branch by default.
  - Switch to branch2: `b1, b2, b3` are seen there, because branch2 came from branch1.
  - Then sir added `c1, c2, c3` on branch2. Those stayed in branch2.

> ⚠️ **Common mistake:** Thinking branch files will come automatically to parent branch. They will not. Merge command is needed.

📍 Recording 13:16 – 24:59

---

## 🟢 Topic 3 — Merge branch1 into master 🔀

**🏠 Real life first:** Separate notebook work is finished and working fine. Now copy those pages into main notebook. That joining is merge.

**👣 Steps as sir showed:**

1. Make sure you are on master: `git checkout master`. Check star on master.
2. Run `git merge branch1` — branch1 gets merged to master.
3. Now master has `b1, b2, b3` also.
4. Master does **not** have `c1, c2, c3`, because that is in branch2. Merge branch2 also, then c1, c2, c3 will come.
5. Merge branch1 again: **already up to date**. No new changes to bring.

![Branch copy and merge join](git-day2-branch-merge.png)

**Merge also brings content, not only files:**

- file1 is in both master and branch1.
- In branch1, sir edited file1 and added new line: this is the branch one content. Added and committed on branch1.
- In master, `cat file1` did not have that line. Remaining lines were same.
- After `git merge branch1`, **even the content also got added** to master file1.

> 💡 **Remember:** First checkout the branch where changes should come, then merge the other branch into it.

📍 Recording 24:59 – 30:03

---

## 🟠 Topic 4 — Merge conflict: same line, different change ⚠️

**🏠 Real life first:** Two people edit same line in same file in two copies, in different words. When joining copies, which line to keep? Confusion comes. Same in Git.

**💻 How conflict came in class:**

1. In branch1 file1, existing line was modified, like Git and DevOps concepts. Added and committed on branch1.
2. In master file1, **same line** was changed in a different way. Added and committed on master.
3. Switch to master and run `git merge branch1`.
4. Git got confused which one to take. It will not simply overwrite.

> ⚠️ **Class result:** Merge conflict in file1. **Automatic merge failed. Fix the conflict and commit the result.**

- Open file1: conflict part shows this is from master branch, this is from branch1.
- Interview answer sir gave: **When same line of code on two different branches is changed, when we try to merge, we get merge conflict.**

**How to resolve — contact developers:**

1. As DevOps engineer, we don't understand code fully and don't know whose change to keep.
2. Run `git log file1` on master: latest commit shows **who modified, user and email ID**.
3. Go to branch1, run `git log file1`: take that developer email ID also.
4. Contact both developers by mail. Let them discuss whose change should go into merge.
5. They may say keep one change, or give new change or give file itself.
6. Keep decided change, delete rest, save file, add and commit. Then `git status` shows nothing to commit. Merge is completed.

**User name and email setting:**

- By default Git takes a default user. In real environment, **setting user is mandatory**.
- Sir showed `user.name` and user email settings on screen. Exact full commands were shown on screen, not clearly spoken in recording.
- After setting, next commits show that user name and email ID in `git log`, with commit time. That helps contact correct developer.

**Several lines conflict:**

- Normally conflict is **one or two lines** only. Very rare, because developers will not keep changing same file in all lines.
- If several lines, developers give change or file itself. Sir also mentioned merge can be cancelled/aborted sometimes; exact abort command was not clearly spoken.

> 💡 **Remember:** Merge conflict resolve = contact both developers, they decide, we keep that change and commit.

📍 Recording 30:03 – 43:30

---

## 🟠 Topic 5 — Delete a branch 🗑️

**🏠 Real life first:** Extra copy set not needed now, remove it. But if work in that copy was never joined to main set, that work is lost.

**👣 Steps as sir showed:**

1. branch3 was created from branch2: `git branch branch3 branch2`
2. To delete branch3, sir used `git branch -D branch3` — capital D.
3. Run `git branch` again: branch3 is not there.

**Important points from doubts:**

- If branch is **not merged** and has changes, deleting it loses that branch work. It compares and knows changes are not fully merged.
- Once deleted, **branch cannot be restored**.
- Changes stay safe only if merged to some other branch before deleting.
- Sir said we do not have to know from which branch it was created.
- Whatever change we do on a particular branch is specific to that branch; it will not give conflict in some other branch by itself.

> ⚠️ **Common mistake:** Deleting unmerged branch thinking it can be restored later. It cannot.

📍 Recording 43:30 – 46:40

---

## 🟣 Topic 6 — Tag: name given to a commit 🏷️

**🏠 Real life first:** Sir compared with Android and product releases. Which version of product are you buying? Release name is easy to remember. Commit ID is long and hard to remember.

**💻 Technical meaning:**

- Each file has version. This combination of files is **working good**.
- Changes are made again and again to get better code, best product. But present combination is okay.
- I want to remember this commit in future. Can we remember commit ID? No.
- Give a **name to that particular commit**, like `release_1.0`. That name is called **tag**.
- **Tag = name given to versions of files / commit ID, easy to remember in future, indicates milestone of project.**

**👣 Steps as sir showed:**

1. Run `git tag` — lists all tags. First no tags present. Remember: `git branch` lists branches, `git tag` lists tags.
2. Run `git tag release_1.0` — tag created on present working commit. Any name can be given.
3. Add new files `d1, d2`, add and commit. Latest commit is new one.
4. `git log` shows tag on previous working commit.
5. Present combination not working good? Switch back: `git checkout release_1.0`
   - Instead of commit ID, give **tag name**.
   - `ls` in tagged version does not show `d1, d2`, because they were not there in that version.

![Tag name to working commit](git-day2-tag-release.png)

> ✅ **Class result:** Checkout by easy tag name, old working version seen without later files.

📍 Recording 68:00 – 73:30

---

## 🟣 Topic 7 — When to tag, multiple tags, branch from tag, delete tag 🎯

**🏠 Real life first:** Manager comes and asks, give me at least working code. If working release was tagged, we can give that immediately. If not tagged, searching commit ID is difficult.

**When to tag:**

- **We don't give name to all commits.** Giving name to each commit is difficult and not required.
- Tag only when something is **working good** and we want to remember in future.
- Tag then and there, before trying new feature. New feature may work or may not work; at least present working code is safe with name.

**Multiple tags:**

- Multiple tags can be created: `release_1.0`, `release_1.1`, `release_2`.
- Same code can be tagged with different names also.
- Under one commit multiple files are there; latest commit gets tagged.
- Tag syntax like release version itself shows which component and which version.
- Branch name and tag name can be same, sir said it takes, but checkout becomes ambiguous. Normally tag syntax is different, like `release_1.1`.

**Branch from tag:**

- Want branch4 starting from `release_1.0` point, not latest?
- Run `git branch branch4 release_1.0` — branch name first, tag name instead of branch name.
- Branch gets created from tagged point.

**Tag does not change:**

- If file is deleted in next commit, previous tag does not get impact.
- Tag is just name to commit ID. Commit content cannot be changed, so tag content also cannot change.

**Delete tag:**

- Sir showed deleting a tag using `git tag` with delete option for that tag name. Exact flag was not clearly spoken in recording, so check sir's note before using in practical.
- After deletion, tag list did not show that tag.

**Branch vs tag — final difference sir gave:**

- **Branch:** for parallel development. Complete files taken under different name, two teams work, later integrate by merging.
- **Tag:** name given to version or commit ID, easy to remember, indicates milestone of project.

> 🎓 **Sir's closing instruction:** Today you have seen branch and tag only. Practice these things and come tomorrow at 8 o'clock. Tomorrow Git will be finished and GitHub will start.

📍 Recording 73:30 – 85:30
