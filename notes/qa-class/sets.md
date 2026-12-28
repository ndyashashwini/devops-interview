# QA Class — 📚 Sets

Topic: QA Class · Class day: Sets
Source: Sir's preparation question sets 1–15 (Git, Linux, Shell scenario in every set), given for Q/A preparation. Questions and answers as given by sir, written in speakable form. Script examples are written as proper scripts, one line per line.

## 1. Set 1 · Git — Git vs GitHub
- One-line: Git is the local version-control tool; GitHub hosts Git repos online with collaboration features.
- Interview Q: What is Git, and what's the difference between Git and GitHub?
- Speak answer: Git is a distributed version control system that tracks code changes locally on my machine. GitHub is a cloud platform that hosts Git repositories and adds collaboration features like pull requests, issues and CI/CD. Git works without GitHub, but GitHub needs Git.
- Example (class): git init  ·  git push origin main
- Follow-up: Can Git work without internet? Yes, local commits work offline.
- Must know: Yes · 📍 Sir preparation Set 1


## 2. Set 1 · Git — git add vs git commit
- One-line: add stages changes; commit saves staged changes as a snapshot in history.
- Interview Q: What's the difference between git add and git commit?
- Speak answer: git add moves changes into the staging area, where I choose what goes in the next commit. git commit saves those staged changes as a snapshot in the repository history, with a message.
- Example (class): git add app.py  ·  git commit -m "Add login"
- Follow-up: How to stage everything? git add .
- Must know: Yes · 📍 Sir preparation Set 1


