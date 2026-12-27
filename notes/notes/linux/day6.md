# 🐧 Linux Day 6 — Detailed Notes 🌈

Topic: Linux · Class day: Day 6
Source: Day 6 class recording, from your Day 6 learning list. Examples are as sir showed in class.

**🌟 Today in one line:** Read big files, know your system, login and copy between servers, and open the right port.

- 🔵 **Blue topics** = user recap, reading files, system info
- 🟢 **Green topics** = ssh, WinSCP, scp and rsync
- 🟠 **Orange topics** = ping, telnet, ports and security group

Read one topic at a time. Picture is inside the topic, only where it helps.
Your short Learning / practice points stay separate and unchanged — your ✓ Learnt / Practised marks will not be erased.

---

## 🔵 Topic 1 — User recap: adduser, su vs sudo, sudoers 👤

**🏠 Real life first:** Same house, different rooms for different people. Permission decides who can enter which room.

**💻 Technical meaning:**

- On Ubuntu, add a user with `adduser username`, not useradd — that was the error students got in practice. Sir confirmed it is adduser on Ubuntu.
- `su - username` logs in as that user and asks password. `sudo` runs one command with root permission.
- If root has given sudo permission, `sudo su - root` logs in as root without password. Class example: `su - abc` asked password; `sudo su - abc` logged in directly because the user had sudo permission — command ran with root permission.
- Give sudo permission: log in as root, go to `/etc/sudoers.d`, edit the `90-cloud-init-users` file and add a line for the new user like the existing ec2-user line. Class example: abc user given same permission line as ec2-user.

📍 Recording 01:49, 04:27, 07:06

---

## 🔵 Topic 2 — more and less: read big file page-wise 📖

**🏠 Real life first:** Big book reading page by page, not all pages falling at once.

**💻 Technical meaning:**

- `cat` shows only the last page that fits the screen; first pages go fast and we cannot see them.
- `more log` shows first page of big log file, press Enter to go down page by page. In more we can only scroll **down**, cannot scroll up.
- `less log` displays content page-wise. Up/down arrows scroll both ways. Press `q` to quit. Normally we use less.

> 💡 **Remember:** more = down only. less = up and down, q to come out.

📍 Recording 10:01, 11:00

---

## 🔵 Topic 3 — date, sort+uniq, uname, who 📅

**🏠 Real life first:** Checking today's date, removing duplicate names from a list, asking "who am I and where am I?".

**💻 Technical meaning:**

- `date` prints today's date and time. Server may show UTC, we can convert to IST. `date +%m` month, `+%y` year, `+%d` date. Format can be changed like dd-mm-yy.
- `sort data | uniq` prints unique values. uniq alone removes duplicates only if they are **consecutive** entries. So first sort, duplicates come together, then pipe to uniq. If data is already sorted, uniq alone is fine. Class example: a, b, c, d, e repeated non-consecutively — uniq alone did not remove all; sort | uniq printed each value once.
- `sort filename` ascending order. `sort -r filename` descending, reverse order. Class example: sort -r printed f first instead of last. uniq works with both sorted data.
- `uname` prints Linux version. `uname -a` shows all details about the Linux system. `uname -v` version, as in teacher notes.
- `who` lists how many users are presently logged in. Class example: who showed only one user logged in. `whoami` shows my username. `hostname` shows server name.

> ⚠️ **Common mistake:** Saying only `uniq filename` for unique values. Always say sort + uniq combination.

📍 Recording 11:49, 14:04, 16:57, 17:52, 18:25

---

## 🟢 Topic 4 — ssh: login from one server to another 🖥️

**🏠 Real life first:** From Windows we use PuTTY window. Server to server, we walk directly using ssh door.

**💻 Technical meaning:**

- `ssh username@server2` — login to remote server, asks password. ssh uses **port 22**.
- With key: `ssh -i key.pem username@server2` — no password asked. That server's PEM key should be present on server1.
- Class example: logged in from Red Hat server to Ubuntu server with ssh -i key.pem and ubuntu user at private IP; `exit` came back to first server.
- WinSCP copies files Windows → Linux and Linux → Windows by drag and drop. Install WinSCP, give server public IP, username, and PPK key in Advanced → SSH → Authentication. Left side is Windows, right side is Linux. Class example: PEM key dragged from desktop to home path; `ls` showed the PEM key.
- `chmod 400 key.pem` — only read permission, that too only to owner, before using PEM key for ssh. Class example: after copying PEM via WinSCP, chmod 400 was done.
- Private IP vs public IP: same network/project servers — use **private IP**. Different network/outside — use **public IP**. From our laptop (outside network) we use public IP. Class example: Red Hat to Ubuntu in same network used private IP.

