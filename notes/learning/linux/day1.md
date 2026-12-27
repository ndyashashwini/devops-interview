# Linux Day 1 — Learning List

Topic: Linux · Class day: Day 1
Source: Day 1 class recording only. Examples below are as sir showed in class. When you upload your Day 1 handwritten notes, Buddy will cross-check examples and add notes page numbers.

## 1. Server
- One-line: A server is a computer used for a particular service/purpose.
- Interview Q: What is a server?
- Speak answer: A server is just a computer. If we use it for development we call it a development server, for testing a testing server, and if database is installed on it, a database server.
- Used for: Running applications/services for users.
- Example (class): Google/Facebook/banking servers run 24x7; if server stops, application stops.
- Follow-up: Why should servers run 24x7?
- Must know: Yes · Asked: 0 · 📍 Recording 01:32

## 2. Cloud
- One-line: Cloud gives infrastructure like servers and services online; pay only for what you use.
- Interview Q: What is cloud? Why do companies move to cloud?
- Speak answer: Earlier every company maintained its own server room, power and people. In cloud, companies like AWS, Azure and GCP maintain infrastructure and give servers/services online. We create a server in minutes and pay only for usage.
- Used for: Getting infrastructure without maintaining hardware.
- Example (class): Milk example — we buy milk from store instead of maintaining a cow at home.
- Follow-up: Name some cloud providers. (AWS, Azure, GCP)
- Must know: Yes · Asked: 0 · 📍 Recording 04:17

## 3. Launch EC2 instance + key pair
- One-line: Create a Linux server in AWS EC2 and download the key pair to log in.
- Interview Q: How do you create a Linux server in AWS?
- Speak answer: Go to EC2, Launch instance, give server name, select OS like Ubuntu/Red Hat, create/select key pair, allow HTTP/HTTPS if needed, and launch. Server gets public IP and private IP.
- Used for: Creating practice/production Linux server online.
- Example (class): Ubuntu server created; state pending, then running.
- Follow-up: What is public IP vs private IP?
- Must know: Yes · Asked: 0 · 📍 Recording 14:05

## 4. PEM key vs PPK key
- One-line: PEM is the AWS key file; PPK is PuTTY private key used to log in from PuTTY.
- Interview Q: What is PEM and PPK? What if you lose PEM?
- Speak answer: Key pair is like a password for the server. If we lose the PEM file, we cannot log in to that server. For PuTTY we need PPK, so we convert PEM to PPK using PuTTYgen.
- Used for: Secure login authentication.
- Variations: Same key pair can be reused for many servers; different key pairs can also be created.
- Example (class): PEM downloaded, converted to PPK with PuTTYgen (Load → Save private key).
- Follow-up: Can one key pair be used for multiple servers? Yes.
- Must know: Yes · Asked: 0 · 📍 Recording 19:13 / 21:33

## 5. PuTTY login
- One-line: PuTTY connects from Windows to a Linux server using public IP + PPK key.
- Interview Q: How do you log in to a Linux server from Windows?
- Speak answer: Open PuTTY, paste server public IP, go to SSH → Auth → Credentials, browse PPK file, open, accept, and login with default user like ubuntu.
- Used for: Remote login to Linux server.
- Variations: Other ways — AWS console connect, MobaXterm, Git Bash/SSH. Company does not force only PuTTY.
- Example (class): Logged in as ubuntu user.
- Follow-up: What is the default user for Ubuntu? ubuntu.
- Must know: Yes · Asked: 0 · 📍 Recording 24:57

## 6. CLI — Command Line Interface
- One-line: Linux server is CLI; we do everything using commands, not mouse clicks.
- Interview Q: Why are Linux commands important for DevOps?
- Speak answer: Linux server has no GUI like Windows. To create, see or edit anything we must use commands, so commands should be on the tip of our tongue.
- Used for: Working on Linux server.
- Must know: Yes · Asked: 0 · 📍 Recording 25:37

## 7. touch
- One-line: Create an empty file.
- Interview Q: How do you create an empty file in Linux?
- Speak answer: Use touch with file name. Example touch file1 creates an empty file.
- Example (class): touch file1, touch file2
- Follow-up: How do you check file created? ls
- Must know: Yes · Asked: 1 · 📍 Recording 29:28 · 🎙️ Dec 21 Q/A 29:57

## 8. ls
- One-line: List files and directories.
- Interview Q: What does ls do?
- Speak answer: ls lists files and directories in the current directory.
- Example (class): After touch, ls showed file1 and file2.
- Must know: Yes · Asked: 0 · 📍 Recording 29:28

## 9. ls -l
- One-line: Long format list — permissions, owner, group, size, date/time, name.
- Interview Q: What is ls -l?
- Speak answer: ls -l shows files in long format with permissions, who created it, group, size, created date/time and file name.
- Must know: Yes · Asked: 2 · 📍 Recording 29:58 · 🎙️ Dec 21 Q/A 09:41 · 📷 Old Q/A pics IMG_8887

