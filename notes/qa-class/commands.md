# QA Class — ⌨️ Commands

Topic: QA Class · Class day: Commands
Source: All trainer Q/A questions in one place (moved from topic qa.md files Dec 29). Asked count = times sir asked. Asked once also important.

## 1. Commit ID / Git SHA — unique ID of every commit
- One-line: Every commit gets a unique SHA ID; with that ID we can find, checkout, cherry-pick or revert that exact change.
- Interview Q: What is commit ID or Git SHA? Why is it important?
- Speak answer: When we commit, Git generates a unique commit ID, also called SHA. No two commits have the same ID. In company work this ID helps to know exactly which code version is deployed, check logs for that version, cherry-pick one commit, or revert one commit. Image tag also often uses commit ID, so we pull that exact image from registry and deploy.
- Used for: Tracking exact code version in deployment and debugging.
- Variations: git log --oneline shows short commit ID.
- Example (Q/A): Sir explained commit ID and SHA help to pull the exact image from ECR and deploy, and to check logs.
- Follow-up: How to see commit IDs? git log --oneline.
- Must know: Yes · Asked: 1 · Only Q/A · 📍 Dec 28 Q/A recording 38:12

## 2. Common Docker commands — name seven
- One-line: Daily commands: docker build, images, run, ps, logs, exec, stop, rm, pull, push.
- Interview Q: Tell me common Docker commands you use daily.
- Speak answer: docker build to build image from Dockerfile. docker images to list images. docker run to create and start container. docker ps to see running containers, docker ps -a for all. docker logs to check container logs. docker exec -it to go inside running container. docker stop and docker rm to stop and remove container. docker pull and docker push for registry.
- Used for: Daily container work and troubleshooting.
- Variations: docker volume create for volume, docker network ls for networks.
- Example (Q/A): Sir asked to tell some seven common commands in one word each.
- Follow-up: Container is exited, how to check reason? docker ps -a and docker logs.
- Must know: Yes · Asked: 1 · Only Q/A · 📍 Dec 28 Q/A recording 39:54

## 3. Git · git commit
- One-line: Commit saves staged changes into local repo history with message.
- Interview Q: What is git commit?
- Speak answer: git commit saves staged changes as snapshot in local repository with message. First git add stages files, then git commit -m message. Push sends commits to remote.
- Used for: Saving work history locally.
- Variations: git commit -am for tracked files.
- Example (Q/A): Example from old notes pic: git commit listed.
- Follow-up: Commit vs push? Commit local, push remote.
- Must know: Yes · Asked: 1 · 📷 Old Q/A pics IMG_8883

## 4. Git · git stash
- One-line: Stash temporarily saves uncommitted working changes and cleans working directory.
- Interview Q: What is git stash?
- Speak answer: git stash saves my uncommitted changes temporarily so working directory becomes clean, useful to switch branch urgently. git stash pop brings changes back.
- Used for: Parking work-in-progress.
- Variations: git stash list, git stash apply, git stash pop.
- Example (Q/A): Example from old notes: git stash, track working changes.
- Follow-up: Stash vs commit? Stash temporary, not in history.
- Must know: Yes · Asked: 1 · 📷 Old Q/A pics IMG_8883

## 5. Git · git restore
- One-line: git restore discards working directory changes or unstages files.
- Interview Q: What is git restore?
- Speak answer: git restore file discards changes in working directory and brings last committed version. git restore --staged file removes file from staging area, changes stay.
- Used for: Undoing local changes safely.
- Variations: Old way: git checkout -- file.
- Example (Q/A): Example from old notes pic: git restore listed.
- Follow-up: How to unstage? git restore --staged file.
- Must know: Yes · Asked: 1 · 📷 Old Q/A pics IMG_8883

## 6. Git · Push code to remote — git flow
- One-line: Add, commit, then push sends local commits to remote branch.
- Interview Q: What is flow to push code to remote?
- Speak answer: First git status, git add files, git commit -m message, then git push origin branch-name. First time git push -u origin branch sets upstream.
- Used for: Sharing code to GitHub/remote.
- Variations: git push origin main.
- Example (Q/A): Example from old notes: to remote, git flow.
- Follow-up: What if remote has new commits? Pull first, resolve conflicts, then push.
- Must know: Yes · Asked: 1 · 📷 Old Q/A pics IMG_8883

## 7. Git · git pull vs fetch vs merge
- One-line: Fetch downloads, merge combines, pull is fetch plus merge.
- Interview Q: Difference between git pull, git fetch and git merge?
- Speak answer: git fetch only downloads remote changes, does not change my branch. git merge combines another branch into current. git pull does fetch plus merge in one command.
- Used for: Updating local branch safely.
- Variations: git pull --rebase keeps linear history.
- Example (Q/A): Example from old notes: git pull / git merge (git fetch).
- Follow-up: Which is safer? Fetch first, check, then merge.
- Must know: Yes · Asked: 1 · 📷 Old Q/A pics IMG_8883

## 8. Git · Switch branch — git switch / checkout
- One-line: git switch branch-name changes current working branch.
- Interview Q: Command to switch a branch?
- Speak answer: git switch branch-name, old command git checkout branch-name. New branch and switch together: git switch -c new-branch. Working directory should be clean or changes stashed.
- Used for: Working on feature branches.
- Variations: git branch shows branches, star is current.
- Example (Q/A): Example from old notes pic: Command to switch a branch?
- Follow-up: Create and switch? git switch -c feature.
- Must know: Yes · Asked: 1 · 📷 Old Q/A pics IMG_8883

