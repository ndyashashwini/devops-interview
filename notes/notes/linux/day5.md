# 🐧 Linux Day 5 — Detailed Notes 🌈

Topic: Linux · Class day: Day 5
Source: Day 5 class recording, from your Day 5 learning list. Examples are as sir showed in class.

**🌟 Today in one line:** Links and inode, running processes, default permission, and users with sudo power.

- 🔵 **Blue topics** = doubts cleared and find by size
- 🟢 **Green topics** = soft link, hard link and inode
- 🟠 **Orange topics** = processes and stopping them
- 🟣 **Purple topics** = umask, su, sudo and new user

Read one topic at a time. Picture is inside the topic, only where it helps.
Your short Learning / practice points stay separate and unchanged — your ✓ Learnt / Practised marks will not be erased.

---

## 🔵 Topic 1 — Doubts cleared: append, pipe, old files, size ❓

**🏠 Real life first:** Adding new page at end of notebook without removing old pages — that is append.

**💻 Technical meaning:**

- `cat data >> log` — `>>` attaches output to end of log file without removing old content. We can keep appending again and again. Class example: cat data >> log, then cat log showed appended content.
- Pipe doubt: `date | echo` does not work because echo will not take pipe input and print it. After pipe we should use commands like cut, awk, grep which work on the output, example `ps -ef | grep processname`.
- Old files revision: `find . -type f -mtime +10 | xargs rm -rf` deletes files modified 10 days ago. Plus 10 = 10 days ago, minus 10 = within 10 days. Add `-maxdepth 1` for only present directory, `-maxdepth 2` for second level.
- `find . -type f -size +1M` — files size more than 1MB. `-size -1M` less than 1MB. Plus means greater than, minus means less than. Normally we use plus or minus. Sir gave assignment: files between 1MB and 2MB, and files modified last week only.

📍 Recording 02:48, 03:40, 05:36, 07:37

---

## 🟢 Topic 2 — Link: shortcut to a file 🔗

**🏠 Real life first:** Sir gave software shortcut example. Delete shortcut, software still opens. Delete actual software, shortcut will not work.

**💻 Technical meaning:**

- Link is shortcut to a file in another path. If file is in some other path, create link in our home path and access it.
- If actual file changes, link also shows change. In copy, changes will not reflect.
- Two types: **soft link** (symbolic link) and **hard link**.

**Soft link:**

- `ln -s dir6/dir2/file1 link1` — first actual file name/path, then link name. `-s` means soft link.
- In `ls -l`, `l` will show instead of `-` or `d`. `cat link1` shows actual file content.
- If actual file is deleted/renamed, soft link will not work — "No such file or directory".
- Permission of actual file also applies — if actual file permission 000, link cannot read even if link has full permission.

**Hard link:**

- `ln dir6/dir2/file_1 hard1` — same ln command without `-s`. First actual file, then link name.
- Changes in actual file reflect in hard link also. Class example: edited file_1, hard1 showed new content.

![Soft link vs hard link](linux-day5-soft-hard-link.png)

📍 Recording 10:36, 15:57, 19:54

---

## 🟢 Topic 3 — Inode and soft vs hard difference 💛

**🏠 Real life first:** For us, person name is identity. For system, roll number is identity. Inode is like roll number of file.

**💻 Technical meaning:**

- Inode is unique number/memory address of a file for the system. For us file1 is a name, for system it is a memory address with unique number called inode.
- Each file has its own inode. `ls -i` shows inode of files.
- Hard link and actual file have **same inode**. Soft link has **different inode**. Class example: hard1, hard2, hard3 and actual file — same inode. Soft link link2 — different inode.
- When no name is attached to inode, memory gets erased/free.

**Most important difference:**

- Soft link points to **file name**, so if actual file deleted or renamed, soft link will not work.
- Hard link points directly to **inode**, so even if actual file deleted, hard link works fine and shows same content.
- Industry use: soft link a lot, hard link very rare — because if owner deletes file, users' soft links should stop working, their work is dependent on that file.

> 💡 **Remember:** Soft = name shortcut, breaks on delete. Hard = inode, survives delete.

📍 Recording 22:29, 24:26, 34:19

---

## 🟠 Topic 4 — Processes: ps, PID and checking one process ⚙️

**🏠 Real life first:** Like task manager in Windows. It shows what all work is running now in the system.

**💻 Technical meaning:**

