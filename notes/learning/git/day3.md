# Git Day 3 — Learning List

Topic: Git · Day 3 (undo commands — revert, reset, stash, cherry-pick, rebase — and central repository — clone, push, pull, fetch)
Source: Recording 3 class recording only. Examples below are as sir showed in class. The opening recap of branch (parallel development, merging any branch to any branch) and tag (name given to a commit) before the new topics started is not included as new points in this recording. Sir said GitHub will be shown tomorrow, so GitHub is not in this recording.


## 1. Uncommitted files are visible on all branches
- One-line: Files created in workspace but not committed are local files, so they are visible whichever branch we switch to.
- Interview Q: I created c1, c2, c3 on master. Why are they visible on branch1 also?
- Speak answer: Because they are local files. I created them in workspace, I did not commit them to master branch. When you create anything in workspace, they are normal Linux files, untracked files. They will be visible everywhere, on all branches. It does not matter in which branch you created the file.
- Used for: Understanding why incomplete work follows us when switching branch.
- Example (class): Sir created c1, c2, c3 on master, switched to branch1, c1, c2, c3 were still visible there.
- Follow-up: When do they stop being visible on other branch? Only after commit to one branch.
- Must know: Yes · Asked: 0 · 📍 Recording 04:26

## 2. Till commit, staging files also visible — commit goes to current branch
- One-line: Even after git add, files are available in all branches; once we commit, they get committed to the branch we are on at that time.
- Interview Q: I added files to staging area. Can I commit them from another branch?
- Speak answer: Yes. Till you commit, files will be available in all branches, even in staging area. Make sure you are on which branch when you run git commit, because it will get committed to that particular branch. It does not consider in which branch you created the file.
- Used for: Committing to correct branch, avoiding wrong commit.
- Example (class): c1, c2, c3 created on master, but if committed from branch1, they get committed to branch1.
- Must know: Yes · Asked: 0 · 📍 Recording 07:22

## 3. git revert — undo the committed changes
- One-line: git revert is used to undo changes that are already committed.
- Interview Q: By mistake I committed. How do I undo the committed changes?
- Speak answer: Use git revert. Revert will undo the committed changes. It is not used to move files back to workspace or staging area. It works within the commits itself, it will go from one commit to another commit.
- Used for: Undoing a wrong commit.
- Example (class): Sir committed c1, c2, c3 on master by mistake, then reverted that commit.
- Must know: Yes · Asked: 0 · 📍 Recording 09:48

## 4. HEAD — points to the latest commit
- One-line: HEAD always points to the latest commit ID in the repository; when new commit is created, HEAD moves to that new commit.
- Interview Q: What is HEAD in Git?
- Speak answer: Imagine repository has commit IDs. HEAD will point to the latest commit ID. Suppose new commit ID got created, HEAD will not point to old one, it will point to new one. It always points to latest. Sir said it is like a default tag pointing to latest commit.
- Used for: Referring to latest commit without remembering commit ID.
- Example (class): Sir explained HEAD moving to each new commit ID as commits are created.
- Must know: Yes · Asked: 0 · 📍 Recording 11:30

## 5. git revert HEAD — revert latest commit, new revert commit created
- One-line: git revert HEAD reverts latest commit, asks message why reverting, and git log shows a new reverted commit; added files are removed.
- Interview Q: How do you revert the latest commit? What happens after revert?
- Speak answer: Run git revert HEAD. You need to give message why you reverted. It will undo the committed changes. Look at git log, it shows reverted commit on top. Whatever changes you made in that commit are reverted — if you added files, it will remove them, so there is no difference between this commit and previous commit.
- Used for: Undoing latest wrong commit and seeing result in history.
- Example (class): After revert, c1, c2, c3 were not seen; git log showed "added" commit and above it reverted commit.
- Follow-up: Do files move to staging or workspace? No, revert happens in git repo itself, it will not move to staging area.
- Must know: Yes · Asked: 0 · 📍 Recording 12:28

