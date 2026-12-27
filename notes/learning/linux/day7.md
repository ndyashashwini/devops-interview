# Linux Day 7 — Learning List

Topic: Linux · Class day: Day 7
Source: Day 7 class recording, cross-checked with teacher class notes (Linux-commands.txt). Examples below are as sir showed in class. When you upload your Day 7 handwritten notes, Buddy will cross-check examples and add notes page numbers.

## 1. Edit sudoers file as root
- One-line: To give sudo permission, login as root and edit only the 90-cloud-init-users file in /etc/sudoers.d.
- Interview Q: Which file do you edit to give sudo permission?
- Speak answer: sudo su - to login as root, go to /etc/sudoers.d, edit 90-cloud-init-users file and add the user line like ec2-user. Edit only this file.
- Example (class): Student doubt — file showing read-only; sir said login as root, then edit this file.
- Must know: Yes · Asked: 0 · 📍 Recording 02:27

## 2. Passwordless connection between servers — concept
- One-line: Login from server1 to server2 with just ssh username@server2, no password and no key given each time.
- Interview Q: How do you setup passwordless connection between servers?
- Speak answer: On server1 run ssh-keygen, it generates a key. Copy that public key to server2's ~/.ssh/authorized_keys file and save. Next time ssh username@server2 logs in without password.
- Used for: Logging into multiple servers without password/key every time.
- Must know: Yes · Asked: 0 · 📍 Recording 08:09

## 3. ssh-keygen -t rsa
- One-line: Generate RSA key pair on server1; keep pressing Enter till key is generated.
- Interview Q: Which command generates the key for passwordless login?
- Speak answer: ssh-keygen -t rsa on server1. Press Enter, Enter, Enter, don't type anything. Public key is saved in ~/.ssh/id_rsa.pub.
- Example (class): Key generated on 76 server (server1).
- Must know: Yes · Asked: 1 · 📍 Recording 10:05 · 🎙️ Dec 21 Q/A 20:09

## 4. Hidden files and ls -a
- One-line: Files starting with dot are hidden files. ls -a lists all files including hidden files.
- Interview Q: How do you list hidden files?
- Speak answer: .files are hidden in Linux; normal ls cannot see them. ls -a lists all files including .ssh folder and .test123 type files.
- Variations: ls -i shows inode of a file (mentioned in class).
- Example (class): .test123 created — ls did not show it, ls -a showed it. .ssh folder seen with ls -a.
- Must know: Yes · Asked: 1 · 📍 Recording 11:07 · 🎙️ Dec 21 Q/A 19:23

## 5. id_rsa.pub and authorized_keys
- One-line: Copy public key from ~/.ssh/id_rsa.pub on server1 into ~/.ssh/authorized_keys on server2.
- Interview Q: Where do you copy the public key?
- Speak answer: cat ~/.ssh/id_rsa.pub on server1, copy the key. On server2 go to .ssh folder, open authorized_keys, go to end of file, paste key in new line, save with :wq!. Next login from server1 is passwordless.
- Example (class): Key copied from 76 server to Ubuntu 163 server; ssh ubuntu@163 logged in without password and without giving key.
- Must know: Yes · Asked: 0 · 📍 Recording 13:01

## 6. Passwordless is one-direction; same key for many servers
- One-line: Setup server1→server2 does not give server2→server1. Same public key can be copied to many servers.
- Interview Q: I setup passwordless server1 to server2. Can I login back also without password?
- Speak answer: No, it is one direction only. For server2 to server1, do same setup on server2. But one key generated on server1 can be copied to server2, server3, server4 authorized_keys, then server1 can login to all without password.
- Must know: Yes · Asked: 0 · 📍 Recording 16:42

## 7. Run ssh-keygen only once — overwriting breaks connection
- One-line: Running ssh-keygen again overwrites id_rsa.pub; old passwordless connections will be lost.
- Interview Q: What happens if you run ssh-keygen again?
- Speak answer: It asks overwrite yes/no. If overwritten, new key is generated, other server has old key, validation fails and passwordless login stops. So run ssh-keygen only once. Before generating, check .ssh folder — if id_rsa.pub already exists, don't run again, just copy that key to any server.
- Example (class): Sir overwrote key on purpose; login to Ubuntu stopped working.
- Follow-up: No id_rsa.pub in .ssh means what? Passwordless connection not setup from this server to any server.
- Must know: Yes · Asked: 0 · 📍 Recording 19:27