- `ps -ef` — list all current running processes, with username, PID (process ID), parent PID, start time and process name. Class example: ps -ef showed systemd and other system processes.
- `ps -ef | grep systemd` — check whether a particular process is running or not. Output of ps passes to grep, grep searches only that process. If PID is showing, process is running; after stopping, it will not come in list.
- **PID** is unique ID given when process starts, removed when process stops, like roll number in college. Two processes can have same name but different PIDs. PID stays till process completes.
- `ps -u ubuntu` — list processes started by a particular user only, not root/other users. Sir gave assignment: kill all processes started by a particular user / by name, using killall command option.

![Process see, stop, kill](linux-day5-process-stop.png)

📍 Recording 37:54, 38:57, 42:54, 49:31

---

## 🟠 Topic 5 — Graceful stop vs forceful kill 🛑

**🏠 Real life first:** Graceful stop is like shutdown command in laptop, proper way. Forceful is like pressing hard power button, may corrupt.

**💻 Technical meaning:**

- Graceful: `sudo service jenkins stop` stops service in proper order. Start/restart also same way: `sudo service servicename start`, `restart`. Replace jenkins with any service name.
- Assignment: systemctl command — `sudo systemctl stop name`.
- Forceful: first find PID using `ps -ef | grep name`, then `kill -9 PID`. `-9` is special signal to terminate. Process gets terminated before completing execution. Many PIDs can be given separated by spaces.
- Class example: sleep 100 process, `kill -9 1462` — sleep process stopped, not in list. After kill, process will not come back, like end task in Windows task manager.

> 💡 **Remember:** If not able to stop gracefully, then go for kill -9.

📍 Recording 39:27, 40:27, 41:28, 46:15

---

## 🟣 Topic 6 — umask: default permission for new files 🎭

**🏠 Real life first:** School uniform rule decides dress for every new student automatically. Umask decides permission for every new file automatically.

**💻 Technical meaning:**

- umask sets default permission on system for newly created files/directories. No file name needed.
- `umask 000` — whoever creates file gets full permission 777. `umask 777` — no permission 000.
- To get permission 755, subtract from 777: 777-755=022, run `umask 022`. Same way, umask 122 gives 777-122=655.
- Class example: umask 777, created t1 t2 — no permissions. umask 000, created a1 a2 — full permissions. Same for directories also.
- Later chmod can change individual file. Umask should run with root user.

📍 Recording 67:16

---

## 🟣 Topic 7 — su, sudo and adding new user 👤

**🏠 Real life first:** Sir gave manager-employee example. Manager grants permission to one employee only. That employee can do manager-level work, others cannot.

**💻 Technical meaning:**

- `su - abc` — switch user, logs in as abc, asks password. Normally used to login as root. Root can login as any user without password.
- `sudo` means super user does — run a command with root permission, without logging in as root.
- Normal user cannot install software or add user. With sudo, if root has granted permission, he can. Class example: `apt install vim` gave permission denied; `sudo apt install vim` installed successfully. Ubuntu: `sudo apt install vim`, Red Hat: `sudo yum install vim`. Root user need not use sudo. If user has no sudo permission, even sudo will not work.
- Add user: `sudo useradd abc` creates user, `sudo passwd abc` sets password. Normal user cannot add user, permission denied will come. Class example: abc user created on Red Hat server, password set, `su - abc` login worked.

**Give sudo permission:**

1. Login as root: `sudo su -`.
2. Go to `/etc/sudoers.d`, edit `90-cloud-init-users` file.
3. Copy ec2-user line, paste next line, change name to abc, save.
4. Now abc also has sudo permission. Class result: abc could not install wget even with sudo before; after adding line, `sudo yum install wget` worked, and abc could add xyz user with sudo.
5. Limited permission also possible: in `/etc/sudoers`, instead of ALL give only NETWORKING or SOFTWARE alias, then user can do only those things. ALL means run any command anywhere like root.
6. Default user ec2-user/ubuntu already has sudo permission; we can remove it also from this file.

> ⚠️ **Common mistake:** Thinking su and sudo are same. su = login as another user. sudo = one command with root permission.

📍 Recording 73:29, 75:44, 80:26, 88:08, 93:26, 98:54

---

## 🌟 Day 5 finish line

Link is shortcut, inode is file identity → ps shows processes, PID is process number → graceful stop first, kill -9 last → umask sets default permission → su switches user, sudo gives root power for one command.
