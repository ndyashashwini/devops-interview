# Linux Q/A Questions — Trainer Asked

Topic: Linux · Class day: Q/A questions
Source: Dec 21 Q/A recording. Only new questions not already in Day 1-7 / Extra notes points are here; repeated questions are in asked-count-updates.md for +1 Asked today.

## 1. tail -f — monitor errors continuously
- One-line: Watch a log file live, new lines come as they are written.
- Interview Q: Application is giving errors continuously, what command to monitor errors live?
- Speak answer: I will use tail -f on the log file. It shows last lines and keeps following, so new error lines come live on screen. Ctrl+C to stop.
- Used for: Live log/error monitoring.
- Variations: tail -100f app.log shows last 100 lines then follows.
- Example (Q/A): Sir asked at start of Dec 21 Q/A — monitor errors coming continuously.
- Follow-up: How to stop tail -f? Ctrl+C.
- Must know: Yes · Asked: 1 · 📍 Dec 21 Q/A recording 00:17

## 2. curl — check website working
- One-line: curl checks whether a website/URL is responding from terminal.
- Interview Q: How to check whether google.com / a website is working fine?
- Speak answer: I will use curl with the URL, example curl https://www.google.com. If response/HTML comes, website is up. curl -I gives only headers and status code like 200.
- Used for: Checking HTTP website/API response.
- Variations: curl -I URL for status only.
- Example (Q/A): Sir gave google.com example in Dec 21 Q/A.
- Follow-up: Difference between ping and curl? Ping checks server reachable, curl checks website/HTTP response.
- Must know: Yes · Asked: 1 · 📍 Dec 21 Q/A recording 06:15

## 3. killall -u — kill all processes of a user
- One-line: Kill all processes started by one user in one command.
- Interview Q: How to kill all processes started by a user, example nirajan?
- Speak answer: I will use sudo killall -u nirajan. It kills all processes of that user. First I can list with ps -u nirajan, then kill.
- Used for: Stopping all processes of a user.
- Variations: pkill -u nirajan also does same.
- Example (Q/A): Sir gave user nirajan example in Dec 21 Q/A.
- Follow-up: How to list processes of a user? ps -u username.
- Must know: Yes · Asked: 1 · 📍 Dec 21 Q/A recording 11:17

## 4. Linux vs Unix
- One-line: Linux is open-source Unix-like OS; Unix is older, mostly proprietary OS family.
- Interview Q: What is difference between Linux and Unix?
- Speak answer: Unix is the older operating system family, many versions are proprietary and paid. Linux is open source, free, Unix-like, and runs on many hardware. Commands are similar because Linux follows Unix design.
- Used for: Theory interview question.
- Variations: Examples: Ubuntu, RHEL are Linux; AIX, HP-UX, Solaris are Unix.
- Example (Q/A): Example from old notes pic: Linux vs Unix listed as Q/A topic.
- Follow-up: Which Linux flavour have you used? Ubuntu / Amazon Linux.
- Must know: Yes · Asked: 1 · 📷 Old Q/A pics IMG_8883

## 5. Find running services — systemctl
- One-line: systemctl lists services and their running status.
- Interview Q: How to find running services in Linux?
- Speak answer: I will use systemctl list-units --type=service --state=running. For one service, systemctl status nginx shows active or inactive. ps -ef shows running processes.
- Used for: Checking application/service is up.
- Variations: service nginx status on old systems.
- Example (Q/A): Example from old notes pic: How to find running services.
- Follow-up: How to restart a service? sudo systemctl restart nginx.
- Must know: Yes · Asked: 1 · 📷 Old Q/A pics IMG_8883

## 6. htop — interactive process monitor
- One-line: htop shows CPU, memory and processes live in colour, easier than top.
- Interview Q: What is htop command?
- Speak answer: htop is interactive process viewer. It shows CPU and memory usage and running processes live, and we can sort or kill process from screen. top is basic version, htop is user-friendly.
- Used for: Finding which process consumes more CPU/memory.
- Variations: top if htop not installed.
- Example (Q/A): Example from old notes pic: htop Command listed.
- Follow-up: Which process consuming more CPU? Check htop/top sorted by CPU.
- Must know: Yes · Asked: 1 · 📷 Old Q/A pics IMG_8892

## 7. Private key read-only permission — why
- One-line: PEM private key must be 400, only owner read, SSH rejects open keys for security.
- Interview Q: Why private key file needs only read permission? Why not public key for login?
- Speak answer: Private key is secret identity, so permission 400 means only owner can read. If others can read, SSH gives bad permissions error and refuses. Public key stays on server in authorized_keys; we login proving we have matching private key.
- Used for: EC2 SSH login security.
- Variations: chmod 400 key.pem; PuTTY uses .ppk private key.
- Example (Q/A): Example from old notes pic: we are not allowed to use public key? Why only read permission?
- Follow-up: What error if key permission 777? Permissions too open / bad permissions.
- Must know: Yes · Asked: 1 · 📷 Old Q/A pics IMG_8886