## 3. Set 1 · Linux — df vs du
- One-line: df shows filesystem space; du shows size of files/folders.
- Interview Q: What's the difference between df and du?
- Speak answer: df shows disk space used and free per filesystem. du shows the size of specific files or folders, so df tells me the disk is full and du tells me which folder is eating the space.
- Example (class): df -h  ·  du -sh /var/log
- Follow-up: Find biggest folders? du -sh /* | sort -h
- Must know: Yes · 📍 Sir preparation Set 1


## 4. Set 1 · Linux — chmod 755 meaning
- One-line: Owner rwx, group r-x, others r-x.
- Interview Q: What does chmod 755 mean?
- Speak answer: 7 is read, write, execute for the owner. 5 is read and execute for the group, and 5 is read and execute for others. It is commonly used for scripts and folders.
- Example (class): chmod 755 script.sh
- Follow-up: What is 644? Owner read-write, others only read.
- Must know: Yes · 📍 Sir preparation Set 1


## 5. Set 1 · Shell scenario — Disk usage warning script
- One-line: df / percent, WARNING above 80 else OK.
- Interview Q: Write a script that checks root (/) disk usage and prints a WARNING if it's above 80%, otherwise OK.
- Speak answer: I take the usage percent of root filesystem from df, remove the percent symbol, then compare with 80 using if condition. Above 80 I print WARNING, otherwise OK.
- Example (class):
  ```bash
  #!/bin/bash
  USAGE=$(df / | awk 'NR==2 {print $5}' | tr -d '%')
  if [ "$USAGE" -gt 80 ]; then
    echo "WARNING: Disk usage is ${USAGE}%"
  else
    echo "OK: Disk usage is ${USAGE}%"
  fi
  ```
- Follow-up: How to run it daily? Add it in cron.
- Must know: Yes · 📍 Sir preparation Set 1


## 6. Set 2 · Git — git init vs git clone
- One-line: init creates new empty repo; clone copies existing remote repo with history.
- Interview Q: What's the difference between git init and git clone?
- Speak answer: git init creates a new empty repository in the current folder. git clone copies an existing remote repository, with its full history, to my machine.
- Example (class): git init  ·  git clone <url>
- Follow-up: After clone, what is origin? The remote I cloned from.
- Must know: Yes · 📍 Sir preparation Set 2


## 7. Set 2 · Git — Staging area
- One-line: In-between space to pick changes for next commit.
- Interview Q: What is the staging area in Git?
- Speak answer: The staging area is an in-between space where I pick which changes go into the next commit. Changes reach there with git add, so I can commit only selected files.
- Example (class): git add file1.txt  ·  git status
- Follow-up: How to unstage? git restore --staged file.
- Must know: Yes · 📍 Sir preparation Set 2


## 8. Set 2 · Linux — chmod vs chown
- One-line: chmod changes permissions; chown changes owner/group.
- Interview Q: What's the difference between chmod and chown?
- Speak answer: chmod changes permissions like read, write and execute. chown changes the owner and group of the file. One controls what can be done, the other controls who owns it.
- Example (class): chmod 755 script.sh  ·  chown user:group file
- Follow-up: Change group only? chgrp group file.
- Must know: Yes · 📍 Sir preparation Set 2


## 9. Set 2 · Linux — Find files larger than 100 MB
- One-line: find with -size +100M, hide permission errors.
- Interview Q: How do you find all files larger than 100 MB on a server?
- Speak answer: I use find from root, type file, size more than 100 MB. I add 2>/dev/null to hide permission errors so output stays clean.
- Example (class): find / -type f -size +100M 2>/dev/null
- Follow-up: Search only one folder? Replace / with that folder path.
- Must know: Yes · 📍 Sir preparation Set 2


## 10. Set 2 · Shell scenario — Check nginx and start if down
- One-line: systemctl is-active check, start if not running.
- Interview Q: Write a script that checks whether nginx is running. If it isn't, start it and print a message.
- Speak answer: I check nginx with systemctl is-active in quiet mode. If active, I print running. If not, I print down message and start it with systemctl start.
- Example (class):
  ```bash
  #!/bin/bash
  if systemctl is-active --quiet nginx; then
    echo "nginx is running"
  else
    echo "nginx is down, starting..."
    sudo systemctl start nginx
  fi
  ```
- Follow-up: How to enable on boot also? systemctl enable nginx.
- Must know: Yes · 📍 Sir preparation Set 2


## 11. Set 3 · Git — git pull vs git fetch
- One-line: fetch only downloads; pull fetches and merges.
- Interview Q: What's the difference between git pull and git fetch?
- Speak answer: git fetch downloads remote changes without changing my working files, so I can review first. git pull does fetch and then merges into my current branch in one step.
- Example (class): git fetch origin  ·  git pull origin main
- Follow-up: Safer pull? git pull --rebase keeps history linear.
- Must know: Yes · 📍 Sir preparation Set 3


## 12. Set 3 · Git — Branch create and switch
- One-line: Branch is separate line of development; checkout -b creates and switches.
- Interview Q: What is a branch? How do you create one and switch to it?
- Speak answer: A branch is a separate line of development, so I work on a feature without affecting main. git checkout -b creates the branch and switches to it in one command. git switch -c is the newer way.
- Example (class): git checkout -b feature1  ·  git switch -c feature1
- Follow-up: List branches? git branch.
- Must know: Yes · 📍 Sir preparation Set 3


## 13. Set 3 · Linux — Watch log file live
- One-line: tail -f follows new lines as they are written.
- Interview Q: How do you watch a log file live as new lines are written?
- Speak answer: I use tail -f on the log file. It shows last lines and keeps printing new lines live as the application writes them. Ctrl+C stops it.
- Example (class): tail -f /var/log/app.log
- Follow-up: Only error lines live? tail -f app.log | grep ERROR.
- Must know: Yes · 📍 Sir preparation Set 3


## 14. Set 3 · Linux — grep ignore case and count
- One-line: grep -ic counts matches ignoring case.
- Interview Q: How do you search for a word in a file, ignoring case, and count the matches?
- Speak answer: I use grep with -i to ignore case and -c to count matching lines. So Error, ERROR and error all get counted together.
- Example (class): grep -ic "error" app.log
- Follow-up: Show line numbers also? grep -in "error" app.log.
- Must know: Yes · 📍 Sir preparation Set 3


## 15. Set 3 · Shell scenario — Delete old .log files script
- One-line: find folder argument, .log older than 7 days, delete.
- Interview Q: Write a script that deletes .log files older than 7 days from a folder passed as an argument.
- Speak answer: I take folder as first argument and first validate it is given and is a directory. Then find deletes .log files modified more than 7 days ago, printing each file before deleting.
- Example (class):
  ```bash
  #!/bin/bash
  DIR=$1
  if [ -z "$DIR" ] || [ ! -d "$DIR" ]; then
    echo "Usage: $0 <directory>"
    exit 1
  fi
  find "$DIR" -name "*.log" -mtime +7 -print -delete
  ```
- Follow-up: Test before deleting? Run find without -delete first.
- Must know: Yes · 📍 Sir preparation Set 3


## 16. Set 4 · Git — git merge vs git rebase
- One-line: Merge keeps history with merge commit; rebase gives clean linear history.
- Interview Q: What's the difference between git merge and git rebase?
- Speak answer: Merge combines branches and creates a merge commit, keeping full history. Rebase moves my commits on top of the other branch, giving clean linear history. I never rebase shared branches because it rewrites history.
- Example (class): git merge feature1  ·  git rebase main
- Follow-up: Which for main? Merge, it is safer for shared branch.
- Must know: Yes · 📍 Sir preparation Set 4


## 17. Set 4 · Git — Merge conflict resolve
- One-line: Same lines changed in both branches; edit markers, add, commit.
- Interview Q: What is a merge conflict, and how do you resolve it?
- Speak answer: A merge conflict happens when two branches change the same lines. I open the file, remove the conflict markers keeping correct code, then git add and git commit to complete the merge.
- Example (class): git add file  ·  git commit
- Follow-up: How to cancel merge? git merge --abort.
- Must know: Yes · 📍 Sir preparation Set 4


## 18. Set 4 · Linux — Processes CPU and memory
- One-line: ps -ef lists processes; top shows live CPU/memory.
- Interview Q: How do you check running processes and their CPU and memory usage?
- Speak answer: ps -ef lists all running processes with their IDs. top or htop shows a live view sorted by CPU and memory usage, so I can find which process is heavy.
- Example (class): ps -ef  ·  top
- Follow-up: Top memory processes? ps aux --sort=-%mem | head.
- Must know: Yes · 📍 Sir preparation Set 4


## 19. Set 4 · Linux — kill vs kill -9
- One-line: kill is polite SIGTERM; kill -9 is forced SIGKILL.
- Interview Q: What's the difference between kill and kill -9?
- Speak answer: Normal kill sends SIGTERM, a polite stop that lets the process clean up and close files. kill -9 sends SIGKILL, a forced stop the process cannot ignore. I use -9 only if normal kill fails.
- Example (class): kill <pid>  ·  kill -9 <pid>
- Follow-up: Find PID first? ps -ef | grep process-name.
- Must know: Yes · 📍 Sir preparation Set 4


## 20. Set 4 · Shell scenario — Backup folder tar.gz with date script
- One-line: tar -czf with today's date in file name.
- Interview Q: Write a script that backs up a folder into a .tar.gz file with today's date in the file name.
- Speak answer: I set source and destination folders, take today's date, create destination folder if needed, then tar -czf creates compressed backup with date in the name.
- Example (class):
  ```bash
  #!/bin/bash
  SRC=/home/user/app
  DEST=/backup
  DATE=$(date +%F)
  mkdir -p "$DEST"
  tar -czf "$DEST/app_backup_$DATE.tar.gz" "$SRC"
  echo "Backup created: $DEST/app_backup_$DATE.tar.gz"
  ```
- Follow-up: Restore it? tar -xzf backup.tar.gz.
- Must know: Yes · 📍 Sir preparation Set 4


## 21. Set 5 · Git — git reset vs git revert
- One-line: reset rewrites history, local only; revert creates undo commit, safe for shared.
- Interview Q: What's the difference between git reset and git revert?
- Speak answer: git reset moves the branch back to an earlier commit, rewriting history, so I use it only for local unpushed work. git revert creates a new commit that undoes a previous one, which is safe for shared or pushed branches.
- Example (class): git reset --soft HEAD~1  ·  git revert <commit-id>
- Follow-up: Reset types? Soft keeps staged, mixed keeps unstaged, hard deletes changes.
- Must know: Yes · 📍 Sir preparation Set 5


## 22. Set 5 · Git — git stash use
- One-line: Temporarily save uncommitted changes, pop to bring back.
- Interview Q: What is git stash, and when do you use it?
- Speak answer: git stash temporarily saves my uncommitted changes so I can switch branches for urgent work. After coming back, git stash pop brings my changes back.
- Example (class): git stash  ·  git stash pop
- Follow-up: See saved stashes? git stash list.
- Must know: Yes · 📍 Sir preparation Set 5


## 23. Set 5 · Linux — systemctl start vs enable
- One-line: start runs now; enable starts on every boot.
- Interview Q: What's the difference between systemctl start and systemctl enable?
- Speak answer: start runs the service now, immediately. enable makes it start automatically on every boot. For production I usually do both, or enable --now together.
- Example (class): systemctl start nginx  ·  systemctl enable nginx
- Follow-up: Both together? systemctl enable --now nginx.
- Must know: Yes · 📍 Sir preparation Set 5


## 24. Set 5 · Linux — Check memory usage
- One-line: free -h shows RAM used and free in human readable form.
- Interview Q: How do you check memory usage on a Linux server?
- Speak answer: free -h shows total, used and free memory in human readable form. I can also check top for per-process memory, or cat /proc/meminfo for full detail.
- Example (class): free -h  ·  top
- Follow-up: Available memory meaning? Memory apps can use without swapping.
- Must know: Yes · 📍 Sir preparation Set 5


## 25. Set 5 · Shell scenario — File exists or create script
- One-line: Test -f, touch if missing, print message.
- Interview Q: Write a script that checks whether a file exists. If it doesn't, create it and print a message.
- Speak answer: I test the file with -f condition. If it exists I print exists message. If not, I create it with touch and print created message.
- Example (class):
  ```bash
  #!/bin/bash
  FILE=/tmp/test.txt
  if [ -f "$FILE" ]; then
    echo "$FILE exists"
  else
    touch "$FILE"
    echo "$FILE created"
  fi
  ```
- Follow-up: Check folder instead? Use -d test.
- Must know: Yes · 📍 Sir preparation Set 5


## 26. Set 6 · Git — .gitignore use
- One-line: Lists files Git should not track: logs, .env, build files.
- Interview Q: What is .gitignore, and why is it used?
- Speak answer: .gitignore lists files and folders Git should not track, such as logs, node_modules, .env and build files. It keeps junk and secrets out of the repository.
- Example (class): echo ".env" >> .gitignore
- Follow-up: Already tracked file? git rm --cached file, then ignore works.
- Must know: Yes · 📍 Sir preparation Set 6


## 27. Set 6 · Git — Commit history short form
- One-line: git log --oneline, add --graph for branches.
- Interview Q: How do you see the commit history in short form?
- Speak answer: git log --oneline shows each commit in one short line with short commit ID and message. Adding --graph shows branch lines also.
- Example (class): git log --oneline --graph
- Follow-up: Last 5 commits only? git log --oneline -5.
- Must know: Yes · 📍 Sir preparation Set 6


## 28. Set 6 · Linux — Open ports and process
- One-line: ss -tulnp shows listening ports with process.
- Interview Q: How do you check which ports are open and which process uses them?
- Speak answer: ss -tulnp shows TCP and UDP listening ports with the process using each port. netstat -tulnp is the older command for the same thing.
- Example (class): ss -tulnp
- Follow-up: Check one port? ss -tulnp | grep 8080.
- Must know: Yes · 📍 Sir preparation Set 6


## 29. Set 6 · Linux — SSH connect and scp copy
- One-line: ssh to connect, scp to copy file to server.
- Interview Q: How do you connect to a remote server and copy a file to it?
- Speak answer: ssh user@server-ip connects me to the remote server. scp copies a file from my machine to a path on that server over the same secure connection.
- Example (class): ssh user@server-ip  ·  scp file.txt user@server-ip:/tmp/
- Follow-up: Copy with key? scp -i key.pem file.txt user@server-ip:/tmp/.
- Must know: Yes · 📍 Sir preparation Set 6


## 30. Set 6 · Shell scenario — Count ERROR lines alert script
- One-line: grep -c ERROR, alert if more than 10.
- Interview Q: Write a script that counts the "ERROR" lines in a log file and prints an alert if there are more than 10.
- Speak answer: I take log file as argument, count ERROR lines with grep -c, then if count is more than 10 I print alert, otherwise OK with the count.
- Example (class):
  ```bash
  #!/bin/bash
  LOG=$1
  COUNT=$(grep -c "ERROR" "$LOG")
  if [ "$COUNT" -gt 10 ]; then
    echo "ALERT: $COUNT errors found in $LOG"
  else
    echo "OK: $COUNT errors"
  fi
  ```
- Follow-up: Ignore case? grep -ci "error" log file.
- Must know: Yes · 📍 Sir preparation Set 6


## 31. Set 7 · Git — Undo last commit keep changes
- One-line: git reset --soft HEAD~1 keeps changes staged.
- Interview Q: How do you undo your last commit if it hasn't been pushed yet, while keeping the changes?
- Speak answer: If the commit is not pushed, git reset --soft HEAD~1 undoes the commit and keeps all changes staged. Then I can fix and commit again. I never do this on pushed shared commits.
- Example (class): git reset --soft HEAD~1
- Follow-up: Keep changes unstaged? Use --mixed, which is default reset.
- Must know: Yes · 📍 Sir preparation Set 7


## 32. Set 7 · Git — Pull request
- One-line: Request to merge branch, teammates review and approve.
- Interview Q: What is a pull request?
- Speak answer: A pull request is a request to merge my branch into another branch, usually main. Teammates review the code, comment and approve it before merging, so quality and discussion stay in one place.
- Example (class): Feature branch → Pull Request → review → merge to main
- Follow-up: PR vs MR? GitHub says PR, GitLab says MR, same idea.
- Must know: Yes · 📍 Sir preparation Set 7


## 33. Set 7 · Linux — Soft link vs hard link
- One-line: Soft link is shortcut to path, breaks if original deleted; hard link is another name for same data.
- Interview Q: What's the difference between a soft link and a hard link?
- Speak answer: A soft link is a shortcut pointing to the file path, and it breaks if the original is deleted or moved. A hard link is another name for the same data, so it still works even if the original name is deleted.
- Example (class): ln -s original link  ·  ln original hardlink
- Follow-up: Links across filesystem? Soft link works, hard link does not.
- Must know: Yes · 📍 Sir preparation Set 7


## 34. Set 7 · Linux — Cron syntax daily 2 AM
- One-line: Five fields minute hour day month weekday; 0 2 * * *.
- Interview Q: Explain the cron syntax. How do you schedule a script to run every day at 2 AM?
- Speak answer: Cron has five fields: minute, hour, day of month, month and day of week. For every day at 2 AM I write 0 2 star star star and the script path, added with crontab -e.
- Example (class): 0 2 * * * /path/script.sh  ·  crontab -e
- Follow-up: Every 5 minutes? */5 * * * * script path.
- Must know: Yes · 📍 Sir preparation Set 7


