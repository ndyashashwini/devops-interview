# Linux Notes Extra — Learning List

Topic: Linux · Class day: Notes extra
Source mark: 📝 Notes only · not in recording. These points are from teacher notes (Linux-commands.txt + Linux Interview Questions and Commands) and were NOT covered in Day 1–7 class lists. Examples are as in teacher notes.

## 1. rmdir and rm file
- One-line: rmdir removes empty directory; rm removes a file.
- Interview Q: How do you remove an empty directory? How do you delete a file?
- Speak answer: Use rmdir mydir for empty directory. Use rm file.txt for a file. For directory with contents, rm -rf mydir.
- Used for: Deleting files and empty directories.
- Example (notes): rmdir mydir, rm file.txt
- Follow-up: Difference between rmdir and rm -rf?
- Must know: Yes · Asked: 1 · 📍 Teacher notes · 🎙️ Dec 21 Q/A 30:08

## 2. file — check type of file
- One-line: file command tells what type a file is.
- Interview Q: How do you check the type of a file?
- Speak answer: Use file filename. It shows whether it is text, script, binary or directory, even if extension is missing.
- Used for: Identifying unknown files.
- Example (notes): file filename
- Follow-up: Why is extension not always reliable in Linux?
- Must know: No · Asked: 0 · 📍 Teacher notes

## 3. diff — compare two files
- One-line: diff shows line-by-line difference between two files.
- Interview Q: How do you compare two files?
- Speak answer: Use diff file1 file2. Lines that are different are displayed, so we can see what changed.
- Used for: Comparing config files or outputs.
- Example (notes): diff file1 file2
- Follow-up: No output from diff means what? Files are same.
- Must know: Yes · Asked: 0 · 📍 Teacher notes

## 4. chgrp — change group ownership
- One-line: chgrp changes only the group of a file/directory.
- Interview Q: How do you change group ownership?
- Speak answer: Use chgrp developers file.txt. chown changes owner, chgrp changes group, and chown user:group changes both together.
- Used for: Giving group access to files.
- Example (notes): chgrp developers file.txt
- Follow-up: How to change owner and group together? chown user:developers file.txt
- Must know: Yes · Asked: 1 · 📍 Teacher notes · 📷 Old Q/A pics IMG_8892

## 5. groupadd and usermod -aG
- One-line: groupadd creates a group; usermod -aG adds user to a group.
- Interview Q: How do you create a group and add a user to it?
- Speak answer: Create group with groupadd developers. Add user with usermod -aG developers username. -a means append, so user does not lose other groups.
- Used for: Managing team access on server.
- Example (notes): groupadd developers, usermod -aG developers username
- Follow-up: Why is -a important with -G?
- Must know: Yes · Asked: 0 · 📍 Teacher notes

## 6. SUID, SGID and sticky bit
- One-line: Special permissions for controlled privilege and shared directories.
- Interview Q: What are SUID, SGID and sticky bit?
- Speak answer: SUID runs a file with file owner's permission, SGID with group permission, and sticky bit on a shared directory stops users deleting other users' files.
- Used for: Special security cases beyond rwx.
- Example (notes): Special permissions used for controlled privilege inheritance and shared directories.
- Follow-up: Where is sticky bit commonly used? /tmp directory.
- Must know: No · Asked: 0 · 📍 Teacher notes

## 7. Daemon process
- One-line: Background process that provides a service without user interaction.
- Interview Q: What is a daemon process?
- Speak answer: Daemon is a background process that keeps running and provides a service, like sshd or httpd. User does not interact with it directly.
- Used for: Running services continuously.
- Example (notes): A background process that provides a service, usually without direct user interaction.
- Follow-up: Name some daemon processes.
- Must know: Yes · Asked: 0 · 📍 Teacher notes

## 8. top — monitor processes live
- One-line: top shows running processes live with CPU and memory usage.
- Interview Q: How do you monitor processes interactively? CPU is high, what do you check?
- Speak answer: Use top. It refreshes continuously and shows which process is using more CPU/memory. Press q to exit.
- Used for: Finding high CPU/memory process.
- Example (notes): top
- Follow-up: Difference between ps -ef and top?
- Must know: Yes · Asked: 2 · 📍 Teacher notes · 🎙️ Dec 21 Q/A 22:37 · 📷 Old Q/A pics IMG_8888

## 9. uptime
- One-line: uptime shows how long system is running and load average.
- Interview Q: How do you check uptime? When did system boot?
- Speak answer: uptime shows running time and load. uptime -s shows boot time.
- Used for: Checking server restart/boot.
- Variations: uptime -s — boot time.
- Example (notes): uptime, uptime -s
- Follow-up: What is load average?
- Must know: Yes · Asked: 0 · 📍 Teacher notes

