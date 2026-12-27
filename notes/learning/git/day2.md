# Git Day 2 — Learning List

Topic: Git · Day 2 (branch and tag)
Source: Recording 2 class recording only. Examples below are as sir showed in class. The opening revision of git add, git commit, git log, git status and Git architecture before branch started is not included as new points in this recording.

## 1. Branch — similar copy under a different name
- One-line: Branch is a similar copy of the same code under a different name.
- Interview Q: What is a branch in Git?
- Speak answer: Suppose hundreds of files are there, file1, file2, file3, with their versions. I want a similar copy under a different name. That copy we call a branch. Same code is copied and we make changes there.
- Used for: Working on a copy without disturbing the original code.
- Example (class): file1, file2, file3 copied to branch1.
- Must know: Yes · Asked: 0 · 📍 Recording 07:58

## 2. Branch changes do not reflect automatically
- One-line: Changes in branch1 do not come to master, and master changes do not go to branch1, until we merge.
- Interview Q: If I change code in a branch, will it reflect in master?
- Speak answer: No. Whatever changes you make in branch1 will not get reflected in master branch. Whatever changes you make in master will not get reflected in branch1. If you want those changes there, you need to merge.
- Used for: Keeping two lines of work separate until ready.
- Example (class): Changes made in branch1 stayed in branch1 until merge.
- Follow-up: How do we integrate the changes? By merging.
- Must know: Yes · Asked: 0 · 📍 Recording 09:19

## 3. Master — default branch, no special feature
- One-line: Master is the default branch; it has no special feature compared to other branches.
- Interview Q: What is the master branch? Is it special?
- Speak answer: By default master branch will be there. It is the default branch, that is all. It has no special feature at all. Branch1, branch2, branch3 are also same type of branches, only name is different.
- Used for: Knowing the starting branch of a repository.
- Example (class): Sir said there is no difference between master branch and branch1 except master is default and branch1 is created by us.
- Must know: Yes · Asked: 0 · 📍 Recording 09:57

## 4. Branch is for parallel development
- One-line: Two people or two teams work on same piece of code for different features, later integrate by merging.
- Interview Q: Why do we create a branch?
- Speak answer: Branch is for parallel development. Two people or two teams will work on the same piece of code for developing different features. Later we can integrate the changes by merging. If other team modifies same branch directly, it may affect current development.
- Used for: Developing different features at the same time safely.
- Example (class): One team working on current code, another team adding extra feature in a branch.
- Must know: Yes · Asked: 0 · 📍 Recording 11:03

## 5. Phone feature example — camera, Bluetooth, Wi-Fi branch
- One-line: New feature is developed separately in a branch, if working fine, integrate with main code by merging.
- Interview Q: Give a real example of why branch is used.
- Speak answer: Phone incoming and outgoing code is ready. They are integrating camera code and Bluetooth. For Wi-Fi feature they branch out and develop separately. If it is working fine, they integrate with this branch by merging.
- Used for: Adding new feature without breaking ready code.
- Example (class): Phone call code ready, Wi-Fi developed in separate branch.
- Must know: Yes · Asked: 0 · 📍 Recording 11:53

## 6. git branch — list branches, star shows current branch
- One-line: git branch lists all branches; star mark shows which branch we are on now.
- Interview Q: How do you check the branches?
- Speak answer: Run git branch. It will list all the branches present. By default only master branch is present. Star shows I am on this branch.
- Used for: Checking branches and current branch before working.
- Example (class): First only master was seen; after creating branch1, star moved after switching.
- Must know: Yes · Asked: 0 · 📍 Recording 13:16

## 7. git branch branch1 — create branch from latest commit
- One-line: git branch with branch name creates new branch; by default it copies from latest commit of current branch.
- Interview Q: How do you create a branch?
- Speak answer: Run git branch branch1. This branch will get created from master branch. Whatever commits are there in master, latest commit will be copied to branch1. By default it creates from latest commit. There is no difference between master and branch1 at that time.
- Used for: Starting parallel work from present code.
- Example (class): git branch branch1, then git branch listed branch1.
- Follow-up: Can we give any name? Yes, any name can be given to branch.
- Must know: Yes · Asked: 0 · 📍 Recording 13:29

## 8. Branch can be created from any branch
- One-line: Branch2 can be created from branch1, branch3 from master; any branch from anywhere.
- Interview Q: Should branch be created only from master?
- Speak answer: No. You can create branch2 from branch1. You can create branch3 from master again. You can create any branch from anywhere. Code will be copied and different set of people can start working on it.
- Used for: Starting work from the code base we need.
- Example (class): Sir explained branch2 from branch1 and branch3 from master.
- Must know: Yes · Asked: 0 · 📍 Recording 15:03

