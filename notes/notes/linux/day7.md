# 🐧 Linux Day 7 — Detailed Notes 🌈

Topic: Linux · Class day: Day 7
Source: Day 7 class recording, from your Day 7 learning list. Examples are as sir showed in class.

**🌟 Today in one line:** Login without password safely, enable password login, auto-run on login, and install software.

- 🔵 **Blue topics** = passwordless connection between servers
- 🟢 **Green topics** = enable password connection
- 🟠 **Orange topics** = .bashrc, history, tee and netstat
- 🟣 **Purple topics** = wget download and yum/apt install

Read one topic at a time. Picture is inside the topic, only where it helps.
Your short Learning / practice points stay separate and unchanged — your ✓ Learnt / Practised marks will not be erased.

---

## 🔵 Topic 1 — Sudoers recap and passwordless concept 🔑

**🏠 Real life first:** Showing ID card every time at gate is slow. Passwordless is like gate already knows your face, so you walk in directly.

**💻 Technical meaning:**

- Sudoers recap: `sudo su -` to login as root, go to `/etc/sudoers.d`, edit only the `90-cloud-init-users` file and add the user line like ec2-user. Student doubt was file showing read-only; sir said login as root, then edit this file.
- Passwordless connection: login from server1 to server2 with just `ssh username@server2`, no password and no key given each time.
- On server1 run ssh-keygen, it generates a key. Copy that public key to server2's `~/.ssh/authorized_keys` file and save. Next time ssh logs in without password.
- Used for logging into multiple servers without password/key every time.

📍 Recording 02:27, 08:09

---

## 🔵 Topic 2 — ssh-keygen, hidden files and authorized_keys 👣

**🏠 Real life first:** Making one key copy and giving that copy to other house lock list. Lock recognises key, door opens.

**👣 Steps as sir showed:**

1. On server1: `ssh-keygen -t rsa`. Press Enter, Enter, Enter, don't type anything. Public key is saved in `~/.ssh/id_rsa.pub`. Class example: key generated on server1.
2. Hidden files: files starting with dot are hidden files. Normal `ls` cannot see them. `ls -a` lists all files including `.ssh` folder. Class example: `.test123` created — ls did not show it, ls -a showed it. `ls -i` shows inode of a file, mentioned in class.
3. `cat ~/.ssh/id_rsa.pub` on server1, copy the key.
4. On server2 go to `.ssh` folder, open `authorized_keys`, go to end of file, paste key in new line, save with `:wq!`.
5. Next login from server1 is passwordless. Class result: key copied from server1 to Ubuntu server2; ssh to ubuntu user logged in without password and without giving key.

![Passwordless SSH, server1 to server2](linux-day7-passwordless-diagram.png)

> ✅ **Class result:** `ssh username@server2` directly logged in. No password, no key given.

📍 Recording 10:05, 11:07, 13:01

---

## 🔵 Topic 3 — Passwordless rules: one direction, once only, user-specific ⚠️

**🏠 Real life first:** Sir gave Gmail inbox example. Your inbox is different from friend's inbox; each user workspace is separate.

**💻 Technical meaning:**

- **One direction only:** setup server1→server2 does not give server2→server1. For reverse, do same setup on server2.
- Same public key can be copied to many servers: server2, server3, server4 authorized_keys. Then server1 can login to all without password.
- **Run ssh-keygen only once:** running again asks overwrite yes/no. If overwritten, new key is generated, other server has old key, validation fails and passwordless login stops. Class example: sir overwrote key on purpose; login to Ubuntu stopped working.
- Before generating, check `.ssh` folder — if `id_rsa.pub` already exists, don't run again, just copy that key to any server. No id_rsa.pub in .ssh means passwordless connection not setup from this server to any server.
- **User-specific:** key generated as ec2-user is in `/home/ec2-user/.ssh` and copied to `/home/ubuntu/.ssh/authorized_keys`, so only ec2-user → ubuntu works. abc user has separate home path and separate key; abc must generate own key and copy it.
- To login to xyz user on server2, copy key to xyz home path `.ssh/authorized_keys` also. authorized_keys can hold hundreds of keys from different users; don't delete other keys.
- Once passwordless setup is done, `ssh`, `scp`, `rsync` — none will ask password or key.
- Many users on one server: hundreds of users can login to same server with own username/password. Each sees only own workspace — `/home/abc`, `/home/xyz`, `/home/ec2-user`. Logging in as one user does not mean complete server is yours.

> ⚠️ **Common mistake:** Running ssh-keygen again and overwriting the key. Old connections will break.

📍 Recording 16:42, 19:27, 24:46, 33:57, 37:23

---

## 🟢 Topic 4 — Enable password connection on EC2 🔓

**🏠 Real life first:** Key door is one way to enter. Password door is another way, if we enable it on that server.