## 10. lscpu and /etc/os-release
- One-line: lscpu shows CPU info; cat /etc/os-release shows Linux OS version.
- Interview Q: How do you check CPU information and Linux OS version?
- Speak answer: lscpu gives CPU details. cat /etc/os-release gives OS name and version. uname -r gives kernel version.
- Used for: Knowing server hardware and OS.
- Example (notes): lscpu, cat /etc/os-release
- Follow-up: OS version vs kernel version difference?
- Must know: Yes · Asked: 0 · 📍 Teacher notes

## 11. journalctl — service logs
- One-line: journalctl -u service shows logs of that service.
- Interview Q: How do you view service logs? Service not starting, what do you check?
- Speak answer: First systemctl status service, then journalctl -u service to see error logs. Also check config, permission, port and dependencies.
- Used for: Troubleshooting service failures.
- Example (notes): journalctl -u service
- Follow-up: Where are common Linux logs stored? /var/log
- Must know: Yes · Asked: 0 · 📍 Teacher notes

## 12. crontab — schedule jobs
- One-line: crontab schedules commands to run automatically at set times.
- Interview Q: What is crontab? How do you edit cron jobs?
- Speak answer: Crontab is a scheduler to run commands/jobs at specified times, like daily backup. crontab -e edits user's cron jobs.
- Used for: Automatic repeated tasks like backup, cleanup.
- Example (notes): crontab -e
- Follow-up: Give one real use of cron in DevOps.
- Must know: Yes · Asked: 1 · 📍 Teacher notes · 📷 Old Q/A pics IMG_8888

## 13. ip addr and ip route
- One-line: ip addr shows IP address; ip route shows routing information.
- Interview Q: How do you check IP address and routing?
- Speak answer: ip addr displays network interfaces and IP addresses. ip route shows route/gateway information.
- Used for: Network checking on server.
- Example (notes): ip addr, ip route
- Follow-up: Server unreachable — what will you check first?
- Must know: Yes · Asked: 0 · 📍 Teacher notes

## 14. nc — test TCP port
- One-line: nc -zv host port tests whether a TCP port is open/reachable.
- Interview Q: How do you test a TCP port?
- Speak answer: Use nc -zv hostname port. It tells connection succeeded or failed, without login.
- Used for: Checking port/firewall reachability.
- Example (notes): nc -zv <host> <port>
- Follow-up: Difference between ping and nc port test?
- Must know: No · Asked: 0 · 📍 Teacher notes

## 15. ss — modern netstat
- One-line: ss shows listening ports and connections; modern alternative to netstat.
- Interview Q: What is ss? How do you check listening ports with ss?
- Speak answer: ss is modern replacement of netstat. ss -tulnp shows listening TCP/UDP ports with process. Port already in use — find process with ss -ltnp.
- Used for: Checking ports and which process uses a port.
- Variations: ss -tulnp, ss -ltnp
- Example (notes): ss -tulnp
- Follow-up: What does t, u, l, n, p mean?
- Must know: Yes · Asked: 0 · 📍 Teacher notes

## 16. DNS, nslookup/dig and /etc/hosts
- One-line: DNS converts name like example.com to IP address.
- Interview Q: What is DNS? How do you test DNS resolution? What is /etc/hosts?
- Speak answer: DNS resolves hostname to IP. Test with nslookup example.com or dig example.com. /etc/hosts is local file mapping hostname to IP on that server.
- Used for: Name-to-IP resolution troubleshooting.
- Example (notes): nslookup example.com, dig example.com
- Follow-up: Which is checked first, /etc/hosts or DNS?
- Must know: Yes · Asked: 0 · 📍 Teacher notes

## 17. lsblk and blkid
- One-line: lsblk lists block devices/disks; blkid shows disk UUIDs.
- Interview Q: How do you list block devices and display disk UUIDs?
- Speak answer: lsblk shows disks and partitions in tree form. blkid displays UUID and filesystem type of block devices.
- Used for: Disk identification before mounting.
- Example (notes): lsblk, blkid
- Follow-up: Why is UUID used in fstab instead of device name?
- Must know: No · Asked: 1 · 📍 Teacher notes · 🎙️ Dec 21 Q/A 07:15

## 18. mount, findmnt and /etc/fstab
- One-line: mount/findmnt shows mounted filesystems; /etc/fstab defines mounts at boot.
- Interview Q: How do you check mounted filesystems? What is /etc/fstab?
- Speak answer: mount or findmnt lists mounted filesystems. df -Th shows filesystem types. /etc/fstab is config file defining filesystems to mount, including at boot.
- Used for: Disk mounting and boot-time mounts.
- Example (notes): mount, findmnt, df -Th
- Follow-up: What happens if fstab entry is wrong at boot?
- Must know: No · Asked: 0 · 📍 Teacher notes