## 6. Revert the revert — files come back
- One-line: If we revert the revert commit again, the removed files come back, like undoing the undo.
- Interview Q: I reverted and files are gone. Can I bring them back by reverting again?
- Speak answer: Yes. Again revert that revert commit. Sir reverted again and c1, c2, c3 files were seen again. It is like undo. Revert means whatever changes are in that commit, opposite will happen — if commit removed files, reverting it will add them back.
- Used for: Bringing back changes removed by a revert.
- Example (class): Second revert brought c1, c2, c3 back in workspace.
- Must know: Yes · Asked: 0 · 📍 Recording 14:55

## 7. git reset HEAD — staging area back to workspace
- One-line: git reset HEAD moves files from staging area back to workspace; git status shows them as untracked again.
- Interview Q: Files are in staging area. How do I move them back to workspace?
- Speak answer: Use git reset command. Sir created test files, ran git add, files moved to staging area. Then ran git reset HEAD. Now git status shows files moved back to workspace. Reset can move files from git repo to staging area, or staging area back to workspace.
- Used for: Taking back git add when we are not ready to commit.
- Example (class): test files added to staging, after git reset HEAD they were back in workspace; same with g1, g2, g3 later.
- Must know: Yes · Asked: 0 · 📍 Recording 17:14

## 8. git reset --hard commit-id — reset to that point, above commits gone
- One-line: Hard reset resets everything to given commit point; commits above it and their changes are not visible anywhere.
- Interview Q: What is hard reset?
- Speak answer: Hard reset, name itself indicates it resets everything. Give commit ID of point where you want to reset, sir showed git reset --hard with that commit ID. HEAD will be reset to this commit. When you run git log, only commits till that point are seen. Whatever changes are there in above commits also will not be visible. There is no clue that you committed those changes.
- Used for: Going back to a point and removing later commits completely.
- Example (class): Sir reset to an older commit, git log showed only two commits; then reset to latest commit ID, all files and commits were there again.
- Follow-up: Can we reset to any point? Yes, reset to any commit point, that becomes latest.
- Must know: Yes · Asked: 0 · 📍 Recording 19:41

## 9. Soft reset — commits removed, changes move to staging area
- One-line: In soft reset, commit ID resets to that point, but changes in removed commits move back to staging area.
- Interview Q: What is soft reset?
- Speak answer: Soft reset will reset the commit ID to that point, and also changes which are there in that commit will be moved to staging area. If you run git log, those commits will not be visible, but changes you made will move to staging area. From staging area back to workspace, you know that command, git reset HEAD.
- Used for: Removing commits but keeping the changes safe in staging.
- Example (class): Sir explained soft reset to a point where c files were added — log shows only till that point, changes move to staging area.
- Must know: Yes · Asked: 0 · 📍 Recording 21:32

## 10. Hard vs soft vs normal reset — where changes go
- One-line: Hard reset changes not visible anywhere; soft reset changes move to staging; normal/mixed git reset HEAD moves staging back to workspace.
- Interview Q: What is difference between hard reset and soft reset?
- Speak answer: In hard reset you can't see changes also anywhere, not in git repo, not in workspace, not in staging. In soft reset, changes in above commits move back to staging area. Normal git reset HEAD, which sir also called mixed, will move files from staging area back to workspace. Sir said we don't normally use all these things, just concept is we can move files between workspace, staging and repo, and reset HEAD to any point.
- Used for: Choosing correct reset type in interview and practical.
- Example (class): Sir summarised all three reset types on workspace–staging–repo diagram.
- Follow-up: How is reset different from revert? Revert will undo the committed changes only; reset moves files between areas and resets HEAD to a point.
- Must know: Yes · Asked: 0 · 📍 Recording 22:47

## 11. Incomplete work + critical bug on other branch — the stash situation
- One-line: Work is incomplete on master, critical bug must be fixed on branch1, but uncommitted files will be visible there and may get wrongly committed.
- Interview Q: I have incomplete work and urgent work on another branch. What is the problem?
- Speak answer: I am working on master branch, I created some files, work is not completed. In between I got critical work, critical bug which needs to be fixed on branch1. If I switch to branch1, these local files also will be visible there. I cannot commit these files because work is incomplete, it will create unnecessary commit. By mistake if I commit these files to another branch, it will be wrong commit.
- Used for: Understanding why stash is needed in real work.
- Example (class): Sir gave this situation before teaching stash — incomplete files on master, critical fix needed on branch1.
- Must know: Yes · Asked: 0 · 📍 Recording 24:57