**👣 Steps as sir showed:**

1. Login as root.
2. Go to `/etc/ssh/sshd_config.d`, open `50-cloud-init.conf`.
3. Change `PasswordAuthentication` from no to **yes**.
4. Set password for user: `passwd ec2-user` as root.
5. Restart sshd: `service sshd restart` or `systemctl restart sshd`. Both commands can be used.
6. Then login with username and password, no key needed.

**Class result and rules:**

- After enabling, PuTTY asked password for ec2-user and login worked without key. ssh from Ubuntu to Red Hat also asked password.
- After enabling password, key also can still be used. Both key or password, anything can be used.
- Enable password on **destination server only** — the server you want to login TO. No need on source server. If not enabled on Ubuntu server, login to Ubuntu needs key only.

> 💡 **Remember:** Password setting lives on destination server, not source server.

📍 Recording 41:09, 42:29, 61:58

---

## 🟠 Topic 5 — .bashrc auto-execute, umask permanent, history 🏠

**🏠 Real life first:** Morning routine list on wall. As soon as you wake up, routine starts automatically. .bashrc is like that for login.

**💻 Technical meaning:**

- `.bashrc` is a hidden file in home path, an auto-execute file. Whatever commands we put in it get executed automatically when we login to the server. Normally used to set environment variables and umask.
- Class example: `echo "hi good morning"`, `ls -lrt`, `pwd` put in .bashrc — on new login all ran automatically without typing.
- umask in session resets after logout. Class example: umask 777, file2 no permission; after re-login file3 again had default permission. Put `umask 777` in `.bashrc` anywhere in file; every login it runs automatically, so new files/directories get no permission. Same way any default permission can be set.
- `history` command shows commands typed. `.bash_history` file stores this history.
- Assignment sir gave: difference between `.bashrc`, `.bash_profile` and `.bash_history` to find and tell next day. From class: .bashrc auto-executes on login, .bash_history stores typed commands.

📍 Recording 69:29, 72:10, 73:32, 73:58

---

## 🟠 Topic 6 — netstat -l and tee 📡

**🏠 Real life first:** tee is like speaking and also writing in notebook at same time. You see it live, and it is saved also.

**💻 Technical meaning:**

- `netstat -l` shows listening ports. We use netstat to check available ports, busy ports, free ports on the system because we work with ports daily. Sir said explore netstat options, it is very important.
- `ls -lrt | tee log2` — output displays on screen and is written to log2 also, at same time. With `>` redirect, output only goes to file, not displayed. Class result: displayed and saved; `cat log2` showed same output.
- `tee -a` appends to file without overwriting, like `>>`. Without `-a`, tee overwrites like single `>`. Class example: `pwd | tee -a log2` and echo test line with tee -a appended and displayed.

> 💡 **Remember:** `>` overwrite, `>>` append. tee = screen + file, tee -a = screen + append.

📍 Recording 75:30, 78:02, 78:57

---

## 🟣 Topic 7 — wget download and yum/apt install 📦

**🏠 Real life first:** Downloading directly to the house where software will live, instead of downloading to laptop and carrying it there.

**💻 Technical meaning:**

- `wget URL` downloads file directly to Linux server from browser link. Copy the complete link address of the file, then wget on the server. No need to download to Windows and copy with WinSCP.
- Standard practice in companies is download directly on Linux machine where software should run. Class example: Jenkins repository file and Tomcat core tar file downloaded with wget using copied link address. Permission denied while downloading? Use sudo with wget.
- **yum** is package manager on Red Hat: `sudo yum install vim` installs vim. Normal user cannot install; need root/sudo permission because installation is for all users on system. Class example: as normal user it said command to be run with superuser privileges.
- `sudo yum remove vim` uninstalls vim. Class result: vim removed, then vim command not found. `sudo yum update vim` updates only vim; `yum update` alone updates all software.
- **apt** on Ubuntu instead of yum: `sudo apt install vim`, remove with apt remove, update with apt update. Using yum on Ubuntu was the mistake students did.
- Software installed by root is available for root and all users. That is why normal users are not given install permission; only root user has permission.
- Access application in browser: give public IP of server and port number, like IP:8080 for Tomcat. Same way facebook.com software runs on a machine and we access it in browser. Class example: students installed Tomcat and accessed it from browser.

![Download, install, open in browser](linux-day7-download-install.png)

> ✅ **Class result:** Tomcat installed on server, opened in browser with public IP + port.

📍 Recording 81:10, 89:26, 90:30, 91:54, 92:57, 94:13

---

## 🌟 Day 7 finish line

ssh-keygen once → copy public key to authorized_keys → passwordless ssh/scp/rsync → password login enabled on destination → .bashrc runs on login → wget downloads, yum/apt installs, IP:8080 opens in browser.
