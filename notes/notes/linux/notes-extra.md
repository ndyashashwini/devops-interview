# 📝 Linux Notes Extra — Detailed Notes 🌈

Topic: Linux · Class day: Notes extra
Source: 📝 Teacher-notes extra only — from teacher notes (Linux-commands.txt + Linux Interview Questions and Commands). These points were NOT covered in Day 1–7 class lists and are **not class-taught**. Examples are as in teacher notes.

**🌟 Today in one line:** Extra commands and real problem-checking steps from teacher notes, for interview confidence.

- 🔵 **Blue topics** = files, groups and special permissions
- 🟢 **Green topics** = processes, system check and scheduling
- 🟠 **Orange topics** = network, disk and errors
- 🟣 **Purple topics** = archive, logs and problem scenarios

Read one topic at a time. Picture is inside the topic, only where it helps.
Your short Learning / practice points stay separate and unchanged — your ✓ Learnt / Practised marks will not be erased.

> 📝 **Remember:** Everything in this unit is teacher-notes extra, not class-taught.

---

## 🔵 Topic 1 — Remove, file type and compare files 🗑️

**🏠 Real life first:** Empty box can be removed easily. Box with things inside needs full removal. Comparing two papers shows which lines changed.

**💻 Technical meaning (teacher notes):**

- `rmdir mydir` removes **empty** directory. `rm file.txt` removes a file. For directory with contents, `rm -rf mydir`.
- `file filename` tells what type a file is — text, script, binary or directory, even if extension is missing. Extension is not always reliable in Linux.
- `diff file1 file2` shows line-by-line difference between two files, so we can see what changed. No output from diff means files are same. Used for comparing config files or outputs.

📍 Teacher notes

---

## 🔵 Topic 2 — Group ownership and special permissions 👥

**🏠 Real life first:** Team folder belongs to team group. Special lock rules stop one person deleting another person's things from shared room.

**💻 Technical meaning (teacher notes):**

- `chgrp developers file.txt` changes only the **group** of a file/directory. chown changes owner, chgrp changes group, `chown user:group` changes both together. Example: `chown user:developers file.txt`.
- `groupadd developers` creates a group. `usermod -aG developers username` adds user to a group. `-a` means append, so user does not lose other groups.
- **SUID** runs a file with file owner's permission. **SGID** with group permission. **Sticky bit** on a shared directory stops users deleting other users' files. Sticky bit is commonly used on `/tmp` directory.

📍 Teacher notes

---

## 🟢 Topic 3 — Daemon, top, uptime and system info ⚙️

**🏠 Real life first:** Watchman works in background all time, you don't talk to him directly, but service keeps running.

**💻 Technical meaning (teacher notes):**

- **Daemon** is a background process that keeps running and provides a service, like sshd or httpd. User does not interact with it directly.
- `top` shows running processes live with CPU and memory usage. It refreshes continuously and shows which process is using more CPU/memory. Press `q` to exit. Used when CPU is high.
- `uptime` shows how long system is running and load average. `uptime -s` shows boot time.
- `lscpu` gives CPU details. `cat /etc/os-release` gives OS name and version. `uname -r` gives kernel version.

📍 Teacher notes

---

## 🟢 Topic 4 — Service logs and crontab scheduling 🕐

**🏠 Real life first:** Alarm clock does work automatically at set time, like daily backup. Service log is like diary of what went wrong.

**💻 Technical meaning (teacher notes):**

- `journalctl -u service` shows logs of that service. Service not starting? First `systemctl status service`, then journalctl to see error logs. Also check config, permission, port and dependencies.
- Common Linux logs are stored in `/var/log`.
- `crontab` schedules commands to run automatically at set times, like daily backup or cleanup. `crontab -e` edits user's cron jobs.

📍 Teacher notes

---

## 🟠 Topic 5 — Network check: IP, route, port, DNS 🌐

**🏠 Real life first:** Name in phone contacts converts to phone number. DNS converts website name to IP address number.

**💻 Technical meaning (teacher notes):**

- `ip addr` displays network interfaces and IP addresses. `ip route` shows route/gateway information.
- `nc -zv <host> <port>` tests whether a TCP port is open/reachable. It tells connection succeeded or failed, without login.
- `ss` is modern replacement of netstat. `ss -tulnp` shows listening TCP/UDP ports with process. Port already in use — find process with `ss -ltnp`.
- **DNS** resolves hostname to IP, like example.com to IP address. Test with `nslookup example.com` or `dig example.com`.
- `/etc/hosts` is local file mapping hostname to IP on that server.

📍 Teacher notes

---

## 🟠 Topic 6 — Disk devices, mount and inodes full 💾

**🏠 Real life first:** Cupboard has space, but name tags are finished, so new things cannot be kept. Inodes full is like that.

**💻 Technical meaning (teacher notes):**

- `lsblk` shows disks and partitions in tree form. `blkid` displays UUID and filesystem type of block devices. Used for disk identification before mounting.
- `mount` or `findmnt` lists mounted filesystems. `df -Th` shows filesystem types. `/etc/fstab` is config file defining filesystems to mount, including at boot.
- **Inodes full** means new files cannot be created even if disk space is free. Check `df -i` for inode usage. Find directories with huge number of small files and clean them safely.

📍 Teacher notes

---

## 🟠 Topic 7 — Redirect errors, which and env 🧭

**🏠 Real life first:** Normal speaking in one notebook, error speaking in separate notebook, so checking is easy.

**💻 Technical meaning (teacher notes):**