## 12. git stash — store incomplete work in temporary area
- One-line: git stash stores incomplete local files in a temporary area outside workspace, staging and git repo, so we can switch branch safely.
- Interview Q: What is git stash? Why do we use it?
- Speak answer: Git stash will store files in temporary area. It will not store in workspace, staging area or git repo, it will store outside, in temporary area. Sir added g1, g2, g3 incomplete work, did not commit, ran git stash. Now g1, g2, g3 files are not seen, nothing in staging area, git status shows nothing to commit. Now I can switch to any other branch, make changes there, add and commit critical work. Those incomplete files will not get committed because they are in temporary area.
- Used for: Parking incomplete work before switching branch for urgent work.
- Example (class): g1, g2, g3 stashed on master, sir switched to another branch and committed there safely.
- Must know: Yes · Asked: 0 · 📍 Recording 27:22

## 13. git stash pop — bring incomplete work back
- One-line: After critical work is done, switch back to original branch and git stash pop brings incomplete work back to continue.
- Interview Q: How do you bring back stashed work?
- Speak answer: Once you complete critical work, come back to master branch. You know you had incomplete work. Run git stash pop, it will bring back files from temporary area to this branch. Now untracked files are seen again, you can continue your work. If files come in staging area, use git reset to move back to workspace.
- Used for: Continuing incomplete work after urgent work.
- Example (class): Sir came back to master, git stash pop brought g1, g2, g3 back as untracked files.
- Follow-up: Sir asked students to check git stash options like list and drop themselves — those options were not taught in this recording.
- Must know: Yes · Asked: 0 · 📍 Recording 32:23

## 14. git cherry-pick commit-id — merge only one particular commit
- One-line: Cherry-pick merges only one specific commit/change from another branch, not the whole branch.
- Interview Q: I don't want to merge whole branch, only one change. How?
- Speak answer: Each commit indicates a change, a version. If I merge master to branch1, all commits will get merged. I don't want everything, I want to merge only this particular commit. Use git cherry-pick with commit ID. Be on branch1, give commit ID of master branch which change you need. That particular change will get merged. Sir cherry-picked one commit and only c1, c2, c3 files got merged to branch1, other files did not get merged.
- Used for: Taking only needed change from another branch.
- Example (class): On branch1, git cherry-pick of one master commit brought only c1, c2, c3.
- Must know: Yes · Asked: 0 · 📍 Recording 37:52

## 15. Cherry-pick multiple commits — many commits means merge branch
- One-line: Two or three commit IDs can be given in cherry-pick; if many commits are needed, merging whole branch is better.
- Interview Q: Can we cherry-pick two commits at a time?
- Speak answer: Yes, give commit ID one, commit ID two, commit ID three, those changes will get merged. But if you want four commits, whole branch changes, then use merge command, there is no difference. Cherry-pick is for particular change; for whole branch, merge.
- Used for: Choosing cherry-pick vs merge.
- Example (class): Student asked about two commit IDs; sir said yes, and for many commits merge the branch.
- Follow-up: Can we use tag name instead of commit ID in cherry-pick? Student asked, sir tried it on screen; result was not clear in recording, so do not claim it.
- Must know: Yes · Asked: 0 · 📍 Recording 40:32

## 16. git rebase — whole branch added to tip of another branch, history also
- One-line: Rebase is also a merge, but whole branch history gets added to tip of another branch.
- Interview Q: What is git rebase? How is it different from merge?
- Speak answer: Git rebase is nothing but a merge. Take master and branch1. Like merge, you should be on one branch and mention other branch name, instead of merge command give rebase. Whole branch will get added to tip of another branch, history also will get added. In merge, latest changes and commits get merged and new commit gets created. In rebase, another branch history also gets added to this branch, so all commits are present as they are in that branch.
- Used for: Joining branch keeping its full commit history.
- Example (class): Sir explained master and branch1 rebase on diagram; exact rebase branch command was shown on screen, not clearly spoken.
- Must know: Yes · Asked: 0 · 📍 Recording 44:50

