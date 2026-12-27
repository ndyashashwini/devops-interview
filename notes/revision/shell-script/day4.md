# 🎨 Shell Script Day 4 — Revision Summary

Fast glance, 5 minutes. Full explanation is in Detailed Notes. Short practice points stay separate in Learning.

![Shell Script Day 4 revision summary](shell-day4-revision-summary.png)

## 🌍 Variables Again
- Local only inside script; `$1` default variable, cannot rename
- `export VAR=1234` global anywhere, `env` lists it with PATH, SHELL
- Session only, logout gone; `.bashrc` sets on every login
- Overwrite variable → latest value taken

## 📄 Odd/Even + Employee
- `` rem=`expr $num % 2` `` 1 odd `>> odd_log`, 0 even `>> even_log`, increment num
- Display cat logs, rm temp logs; verify `cat -n big2.sh > log3`
- `sed '1d' $1 > temp` removes header NAME EMPID AGE
- `` age=`echo "$line" | awk -F " " '{print $3}'` ``, `[ $age -gt $2 ]` print name `$1`
- Assignment age between 30 and 50 with AND, no solution in class

## 💾 Disk + Mail
- Disk 100% cannot login even password correct; monitor, mail at 90%
- `df -h .` usage %, cut number: tail -1, awk `$(NF-1)`, sed remove %, 18% → 18
- `[ $disk_size -gt 90 ]` → `mail -s "subject" -c "abc@gmail.com" xyz@gmail.com`
- Body: `echo "..." | mail`, `cat file | mail`, `mail < file`; comma for many IDs
- No SMTP mail fails; test echo with threshold 17 at 18% usage

## ⏰ Crontab
- `crontab -e` edit, `crontab -l` list; minute hour date month day-of-week + complete path
- Weekday 00 Sun to 06 Sat; 24-hour format, 6 PM = 18
- `*` anything, `01,05` Mon+Fri, `01-05` Mon to Fri, `45 19 * * 05` Friday 7:45 PM
- `*/30` every 30 min, `* * * * *` every minute; redirect `> log` to see cron ran
- 1st of month `45 11 01 * *`; last day tricky 28/30/31, no final expression in class