## 19. Inodes full scenario
- One-line: Inodes full means new files cannot be created even if disk space is free.
- Interview Q: Inodes are full but disk space is available. What do you check?
- Speak answer: Check df -i for inode usage. Find directories with huge number of small files and clean them safely.
- Used for: Troubleshooting "no space" error when df -h shows free space.
- Example (notes): df -i
- Follow-up: What is an inode? (Day 5 point — revise together)
- Must know: Yes · Asked: 0 · 📍 Teacher notes

## 20. Redirect errors — 2> and 2>&1
- One-line: 2> redirects error output; > file 2>&1 sends output and errors together.
- Interview Q: How do you redirect errors? How do you redirect output and errors?
- Speak answer: command 2> error.log stores only errors. command > output.log 2>&1 stores normal output and errors in same file.
- Used for: Saving logs and debugging scripts.
- Example (notes): command 2> error.log, command > output.log 2>&1
- Follow-up: What are stdout and stderr?
- Must know: Yes · Asked: 0 · 📍 Teacher notes

## 21. which and env
- One-line: which shows command location; env shows environment variables.
- Interview Q: How do you search a command's location? How do you view environment variables?
- Speak answer: which command or command -v command shows where command is. env displays environment variables like PATH and HOME.
- Used for: Command-not-found troubleshooting.
- Example (notes): which command, env
- Follow-up: Command not found — what do you check? PATH, spelling, package installed.
- Must know: Yes · Asked: 0 · 📍 Teacher notes

## 22. tar — create and extract archive
- One-line: tar bundles files into one archive; -z adds gzip compression.
- Interview Q: How do you create and extract tar and tar.gz?
- Speak answer: tar -cvf archive.tar dir/ creates archive, tar -xvf extracts. tar -czvf archive.tar.gz dir/ creates compressed, tar -xzvf extracts it.
- Used for: Backup and moving many files together.
- Variations: -c create, -x extract, -v verbose, -f file, -z gzip.
- Example (notes): tar -czvf archive.tar.gz dir/
- Follow-up: Difference between tar and tar.gz?
- Must know: Yes · Asked: 0 · 📍 Teacher notes

## 23. zip and unzip
- One-line: zip -r creates zip archive of directory; unzip extracts it.
- Interview Q: How do you create and extract a zip archive?
- Speak answer: zip -r archive.zip dir/ compresses directory recursively. unzip archive.zip extracts it.
- Used for: Sharing/compressing files.
- Example (notes): zip -r archive.zip dir/, unzip archive.zip
- Follow-up: tar.gz vs zip — when to use which?
- Must know: Yes · Asked: 0 · 📍 Teacher notes

## 24. Logs — /var/log and dmesg
- One-line: Common Linux logs are in /var/log; dmesg shows kernel messages.
- Interview Q: Where are Linux logs stored? How do you inspect kernel messages?
- Speak answer: Most logs are under /var/log. dmesg displays kernel messages, useful for hardware/boot issues. Search errors with grep -i "error" /var/log/messages.
- Used for: Troubleshooting system and application issues.
- Example (notes): /var/log, dmesg
- Follow-up: How do you follow a log live? tail -f
- Must know: Yes · Asked: 0 · 📍 Teacher notes

## 25. Scenario — disk is full
- One-line: Check df -h, find big files/directories, clean safely.
- Interview Q: Disk is full. How do you troubleshoot?
- Speak answer: df -h to see which filesystem is full, du -sh to find large directories, find large files, check deleted-but-open files with lsof, then clean safely.
- Used for: Real server troubleshooting.
- Example (notes): df -h, du -sh, lsof
- Follow-up: Largest directories command? du -sh * | sort -h
- Must know: Yes · Asked: 0 · 📍 Teacher notes

## 26. Scenario — server unreachable
- One-line: Check IP, route, ping, DNS, firewall, port, security group, service.
- Interview Q: A server is unreachable. What do you check?
- Speak answer: Check IP and route, ping the server, check DNS, firewall and security groups, whether port is listening, and service status.
- Used for: Network troubleshooting step by step.
- Example (notes): ping, ip addr, ip route, ss -tulnp
- Follow-up: Ping works but application not opening — next check?
- Must know: Yes · Asked: 0 · 📍 Teacher notes