## 9. git checkout branch1 — switch to that branch
- One-line: git checkout branch name switches to that branch; ls and git log show that branch's files and commits.
- Interview Q: How do you switch to a branch?
- Speak answer: Run git checkout branch1. Now list branches, star is on branch1, that means we are on branch1. If I do ls, it shows branch1 files. Git log shows it is copied completely, whatever is there.
- Used for: Moving to the branch where we want to work.
- Example (class): git checkout branch1, star on branch1, files copied there.
- Must know: Yes · Asked: 0 · 📍 Recording 16:20

## 10. Files added on branch1 are not in master
- One-line: b1, b2, b3 created and committed on branch1 are not seen when we switch to master.
- Interview Q: I added files on branch1. Will they show in master?
- Speak answer: No. Create b1, b2, b3 on branch1, add and commit. Switch to master with git checkout master and do ls. b1 files cannot be seen, because b1 and b2 were added on branch1, not on master branch.
- Used for: Understanding branch separation in practical.
- Example (class): b1, b2, b3 on branch1; master ls did not show them.
- Must know: Yes · Asked: 0 · 📍 Recording 17:19

## 11. Branch of a branch — merge is still needed
- One-line: Files created in branch2 will not get added automatically to branch1; merge command is needed.
- Interview Q: If I create branch2 from branch1 and add files, will they come to branch1 automatically?
- Speak answer: No, it will not get added automatically. You need to merge it. You need to use merge command and merge the branches. By default it will not get added. You can add any branch files to anyone by using merge command.
- Used for: Integrating branch-of-branch work.
- Example (class): Student doubt on branch2 files coming to branch1; sir said merge is needed.
- Must know: Yes · Asked: 0 · 📍 Recording 19:12

## 12. git branch branch2 branch1 — create from specified branch
- One-line: To create branch2 from branch1 while on master, give new branch name and source branch name; if nothing given, it creates from checked-out branch.
- Interview Q: I am on master. How do I create branch2 from branch1?
- Speak answer: Run git branch branch2 branch1. Now branch2 will get created from branch1, not from master. If you don't give anything, by default it will create from checked-out branch. If you specify any branch, this branch will create from specified branch. Switch to branch2, b1, b2, b3 can be seen.
- Used for: Creating branch from exact source without switching first.
- Example (class): git branch branch2 branch1; branch2 had b1, b2, b3 which master did not have.
- Follow-up: What if I first switch to branch1 and create branch? Then it creates from branch1, the checked-out branch.
- Must know: Yes · Asked: 0 · 📍 Recording 21:20

## 13. git merge branch1 — merge into master
- One-line: First checkout master, then git merge branch1; branch1 changes get merged to master.
- Interview Q: How do you merge branch1 to master?
- Speak answer: I want to merge branch1 to master branch. First git checkout master, make sure you are on master branch. Then use command git merge branch1. Branch1 will get merged to master branch. Then b1, b2, b3 will be there in master also. c1, c2, c3 in branch2 will not come unless branch2 also merged.
- Used for: Integrating finished branch work into master.
- Example (class): After merge, master had b1, b2, b3 but not c1, c2, c3.
- Must know: Yes · Asked: 0 · 📍 Recording 24:59

## 14. Merge again — already up to date
- One-line: Merging same branch again when no new changes says already up to date.
- Interview Q: What happens if I merge branch1 to master again?
- Speak answer: It says already up to date. There are no changes in branch1 to merge to master. Merge brings only changes that are not yet there.
- Used for: Knowing merge is complete.
- Example (class): Sir merged branch1 again and it stayed already up to date.
- Must know: Yes · Asked: 0 · 📍 Recording 26:02

## 15. Merge also brings file content changes
- One-line: Not only new files, new lines added in same file in branch also get merged to master file.
- Interview Q: File1 is in both branches. If I add lines in branch1 and merge, what happens?
- Speak answer: Switch to branch1, edit file1, add new line, add and commit on branch1. Switch to master, cat file1, that line is not there. Merge branch1. Even the content also will get added to master file1. Remaining lines stay same.
- Used for: Integrating code changes, not only new files.
- Example (class): "This is the branch one content" line added in branch1 file1 came to master after merge.
- Must know: Yes · Asked: 0 · 📍 Recording 30:03

## 16. Merge conflict — same line changed differently
- One-line: Same line of code modified in different way on same file on two branches gives merge conflict when merging.
- Interview Q: What is a merge conflict?
- Speak answer: Same line of code is modified in a different way on the same file on a different branch. When I try to merge, Git gets confused which one to take. That is merge conflict. It will not simply overwrite.
- Used for: Understanding why merge sometimes fails.
- Example (class): In branch1 file1 line changed to Git and DevOps concepts; in master same line changed differently; merge gave conflict.
- Must know: Yes · Asked: 0 · 📍 Recording 34:55