- `command 2> error.log` stores only errors. `command > output.log 2>&1` stores normal output and errors in same file.
- `which command` or `command -v command` shows where command is located.
- `env` displays environment variables like PATH and HOME.
- Command not found — check PATH, spelling, and whether package is installed.

📍 Teacher notes

---

## 🟣 Topic 8 — tar and zip archive 📦

**🏠 Real life first:** Packing many clothes into one suitcase for travel. Archive packs many files into one file.

**💻 Technical meaning (teacher notes):**

- `tar -cvf archive.tar dir/` creates archive, `tar -xvf` extracts. `-c` create, `-x` extract, `-v` verbose, `-f` file.
- `tar -czvf archive.tar.gz dir/` creates compressed archive, `-z` adds gzip compression. `tar -xzvf` extracts it.
- `zip -r archive.zip dir/` compresses directory recursively. `unzip archive.zip` extracts it.

![Teacher notes extra: tar and zip](linux-notes-extra-archive.png)

📍 Teacher notes

---

## 🟣 Topic 9 — Logs: /var/log and dmesg 📜

**🏠 Real life first:** Server diary. When problem comes, first read diary to see what happened.

**💻 Technical meaning (teacher notes):**

- Most logs are under `/var/log`.
- `dmesg` displays kernel messages, useful for hardware/boot issues.
- Search errors with `grep -i "error" /var/log/messages`.
- Follow a log live with `tail -f`.

📍 Teacher notes

---

## 🟣 Topic 10 — Problem scenarios: check step by step 🩺

**🏠 Real life first:** Doctor checks one by one — temperature, pulse, report — not everything at once. Server problem checking is also step by step.

**💻 Technical meaning (teacher notes):**

- **Disk is full:** `df -h` to see which filesystem is full, `du -sh` to find large directories, find large files, check deleted-but-open files with `lsof`, then clean safely. Largest directories: `du -sh * | sort -h`.
- **Server unreachable:** check IP and route, ping the server, check DNS, firewall and security groups, whether port is listening, and service status. Examples: ping, `ip addr`, `ip route`, `ss -tulnp`.
- **CPU / memory high:** for CPU, `top` and ps to identify process, check logs and workload. For memory, `free -h`, top, ps and swap usage to find memory-consuming processes.
- **Tomcat active but browser 404:** check URL and context path, whether WAR is deployed in webapps, Tomcat logs, listening port 8080, and reverse proxy configuration.
- **File cannot be modified:** `ls -l` for permissions and owner/group, ACLs, whether filesystem is read-only, and disk/inode availability.
- **Service not starting:** `systemctl status service` for state, `journalctl -u service` for errors, then configuration files, permissions, ports already in use, and dependencies. Port already in use — find process with `ss -ltnp`.

![Teacher notes extra: problem checking](linux-notes-extra-troubleshoot.png)

> 💡 **Remember:** These scenarios are teacher-notes extra, not class-taught. Check in order, one step at a time.

📍 Teacher notes

---

## ✏️ Topic 11 — Variations from teacher notes for Day 1–7 items 📝

**🏠 Real life first:** Same command, one extra option, like same key with one extra cut. These belong inside old Day 1–7 items, not as new points.

**💻 Variations (teacher notes):**

- **mkdir (Day 1):** `mkdir -p temp1/temp2/temp3` — create complete directory structure in one command.
- **ls (Day 1):** `ls -la` — list including hidden files.
- **vi line numbers (Day 1):** `:set nonu` — remove line numbers.
- **chmod (Day 2):** `chmod u+rwx filename` symbolic (u user, g group, o others); `chmod +x script.sh` add execute permission, run with `./script.sh` or `bash script.sh`.
- **chown (Day 2):** `chown -R user:developers /project` — recursive ownership change.
- **df (Day 2):** `df -h .` present disk; `df -i` inode usage; `df -Th` filesystem types.
- **du (Day 2):** `du -sh *` all sizes; `du -sh * | sort -h` largest directories.
- **free (Day 2):** `free -h` memory in human-readable form.
- **tail (Day 3):** `tail -f /var/log/messages` — follow log continuously in real time.
- **grep (Day 3):** `grep -n` line numbers; `grep -r "error" /var/log` recursive search; `egrep` multiple patterns alternative to grep -e.
- **sed (Day 3):** `sed '/^$/d' file.txt` remove blank lines; whitespace-only lines removal also in teacher notes.
- **awk (Day 3):** `awk '{print NR, $0}'` print line numbers; sum a column with awk END block, as in teacher notes.
- **find (Day 4):** count files/directories with find piped to `wc -l`; find and delete with `-delete`; find with `-exec` option to delete (sir's assignment); `find / -type f -size +100M` larger than 100 MB.
- **kill (Day 5):** `kill PID` normal terminate; kill all processes by name / by user (sir's assignment questions).
- **systemctl (Day 5):** status/start/stop/restart service; `systemctl enable service` start at boot.
- **uname (Day 6):** `uname -v` only version; `uname -r` kernel version.
- **netstat (Day 6):** `netstat -tuln` listening TCP/UDP ports; `netstat -tulnp` with process (t=TCP, u=UDP, l=listening, n=numeric, p=process).
- **ssh (Day 6):** run command on remote server directly with ssh and key, as in teacher notes.
- **scp (Day 6):** copy from server to present directory with scp and key, ending with dot.
- **tee (Day 7):** write to file needing sudo using echo piped to sudo tee, as in teacher notes.

📍 Teacher notes

---

## 🌟 Notes Extra finish line

Extra file/group commands → system and network check → archive and logs → problem scenarios step by step. All teacher-notes extra, not class-taught.
