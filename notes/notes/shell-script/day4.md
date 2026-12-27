# 🐚 Shell Script Day 4 — Detailed Notes 🌈

Topic: Shell Script · Day 4 (environment variable, odd/even, employee age, disk mail, crontab)
Source: Day 4 class recording + sir's notes (shell-script-1.txt). Examples are as sir showed in class.

**🌟 Today in one line:** Real scripts — separate lines, filter employees, mail on disk full, crontab runs automatically.

- 🔵 **Blue topics** = local vs environment variable, .bashrc
- 🟢 **Green topics** = odd/even lines script, employee age script
- 🟠 **Orange topics** = disk size check and mail alert
- 🟣 **Purple topics** = crontab scheduler, five fields

Read one topic at a time. Picture is inside the topic, only where it helps.
Your short Learning / practice points stay separate — your ✓ Learnt / Practised marks will not be erased.

---

## 🔵 Topic 1 — Local variable, default variable, export 🌍

**🏠 Real life first:** Variable inside script is private note. Exported variable is notice everyone can use.

**Local vs default variable:**

- Variables we define inside script, like num and fact, available **only inside that shell script**. Outside, those values not valid.
- `$1` is **default shell variable**, first argument we pass. Cannot rename $1 to var1 and expect first argument; only $1 takes first argument.
- Our own variable any name — num, var1, var2 — use as `$num`.
- Local variables = scope only inside script.

**Environment variable — export your own:**

- Environment variable is **global**, used anywhere, not only inside one script.
- Define own with export: `export VAR=1234`. Wherever we print `$VAR`, value is 1234.
- Want to use inside shell script, export that variable name, then use inside script.

**Default environment variables:**

- System already has default variables defined by system, like PATH and SHELL.
- `env` lists all default environment variables. Own exported VAR also added, seen in env list.
- `echo $PATH`, `echo $SHELL` for default shell.

> 💡 **Remember:** Local inside script only. Export makes it global.

📍 Recording 00:07 – 03:57

---

## 🔵 Topic 2 — Session only, .bashrc permanent, overwriting 🔄

**🏠 Real life first:** Export in session is like writing on whiteboard — logout, board cleaned. .bashrc is diary — every login it is set again.

**Exported variable only for session:**

- `export VAR=1234` in session will not be there if system restarted or session closed.
- After logout and login again, set it again.
- Don't want set every time → put export command in **.bashrc** file. Whenever we log in, VAR set automatically.
- That is why .bashrc used to set environment variables; user-specific variables already put there, like export PATH.
- Class: `export VAR=1234` in .bashrc, every login VAR is 1234.

**Overwriting a variable:**

- Same variable assigned again → **latest / overwritten value taken**.
- Environment variable 1234, inside script same variable given different value → overwritten value prints. Not overwritten → same global value.
- `num=$1`, below num assigned again, latest value considered — decrementing in loop same.
- Export also, last value given will be set.
- Escape special characters like $#, $* with backslash `\` before them.

> ⚠️ **Common mistake:** Export once, logout, wonder why VAR gone. Put it in .bashrc for every login.

📍 Recording 04:33 – 07:22

---

## 🟢 Topic 3 — Odd lines / even lines script (Day 3 assignment) 📄

**🏠 Real life first:** Pass a file, odd lines go to one basket, even lines to another basket automatically.

**Requirement:**

- Pass file as argument, read line by line, first line odd store separate file, second line even store another file.
- Class: odd_even.sh with big2.sh passed. Sir's notes: `log_odd` and `log_even` files.

**while read line:**

- Before loop `num=1`, first line is line number 1.
- `while read line; do ... done < $1` — $1 file name replaced, reads file one line at a time, whole line in variable line.

**Check odd or even — remainder:**

- Divide line number by 2. Remainder 0 = even, remainder 1 = odd. Only two remainders, 0 or 1.
- `expr $num % 2` — percent means mod, remainder.
- 1 divided by 2 remainder 1 odd, 2 remainder 0 even, 3 remainder 1.

**Backquotes store remainder:**

- `` rem=`expr $num % 2` `` — output stored in rem, 0 or 1.
- Sir's notes variable name `status`: `` status=`expr $number % 2` ``, same logic.

**Append to correct log:**

```bash
if [ $rem -eq 1 ]
then
echo "$line" >> odd_log
else
echo "$line" >> even_log
fi
```

- Remainder 1 true, odd line append whole line to odd log with `>>`.
- Else remainder 0, even line append to even log.
- `>>` append, previous lines not overwritten.
- First line num 1 remainder 1 odd_log; second line num 2 remainder 0 even_log.

**Increment counter:**

- While loop automatically reads second line, but count needed: `` num=`expr $num + 1` `` assign back to num.
- Num becomes 2 for second line, always matches line number.

**Run, display, delete temp:**

- `chmod 777 odd_even.sh`, run `./odd_even.sh big2.sh`, creates odd and even log files.
- In script display: `echo "odd lines"`, `cat odd_log`, `echo "even lines"`, `cat even_log`.
- Then `rm odd_log even_log`, temporary files deleted.
- Class running on big2.sh separated and displayed both.