## 17. Conflict message — automatic merge failed
- One-line: Git clearly says merge conflict in file1, automatic merge failed, fix the conflict and commit the result.
- Interview Q: What message do you see in merge conflict?
- Speak answer: It clearly says merge conflict in file1. Automatic merge failed. Fix the conflict and commit the result. If you open file1, you can see conflict in this file, this is from master branch, this is from branch. Which one to take, it got confused.
- Used for: Identifying conflicted file.
- Example (class): file1 showed master part and branch1 part after failed merge.
- Must know: Yes · Asked: 0 · 📍 Recording 35:21

## 18. Find who changed — git log file shows user and email
- One-line: Run git log with file name on each branch; latest commit shows who modified, user and email ID.
- Interview Q: In merge conflict, how do you know whom to contact?
- Speak answer: On master branch different person modified, on branch1 different person modified. Run git log file1. Latest commit, you can see who modified. It will show email ID also and user also. Go to branch1, run git log file name, take that email ID. Contact both of them.
- Used for: Contacting correct developers for conflict decision.
- Example (class): Sir showed git log file1 on both branches to get developer email IDs.
- Must know: Yes · Asked: 0 · 📍 Recording 36:24

## 19. Set user name and email — mandatory in real environment
- One-line: In real environment it is mandatory to set user name and email, so each commit shows who committed and when.
- Interview Q: Why do we set user name and email in Git?
- Speak answer: By default it takes a default user. We need to set this user. When working in real environment, it is mandatory to set the user. Sir showed user.name and user email settings on screen. Next time when they commit, it will show that user name and email ID. Each commit, you can see who committed, what time, and email ID.
- Used for: Identifying developer for every commit.
- Example (class): After setting, commit showed the set user name and example email ID in git log.
- Must know: Yes · Asked: 0 · 📍 Recording 36:39

## 20. Resolve merge conflict — contact developers, keep decided change
- One-line: Contact both developers, let them discuss whose change should go, keep that change, add and commit to continue merge.
- Interview Q: How do you resolve a merge conflict?
- Speak answer: We need to contact developers who changed code on branch1 and developer who changed on master. Let them discuss whose changes should go into merge. They may ask to keep one change or give new change. Once they give change, I will put that change, delete rest, save, add and commit. Then git status shows nothing to commit. This is how we resolve merge conflict.
- Used for: Resolving conflict correctly as DevOps engineer, without guessing code.
- Example (class): Sir kept only master change as example decision, deleted rest, added and committed; status clean.
- Follow-up: Why not decide ourselves? We don't understand code and don't know whose change to keep.
- Must know: Yes · Asked: 0 · 📍 Recording 38:13

## 21. Conflict in several lines — rare, developers give file or cancel merge
- One-line: Normally conflict is one or two lines; if several lines, developers give file/change, or merge can be aborted for that file.
- Interview Q: What if conflict is in several lines, not single line?
- Speak answer: They will not change each and every file normally. Very few changes, one or two lines, we get merge conflict; it is very rare. If several lines, you can modify that code, or they will give file itself, you keep this change. You can also cancel or abort that merge sometimes. Sir mentioned aborting merge, exact command was not clearly spoken in recording.
- Used for: Handling bigger conflict without panic.
- Example (class): Student asked about several lines conflict; sir explained developers give change/file.
- Must know: Yes · Asked: 0 · 📍 Recording 39:56

## 22. Delete branch — git branch -D branch3
- One-line: git branch -D with branch name deletes that branch; after that branch list does not show it.
- Interview Q: How do you delete a branch?
- Speak answer: Suppose branch3 is created from branch2. I want to delete branch3. Run git branch -D branch3, capital D. Now look at git branch, branch3 is not there.
- Used for: Removing branch no longer needed.
- Example (class): branch3 created from branch2, then deleted; branch list did not show branch3.
- Must know: Yes · Asked: 0 · 📍 Recording 44:10

## 23. Deleted branch cannot be restored
- One-line: Once branch is deleted, it cannot be restored; changes stay only if merged to some other branch before deleting.
- Interview Q: Can we restore a deleted branch?
- Speak answer: No, you can't restore once it is deleted. To keep changes, you should have merged this branch changes to some other branch. Then changes will be there. If it is not merged and has changes, deleting will lose that branch work.
- Used for: Deleting branch carefully.
- Example (class): Student asked about restoring deleted branch3; sir said not possible.
- Follow-up: Do we need to know from which branch it was created? Sir said you do not have to know those things.
- Must know: Yes · Asked: 0 · 📍 Recording 45:36

