# Linux Day 6 — Learning List

Topic: Linux · Class day: Day 6
Source: Day 6 class recording, cross-checked with teacher class notes (Linux-commands.txt). Examples below are as sir showed in class. When you upload your Day 6 handwritten notes, Buddy will cross-check examples and add notes page numbers.

## 1. adduser on Ubuntu
- One-line: On Ubuntu, add a user with adduser, not useradd — that was the error students got.
- Interview Q: How do you add a user on Ubuntu?
- Speak answer: On Ubuntu we use adduser username. Using useradd there gave an error in our practice.
- Used for: Creating a new user account.
- Example (class): Students reported the error; sir confirmed it is adduser on Ubuntu.
- Must know: No · Asked: 0 · 📍 Recording 01:49

## 2. su vs sudo
- One-line: su = switch/login as another user (asks that user's password). sudo = run a command with root permission.
- Interview Q: What is the difference between su and sudo?
- Speak answer: su - username logs in as that user and asks password. sudo runs one command with root permission. If root has given sudo permission, sudo su - root logs in as root without password.
- Used for: su — switch user. sudo — root-permission commands.
- Variations: su - root, su - abc (asks password), sudo su - abc (no password if you have sudo permission).
- Example (class): su - abc asked password; sudo su - abc logged in directly because the user had sudo permission.
- Follow-up: Why did sudo su not ask password? Because the command ran with root permission.
- Must know: Yes · Asked: 0 · 📍 Recording 04:27

## 3. Giving sudo permission — /etc/sudoers.d
- One-line: Add the user in the sudoers file under /etc/sudoers.d (90-cloud-init-users) to give sudo permission.
- Interview Q: How do you give sudo permission to a user?
- Speak answer: Log in as root, go to /etc/sudoers.d, edit the 90-cloud-init-users file and add a line for the new user like the existing ec2-user line. Then that user also gets sudo permission.
- Used for: Allowing a normal user to run root commands with sudo.
- Example (class): abc user given same permission line as ec2-user.
- Must know: Yes · Asked: 0 · 📍 Recording 07:06

## 4. more
- One-line: Display file content page-wise; only scroll down with Enter, cannot scroll up.
- Interview Q: A file has 100 pages. How do you see it page-wise?
- Speak answer: cat shows only the last page that fits the screen, first pages go fast and we cannot see them. more filename shows first page, press Enter to go down page by page. In more we can only scroll down.
- Used for: Reading a big file page by page.
- Example (class): more log showed first page of the big log file.
- Follow-up: Difference between more and less? less can scroll up and down.
- Must know: Yes · Asked: 1 · 📍 Recording 10:01 · 🎙️ Dec 21 Q/A 21:58

## 5. less
- One-line: Display file page-wise; scroll up and down with arrow keys; press q to come out.
- Interview Q: How do you read a big file and scroll up and down?
- Speak answer: less filename displays content page-wise. Up/down arrows scroll both ways. Press q to quit. Normally we use less.
- Used for: Reading big files/log files comfortably.
- Example (class): less log, scrolled up and down, q to exit.
- Must know: Yes · Asked: 1 · 📍 Recording 11:00 · 🎙️ Dec 21 Q/A 14:58

## 6. date
- One-line: Print system date and time; +%m month, +%y year, +%d date.
- Interview Q: How do you print only month or year?
- Speak answer: date prints today's date and time (server may show UTC, we can convert to IST). date +%m prints month, +%y year, +%d date. Format can be changed like dd-mm-yy.
- Used for: Checking server date/time and formatting date.
- Variations: date +%m, date +%y, date +%d.
- Must know: No · Asked: 0 · 📍 Recording 11:49

## 7. sort + uniq — print unique values
- One-line: uniq removes only consecutive duplicates, so always sort first, then uniq.
- Interview Q: How do you print unique values from a file?
- Speak answer: uniq alone removes duplicates only if they are consecutive entries. So first sort the file, duplicates come together, then pipe to uniq. Command: sort data | uniq. If data is already sorted, uniq alone is fine.
- Used for: Removing duplicate lines / printing unique values.
- Example (class): Data file with a, b, c, d, e repeated non-consecutively — uniq alone did not remove all; sort | uniq printed each value once.
- Follow-up: If interviewer asks only uniq, saying uniq filename means we don't know — always say sort + uniq combination.
- Must know: Yes · Asked: 1 · 📍 Recording 14:04 · 🎙️ Dec 21 Q/A 15:17

## 8. sort and sort -r
- One-line: sort = ascending order. sort -r = reverse/descending order.
- Interview Q: How do you sort in descending order?
- Speak answer: sort filename sorts ascending. sort -r filename sorts descending, reverse order. uniq works with both ascending and descending sorted data.
- Used for: Sorting data.
- Example (class): sort -r printed f first instead of last.
- Must know: Yes · Asked: 2 · 📍 Recording 16:57 · 🎙️ Dec 21 Q/A 21:10, 26:35

## 9. uname
- One-line: Print Linux version/system information. uname -a = all details.
- Interview Q: How do you check Linux version?
- Speak answer: uname prints Linux version. uname -a shows all details about the Linux system, which version we are working on.
- Variations: uname -v (version, as in teacher notes), uname -a (all info).
- Must know: Yes · Asked: 0 · 📍 Recording 17:52

## 10. who / whoami / hostname
- One-line: who = users logged in now. whoami = I logged in as who. hostname = server name/IP.
- Interview Q: How do you check who all are logged into the system?
- Speak answer: who lists how many users are presently logged in. whoami shows my username. hostname shows the server name.
- Example (class): who showed only one user logged in.
- Must know: Yes · Asked: 1 · 📍 Recording 18:25 · 📷 Old Q/A pics IMG_8892

## 11. ssh — login from one server to another
- One-line: ssh is used to login to a remote server; uses port 22.
- Interview Q: How do you login from one Linux server to another Linux server?
- Speak answer: From Windows we use PuTTY, but server-to-server we use ssh username@server2; it asks password. If no password, use key: ssh -i key.pem username@server2. That server's PEM key should be present on server1.
- Used for: Remote login between Linux servers.
- Variations: ssh username@server (password), ssh -i key.pem username@server (key, no password asked).
- Example (class): Logged in from Red Hat server to Ubuntu server with ssh -i key.pem ubuntu@private-IP; exit came back to first server.
- Follow-up: Which port does ssh use? 22.
- Must know: Yes · Asked: 1 · 📍 Recording 20:39 · 📷 Old Q/A pics IMG_8886

## 12. WinSCP — copy between Windows and Linux
- One-line: WinSCP copies files Windows → Linux and Linux → Windows by drag and drop.
- Interview Q: How do you copy a PEM key from Windows to a Linux server?
- Speak answer: Install WinSCP, give server public IP, username, and PPK key in Advanced → SSH → Authentication. Left side is Windows, right side is Linux. Drag and drop the PEM file to copy it.
- Used for: Copying files between local Windows and Linux server.
- Example (class): PEM key dragged from desktop to /home/ec2-user; ls showed the PEM key.
- Must know: Yes · Asked: 1 · 📍 Recording 23:41 · 🎙️ Dec 21 Q/A 16:30

## 13. chmod 400 on PEM key
- One-line: Give only read permission to owner on PEM key before using it for ssh.
- Interview Q: What permission should a PEM key have?
- Speak answer: chmod 400 key.pem gives only read permission, that too only to owner. Then use it with ssh -i.
- Example (class): After copying PEM via WinSCP, chmod 400 was done.
- Must know: Yes · Asked: 0 · 📍 Recording 29:48

## 14. Private IP vs public IP for ssh
- One-line: Same network/project servers — use private IP. Different network/outside — use public IP.
- Interview Q: For server-to-server login, private IP or public IP?
- Speak answer: If both servers are in the same network, use private IP. If different network, use public IP. From our laptop (outside network) we use public IP.
- Example (class): Red Hat to Ubuntu in same network used private IP.
- Must know: Yes · Asked: 0 · 📍 Recording 33:41

## 15. scp — copy file between servers
- One-line: scp = secure copy between servers. cp copies within a server, scp copies between servers; uses port 22.
- Interview Q: How do you copy a file from server1 to server2?
- Speak answer: scp file1 username@server2:/path/ copies file1 to that path on server2; it asks password. With key: scp -i key.pem file1 username@server2:/home/ubuntu/ — no password asked.
- Used for: Copying files server to server.
- Example (class): data1 file copied from Red Hat to Ubuntu home path; ls on Ubuntu showed data1.
- Follow-up: If you delete the file on server1 after copying? Nothing happens on server2; copy stays.
- Must know: Yes · Asked: 2 · 📍 Recording 35:33 · 🎙️ Dec 21 Q/A 17:16 · 📷 Old Q/A pics IMG_8886

## 16. scp -r — copy directory between servers
- One-line: Use -r option to copy a whole directory with scp.
- Interview Q: How do you copy a directory to another server?
- Speak answer: scp -r with -i key and directory name copies the directory and files inside it to the other server path.
- Example (class): dir10 with t1, t2, t3 files copied to Ubuntu server.
- Must know: Yes · Asked: 0 · 📍 Recording 41:20

## 17. rsync vs scp
- One-line: rsync compares and copies only changes; if copy stops midway, re-running resumes from where it stopped. scp starts from beginning.
- Interview Q: Difference between scp and rsync?
- Speak answer: If a big copy stops after 10 minutes due to network issue, scp re-issued starts copying from beginning and overwrites, taking full time again. rsync compares and copies, so it continues from where it stopped. rsync syncs two directories — whatever changes in source directory, same comes to destination. But rsync is slower than scp, so for quick copy we use scp; for syncing directories we use rsync.
- Used for: Syncing directories between servers (also within server).
- Example (class): 20-minute big directory copy stopping at 10 minutes example.
- Follow-up: How to stop a running scp copy? Ctrl+C. Resume? Only with rsync, re-issue rsync command.
- Must know: Yes · Asked: 2 · 📍 Recording 46:08 · 🎙️ Dec 21 Q/A 18:33, 26:03

## 18. ping
- One-line: Check whether a server is up and running or shut down.
- Interview Q: How do you check if a server is up?
- Speak answer: ping IP-address or server name. If it keeps pinging/replying, server is up and running. If not pinging, server may be down or not there.
- Example (class): ping www.google.com and ping facebook.com kept replying; a random IP did not ping.
- Must know: Yes · Asked: 2 · 📍 Recording 62:44 · 🎙️ Dec 21 Q/A 05:36, 25:26

## 19. telnet — break firewall / clear security
- One-line: telnet is used to break firewall (clear security) before accessing project resources; uses port 23.
- Interview Q: Why do we use telnet?
- Speak answer: In high-security projects, even if we have username/password for servers, we cannot login without clearing security. There is a separate telnet server; from laptop we telnet to its IP, give username/password, authentication success, then we can access project resources. Once we come out of company network, we must telnet again.
- Used for: Firewall/security authentication in some projects.
- Example (class): Office gate ID-card example — manager also must show ID card at gate to enter; after lunch, show again.
- Follow-up: Which port does telnet use? 23. Is it same as VPN? No — connect VPN, then also telnet.
- Must know: Yes · Asked: 1 · 📍 Recording 66:56 · 🎙️ Dec 21 Q/A 18:13

## 20. Ports — 22, 23, 80, 443, 8080
- One-line: Port is like a door to enter/use a service on server. 22 ssh login, 23 telnet, 80 HTTP, 443 HTTPS, 8080 application.
- Interview Q: What is a port? Why is port 22 important?
- Speak answer: Server has ports for different purposes. 22 is default for ssh login — without 22 we cannot go inside the server at all, like a house with no doors. To access an installed application from browser, open its port like 8080/443/80 and give server-IP:8080 in browser. Ports can be opened anytime after creating server; if no application to access, those ports are not needed.
- Example (class): Phone charging port / SIM port example; facebook.com runs on a Linux server on some port, so we access it in browser.
- Must know: Yes · Asked: 0 · 📍 Recording 76:46

## 21. IP address range 0–255
- One-line: Each number in an IP address must be between 0 and 255.
- Interview Q: Can 258 be part of an IP address?
- Speak answer: No. Each part of IP varies from 0 to 255. If any number is more than 255, that cannot be an IP address of any machine.
- Example (class): Sir showed numbers above 255 and asked can this be IP — no.
- Must know: No · Asked: 0 · 📍 Recording 83:18

## 22. netstat — check ports on system
- One-line: netstat lists ports on the system — available/free ports, busy/used ports, which application runs on which port.
- Interview Q: How do you check available/free ports on the system?
- Speak answer: Use netstat command. It lists all ports; with its options we check busy ports, free ports, and which application is running on which port. Sir gave it as assignment to get netstat options.
- Must know: Yes · Asked: 0 · 📍 Recording 87:43

## 23. Security group inbound rules — open ports in AWS
- One-line: In AWS, open ports from Security Groups → Inbound rules → Edit inbound rules.
- Interview Q: Tomcat installed but not opening in browser. What will you check?
- Speak answer: Check port 8080 is opened. Go to server Security → Security Groups → Inbound rules → Edit inbound rules → Add rule. All traffic means all ports open. Then access public-IP:8080 in browser.
- Example (class): Sir showed inbound rules with HTTP/HTTPS already open, adding all-traffic rule.
- Must know: Yes · Asked: 0 · 📍 Recording 89:45

## 24. ps -ef | grep — check process running
- One-line: Check whether a process/application like Tomcat is running.
- Interview Q: How do you check Tomcat is running on the server?
- Speak answer: ps -ef | grep tomcat. If process shows, it is running. Any process running or not, we check with ps command. systemctl status can also show status.
- Example (class): Checking Tomcat after installation.
- Must know: Yes · Asked: 0 · 📍 Recording 90:57

## 25. Tomcat install and access from browser (homework)
- One-line: Install Tomcat on Linux server and access it from browser using public IP + port.
- Interview Q: How do you access an application installed on a Linux server?
- Speak answer: Download and install Tomcat on the server (yum on Red Hat), open HTTP/HTTPS/8080 ports, then in browser give server public IP:8080. Tomcat page should open.
- Example (class): Sir gave homework to install Tomcat on Red Hat/Ubuntu and access from browser.
- Must know: No · Asked: 0 · 📍 Recording 85:20

---
Next: Upload Day 6 handwritten notes pictures + Q/A questions. Buddy will add notes page numbers, correct examples to match your notes, and mark Asked count / Only Q/A points.