**Verify with line numbers:**

- Without line numbers difficult to identify odd/even.
- `cat -n big2.sh > log3` — log3 has lines with line numbers, pass log3 to script, clearly see odd and even lines with numbers.

> ✅ **Class result:** big2.sh odd lines and even lines separated, verified with cat -n log3.

📍 Recording 12:05 – 23:26

---

## 🟢 Topic 4 — Employee age script: cut column, check, print name 👥

**🏠 Real life first:** Data file with many employees, print only names whose age is more than 40. Script checks every line for us.

**Requirement:**

- Data file columns NAME EMPID AGE, lot of data can be there.
- Read line by line, leave header, cut age column, check age more than 40, print name column, otherwise leave.
- Class data type: ABCD age 46, XYZA age 56, AJAY age 38, VIJAY age 28. Sir's notes same script age more than 50.

**Delete header line:**

- `sed '1d' $1 > temp` — deletes first line, rest stored in temp file. Read temp line by line, only data, no header.
- Class: `sed '1d' $1 > temp5` in checkage.sh; sir changed temp name because temp1 was already a directory. Temp file deleted after use.
- Start num=2 from second line instead? Sir said one more loop needed; sed way simpler.

**Cut age column with awk:**

- Whole line in line variable. Echo line, pipe to awk:
  `` age=`echo "$line" | awk -F " " '{print $3}'` ``
- `awk -F " " '{print $3}'` cuts third column, age. Backquotes store output in age.
- Right-hand side executes first, assigns to left-hand side.
- `$NF` also can be used for last column, sir said.

**If age > 40, print name:**

```bash
if [ $age -gt 40 ]
then
echo "$line" | awk -F " " '{print $1}'
fi
```

- Age more than 40 true, cut first column name and print. Age less, nothing prints.
- Loop reads second line, overwrites line, cuts age again, checks, till end of file.
- Class: checkage.sh printed ABCD and XYZA, age more than 40.

**Pass age as argument $2 — don't hard-code:**

- Pass data file and age both: `./checkage.sh datafile 25`
- Inside change 40 to $2: `if [ $age -gt $2 ]`
- Pass 25 → age more than 25 prints; 30 → more than 30; 50 → only one person above 50.
- Class passing 25, 30, 40, 50 gave different name lists, same script.

**Assignment — age between 30 and 50:**

- Pass data file, lower limit 30, upper limit 50 as arguments.
- If condition use **AND**: age greater than lower limit and age less than upper limit, print name.
- Employees for a given age also assignment in sir's notes.
- Solution not shown in this class.

> 💡 **Remember:** sed removes header, awk cuts column, if checks, argument $2 makes script reusable.

📍 Recording 24:57 – 43:30

---

## 🟠 Topic 5 — Disk full cannot login, check df -h . 💾

**🏠 Real life first:** Logged in 10 minutes back, now cannot login, password correct. Disk reached 100% — that is the issue.

**Monitor disk size:**

- Memory/disk 100% on server, **can't login to that server**.
- Monitor disk size. At 80% or 90%, get email notification, take action: delete unwanted data or increase disk size/storage.

**Check disk size:**

- `df -h .` — dot means present/current disk. Shows total size, used, available, usage percentage.
- Class: total 8.8G, used 1.6G, available 7.3G, usage only 18%.
- Percentage parameter to check; reaches 90%, email should go.

![Disk full, mail comes](shell-day4-disk-mail.png)

**Cut percentage value only:**

```bash
disk_size=`df -h . | tail -1 | awk -F " " '{print $(NF-1)}' | sed 's/%//g'`
```

- Last line has percentage, take `tail -1`.
- Second last column is percentage, cut with `awk -F " " '{print $(NF-1)}'` → gives 18%.
- Remove percent `sed 's/%//g'`, replace % with nothing → only 18.
- Backquotes store in disk_size, `echo $disk_size` gives 18.
- Sir's notes checksize.sh uses size variable same way.

> ✅ **Class result:** 18% became only 18, ready for numeric comparison.

📍 Recording 55:39 – 62:57

---

## 🟠 Topic 6 — Disk script if > 90 mail, mail command, SMTP ✉️

**Interview script:**

- "I have written script to check disk size. It checks disk usage using df -h, cuts percentage, stores in variable. If disk size more than 90%, sends email notification saying disk size reached 90%, please take appropriate action. Then delete unwanted data or increase storage."
- Notes: check_disk_size.sh / checksize.sh, `if [ $size -gt 90 ]; then mail...; fi`

**mail / mailx command:**

- `mail` or `mailx` both same. `-s` subject in quotes, `-c` carbon copy cc email ID, then to email ID.
- Class example: `mail -s "disk reached 90% take appropriate action" -c "abc@gmail.com" xyz@gmail.com`
- Subject "disk size reached 90 percent", cc abc@gmail.com, to xyz@gmail.com — class example IDs as sir showed.

**Body of email:**