## 27. Scenario — CPU / memory high
- One-line: Use top/ps to find the process eating CPU or memory.
- Interview Q: CPU usage is high / memory usage is high. What do you do?
- Speak answer: For CPU, top and ps to identify process, check logs and workload. For memory, free -h, top, ps and swap usage to find memory-consuming processes.
- Used for: Performance troubleshooting.
- Example (notes): top, free -h, ps -ef
- Follow-up: When will you kill a process and when not?
- Must know: Yes · Asked: 0 · 📍 Teacher notes

## 28. Scenario — Tomcat active but browser 404
- One-line: Check URL/context path, WAR deployment, logs, port, proxy.
- Interview Q: Tomcat is active but browser returns 404. What do you check?
- Speak answer: Check URL and context path, whether WAR is deployed in webapps, Tomcat logs, listening port, and reverse proxy configuration.
- Used for: Application deployment troubleshooting.
- Example (notes): Check webapps, logs, port 8080 listening.
- Follow-up: 404 vs connection refused difference?
- Must know: Yes · Asked: 0 · 📍 Teacher notes

## 29. Scenario — file cannot be modified
- One-line: Check permissions, owner/group, ACL, read-only filesystem, disk/inode.
- Interview Q: A file cannot be modified. What do you check?
- Speak answer: ls -l for permissions and owner/group, ACLs, whether filesystem is read-only, and disk/inode availability.
- Used for: Permission troubleshooting.
- Example (notes): ls -l file.txt
- Follow-up: Permission is correct but still cannot write — why?
- Must know: Yes · Asked: 0 · 📍 Teacher notes

## 30. Scenario — service not starting
- One-line: Check systemctl status, journalctl logs, config, permission, port.
- Interview Q: A service is not starting. What do you check?
- Speak answer: systemctl status service for state, journalctl -u service for errors, then configuration files, permissions, ports already in use, and dependencies.
- Used for: Service troubleshooting.
- Example (notes): systemctl status service, journalctl -u service
- Follow-up: Port already in use — how to find process? ss -ltnp
- Must know: Yes · Asked: 0 · 📍 Teacher notes

---

## ✏️ Edit old item — variations from teacher notes (do not add as new points)

Add these variations inside the existing Day 1–7 items in the app:

- **mkdir (Day 1):** mkdir -p temp1/temp2/temp3 — create complete directory structure in one command.
- **ls (Day 1):** ls -la — list including hidden files; ls -a hidden files already in Day 7.
- **vi line numbers (Day 1):** :set nonu — remove line numbers.
- **chmod (Day 2):** chmod u+rwx filename (symbolic: u user, g group, o others); chmod +x script.sh — add execute permission, make script executable, run with ./script.sh or bash script.sh.
- **chown (Day 2):** chown -R user:developers /project — recursive ownership change.
- **df -h (Day 2):** df -h . — dot means present disk; df -i — inode usage; df -Th — filesystem types.
- **du -sh (Day 2):** du -sh * — all files/dirs size in present directory; du -sh * | sort -h — largest directories.
- **free (Day 2):** free -h — memory in human-readable form.
- **tail (Day 3):** tail -f /var/log/messages — follow log continuously in real time.
- **grep (Day 3):** grep -n — show line numbers; grep -r "error" /var/log — recursive search; egrep — multiple patterns alternative to grep -e.
- **sed (Day 3):** sed '/^$/d' file.txt — remove blank lines; sed '/^[[:space:]]*$/d' — remove blank/whitespace-only lines.
- **awk (Day 3):** awk '{print NR, $0}' — print line numbers; awk '{sum += $2} END {print sum}' — sum a column.
- **find (Day 4):** find . -type f | wc -l — count files; find . -type d | wc -l — count directories; find /tmp -type f -name "*.log" -delete — find and delete; find with -exec option to delete (sir's assignment); find / -type f -size +100M — larger than 100 MB.
- **kill (Day 5):** kill PID — normal terminate; kill all processes by name / by user (sir's assignment questions).
- **systemctl (Day 5):** systemctl status/start/stop/restart service; systemctl enable service — start at boot.
- **uname (Day 6):** uname -v — only version; uname -r — kernel version.
- **netstat (Day 6):** netstat -tuln — listening TCP/UDP ports; netstat -tulnp — with process (t=TCP, u=UDP, l=listening, n=numeric, p=process).
- **ssh (Day 6):** run command on remote server directly: ssh -i key.pem ec2-user@IP "ls".
- **scp (Day 6):** copy from server to present directory: scp -i key.pem ec2-user@IP:/home/ec2-user/temp1/file1 .
- **tee (Day 7):** echo "text" | sudo tee /etc/example.conf — write to file needing sudo.