## 35. Set 7 · Shell scenario — Ping servers UP DOWN script
- One-line: Read servers.txt line by line, ping each, print UP or DOWN.
- Interview Q: Write a script that reads server names from servers.txt, pings each one, and prints UP or DOWN.
- Speak answer: I read servers.txt line by line in a while loop. For each server I ping once quietly; if ping succeeds I print UP, otherwise DOWN.
- Example (class):
  ```bash
  #!/bin/bash
  while read SERVER; do
    if ping -c 1 "$SERVER" > /dev/null 2>&1; then
      echo "$SERVER is UP"
    else
      echo "$SERVER is DOWN"
    fi
  done < servers.txt
  ```
- Follow-up: Ping timeout? Add -W 2 to wait maximum 2 seconds.
- Must know: Yes · 📍 Sir preparation Set 7


## 36. Set 8 · Git — git cherry-pick
- One-line: Apply one specific commit from another branch.
- Interview Q: What is git cherry-pick?
- Speak answer: git cherry-pick applies one specific commit from another branch onto my current branch. I use it when I need only one fix commit, not the full branch merge.
- Example (class): git cherry-pick <commit-id>
- Follow-up: Find commit ID? git log --oneline on that branch.
- Must know: Yes · 📍 Sir preparation Set 8


## 37. Set 8 · Git — origin and git remote -v
- One-line: origin is default remote name; remote -v lists remotes and URLs.
- Interview Q: What do origin and git remote -v mean?
- Speak answer: origin is the default name for the remote repository I cloned from. git remote -v lists remote names and their fetch and push URLs, so I can confirm where my code goes.
- Example (class): git remote -v
- Follow-up: Add new remote? git remote add origin <url>.
- Must know: Yes · 📍 Sir preparation Set 8