## 10. mkdir
- One-line: Create a directory (folder).
- Interview Q: How do you create a directory?
- Speak answer: Use mkdir with directory name, example mkdir dir1.
- Example (class): mkdir dir1; ls showed dir1 created.
- Follow-up: Difference between file and directory? Directory stores files/subdirectories; file stores information.
- Must know: Yes · Asked: 0 · 📍 Recording 30:27

## 11. pwd
- One-line: Print present working directory — which path you are in now.
- Interview Q: How do you know your current directory?
- Speak answer: pwd shows present working directory, example /home/ubuntu.
- Must know: Yes · Asked: 1 · 📍 Recording 31:22 · 🎙️ Dec 21 Q/A 29:50

## 12. cd
- One-line: Change directory — go inside a directory.
- Interview Q: How do you go inside a directory?
- Speak answer: cd dir1 takes us inside dir1. pwd confirms the new path.
- Example (class): cd dir1, then pwd showed inside dir1.
- Must know: Yes · Asked: 0 · 📍 Recording 31:47

## 13. cd ..
- One-line: Come out one directory level.
- Interview Q: How do you come out of a directory?
- Speak answer: cd .. comes out one level. cd ../.. comes out two levels directly.
- Variations: cd ../../.. = three levels out.
- Example (class): From dir1/dir2, cd ../.. came directly to /home/ubuntu.
- Must know: Yes · Asked: 0 · 📍 Recording 32:27 / 34:27

## 14. ls -lt and ls -lrt
- One-line: ls -lt = time order, recent file on top. ls -lrt = reverse time, recent file at bottom.
- Interview Q: How do you find the recently created file?
- Speak answer: Normally we use ls -lrt; recently created file shows at the bottom, easy to see when many files are there.
- Must know: Yes · Asked: 2 · 📍 Recording 35:29 · 🎙️ Dec 21 Q/A 20:48 · 📷 Old Q/A pics IMG_8887

## 15. Home path
- One-line: /home/username is that user's home/workspace.
- Interview Q: What is home directory?
- Speak answer: For ubuntu user, /home/ubuntu is home path. For abc user, /home/abc. Every user has separate workspace in the same server, like separate Gmail inbox.
- Example (class): Gmail inbox example.
- Must know: Yes · Asked: 0 · 📍 Recording 48:44

## 16. vi editor
- One-line: vi is a file editor to edit/write content in a file.
- Interview Q: How do you edit a file in Linux?
- Speak answer: vi filename opens file in editor. Press Esc then i for insert mode, type content, then Esc :wq! to save and quit.
- Example (class): vi file1 — "This is my first Linux class and we are learning Linux commands."
- Must know: Yes · Asked: 1 · 📍 Recording 54:27 · 📷 Old Q/A pics IMG_8887

## 17. Esc i / Esc :wq! / Esc :q!
- One-line: i = insert mode. :wq! = write/save and force quit. :q! = quit without saving.
- Interview Q: How do you save and exit vi? How do you exit without saving?
- Speak answer: Press Esc (press and leave, do not hold), then :wq! saves and quits. :q! quits without saving. ! means forceful.
- Follow-up: What does ! mean? Forcefully do it from your side.
- Must know: Yes · Asked: 0 · 📍 Recording 55:59 / 58:00

## 18. cat
- One-line: Display content of a file; cannot edit with cat.
- Interview Q: How do you see file content?
- Speak answer: cat filename displays the content. Editing is done with vi, only display with cat.
- Example (class): cat file1 showed typed content; cat file2 empty, no content.
- Must know: Yes · Asked: 0 · 📍 Recording 56:36

## 19. vi replace — :%s/old/new/g
- One-line: Replace a word everywhere in the file.
- Interview Q: How do you replace linux with windows in the whole file?
- Speak answer: In vi, Esc :%s/linux/windows/g — %s means substitute, g means globally, everywhere.
- Variations: :1s/linux/windows/g = only first line. :2,4s/linux/windows/g = lines 2,3,4. :$s/linux/windows/g = only last line ($ = last line).
- Follow-up: Replace only in lines 2 to 4? :2,4s/old/new/g
- Must know: Yes · Asked: 2 · 📍 Recording 61:09 · 📷 Old Q/A pics IMG_8885, IMG_8887

## 20. Go to line, delete line, line numbers in vi
- One-line: :3 go to line 3. dd delete whole line. :set nu show line numbers.
- Interview Q: Error is in 27th line, how do you go there in vi?
- Speak answer: Esc :27 Enter takes cursor to line 27. dd deletes the whole line. :set nu sets line numbers, :set nonu removes them.
- Variations: Copy-paste in Linux terminal: select text = copied, move cursor, right-click = paste.
- Must know: Yes · Asked: 0 · 📍 Recording 65:57 / 66:48 / 67:57

---
Next: Upload Day 1 handwritten notes pictures + sir's PDF + Q/A questions. Buddy will add notes page numbers, correct examples to match your notes, and mark Asked count / Only Q/A points.