## 24. Tag — name given to a commit, milestone of project
- One-line: Tag is a name given to a particular commit or version, easy to remember in future; it indicates milestone of project.
- Interview Q: What is a tag in Git?
- Speak answer: Each file has version, this combination is working good. I want to remember this commit in future. Can you remember commit ID? No. You can give a name to that particular commit, like release_1.0. That name we call tag. Tag is name given to versions of files, easy to remember, indicates milestone of project.
- Used for: Remembering working release version.
- Example (class): Working commit named release_1.0; sir compared with Android/product releases.
- Must know: Yes · Asked: 0 · 📍 Recording 68:00

## 25. git tag — list tags and create tag
- One-line: git tag lists all tags; git tag with tag name creates tag on present commit.
- Interview Q: How do you create and list tags?
- Speak answer: Git branch will list all branches. Git tag will list all tags. Initially no tags present. You want to create tag for present working commit, run git tag release_1.0. Any name you can give. Then git tag lists that tag, and git log shows tag on that commit.
- Used for: Marking and checking release names.
- Example (class): git tag release_1.0 created; after adding d1, d2 and committing, git log showed tag on previous working commit.
- Must know: Yes · Asked: 0 · 📍 Recording 70:12

## 26. Checkout using tag name instead of commit ID
- One-line: git checkout release_1.0 switches to tagged version; files added later will not show there.
- Interview Q: How do you switch to previous tagged version?
- Speak answer: If present combination is not working good and previous tagged version was working good, switch using tag name. Instead of commit ID, give tag name in git checkout. In release_1.0 version d1 and d2 were not there, so ls does not show them. Latest version has d1 and d2.
- Used for: Going back to known working release easily.
- Example (class): git checkout release_1.0; d1, d2 not seen in that version.
- Follow-up: Easy to remember commit ID or tag name? Tag name.
- Must know: Yes · Asked: 0 · 📍 Recording 72:23

## 27. Tag only working good code, not every commit
- One-line: We don't give name to all commits; tag only when working good and want to remember in future.
- Interview Q: Should we tag every commit?
- Speak answer: No. We don't give name to all commits. If you want to remember in future, then only give name. Something is working good, at least present code is working, you tag it then and there. If manager asks give me at least working code, you can give tagged one. If not tagged, need to take commit ID.
- Used for: Keeping release names meaningful.
- Example (class): Release 1.0 working, next feature trying, not working, manager asks working code; tagged release can be given.
- Must know: Yes · Asked: 0 · 📍 Recording 74:47

## 28. Create branch from a tag
- One-line: git branch with new branch name and tag name creates branch starting from tagged commit.
- Interview Q: How do you create a branch from a tag?
- Speak answer: I want to create branch4 from release_1.0 point, not from latest. Run git branch branch4 release_1.0. Give branch name and tag name instead of branch name. Branch will get created from that tagged point and everything from there will be copied.
- Used for: Starting new work from old working release.
- Example (class): branch4 to be created from release_1.0 tag.
- Must know: Yes · Asked: 0 · 📍 Recording 76:35

## 29. Multiple tags — release_1.1, same commit different names
- One-line: Multiple tags can be created; same latest code can be tagged with different names like release_1.1, release_2.
- Interview Q: Can we create multiple tags?
- Speak answer: Yes, you can create multiple tags. Suppose you want to remember this also in future, tag release_1.1. Run git tag, you can see these many tags. You can tag same thing with different name, multiple tag names you can give. Under one commit multiple files are there; latest commit gets tagged.
- Used for: Marking each release milestone.
- Example (class): release_1.0, release_1.1, release_2 names discussed; tag syntax like release version shows which component and version.
- Follow-up: Can branch name and tag name be same? Sir said yes it takes, but checkout becomes ambiguous, so normally tag syntax is different like release_1.1.
- Must know: Yes · Asked: 0 · 📍 Recording 77:34

## 30. Delete tag and branch vs tag difference
- One-line: Tag can be deleted with git tag delete option sir showed; branch is for parallel development, tag is name to version/commit.
- Interview Q: What is difference between branch and tag? How do you delete a tag?
- Speak answer: Branch is for parallel development. Two people or two teams work on same piece of code under different name, later integrate by merging. You take complete files under different name. Tag is name given to version or commit ID, easy to remember in future, indicates milestone of project. To delete tag, sir showed git tag with delete option for that tag name; after that tag list was clear of it.
- Used for: Choosing branch for work, tag for remembering release.
- Example (class): Sir closed class saying today you have seen branch and tag only; practice and come tomorrow.
- Follow-up: If file deleted in next commit, does previous tag get impact? No, tag is just name to commit ID; commit content cannot be changed, so tag also cannot change.
- Must know: Yes · Asked: 0 · 📍 Recording 83:32
