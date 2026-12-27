# 🐧 Linux Day 1 — Detailed Notes 🌈

Topic: Linux · Class day: Day 1
Source: Day 1 class recording, from your Day 1 learning list. Examples are as sir showed in class.

**🌟 Today in one line:** Take a server from cloud, login safely with a key, and start working with commands.

- 🔵 **Blue topics** = server, cloud and login
- 🟢 **Green topics** = files, folders and moving inside server
- 🟣 **Purple topics** = editing a file with vi

Read one topic at a time. Picture is inside the topic, only where it helps.
Your short Learning / practice points stay separate and unchanged — your ✓ Learnt / Practised marks will not be erased.

---

## 🔵 Topic 1 — Server and Cloud ☁️

**🏠 Real life first:** Sir gave milk example. We buy milk from store. We do not maintain a cow at home for milk. Same way, we take server from cloud company. We do not maintain server room at office.

**💻 Technical meaning:**

- **Server** is just a computer, used for one particular service or purpose.
- Used for development → development server. Used for testing → testing server. Database installed → database server.
- Google, Facebook, banking servers run **24x7**. If server stops, application stops. So server should not stop.
- Earlier every company maintained its own server room, power and people to maintain it.
- **Cloud** companies like AWS, Azure and GCP maintain all that infrastructure. They give servers and services online.
- We create a server in minutes. We **pay only for what we use**.

> 💡 **Remember:** Server = computer for a service. Cloud = that computer, given online by AWS / Azure / GCP.

📍 Recording 01:32, 04:17

---

## 🔵 Topic 2 — Launch EC2 server and key pair 🔑

**🏠 Real life first:** Key pair is like house key. Without key, door will not open. Server door also needs its key.

**👣 Steps as sir showed:**

1. Go to **EC2** in AWS.
2. Click **Launch instance**.
3. Give server name.
4. Select OS, like Ubuntu or Red Hat.
5. Create or select **key pair**. Download the key file.
6. Allow HTTP / HTTPS if needed.
7. Launch. First state is **pending**, then **running**.
8. Server gets a **public IP** and a **private IP**.

**PEM key and PPK key:**

- **PEM** is the key file AWS gives when we create key pair.
- **PuTTY** needs **PPK** key to login from Windows.
- So convert PEM to PPK using **PuTTYgen**: Load PEM file → Save private key.
- Same key pair can be reused for many servers. Different key pairs can also be created.

> ⚠️ **Common mistake:** Losing the PEM file. If PEM is lost, we cannot login to that server. Keep it safe.

> ✅ **Class result:** Ubuntu server created, PEM downloaded, converted to PPK.

📍 Recording 14:05, 19:13, 21:33

---

## 🔵 Topic 3 — PuTTY login and CLI 🖥️

**🏠 Real life first:** Server is in cloud, far away. PuTTY is like a window from your Windows laptop into that server.

**👣 PuTTY login steps:**

1. Open PuTTY.
2. Paste server **public IP**.
3. Go to **SSH → Auth → Credentials**.
4. Browse and select **PPK** file.
5. Open, accept, and login with default user. For Ubuntu, user is **ubuntu**.

Other ways also: AWS console connect, MobaXterm, Git Bash / SSH. Company does not force only PuTTY.

**CLI — Command Line Interface:**

- Linux server has no GUI like Windows. No mouse-click work.
- Create, see, edit — everything using **commands**.
- That is why sir said commands should be on the **tip of our tongue**.

![From cloud to your Linux server](linux-day1-cloud-to-login.png)

📍 Recording 24:57, 25:37

---

## 🟢 Topic 4 — Files, folders and moving inside 📁

**🏠 Real life first:** Folder is like a box. File is like a paper inside the box. Directory stores files and sub-directories. File stores information.

**Daily commands from class:**

- `touch file1` — create an **empty file**. Sir created `file1`, `file2`.
- `ls` — **list** files and directories in current directory. After touch, `ls` showed file1 and file2.
- `ls -l` — **long format** list: permissions, owner, group, size, date/time, file name.
- `mkdir dir1` — create a **directory** (folder).
- `pwd` — **present working directory**. It shows which path you are in now, example `/home/ubuntu`.
- `cd dir1` — **change directory**, go inside dir1. `pwd` confirms new path.
- `cd ..` — come out **one level**. `cd ../..` comes out two levels directly. `cd ../../..` three levels.
  - Class example: from `dir1/dir2`, `cd ../..` came directly to `/home/ubuntu`.
- `ls -lt` — time order, recent file on **top**.
- `ls -lrt` — reverse time, recent file at **bottom**. Normally we use this, because recent file at bottom is easy to see when many files are there.

**Home path:**

- `/home/ubuntu` is ubuntu user's home. `/home/abc` is abc user's home.
- Every user has separate workspace in same server, like separate Gmail inbox.

![Home, folders and files](linux-day1-home-folders-files.png)

> 💡 **Remember:** Confused where you are? First `pwd`. Want to see what is here? `ls`.

📍 Recording 29:28 – 35:29, 48:44

---

## 🟣 Topic 5 — vi editor and cat ✍️

**🏠 Real life first:** `vi` is like opening a notebook and writing. `cat` is like only reading the page. Reading cannot change the page.

**👣 Edit a file, as sir showed:**

1. `vi file1` — opens file1 in editor.
2. Press **Esc**, then **i** — insert mode. Now type content.
   - Class content: *"This is my first Linux class and we are learning Linux commands."*
3. Press **Esc**, then `:wq!` — **write** (save) + **quit** + force. File saved, editor closed.
4. Press **Esc**, then `:q!` — quit **without saving**.
5. `!` means forcefully do it from your side.
6. Esc: press and leave. Do not hold.

**See file content:**

- `cat file1` — displays content. Cannot edit with cat.
- Class result: `cat file1` showed typed content. `cat file2` empty, no content.

![vi editor — edit, save, come out](linux-day1-vi-editor.png)

**Replace a word in vi:**

- `Esc :%s/linux/windows/g` — replace **linux** with **windows** everywhere in file.
  - `%s` means substitute. `g` means globally, everywhere.
- `:1s/linux/windows/g` — only first line.
- `:2,4s/linux/windows/g` — only lines 2, 3, 4.
- `:$s/linux/windows/g` — only last line. `$` means last line.

**Line help in vi:**

- `Esc :27` then Enter — cursor goes to line 27. Useful when error is in 27th line.
- `dd` — delete whole line.
- `:set nu` — show line numbers. `:set nonu` — remove line numbers.
- Copy-paste in Linux terminal: select text = copied. Move cursor, right-click = paste.

> ⚠️ **Common mistake:** Typing without pressing `i` first, or forgetting Esc before `:wq!`.

📍 Recording 54:27 – 67:57

---

## 🌟 Day 1 finish line

Cloud gives server → EC2 launch → PEM key → PPK for PuTTY → login as ubuntu → commands for files and folders → vi to edit, cat to see.

Ask anytime, we will change anything you want. 💛