## 17. Squash — club multiple commits into one commit
- One-line: Squash means merging/clubbing multiple commits into a single commit, changes stay same.
- Interview Q: What is squash in Git?
- Speak answer: Suppose there are many commits, changes are there. I don't want these many commits. I want changes to be there in one commit only, all changes should be present under one commit. That is squash. It is not deleting changes, changes will get added to one commit. Only commit history becomes one commit ID instead of multiple commit IDs.
- Used for: Cleaning many small commits into one commit.
- Example (class): Branch1 had many commits in git log; sir wanted all changes under one commit.
- Must know: Yes · Asked: 0 · 📍 Recording 46:13

## 18. git rebase -i HEAD~n — pick first, squash rest
- One-line: Interactive rebase with HEAD~number selects last n commits; keep first as pick, mark rest as squash (s).
- Interview Q: How do you squash commits using rebase?
- Speak answer: Run git rebase -i HEAD~ and give how many commits you want to squash, like HEAD~10 for 10 commits. Tilde key is below escape key, hold shift and press it. List of commits will come. First one keep as pick, rest of things put s for squash. After that, changes are there as it is, no difference in changes, but git log shows only two commits instead of many. All commits got squashed into one.
- Used for: Squashing last few commits in practical.
- Example (class): Sir squashed branch1 commits; after squash only two commits were seen, changes remained same.
- Must know: Yes · Asked: 0 · 📍 Recording 47:22

## 19. Rebase has two purposes — merge branch and squash commits
- One-line: Rebase is used between two branches to add one branch to tip of another, and on single branch to squash multiple commits.
- Interview Q: What are the uses of git rebase?
- Speak answer: Rebase can be used for two purposes. One, to merge from one branch to another — one branch will get added to tip of another branch, history commits will be added. Two, to squash multiple commits, club multiple commits as single commit on same branch. If you want all changes but don't want history of many commit IDs, squash it using rebase.
- Used for: Answering rebase use in interview in one line.
- Example (class): Sir summarised both purposes after squash demo on branch1.
- Must know: Yes · Asked: 0 · 📍 Recording 49:57

## 20. Central / remote repository — work counts only when pushed there
- One-line: Hundreds of developers work through one central repository; work is considered done only when pushed to central repository.
- Interview Q: What is central repository? Why is it needed?
- Speak answer: Till now we worked as single developer on one server. In company, we have central repository, also called remote repository. Developer1, developer2, hundreds of developers bring repository to local workspace, add file, and put it back to central repository. Then only other developer can take that file. If they keep it in local workspace, we don't consider they have done work. It is mandatory to push code to central repository.
- Used for: Sharing code between all developers in a project.
- Example (class): Dev1 adds f1, pushes to central; then dev2 can take f1.
- Must know: Yes · Asked: 0 · 📍 Recording 56:06

## 21. git clone — bring whole repository first time
- One-line: Bringing central repository to local workspace for the first time is called clone.
- Interview Q: What is git clone? When do we use it?
- Speak answer: New developer joined team. He has to bring repository to local workspace first. Bringing this to local workspace for first time, we call it clone. Git clone means whole repository will be copied to his local workspace, his server. Clone is only for first time, when you don't have repository.
- Used for: New developer getting project code first time.
- Example (class): Dev2 joined, cloned central repository, f1 came to his workspace.
- Must know: Yes · Asked: 0 · 📍 Recording 58:57

## 22. git push — put committed work back to central repository
- One-line: After add and commit in local, git push puts that work back to central repository for others.
- Interview Q: How does developer share his work with team?
- Speak answer: He clones repository, adds f2 file. He needs to git add and git commit, then he has to push it back. This we call git push. Now f2 will come to central repository, f1 and f2 both are there. Push again when nothing new, it says everything up to date.
- Used for: Sending local committed changes to central repository.
- Example (class): Dev2 added f2, committed, pushed; central repository had f1 and f2.
- Must know: Yes · Asked: 0 · 📍 Recording 59:16