## 9. Git · Delete branch forcefully — git branch -D
- One-line: git branch -D deletes local branch forcefully even if not merged.
- Interview Q: How to delete branch forcefully?
- Speak answer: git branch -d deletes merged branch safely. git branch -D force deletes even if not merged, changes can be lost. Remote branch: git push origin --delete branch-name.
- Used for: Cleaning old branches.
- Variations: Cannot delete current branch, switch first.
- Example (Q/A): Example from old notes: delete branch forcefully.
- Follow-up: Recover force deleted branch? git reflog.
- Must know: Yes · Asked: 1 · 📷 Old Q/A pics IMG_8883

## 10. Git · Commit history — git log
- One-line: git log shows commit history with hash, author, date, message.
- Interview Q: Command to see commit history?
- Speak answer: git log shows full history. git log --oneline gives short one line per commit. git log -5 shows last five commits.
- Used for: Checking who changed what and when.
- Variations: git show hash shows one commit details.
- Example (Q/A): Example from old notes pic: Command to see commit history?
- Follow-up: See file changes in commit? git show commit-hash.
- Must know: Yes · Asked: 1 · 📷 Old Q/A pics IMG_8883

## 11. Linux · tail -f — monitor errors continuously
- One-line: Watch a log file live, new lines come as they are written.
- Interview Q: Application is giving errors continuously, what command to monitor errors live?
- Speak answer: I will use tail -f on the log file. It shows last lines and keeps following, so new error lines come live on screen. Ctrl+C to stop.
- Used for: Live log/error monitoring.
- Variations: tail -100f app.log shows last 100 lines then follows.
- Example (Q/A): Sir asked at start of Dec 21 Q/A — monitor errors coming continuously.
- Follow-up: How to stop tail -f? Ctrl+C.
- Must know: Yes · Asked: 1 · 📍 Dec 21 Q/A recording 00:17

## 12. Linux · curl — check website working
- One-line: curl checks whether a website/URL is responding from terminal.
- Interview Q: How to check whether google.com / a website is working fine?
- Speak answer: I will use curl with the URL, example curl https://www.google.com. If response/HTML comes, website is up. curl -I gives only headers and status code like 200.
- Used for: Checking HTTP website/API response.
- Variations: curl -I URL for status only.
- Example (Q/A): Sir gave google.com example in Dec 21 Q/A.
- Follow-up: Difference between ping and curl? Ping checks server reachable, curl checks website/HTTP response.
- Must know: Yes · Asked: 1 · 📍 Dec 21 Q/A recording 06:15

## 13. Linux · killall -u — kill all processes of a user
- One-line: Kill all processes started by one user in one command.
- Interview Q: How to kill all processes started by a user, example nirajan?
- Speak answer: I will use sudo killall -u nirajan. It kills all processes of that user. First I can list with ps -u nirajan, then kill.
- Used for: Stopping all processes of a user.
- Variations: pkill -u nirajan also does same.
- Example (Q/A): Sir gave user nirajan example in Dec 21 Q/A.
- Follow-up: How to list processes of a user? ps -u username.
- Must know: Yes · Asked: 1 · 📍 Dec 21 Q/A recording 11:17

## 14. Linux · Find running services — systemctl
- One-line: systemctl lists services and their running status.
- Interview Q: How to find running services in Linux?
- Speak answer: I will use systemctl list-units --type=service --state=running. For one service, systemctl status nginx shows active or inactive. ps -ef shows running processes.
- Used for: Checking application/service is up.
- Variations: service nginx status on old systems.
- Example (Q/A): Example from old notes pic: How to find running services.
- Follow-up: How to restart a service? sudo systemctl restart nginx.
- Must know: Yes · Asked: 1 · 📷 Old Q/A pics IMG_8883

## 15. Linux · htop — interactive process monitor
- One-line: htop shows CPU, memory and processes live in colour, easier than top.
- Interview Q: What is htop command?
- Speak answer: htop is interactive process viewer. It shows CPU and memory usage and running processes live, and we can sort or kill process from screen. top is basic version, htop is user-friendly.
- Used for: Finding which process consumes more CPU/memory.
- Variations: top if htop not installed.
- Example (Q/A): Example from old notes pic: htop Command listed.
- Follow-up: Which process consuming more CPU? Check htop/top sorted by CPU.
- Must know: Yes · Asked: 1 · 📷 Old Q/A pics IMG_8892

## 16. Shell Script · Shebang and run script — ./ vs sh vs bash
- One-line: First line #!/bin/bash tells which shell runs script; ./script.sh needs execute permission.
- Interview Q: What is shebang? Procedure to run a script?
- Speak answer: Shebang is first line #!/bin/bash, it tells OS to run script with bash. Give execute permission chmod +x script.sh, then ./script.sh from present path. bash script.sh or sh script.sh runs without execute permission, shebang ignored.
- Used for: Running shell scripts correctly.
- Variations: ./ means present directory path.
- Example (Q/A): Example from old notes: shebang 1st line, ./ sh bash, procedure to run script ./scriptname.sh.
- Follow-up: Why ./ needed? Current directory not in PATH for security.
- Must know: Yes · Asked: 2 · 📷 Old Q/A pics IMG_8881, IMG_8883

## 17. Shell Script · if condition — if then fi
- One-line: if checks condition, then runs commands, fi ends if block.
- Interview Q: How to write if condition in shell script?
- Speak answer: Syntax: if [ condition ]; then commands; fi. fi is reverse of if and ends block. else and elif are optional for other cases.
- Used for: Decision making in script.
- Variations: if [ -f file ]; then echo exists; fi
- Example (Q/A): Example from old notes: if (condition) then condition, fi end.
- Follow-up: Check file exists? [ -f filename ].
- Must know: Yes · Asked: 1 · 📷 Old Q/A pics IMG_8881