## 38. Set 8 · Linux — /etc/passwd and /etc/shadow
- One-line: passwd has user details; shadow has encrypted passwords, root only.
- Interview Q: What are /etc/passwd and /etc/shadow?
- Speak answer: /etc/passwd stores user account details like username, UID, home folder and shell. /etc/shadow stores encrypted passwords and is readable only by root, for security.
- Example (class): cat /etc/passwd  ·  sudo cat /etc/shadow
- Follow-up: Why separate files? Passwords stay protected from normal users.
- Must know: Yes · 📍 Sir preparation Set 8


## 39. Set 8 · Linux — Create user add group safely
- One-line: useradd -m, then usermod -aG so old groups stay.
- Interview Q: How do you create a user and add them to a group without removing their existing groups?
- Speak answer: sudo useradd -m creates the user with home folder. Then sudo usermod -aG adds them to the group; the -a means append, without -a the user is removed from their other groups.
- Example (class): sudo useradd -m devuser  ·  sudo usermod -aG docker devuser
- Follow-up: Check user groups? groups devuser.
- Must know: Yes · 📍 Sir preparation Set 8


## 40. Set 8 · Shell scenario — Create users from file script
- One-line: Read usernames, check id, useradd if not exists.
- Interview Q: Write a script that creates Linux users from a list of usernames in a file.
- Speak answer: I read usernames line by line from the file. For each name I check with id command; if user exists I print already exists, otherwise I create with useradd -m.
- Example (class):
  ```bash
  #!/bin/bash
  while read USER; do
    if id "$USER" > /dev/null 2>&1; then
      echo "$USER already exists"
    else
      sudo useradd -m "$USER"
      echo "$USER created"
    fi
  done < users.txt
  ```