## 23. git pull — update existing workspace, clone only first time
- One-line: Clone is first time only; next time to update existing workspace with new changes, use git pull.
- Interview Q: Difference between clone and pull?
- Speak answer: Git clone is only for first time when you don't have repository. Next time you want to update existing changes, it is pull. Dev1 already cloned and has f1, central has f1 and f2. He has to update code, so git pull. When he pulls, f2 will be visible. Each time they need to update workspace, they need to pull.
- Used for: Getting latest team changes into existing local repo.
- Example (class): Dev3 cloned f1, f2, added f3 and pushed; dev1 and dev2 pulled to see f3.
- Must know: Yes · Asked: 0 · 📍 Recording 60:03

## 24. git init --bare — create central repository
- One-line: git init --bare converts a folder into central (bare) repository; contents of .git are created there itself, no separate .git folder.
- Interview Q: How do you create a central repository?
- Speak answer: Sir created folder called central, it can be in different server. To convert this into central repository, run git init --bare. You can see dot git repository is not there; whatever is inside dot git repo is created here only. This is central repository. Developers are on different servers, dev1 workspace, dev2 workspace, they clone from central.
- Used for: Creating shared central repository for project.
- Example (class): Sir created central folder on same server for class, dev1 and dev2 folders as separate workspaces.
- Must know: Yes · Asked: 0 · 📍 Recording 64:21

## 25. No git operations in central — clone becomes local repository
- One-line: In central repository we cannot add or commit directly, only push and pull; when cloned, it automatically becomes local repository where all git operations can run.
- Interview Q: Can I directly add and commit in central repository?
- Speak answer: No. When you run git init --bare, there you can't add, can't commit, can't do anything. You can only push and pull to central repository. You can't directly make any changes on central repository. When you clone it, central repo becomes local repo automatically. In local repo you can run all git operations.
- Used for: Knowing where to work — always in local clone, not central.
- Example (class): Dev1 cloned central repository by giving complete path of repository; inside clone, ls showed nothing first because central was empty.
- Follow-up: How to clone? Sir gave git clone with complete path of central repository on screen.
- Must know: Yes · Asked: 0 · 📍 Recording 67:17

## 26. Clone into own folder name — git clone path project1
- One-line: By default clone creates folder with central repository name; giving one space and our name creates folder with that name.
- Interview Q: Clone creates central repo folder. I want folder named project1. How?
- Speak answer: When you run git clone, by default it will create folder called central repo and clone into it. I don't want central repo name, I want repo1 or my project name project1. Give one space and project1 after clone path. Now project1 folder is created and code is pulled into it. You can give whatever name you want, otherwise it copies same central repository name.
- Used for: Naming local project folder as we want.
- Example (class): Dev2 cloned into project1 folder and saw file1 from dev1 inside.
- Must know: Yes · Asked: 0 · 📍 Recording 70:33

## 27. Dev1–Dev2 demo — push, pull, file and content both update
- One-line: Dev2 pushes file2, dev1 pulls and gets file2; dev1 changes file1 line and pushes, dev2 pulls and line updates.
- Interview Q: Explain clone, push, pull with two developers example.
- Speak answer: Dev1 added file1, add, commit, push to central. Dev2 cloned, saw file1, added file2, committed, pushed. Dev1 workspace had only file1, not updated. He pulled, now two files are seen. Then dev1 added line "this line is from dev1" in file1, committed, pushed. Dev2 file1 had single line, not updated. He ran git pull, all changes merged to local repo, file1 lines got updated.
- Used for: Explaining complete team flow in interview.
- Example (class): file1 from dev1, file2 from dev2, same file1 line update after pull.
- Follow-up: Can we see pushed file in central repository folder? No, file is there but we can't see it or run git operations there; error says operation must run in work tree.
- Must know: Yes · Asked: 0 · 📍 Recording 72:15

