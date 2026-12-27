# 🎨 Shell Script Notes Extra — Revision Summary

📝 Teacher-notes extra — not in recording. Fast glance, 5 minutes. Full explanation is in Detailed Notes. Short practice points stay separate in Learning.

![Shell Script notes extra revision summary](shell-notes-extra-revision-summary.png)

## 🔑 Script Answers
- `chmod +x script.sh` then `./script.sh`; safer than chmod 777, bash needs no execute permission
- Smallest `small=$1`, `[ $i -lt $small ]`; 2nd smallest `sort -n | head -2 | tail -1`
- Reverse string `echo "$1" | rev` abcd → dcba; reverse file `tac filename`
- Reverse file script count lines, `head -$lines $1 | tail -1` loop rev-log

## 👥 Data + Cron + Menu
- Exact age `[ $age -eq $2 ]`; between `[ $age -gt $2 ] && [ $age -lt $3 ]`
- Last day cron 28-31 + tomorrow date 01 check, `\%` in crontab
- Weekday case mon touch, tue mv, wed cp backup, thu ls log-list, fri rm, *) holiday
- Case 1|5|7|9 odd, 2|4|6|8|10 even, 16 sixteen, mon/tue/wed day names

## 👻 Process + Monitor
- Zombie dead child Z state, parent not collected; kill/restart parent, not zombie
- Orphan running child PPID 1 adopted; kill child PID, kill -9 last, never PID 1
- Monitor `ps -ef | grep "$i"`, `[ $? -ne 0 ]` mail stopped
- Crontab `* * * * *` every minute complete path; `grep -v grep` self-match fix

## 🧩 Function + More
- Function define once `function factorial { ... }`, call `factorial $i` for loop
- Inside function $1 value given function, not script $1; fact=1 fresh each call
- `ssh -i key.pem user@server2 "ls -lrt"` remote command/script double quotes
- `set +x` stops debug, `bash -x script.sh` no edit; `"$@"` separate, `"$*"` one string
- String `== !=` only, `-z` empty `-n` non-empty; repeat menu `while true`, exit option exit 0
- Corrections: fg %1 job, check -L before -f, cron date+weekday OR, sort -n, 5) exit 0 block