- Follow-up: Set password also? Use chpasswd after creation.
- Must know: Yes · 📍 Sir preparation Set 8


## 41. Set 9 · Git — git status shows
- One-line: Branch, modified, staged, untracked, ahead/behind remote.
- Interview Q: What does git status show?
- Speak answer: git status shows my current branch, which files are modified, staged or untracked, and whether I am ahead or behind the remote. It is the first command I run before add and commit.
- Example (class): git status
- Follow-up: Short form? git status -s.
- Must know: Yes · 📍 Sir preparation Set 9


## 42. Set 9 · Git — Delete branch local and remote
- One-line: Local git branch -d; remote git push origin --delete.
- Interview Q: How do you delete a branch locally and remotely?
- Speak answer: Locally I delete with git branch -d, or -D to force delete unmerged branch. Remotely I use git push origin --delete with branch name.
- Example (class): git branch -d feature1  ·  git push origin --delete feature1
- Follow-up: Delete current branch? First switch to another branch.
- Must know: Yes · 📍 Sir preparation Set 9


## 43. Set 9 · Linux — tar compress and extract
- One-line: Compress tar -czf; extract tar -xzf.
- Interview Q: How do you compress a folder with tar, and how do you extract it?
- Speak answer: tar -czf creates a compressed .tar.gz file from a folder. tar -xzf extracts it back. c is create, x is extract, z is gzip, f is file name.
- Example (class): tar -czf app.tar.gz app/  ·  tar -xzf app.tar.gz
- Follow-up: List contents without extracting? tar -tzf app.tar.gz.
- Must know: Yes · 📍 Sir preparation Set 9


## 44. Set 9 · Linux — cat less head tail
- One-line: cat whole file, less scroll, head first 10, tail last 10.
- Interview Q: What's the difference between cat, less, head and tail?
- Speak answer: cat shows the whole file at once, good for small files. less scrolls page by page for big files. head shows first 10 lines and tail shows last 10 lines, useful for logs.
- Example (class): cat file  ·  less file  ·  head file  ·  tail file
- Follow-up: Last 50 lines? tail -n 50 file.
- Must know: Yes · 📍 Sir preparation Set 9


## 45. Set 9 · Shell scenario — Website HTTP status curl script
- One-line: curl get http_code, OK for 200 else alert.
- Interview Q: Write a script that checks a website's HTTP status with curl. Print OK for 200, otherwise print an alert.
- Speak answer: I use curl silently to get only the HTTP status code of the website. If code is 200 I print OK, otherwise I print alert with the code received.
- Example (class):
  ```bash
  #!/bin/bash
  URL=https://google.com
  STATUS=$(curl -s -o /dev/null -w "%{http_code}" "$URL")
  if [ "$STATUS" -eq 200 ]; then
    echo "OK: $URL returned $STATUS"
  else
    echo "ALERT: $URL returned $STATUS"
  fi
  ```
- Follow-up: Check every minute? Schedule script in cron.
- Must know: Yes · 📍 Sir preparation Set 9


## 46. Set 10 · Git — Git tags use
- One-line: Tags mark important commits, usually release versions.
- Interview Q: What are tags in Git, and why are they used?
- Speak answer: Tags mark specific commits as important points, usually release versions like v1.0. I create the tag on the release commit and push it, so that exact version can be found anytime.
- Example (class): git tag v1.0  ·  git push origin v1.0
- Follow-up: List tags? git tag.
- Must know: Yes · 📍 Sir preparation Set 10


## 47. Set 10 · Git — git diff shows
- One-line: Line-by-line unstaged changes; --staged shows staged.
- Interview Q: What does git diff show?
- Speak answer: git diff shows line-by-line changes not yet staged, so I review before adding. git diff --staged shows changes already staged for next commit.
- Example (class): git diff  ·  git diff --staged
- Follow-up: Compare two branches? git diff main..feature1.
- Must know: Yes · 📍 Sir preparation Set 10


