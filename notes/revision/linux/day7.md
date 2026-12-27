# 🎨 Linux Day 7 — Revision Summary

Fast glance, 5 minutes. Full explanation is in Detailed Notes. Short practice points stay separate in Learning.

![Linux Day 7 revision summary](linux-day7-revision-summary.png)

## 🔑 Passwordless Login
- `ssh-keygen -t rsa` once on server1
- Copy `id_rsa.pub` to `authorized_keys` on server2
- One direction, user-specific · scp/rsync also free

## 🔓 Password Login
- `PasswordAuthentication yes` in sshd config
- `passwd` user · restart sshd service
- Enable on destination server only

## 🏠 Auto + History
- `.bashrc` runs commands on every login
- umask in .bashrc = permanent default
- `history` / `.bash_history` · `ls -a` hidden files

## 📦 Tee + Install
- `tee` screen + file · `tee -a` append
- `wget` download · yum Red Hat, apt Ubuntu
- `netstat -l` listening ports · IP:8080 browser
