# Linux Day 5 — Learning List

Topic: Linux · Class day: Day 5
Source: Day 5 class recording, cross-checked with teacher class notes (Linux-commands.txt). Examples below are as sir showed in class. When you upload your handwritten notes, Buddy will add notes page numbers.

## 1. >> append (doubt cleared)
- One-line: >> attaches output to end of file without removing old content.
- Interview Q: How do you append content to a file?
- Speak answer: Use double greater-than >>. Example cat data >> log appends data content at end of log file. We can keep appending again and again.
- Example (class): cat data >> log, then cat log showed appended content.
- Must know: Yes · Asked: 0 · 📍 Recording 02:48

## 2. Pipe | — output to next command (doubt cleared)
- One-line: Pipe sends output of first command as input to next command; next command must accept input like cut/awk/grep.
- Interview Q: Why date | echo does not work?
- Speak answer: Echo will not take pipe input and print it. After pipe we should use commands like cut, awk, grep which work on the output, example ps -ef | grep processname.
- Must know: No · Asked: 0 · 📍 Recording 03:40

## 3. Find old files and delete (revision)
- One-line: find . -type f -mtime +10 | xargs rm -rf deletes files modified 10 days ago.
- Interview Q: Find files modified 10 days ago and delete them, only in present directory.
- Speak answer: Plus 10 means 10 days ago, minus 10 means within 10 days. Add -maxdepth 1 to search only present directory, not subdirectories; -maxdepth 2 for second level. Then pipe xargs rm -rf to delete.
- Must know: Yes · Asked: 0 · 📍 Recording 05:36

## 4. find -size
- One-line: Find files by size. -size +1M = more than 1MB. -size -1M = less than 1MB.
- Interview Q: List files whose size is more than 1MB.
- Speak answer: find . -type f -size +1M. Plus means greater than, minus means less than. Normally we use plus or minus.
- Follow-up: Assignment — files size between 1MB and 2MB, and files modified last week only (sir asked to get command).
- Must know: Yes · Asked: 2 · 📍 Recording 07:37 · 🎙️ Dec 21 Q/A 23:03 · 📷 Old Q/A pics IMG_8885

## 5. Link — shortcut to a file
- One-line: Link is shortcut to a file in another path; changes in actual file reflect in link.
- Interview Q: What is a link in Linux? Difference between copy and link?
- Speak answer: Like desktop shortcut in Windows. If file is in some other path, create link in our home path and access it. If actual file changes, link also shows change. In copy, changes will not reflect. Two types — soft link (symbolic link) and hard link.
- Example (class): Software shortcut example — delete shortcut, software still opens; delete actual software, shortcut will not work.
- Must know: Yes · Asked: 0 · 📍 Recording 10:36

## 6. Soft link — ln -s
- One-line: ln -s actualfile linkname creates soft/symbolic link.
- Interview Q: How do you create a soft link?
- Speak answer: ln -s, first give actual file name/path, then link name. -s means soft link. In ls -l, l will show instead of - or d. cat linkname shows actual file content, and changes in actual file reflect in link.
- Example (class): ln -s dir6/dir2/file1 link1; cat link1 showed file1 content.
- Follow-up: If actual file is deleted/renamed, soft link will not work — "No such file or directory". Permission of actual file also applies — if actual file permission 000, link cannot read even if link has full permission.
- Must know: Yes · Asked: 1 · 📍 Recording 15:57 · 📷 Old Q/A pics IMG_8885

## 7. Hard link — ln
- One-line: ln actualfile linkname creates hard link, no -s needed.
- Interview Q: How do you create a hard link?
- Speak answer: Same ln command without -s. First actual file, then link name. Changes in actual file reflect in hard link also.
- Example (class): ln dir6/dir2/file_1 hard1; edited file_1, hard1 showed new content.
- Must know: Yes · Asked: 0 · 📍 Recording 19:54

## 8. Soft link vs hard link (most important)
- One-line: Delete actual file — soft link will not work, hard link works fine because it points to inode.
- Interview Q: Difference between soft link and hard link?
- Speak answer: Soft link points to file name, so if actual file deleted or renamed, soft link will not work. Hard link points directly to inode of file, so even if actual file deleted, hard link works fine and shows same content.
- Follow-up: Which is used more in industry? Soft link a lot, hard link very rare — because if owner deletes file, users' soft links should stop working, their work is dependent on that file.
- Must know: Yes · Asked: 1 · 📍 Recording 34:19 · 🎙️ Dec 21 Q/A 12:52

## 9. Inode
- One-line: Inode is unique number/memory address of a file for the system.
- Interview Q: What is inode?
- Speak answer: For us file1 is a name, for system it is a memory address with unique number called inode. Each file has its own inode. Hard link and actual file have same inode; soft link has different inode. When no name is attached to inode, memory gets erased/free.
- Variations: ls -i shows inode of files.
- Example (class): hard1, hard2, hard3 and actual file — same inode. Soft link link2 — different inode.
- Must know: Yes · Asked: 2 · 📍 Recording 22:29 / 24:26 · 🎙️ Dec 21 Q/A 12:18 · 📷 Old Q/A pics IMG_8885

## 10. ps -ef
- One-line: List all current running processes on the system.
- Interview Q: How do you check processes running in Linux?
- Speak answer: ps -ef lists all processes with username, PID (process ID), parent PID, start time and process name. Like task manager in Windows.
- Example (class): ps -ef showed systemd and other system processes.
- Must know: Yes · Asked: 2 · 📍 Recording 37:54 · 🎙️ Dec 21 Q/A 11:58 · 📷 Old Q/A pics IMG_8883