## 48. Set 10 · Linux — curl vs wget
- One-line: curl transfers/tests APIs, prints screen; wget downloads files.
- Interview Q: What's the difference between curl and wget?
- Speak answer: curl transfers data and tests APIs; it supports many protocols and prints to screen by default. wget is mainly for downloading files and saves to a file by default.
- Example (class): curl https://example.com  ·  wget https://example.com/file.zip
- Follow-up: Download with curl? curl -O url.
- Must know: Yes · 📍 Sir preparation Set 10


## 49. Set 10 · Linux — Check server reachable and port open
- One-line: ping for reachability; nc -zv or telnet for port.
- Interview Q: How do you check whether a remote server is reachable and whether a specific port is open?
- Speak answer: ping checks whether the server is reachable on network. nc -zv with host and port checks whether that specific port is open; telnet host port also works.
- Example (class): ping host  ·  nc -zv host 443
- Follow-up: Ping works but port closed meaning? Server up, service or firewall blocking.
- Must know: Yes · 📍 Sir preparation Set 10


## 50. Set 10 · Shell scenario — Memory usage percent warning script
- One-line: free + awk percent, WARNING above 80.
- Interview Q: Write a script that calculates memory usage as a percentage and prints a WARNING if it's above 80%.
- Speak answer: From free output I take used and total memory with awk and calculate percentage. If usage is above 80 I print WARNING, otherwise OK.
- Example (class):
  ```bash
  #!/bin/bash
  USAGE=$(free | awk '/Mem:/ {printf "%d", $3/$2*100}')
  if [ "$USAGE" -gt 80 ]; then
    echo "WARNING: Memory usage is ${USAGE}%"
  else
    echo "OK: Memory usage is ${USAGE}%"
  fi
  ```
- Follow-up: See memory in GB? free -h.
- Must know: Yes · 📍 Sir preparation Set 10


## 51. Set 11 · Git — Password pushed to GitHub scenario
- One-line: Rotate secret first, remove history, force-push, gitignore, secrets manager.
- Interview Q: You accidentally pushed a password to GitHub. What do you do?
- Speak answer: First I immediately rotate or change the password, because once pushed I treat it as leaked. Then I remove it from history using git filter-repo or BFG, force-push, add the file to .gitignore, and move secrets to environment variables or a secrets manager.
- Example (class): Rotate password → git filter-repo → force-push → .gitignore
- Follow-up: Only deleting file in new commit enough? No, old history still has password.
- Must know: Yes · 📍 Sir preparation Set 11


## 52. Set 11 · Git — Fork vs clone
- One-line: Fork is server-side copy in my GitHub account; clone is local copy.
- Interview Q: What's the difference between a fork and a clone?
- Speak answer: A fork is a copy of someone's repo under my own GitHub account, on the server side. A clone is a copy of a repo on my local machine where I actually work.
- Example (class): Fork on GitHub → git clone <my-fork-url>
- Follow-up: Contribute to open source? Fork, clone, branch, pull request.
- Must know: Yes · 📍 Sir preparation Set 11


## 53. Set 11 · Linux — Environment variables export PATH
- One-line: Key-value settings for processes; export shares to child; PATH is command search folders.
- Interview Q: What are environment variables? What do export and PATH do?
- Speak answer: Environment variables are key-value settings available to processes. export makes a variable available to child processes also. PATH is the list of folders the shell searches when I type a command.
- Example (class): export VAR=value  ·  echo $PATH
- Follow-up: See all variables? env or printenv.
- Must know: Yes · 📍 Sir preparation Set 11


## 54. Set 11 · Linux — uptime and load average
- One-line: Uptime, logged users, load average 1/5/15 minutes vs CPU count.
- Interview Q: What does uptime show, and what is load average?
- Speak answer: uptime shows how long the server is running, logged-in users, and load average over 1, 5 and 15 minutes. Load average is average processes waiting for CPU, so I compare it with CPU count to judge load.
- Example (class): uptime
- Follow-up: Check CPU count? nproc.
- Must know: Yes · 📍 Sir preparation Set 11


## 55. Set 11 · Shell scenario — Even odd number validate script
- One-line: Validate one argument, modulo 2 check.
- Interview Q: Write a script that takes one number as an argument, validates it, and prints whether it's even or odd.
- Speak answer: First I validate exactly one argument is given, otherwise print usage and exit. Then modulo 2: remainder 0 means even, otherwise odd.
- Example (class):
  ```bash
  #!/bin/bash
  if [ $# -ne 1 ]; then
    echo "Usage: $0 <number>"
    exit 1
  fi
  if [ $(( $1 % 2 )) -eq 0 ]; then
    echo "$1 is even"
  else
    echo "$1 is odd"
  fi
  ```
- Follow-up: What is $#? Number of arguments passed.
- Must know: Yes · 📍 Sir preparation Set 11


## 56. Set 12 · Git — HEAD in Git
- One-line: HEAD points to current commit, usually latest of current branch.
- Interview Q: What is HEAD in Git?
- Speak answer: HEAD points to the commit I am currently on, usually the latest commit of my current branch. HEAD~1 means one commit before HEAD.
- Example (class): git log -1  ·  HEAD~1 = previous commit
- Follow-up: Detached HEAD meaning? HEAD points directly to a commit, not a branch.
- Must know: Yes · 📍 Sir preparation Set 12