- Body in file: `cat filename | mail -s "subject" -c "abc@gmail.com" xyz@gmail.com` — file content goes to body.
- Or `mail ... < filename`, less-than with file.
- Or echo: `echo "disk size reached 90 percent, please take action" | mail ...` — echo print goes to body.
- Multiple people separate email IDs by comma, to list and cc also.
- Notes: `echo -e "Hi,\n body of the mail" | mail ...`; `xyz@gmail.com,ajay@gmail.com` multiple to IDs.

**Mail needs SMTP — test with echo:**

- Mail will not work without **SMTP configuration**.
- Testing: comment mail line, put echo "disk size reached 90 percent".
- Present usage 18%, checking greater than 18 will not print, equal not greater. Testing threshold 17 → condition true, echo prints. Real use put 90.
- Class: `chmod 777 check_disk_size.sh`, run with 17 threshold printed message; with 90 prints nothing at 18% usage.

> ⚠️ **Common mistake:** Thinking mail command alone sends mail anywhere. SMTP must be configured; test logic with echo first.

📍 Recording 64:50 – 70:43

---

## 🟣 Topic 7 — Why scheduler, crontab five fields ⏰

**🏠 Real life first:** Disk may reach 90% after five minutes, or at 3 AM. We cannot sit and run script manually again and again. Scheduler runs it automatically.

**Why crontab:**

- Manual run once, after five minutes disk may reach 90%, we will not know. Background run also only once.
- Famous scheduler in Linux is **crontab**. Schedule script to run at particular time automatically.
- Disk check every minute; less than 90% nothing, more than 90% email comes.

**crontab commands and five fields:**

- `crontab -e` edit cron jobs, `crontab -l` list cron jobs.
- Five stars/fields: **minute, hour, date, month, day-of-week**, not year. After five fields give **complete path of script**.
- Day of week: 00 Sunday, 01 Monday, 02 Tuesday, 03 Wednesday, 04 Thursday, 05 Friday, 06 Saturday.
- Class: today 10:30 AM, date 14, month 08, Wednesday 03 → `30 10 14 08 03` complete-path-of-script.

![Crontab runs it for you](shell-day4-crontab.png)

**Cron demo — redirect output:**

- Sir scheduled big2.sh in crontab, complete path, two numbers, output redirected `> log1234`.
- At scheduled minute file created with output "9 is big" — script ran.
- No redirect → script runs in background, can't see output. `>` only for storing output; don't want collect, no need give.
- fact.sh scheduled 21st minute, log_fact created exactly at that time, factorial of 5 is 120. File created as root because sir used sudo crontab.
- Many cron jobs possible, hundreds in same crontab, one job per line; `crontab -l` lists, edit like vi.

> 💡 **Remember:** Minute hour date month weekday + complete script path.

📍 Recording 72:28 – 78:06

---

## 🟣 Topic 8 — Cron examples: date, Friday, range, every N minutes 📅

**Specific date/time — 24-hour format:**

- Tomorrow 6:15 PM: minute 15, hour 18 (6 PM = 18), date 15, month 08, weekday 04 → `15 18 15 08 04 /path/script.sh`
- Notes: 11:30 AM 4th July → `30 11 04 07 01 /home/ec2-user/scripts.sh`; 5:15 PM every day → `15 17 * * *`

**Star means anything:**

- Every Friday 7:45 PM: `45 19 * * 05` script path. Date star, month star, weekday 05 Friday only.
- Monday and Friday: weekday `01,05`. Monday, Wednesday, Friday: `01,03,05`.
- Monday to Friday range: `01-05`, runs all five days.
- Notes: Tuesday 7:30 PM `30 19 * * 02`; Monday and Friday 4:30 PM `30 16 * * 01,05`; Monday to Friday 4:30 PM `30 16 * * 01-05`.

**Every N minutes:**

- Every 30 minutes Monday: `*/30 * * * 01` script path. Writing 00,30 not correct syntax for this.
- Every 5 minutes `*/5`, every 2 minutes `*/2`.
- Disk check every minute: `* * * * *` complete-path-of-script. Star = every minute, hour, date, month, day. `*/1` also same as star.
- Notes: every 30 mins Wednesday `*/30 * * * 03`; every 5 mins Monday `*/5 * * * 01`.

**First of month, last day problem:**

- 1st every month 11:45 AM: `45 11 01 * *` script path. Date 01, month star, day star. Salary example.
- Last day tricky: month ends 28, 30 or 31. Putting 28-31 runs all those days.
- Idea discussed: check tomorrow's date, if tomorrow first of next month, today last day; separate checking logic needed. Sir left as thinking point, no final cron expression given.
- Notes: 1st every month 11:30 AM `30 11 01 * *`; last day listed without expression.

> 🎓 **Sir's closing instruction:** Go through environment variables, odd/even, employee age, disk + mail, crontab.

📍 Recording 88:52 – 98:13

---

**Notes check from class list:** Sir's notes say employees age more than 50 and log_odd/log_even, class used age more than 40 and odd_log/even_log; notes name checksize.sh, class used check_disk_size.sh. Age-between-30-and-50 and last-day-of-month cron were given/discussed without final solution in class.