## 28. Push/pull and branch — specify which branch
- One-line: Push and pull work with branches; sir said while pushing we need to specify to which branch in central repository we are pushing, like master to master.
- Interview Q: When we push and pull, which branch does it go to?
- Speak answer: Student asked, when pushing and pulling, does it come directly to master or branch1? Sir explained pull brings changes from central repository and merges to checked-out local branch automatically, pull is nothing but merge. While pushing code to central repository, you need to specify to which branch you are pushing, master to master you need to specify. Exact push syntax with branch names was shown/discussed on screen and not clearly spoken in recording, so check sir's note for exact command form.
- Used for: Pushing branch work to correct branch in central repository.
- Example (class): Master to master push example discussed in student doubt.
- Must know: Yes · Asked: 0 · 📍 Recording 76:18

## 29. git fetch — bring changes, review first, do not merge automatically
- One-line: Fetch brings changes from central repository and stores in separate area; we review, if required then merge.
- Interview Q: What is git fetch? Why not pull directly?
- Speak answer: Developer doesn't want to update whole workspace automatically. If he pulls, it will bring all changes and merge to local repo automatically. He wants to bring changes, verify if required, then merge. He should not merge automatically to his workspace. For that we use git fetch. Fetch will bring all changes, store in separate branch/area. You can review changes, if required you can merge it.
- Used for: Reviewing team changes before merging into our work.
- Example (class): New changes f5, f6 in central; developer fetches instead of pulling to review first.
- Must know: Yes · Asked: 0 · 📍 Recording 79:17

## 30. Pull = fetch + merge — formula for understanding, fetch vs pull
- One-line: Pull fetches and merges automatically; fetch only brings changes, manual merge needed. DevOps normally pulls, developers fetch to protect local changes.
- Interview Q: Difference between git fetch and git pull?
- Speak answer: Git pull will fetch and merge. Pull is equal to fetch plus merge — sir said this formula is for our understanding only, don't tell formula in interview, explain in words. Pull brings changes from central repository and merges to local repo automatically. Fetch brings changes to local workspace, stores in separate area, you review, required you merge, it will not merge by itself. As DevOps engineer we normally pull directly. Developers have local changes, if they pull it may overwrite local changes, that is reason they fetch and review.
- Used for: Answering very common fetch vs pull interview question.
- Example (class): Sir gave formula on board and explained who uses pull and who uses fetch.
- Must know: Yes · Asked: 0 · 📍 Recording 80:02

## 31. FETCH_HEAD — review fetched changes, then merge manually
- One-line: Fetched changes are stored in FETCH_HEAD separate temporary area; checkout FETCH_HEAD to review, then git merge FETCH_HEAD to merge.
- Interview Q: After fetch, where are changes? How do you merge them?
- Speak answer: Sir added t1, t2 in dev2, committed and pushed. In dev1, instead of pull, he fetched. Files did not get merged, still file1 and file2 only. Fetched changes are in FETCH_HEAD. Switch to FETCH_HEAD, you can see t1, t2 there, review files if required or not. Then checkout master, merge manually using git merge FETCH_HEAD. Now it is merged. If multiple commits and only one change wanted, cherry-pick also can be done.
- Used for: Reviewing fetched work before merging to master.
- Example (class): t1, t2 fetched to dev1, reviewed in FETCH_HEAD, then merged to master.
- Must know: Yes · Asked: 0 · 📍 Recording 82:24

## 32. Bare vs non-bare repository
- One-line: Bare repository is used for central repository, no git operations there; non-bare is local repository where all git operations can run.
- Interview Q: Difference between bare and non-bare repository?
- Speak answer: Central repository is bare repository. In bare repository you can't run any git operations, it is used for central repository. Non-bare repository, you can run all git operations. This bare repository, when you clone it, automatically it becomes non-bare repository. Branches and tags also need to be created in local workspace and pushed to central; hundreds of developers interact with central only by push and pull.
- Used for: Answering bare repository interview question.
- Example (class): Sir closed central repository topic with bare vs non-bare difference.
- Must know: Yes · Asked: 0 · 📍 Recording 86:28