## 11. ps -ef | grep processname
- One-line: Check whether a particular process is running or not.
- Interview Q: How do you check if a particular process is running?
- Speak answer: ps -ef | grep processname. Output of ps passes to grep, grep searches only that process. If PID is showing, process is running; after stopping, it will not come in list.
- Example (class): ps -ef | grep systemd
- Must know: Yes · Asked: 0 · 📍 Recording 38:57

## 12. PID
- One-line: Process ID — unique ID given when process starts, removed when process stops.
- Interview Q: What is PID?
- Speak answer: Every running process gets a unique PID, like roll number in college. Two processes can have same name but different PIDs. PID stays till process completes; after stop, PID and process will not be in list.
- Must know: Yes · Asked: 0 · 📍 Recording 42:54

## 13. kill -9 PID (forceful stop)
- One-line: Forcefully kill/stop a process. -9 is special signal to terminate.
- Interview Q: Application is stuck, how do you stop the process forcefully?
- Speak answer: First find PID using ps -ef | grep name, then kill -9 PID. Process gets terminated before completing execution. Multiple PIDs can be given separated by spaces.
- Example (class): sleep 100 process, kill -9 1462 — sleep process stopped, not in list.
- Follow-up: After kill, will process come back? No, it is stopped, like end task in Windows task manager.
- Must know: Yes · Asked: 0 · 📍 Recording 39:27 / 46:15

## 14. Graceful stop — service / systemctl
- One-line: Stop service in proper way: sudo service name stop. Start/restart also same way.
- Interview Q: Difference between graceful stop and forceful stop? How do you stop a service gracefully?
- Speak answer: Graceful stop stops processes in proper order, like shutdown command in laptop. Forceful is like pressing hard power button, may corrupt. Use sudo service servicename stop, start, restart. If not able to stop gracefully, then go for kill -9.
- Example (class): sudo service jenkins stop/start/restart (replace jenkins with any service name).
- Follow-up: Assignment — get systemctl command: sudo systemctl stop name.
- Must know: Yes · Asked: 0 · 📍 Recording 40:27 / 41:28

## 15. ps -u username
- One-line: List processes started by a particular user only.
- Interview Q: How do you list processes started by ubuntu user only?
- Speak answer: ps -u ubuntu. It lists only that user's processes, not root/other users.
- Follow-up: Assignment — kill all processes started by a particular user / by name. Sir said use killall command, get its option.
- Must know: Yes · Asked: 1 · 📍 Recording 49:31 · 🎙️ Dec 21 Q/A 11:00

## 16. umask
- One-line: Set default permission on system for newly created files/directories. No file name needed.
- Interview Q: Who assigns default permission when file is created? How do you change it?
- Speak answer: umask sets default permission. umask 000 — whoever creates file gets full permission 777. umask 777 — no permission 000. To get permission 755, subtract from 777: 777-755=022, run umask 022. Later chmod can change individual file. Umask should run with root user.
- Example (class): umask 777, created t1 t2 — no permissions. umask 000, created a1 a2 — full permissions. Same for directories also.
- Follow-up: umask 122, what permission? 777-122=655.
- Must know: Yes · Asked: 2 · 📍 Recording 67:16 · 🎙️ Dec 21 Q/A 22:15 · 📷 Old Q/A pics IMG_8885

## 17. su — switch user
- One-line: su - username logs in as another user, asks password. Normally used to login as root.
- Interview Q: How do you switch to another user / root user?
- Speak answer: su - abc, enter password, logged in as abc user. su means switch user or super user. Root can login as any user without password.
- Example (class): su - abc after creating abc user.
- Must know: Yes · Asked: 2 · 📍 Recording 73:29 · 🎙️ Dec 21 Q/A 13:23, 14:16

## 18. sudo — super user does
- One-line: Run a command with root permission without logging in as root.
- Interview Q: What is sudo? Difference between su and sudo?
- Speak answer: sudo means super user does — running command with root permission. su switches/login as another user. Normal user cannot install software or add user; with sudo, if root has granted permission, he can. Example sudo apt install vim (Ubuntu), sudo yum install vim (Red Hat). Root user need not use sudo.
- Example (class): apt install vim gave permission denied; sudo apt install vim installed successfully. Manager-employee example — manager grants permission to one employee only.
- Follow-up: If user has no sudo permission, even sudo will not work.
- Must know: Yes · Asked: 0 · 📍 Recording 75:44

## 19. useradd + passwd
- One-line: Create user and set password — needs sudo/root permission.
- Interview Q: How do you add a new user?
- Speak answer: sudo useradd abc creates user. sudo passwd abc sets password. Normal user cannot add user, permission denied will come.
- Example (class): abc user created on Red Hat server, password set, su - abc login worked.
- Must know: Yes · Asked: 1 · 📍 Recording 80:26 / 88:08 · 🎙️ Dec 21 Q/A 13:46

## 20. Give sudo permission — /etc/sudoers.d/90-cloud-init-users
- One-line: Add user line in sudoers file to grant sudo/root permission.
- Interview Q: How do you give sudo permission to abc user?
- Speak answer: Login as root (sudo su -), go to /etc/sudoers.d, edit 90-cloud-init-users file, copy ec2-user line, paste next line, change name to abc, save. Now abc also has sudo permission and can install software/add users with sudo.
- Example (class): abc could not install wget even with sudo before; after adding line, sudo yum install wget worked, and abc could add xyz user with sudo.
- Follow-up: Can we give only limited permission? Yes — in /etc/sudoers, instead of ALL give only NETWORKING or SOFTWARE alias, then user can do only those things. ALL means run any command anywhere like root. Default user ec2-user/ubuntu already has sudo permission; we can remove it also from this file.
- Must know: Yes · Asked: 0 · 📍 Recording 93:26 / 98:54

---
Next: Upload handwritten notes pictures + Q/A questions. Buddy will add notes page numbers and mark Asked count / Only Q/A points.