## 8. Passwordless is user-specific
- One-line: Key is in that user's home path; setup is from one user to one user only.
- Interview Q: ec2-user to ubuntu passwordless is setup. Can abc user also login without password?
- Speak answer: No. Key generated as ec2-user is in /home/ec2-user/.ssh and copied to /home/ubuntu/.ssh/authorized_keys, so only ec2-user → ubuntu works. abc user has separate home path and separate key; abc must generate own key and copy it. Similarly, to login to xyz user on server2, copy key to xyz home path .ssh/authorized_keys also. authorized_keys can hold hundreds of keys from different users, don't delete other keys.
- Example (class): Gmail inbox example — your inbox is different from friend's inbox; each user workspace is separate.
- Must know: Yes · Asked: 0 · 📍 Recording 24:46

## 9. scp / rsync also passwordless after setup
- One-line: Once passwordless setup is done, scp and rsync also won't ask key or password.
- Interview Q: After passwordless setup, will scp ask password?
- Speak answer: No. Once passwordless connection is setup, ssh, scp, rsync — none will ask password or key.
- Must know: Yes · Asked: 0 · 📍 Recording 33:57

## 10. Many users on one server — separate workspace
- One-line: Hundreds of users can login to same server; each sees only own workspace /home/username.
- Interview Q: Can multiple users use the same server?
- Speak answer: Yes, all project members can have access to same server with own username/password. Each user workspace is logically separated — /home/abc, /home/xyz, /home/ec2-user. Logging in as one user does not mean complete server is yours.
- Example (class): Gmail example — friends giving password does not give access to other friends' Gmail.
- Must know: No · Asked: 0 · 📍 Recording 37:23

## 11. Enable password connection on EC2
- One-line: Change PasswordAuthentication to yes in /etc/ssh/sshd_config.d/50-cloud-init.conf.
- Interview Q: How do you enable password login instead of key?
- Speak answer: Login as root, go to /etc/ssh/sshd_config.d, open 50-cloud-init.conf, change PasswordAuthentication no to yes. Set password for user with passwd ec2-user. Restart sshd service. Then login with username and password, no key needed.
- Used for: Logging in with password from PuTTY or ssh, without loading PEM/PPK key.
- Example (class): After enabling, PuTTY asked password for ec2-user and login worked without key. ssh from Ubuntu to Red Hat also asked password.
- Follow-up: After enabling password, can we still use key? Yes, both key or password, anything can be used.
- Must know: Yes · Asked: 0 · 📍 Recording 41:09

## 12. passwd and restart sshd
- One-line: passwd username sets password. Restart sshd to apply password-authentication change.
- Interview Q: After changing sshd config, what do you do?
- Speak answer: Set password first with passwd ec2-user as root, then restart sshd: service sshd restart or systemctl restart sshd. Both commands can be used.
- Variations: service sshd restart, systemctl restart sshd.
- Must know: Yes · Asked: 0 · 📍 Recording 42:29

## 13. Enable password on destination server only
- One-line: Enable password on the server you want to login TO; no need on source server.
- Interview Q: Where do you enable password connection — source or destination?
- Speak answer: On the destination server only. If password is enabled on that server, you can login with password from Windows PuTTY or from another Linux server using ssh. If not enabled on Ubuntu server, login to Ubuntu needs key only.
- Must know: Yes · Asked: 0 · 📍 Recording 61:58

## 14. .bashrc — auto-execute file
- One-line: .bashrc is an auto-execute file; commands in it run automatically as soon as you login.
- Interview Q: What is .bashrc?
- Speak answer: .bashrc is a hidden file in home path. Whatever commands we put in it get executed automatically when we login to the server. Normally used to set environment variables and umask.
- Example (class): echo "hi good morning", ls -lrt, pwd put in .bashrc — on new login all ran automatically without typing.
- Must know: Yes · Asked: 0 · 📍 Recording 69:29

## 15. umask permanent using .bashrc
- One-line: umask set in session resets after logout; put umask in .bashrc to apply every login.
- Interview Q: I set umask 777 but after re-login files again have permission. Why?
- Speak answer: umask run in a session works only for that session; logout/login resets to default permission. Put umask 777 in .bashrc anywhere in file; every login it runs automatically, so new files/directories get no permission. Same way any default permission can be set.
- Example (class): umask 777, file2 no permission; after re-login file3 again had default permission; then umask put in .bashrc.
- Must know: Yes · Asked: 0 · 📍 Recording 72:10

## 16. history and .bash_history
- One-line: history command shows commands typed; .bash_history stores command history.
- Interview Q: How do you see previously typed commands?
- Speak answer: Type history; it shows all commands typed. .bash_history file stores this history.
- Must know: Yes · Asked: 1 · 📍 Recording 73:32 · 🎙️ Dec 21 Q/A 09:00