## 57. Set 12 · Git — git commit --amend
- One-line: Modify last commit message or add forgotten files, before push only.
- Interview Q: What does git commit --amend do?
- Speak answer: git commit --amend modifies the last commit, to fix its message or add forgotten files. I use it only before pushing, because it rewrites that commit.
- Example (class): git add forgotten.txt  ·  git commit --amend
- Follow-up: Already pushed? Avoid amend, make a new commit.
- Must know: Yes · 📍 Sir preparation Set 12


## 58. Set 12 · Linux — sed replace word in file
- One-line: sed -i s/old/new/g edits in place, all occurrences.
- Interview Q: How do you replace a word in a file using sed?
- Speak answer: sed -i edits the file in place. s means substitute, old is replaced with new, and g means replace all occurrences in each line, not only first.
- Example (class): sed -i 's/old/new/g' file.txt
- Follow-up: Preview without changing? Remove -i and see output first.
- Must know: Yes · 📍 Sir preparation Set 12


## 59. Set 12 · Linux — awk print specific column
- One-line: awk '{print $2}' prints second column.
- Interview Q: How do you print only a specific column from a file or command output using awk?
- Speak answer: awk splits each line into fields, so print $2 gives second column. For example ps -ef piped to awk print $2 lists only PIDs.
- Example (class): awk '{print $2}' file.txt  ·  ps -ef | awk '{print $2}'
- Follow-up: Custom separator? awk -F: '{print $1}' /etc/passwd.
- Must know: Yes · 📍 Sir preparation Set 12


## 60. Set 12 · Shell scenario — Top 5 memory processes to dated file script
- One-line: ps aux sort by memory, head 6 with header, save dated file.
- Interview Q: Write a script that saves the top 5 memory-consuming processes into a file named with today's date.
- Speak answer: I create file name with today's date, then ps aux sorted by memory descending, head -6 gives header plus top 5 processes, and I save output into that file.
- Example (class):
  ```bash
  #!/bin/bash
  FILE="top_mem_$(date +%F).txt"
  ps aux --sort=-%mem | head -6 > "$FILE"
  echo "Saved to $FILE"
  ```
- Follow-up: Top CPU instead? Sort with --sort=-%cpu.
- Must know: Yes · 📍 Sir preparation Set 12


## 61. Set 13 · Git — Branching strategy
- One-line: Feature branch: main deployable, branch per feature, PR merge; GitFlow also known.
- Interview Q: What branching strategy have you used or know? Explain it.
- Speak answer: In feature branch workflow, main is always deployable, each feature or bug gets its own branch, and work merges back through pull request after review. I also know GitFlow, which uses main, develop, feature, release and hotfix branches.
- Example (class): main ← PR ← feature/login
- Follow-up: Hotfix in GitFlow? Branch from main, merge back to main and develop.
- Must know: Yes · 📍 Sir preparation Set 13


## 62. Set 13 · Git — Committed to wrong branch fix
- One-line: Cherry-pick to correct branch, reset wrong branch if not pushed.
- Interview Q: You committed to the wrong branch. How do you fix it?
- Speak answer: I note the commit ID, switch to correct branch and cherry-pick that commit there. Then I go back to wrong branch and reset hard one commit, only if it was not pushed.
- Example (class): git cherry-pick <commit-id>  ·  git reset --hard HEAD~1
- Follow-up: Already pushed wrong branch? Use revert instead of reset.
- Must know: Yes · 📍 Sir preparation Set 13


## 63. Set 13 · Linux — Find where command installed
- One-line: which or whereis shows command path.
- Interview Q: How do you find where a command is installed?
- Speak answer: which shows the exact path of the command that will run from PATH. whereis also shows binary, source and manual page locations.
- Example (class): which docker  ·  whereis docker
- Follow-up: Command not found meaning? Not installed or not in PATH.
- Must know: Yes · 📍 Sir preparation Set 13


## 64. Set 13 · Linux — Service logs journalctl
- One-line: journalctl -u service, -f follow, --since filter.
- Interview Q: How do you check service logs with journalctl?
- Speak answer: journalctl -u nginx shows logs of that service. I add -f to follow live logs, or --since with time like 1 hour ago to filter recent logs only.
- Example (class): journalctl -u nginx -f  ·  journalctl -u nginx --since "1 hour ago"
- Follow-up: Only errors? journalctl -u nginx -p err.
- Must know: Yes · 📍 Sir preparation Set 13


## 65. Set 13 · Shell scenario — Rename .txt to .bak script
- One-line: For loop over *.txt, mv with parameter expansion.
- Interview Q: Write a script that renames all .txt files in a folder to .bak.
- Speak answer: I loop over all .txt files with for loop. For each file, mv renames it removing .txt extension using parameter expansion and adding .bak.
- Example (class):
  ```bash
  #!/bin/bash
  for FILE in *.txt; do
    mv "$FILE" "${FILE%.txt}.bak"
  done
  echo "Renamed all .txt files to .bak"
  ```
- Follow-up: No .txt files case? Enable nullglob so loop does not run on pattern.
- Must know: Yes · 📍 Sir preparation Set 13


## 66. Set 14 · Git — Push rejected non-fast-forward
- One-line: Remote has new commits; pull --rebase, resolve, push; no force on shared.
- Interview Q: Your git push is rejected with "non-fast-forward". Why, and how do you fix it?
- Speak answer: It means remote has commits I do not have locally, so Git protects them from overwrite. I pull with rebase, resolve any conflicts, then push again. I do not force-push on shared branches.
- Example (class): git pull --rebase  ·  git push
- Follow-up: Force push when safe? Only my own feature branch, with --force-with-lease.
- Must know: Yes · 📍 Sir preparation Set 14