![Server to server ssh, scp, rsync](linux-day6-ssh-scp-rsync.png)

📍 Recording 20:39, 23:41, 29:48, 33:41

---

## 🟢 Topic 5 — scp and rsync: copy between servers 🚚

**🏠 Real life first:** cp is copying inside same house. scp is sending parcel to another house safely.

**💻 Technical meaning:**

- `scp file1 username@server2:/path/` copies file1 to that path on server2; asks password. scp = secure copy, uses port 22.
- With key: `scp -i key.pem file1 username@server2:/home/ubuntu/` — no password asked. Class example: data1 file copied from Red Hat to Ubuntu home path; `ls` on Ubuntu showed data1.
- `scp -r` copies whole directory and files inside it. Class example: dir10 with t1, t2, t3 files copied to Ubuntu server.
- If you delete the file on server1 after copying, nothing happens on server2; copy stays.
- **rsync vs scp:** sir gave 20-minute big directory copy stopping at 10 minutes example. scp re-issued starts copying from beginning and overwrites, taking full time again. rsync compares and copies only changes, so it continues from where it stopped.
- rsync syncs two directories — whatever changes in source directory, same comes to destination. But rsync is slower than scp, so for quick copy we use scp; for syncing directories we use rsync.
- Stop a running scp copy: Ctrl+C. Resume only with rsync, re-issue rsync command.

> 💡 **Remember:** Quick copy = scp. Sync and resume = rsync.

📍 Recording 35:33, 41:20, 46:08

---

## 🟠 Topic 6 — ping and telnet: up or down, clear security 📡

**🏠 Real life first:** Sir gave office gate ID-card example for telnet. Manager also must show ID card at gate to enter; after lunch, show again.

**💻 Technical meaning:**

- `ping` IP-address or server name checks whether a server is up and running or shut down. If it keeps pinging/replying, server is up. If not pinging, server may be down or not there. Class example: ping to google and facebook sites kept replying; a random IP did not ping.
- `telnet` is used to break firewall (clear security) before accessing project resources; uses **port 23**.
- In high-security projects, even if we have username/password for servers, we cannot login without clearing security. There is a separate telnet server; from laptop we telnet to its IP, give username/password, authentication success, then we can access project resources.
- Once we come out of company network, we must telnet again. It is not same as VPN — connect VPN, then also telnet.

📍 Recording 62:44, 66:56

---

## 🟠 Topic 7 — Ports, IP range, netstat and security group 🚪

**🏠 Real life first:** Sir gave phone charging port / SIM port example. Port is like a door to enter/use a service on server.

**💻 Technical meaning:**

- **22** ssh login, **23** telnet, **80** HTTP, **443** HTTPS, **8080** application.
- 22 is default for ssh login — without 22 we cannot go inside the server at all, like a house with no doors.
- To access an installed application from browser, open its port like 8080/443/80 and give server-IP:8080 in browser. Ports can be opened anytime after creating server; if no application to access, those ports are not needed.
- IP address: each number must be between **0 and 255**. If any number is more than 255, that cannot be an IP address of any machine.
- `netstat` lists ports on the system — available/free ports, busy/used ports, which application runs on which port. Sir gave it as assignment to get netstat options.
- Open ports in AWS: server Security → Security Groups → Inbound rules → Edit inbound rules → Add rule. All traffic means all ports open. Class example: sir showed inbound rules with HTTP/HTTPS already open, adding all-traffic rule.
- Tomcat installed but not opening in browser? Check port 8080 is opened. Also check process running: `ps -ef | grep tomcat`. If process shows, it is running. `systemctl status` can also show status.
- Homework sir gave: install Tomcat on Red Hat/Ubuntu (yum on Red Hat), open HTTP/HTTPS/8080 ports, then in browser give server public IP:8080. Tomcat page should open.

![Ports are doors of server](linux-day6-ports-doors.png)

> ✅ **Class result:** Port door understood — login door 22, application door 8080, open door in security group.

📍 Recording 76:46, 83:18, 85:20, 87:43, 89:45, 90:57

---

## 🌟 Day 6 finish line

less reads big file → sort | uniq removes duplicates → ssh logins, scp copies, rsync syncs → ping checks up/down → ports are doors, open 8080 in security group, access IP:8080 in browser.