## 17. .bashrc vs .bash_profile vs .bash_history (assignment)
- One-line: Sir asked to get the difference tomorrow — .bashrc auto-executes on login, .bash_history stores commands.
- Interview Q: Difference between .bashrc, .bash_profile and .bash_history?
- Speak answer: .bashrc is auto-execute file that runs on login. .bash_history stores typed commands. Difference with .bash_profile was given as homework to find and tell next day.
- Must know: No · Asked: 0 · 📍 Recording 73:58

## 18. netstat -l — listening/busy ports
- One-line: netstat -l shows listening ports; used to check busy/available ports on system.
- Interview Q: How do you check busy/listening ports?
- Speak answer: netstat -l lists listening ports. We use netstat to check available ports, busy ports, free ports on the system because we work with ports daily. Sir said explore netstat options, it is very important.
- Must know: Yes · Asked: 0 · 📍 Recording 75:30

## 19. tee — display on screen and write to file
- One-line: tee displays command output on screen and writes it to file at the same time.
- Interview Q: How do you display output on screen and also save it in a file?
- Speak answer: Pipe output to tee: ls -lrt | tee log2. Output displays on screen and is written to log2 also. With > redirect, output only goes to file, not displayed.
- Used for: Seeing output live and saving log together.
- Example (class): ls -lrt | tee log2 displayed and saved; cat log2 showed same output.
- Must know: Yes · Asked: 0 · 📍 Recording 78:02

## 20. tee -a — append
- One-line: tee -a appends to file without overwriting. Without -a, tee overwrites like >.
- Interview Q: How do you append output with tee?
- Speak answer: command | tee -a log2 appends, like >>. Without -a it overwrites the file, like single >. > overwrites, >> appends.
- Example (class): pwd | tee -a log2 and echo "this is to test tee" | tee -a log2 appended and displayed.
- Must know: Yes · Asked: 0 · 📍 Recording 78:57

## 21. wget — download file/software to Linux server
- One-line: wget URL downloads file directly to Linux server from browser link.
- Interview Q: How do you download Tomcat/Jenkins on Linux server?
- Speak answer: Copy the complete link address of the file, then wget URL on the server. It downloads directly to Linux. No need to download to Windows and copy with WinSCP. Standard practice in companies is download directly on Linux machine where software should run.
- Example (class): Jenkins repository file and Tomcat core tar file downloaded with wget using copied link address.
- Follow-up: Permission denied while downloading? Use sudo with wget.
- Must know: Yes · Asked: 0 · 📍 Recording 81:10

## 22. yum — package manager on Red Hat
- One-line: yum installs software on Red Hat. sudo yum install package-name.
- Interview Q: How do you install software on Red Hat?
- Speak answer: yum is package manager on Red Hat. sudo yum install vim installs vim. Normal user cannot install; need root/sudo permission because installation is for all users on system.
- Example (class): yum install vim; as normal user it said command to be run with superuser privileges.
- Must know: Yes · Asked: 0 · 📍 Recording 89:26

## 23. yum remove / yum update
- One-line: yum remove uninstalls software. yum update upgrades software.
- Interview Q: How do you uninstall or update software on Red Hat?
- Speak answer: sudo yum remove vim uninstalls vim. sudo yum update vim updates only vim; yum update alone updates all software.
- Example (class): vim removed, then vim command not found; yum update explained.
- Must know: Yes · Asked: 0 · 📍 Recording 90:30

## 24. apt / apt-get — package manager on Ubuntu
- One-line: On Ubuntu use apt instead of yum: sudo apt install, apt remove, apt update.
- Interview Q: Difference between yum and apt?
- Speak answer: Red Hat uses yum, Ubuntu uses apt. sudo apt install vim, remove with apt remove, update with apt update. Using yum on Ubuntu was the mistake students did.
- Must know: Yes · Asked: 0 · 📍 Recording 91:54

## 25. Software installed by root is for all users
- One-line: Installation changes system for all users, so only root/sudo can install; normal users have no permission.
- Interview Q: If root installs software, can all users use it?
- Speak answer: Yes, software installed on system is available for root and all users. That is why normal users are not given install permission; only root user has permission.
- Must know: No · Asked: 0 · 📍 Recording 92:57

## 26. Access application in browser — public IP + port
- One-line: Software running on Linux machine is accessed in browser with server public IP and port number.
- Interview Q: How do users access an application running on a Linux server?
- Speak answer: Give public IP of server and port number in browser, like IP:8080 for Tomcat. Same way facebook.com software runs on a machine and we access it in browser.
- Example (class): Students installed Tomcat and accessed it from browser.
- Must know: Yes · Asked: 0 · 📍 Recording 94:13

---
Next: Upload Day 7 handwritten notes pictures + Q/A questions. Buddy will add notes page numbers, correct examples to match your notes, and mark Asked count / Only Q/A points.