## 67. Set 14 · Git — SSH vs HTTPS Git authentication
- One-line: SSH key pair no password prompts; HTTPS username + token.
- Interview Q: What's the difference between SSH and HTTPS authentication for Git?
- Speak answer: SSH uses a key pair, public key added to GitHub, with no password prompts. HTTPS uses username plus Personal Access Token. SSH is preferred for daily work and automation.
- Example (class): git@github.com:user/repo.git  ·  https://github.com/user/repo.git
- Follow-up: Change remote to SSH? git remote set-url origin git@github.com:user/repo.git.
- Must know: Yes · 📍 Sir preparation Set 14


## 68. Set 14 · Linux — Count lines in file
- One-line: wc -l counts lines.
- Interview Q: How do you count the number of lines in a file?
- Speak answer: wc -l file name gives total number of lines in the file. wc alone also gives words and characters count.
- Example (class): wc -l file.txt
- Follow-up: Count matching lines? grep -c pattern file.
- Must know: Yes · 📍 Sir preparation Set 14


## 69. Set 14 · Linux — Most repeated lines in log
- One-line: sort, uniq -c, sort -rn, head; awk for IPs.
- Interview Q: How do you find the most repeated lines in a file, such as IPs in an access log?
- Speak answer: I sort the file, uniq -c counts repeats, sort -rn sorts highest count first, and head shows top lines. For IPs I first take first column with awk.
- Example (class): awk '{print $1}' access.log | sort | uniq -c | sort -rn | head
- Follow-up: Why sort before uniq? uniq counts only adjacent duplicate lines.
- Must know: Yes · 📍 Sir preparation Set 14


## 70. Set 14 · Shell scenario — Check port 8080 listening script
- One-line: ss -tuln grep port, print listening or not.
- Interview Q: Write a script that checks whether port 8080 is listening and prints the result.
- Speak answer: I list listening ports with ss -tuln and grep for port 8080 quietly. If found I print listening, otherwise not listening.
- Example (class):
  ```bash
  #!/bin/bash
  PORT=8080
  if ss -tuln | grep -q ":$PORT "; then
    echo "Port $PORT is listening"
  else
    echo "Port $PORT is NOT listening"
  fi
  ```
- Follow-up: Which process uses port? ss -tulnp | grep 8080.
- Must know: Yes · 📍 Sir preparation Set 14


## 71. Set 15 · Git — git blame use
- One-line: Shows who changed each line and in which commit.
- Interview Q: What does git blame do?
- Speak answer: git blame shows who last changed each line of a file and in which commit. It is useful for tracking down when a bug was introduced and asking the right person.
- Example (class): git blame file.txt
- Follow-up: See that commit detail? git show <commit-id>.
- Must know: Yes · 📍 Sir preparation Set 15


## 72. Set 15 · Git — Squashing commits
- One-line: Combine small commits into one clean commit for readable history.
- Interview Q: What does squashing commits mean, and why do it?
- Speak answer: Squashing combines several small commits into one clean commit, using interactive rebase or Squash and merge on pull request. It keeps main history readable, one commit per feature.
- Example (class): git rebase -i HEAD~3  ·  Squash and merge on PR
- Follow-up: Squash shared commits? Avoid, it rewrites history.
- Must know: Yes · 📍 Sir preparation Set 15


## 73. Set 15 · Linux — OS kernel hostname check
- One-line: /etc/os-release, uname -r, hostname.
- Interview Q: How do you check the OS version, kernel version and hostname?
- Speak answer: cat /etc/os-release shows OS name and version. uname -r shows kernel version, uname -a full details, and hostname command shows server hostname.
- Example (class): cat /etc/os-release  ·  uname -r  ·  hostname
- Follow-up: Architecture also? uname -m.
- Must know: Yes · 📍 Sir preparation Set 15


## 74. Set 15 · Linux — /etc /var /tmp folders
- One-line: etc config, var changing data/logs, tmp temporary files.
- Interview Q: What are /etc, /var and /tmp used for?
- Speak answer: /etc holds configuration files. /var holds changing data such as logs in /var/log. /tmp holds temporary files that are often cleared on reboot, so I never keep important data there.
- Example (class): /etc = config  ·  /var/log = logs  ·  /tmp = temporary
- Follow-up: Where are user homes? /home folder.
- Must know: Yes · 📍 Sir preparation Set 15


## 75. Set 15 · Shell scenario — Service start stop status case script
- One-line: case statement on argument runs systemctl action.
- Interview Q: Write a script that uses a case statement to take start, stop or status as an argument and run it on a service.
- Speak answer: I use case on first argument: start runs systemctl start, stop runs stop, status shows status, and any other input prints usage message.
- Example (class):
  ```bash
  #!/bin/bash
  SERVICE=nginx
  case "$1" in
    start)  sudo systemctl start "$SERVICE" ;;
    stop)   sudo systemctl stop "$SERVICE" ;;
    status) systemctl status "$SERVICE" ;;
    *)      echo "Usage: $0 {start|stop|status}" ;;
  esac
  ```
- Follow-up: Add restart option? Add restart case with systemctl restart.
- Must know: Yes · 📍 Sir preparation Set 15

