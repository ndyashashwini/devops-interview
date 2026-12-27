# 📝 Shell Script Notes Extra — Detailed Notes 🌈

Topic: Shell Script · Notes extra (teacher-notes extra)
Source: 📝 **Teacher-notes extra — not in recording.** These points are from teacher notes (shell-script-1.txt + Shell-Script.txt) and were NOT covered in Day 1–6 class lists, or were given there only as assignment/question without the answer. Examples are as in teacher notes; where sir's notes leave a question unanswered, the correct answer is given in the learning list and explained here.

**🌟 Today in one line:** Assignment answers + interview extras — smallest, reverse, zombie/orphan, function, monitor.

- 🔵 **Blue topics** = chmod +x, smallest, reverse string/file
- 🟢 **Green topics** = employee age answers, cron last day, weekday menu
- 🟠 **Orange topics** = zombie / orphan, process monitor mail
- 🟣 **Purple topics** = functions, ssh, debug pair, "$@"/"$*", repeat menu

Read one topic at a time. Picture is inside the topic, only where it helps.
Your short Learning / practice points stay separate — your ✓ Learnt / Practised marks will not be erased.

---

## 🔵 Topic 1 — chmod +x make script executable 🔑

**🏠 Real life first:** Script needs only execute permission key, not all permissions to everyone.

**💻 Teacher-notes extra meaning:**

- `chmod +x script.sh` adds execute permission, then run `./script.sh`.
- Class used `chmod 777`, all permissions everyone. **chmod +x enough and safer**, script only needs execute permission run.
- Run `bash script.sh`, execute permission not needed, bash reads file.
- Notes show `./example1.sh`, `sh example1.sh`, `bash example1.sh` — chmod +x missing step before ./ works.

> 💡 **Remember:** Permission denied → chmod +x script.sh, then ./script.sh.

📍 Notes only · not in recording

---

## 🔵 Topic 2 — Smallest of n, 2nd smallest 🏆

**🏠 Real life first:** Biggest logic mirror image — smallest champion, smaller number wins.

**Smallest of n numbers:**

- Imagine first number smallest, `small=$1` before loop.
- `for i in $*`, compare each: `if [ $i -lt $small ]`, smaller assign `small=$i` overwrite. Bigger don't assign.
- After loop echo smallest is $small.
- Biggest-of-n logic only, `-gt` becomes `-lt`.
- Assignment notes "write script to find smallest number", no solution notes, this answer.
- Why small=$1 not small=0? All numbers positive, 0 wrongly remain smallest.

**2nd smallest number:**

- One number per line `echo $* | tr ' ' '\n'`, `sort -n` numeric ascending.
- `head -2` first two smallest and 2nd smallest, `tail -1` last those two = 2nd smallest.
- Full: `echo $* | tr ' ' '\n' | sort -n | head -2 | tail -1`
- **sort -n important**, plain sort treats 10 smaller than 2.
- Duplicate count once add uniq: `sort -n | uniq | head -2 | tail -1`
- 2nd biggest: `sort -n | tail -2 | head -1` Day 6 logic.
- Assignment no solution notes, this answer. Smallest repeats two times doubt noted.

> ⚠️ **Common mistake:** Plain sort numbers. Always sort -n numeric.

📍 Notes only · not in recording

---

## 🔵 Topic 3 — Reverse string, reverse file, tac 🔄

**🏠 Real life first:** Reverse string letters turn around. Reverse file lines turn around. Different work, don't mix.

**Reverse a string:**

- Pass "abcd", print "dcba".
- Simplest `echo "$1" | rev`, reverses characters dcba.
- Without rev: length string, loop last character first `cut -c $i`, append each character new variable, echo variable.
- Variation: `str=$1; i=${#str}; while [ $i -gt 0 ]; do revstr="$revstr` + backquote + `echo "$str" | cut -c $i` + backquote + `"; i=` + backquote + `expr $i - 1` + backquote + `; done; echo $revstr`
- Assignment reverse string abcd dcba, no solution notes, this answer.
- Reverse file different reverses lines, not characters.

**Reverse a file line by line:**

- 1st line printed last, 2nd line 2nd last, so on.
- Count lines: `` lines=`cat $1 | wc -l` ``
- `while [ $lines -gt 0 ]`, `head -$lines $1 | tail -1` gives that line number line, first iteration last line, append rev-log.
- `` lines=`expr $lines - 1` `` loop repeats, lines reverse order.
- Finally `cat rev-log` display, `rm rev-log` temporary.
- Notes example same head/tail rev-log logic.

**tac direct command:**

- `tac filename` prints file lines reverse order, last line first.
- Cat first to last, tac cat written reverse, last to first. Same reverse-file script one command.
- Notes: `tac filename ---> will print file in reverse order`
- tac vs tail: tail only last lines, tac full file reversed.

> 💡 **Remember:** String rev, file tac.

📍 Notes only · not in recording

---

## 🟢 Topic 4 — Employee given age, age between 30 and 50 👥

**🏠 Real life first:** Same employee script, only age condition changes.

**Employees for given age:**

- Pass data file $1 age $2: `./checkage.sh datafile 30`
- Remove header `sed '1d' $1 > temp`, read line by line, cut age awk `'{print $3}'`.
- Check `if [ $age -eq $2 ]`, exactly equal given age print name awk `'{print $1}'`.
- Age more than given `-gt`, exact age `-eq`. Greater equal use `-ge`.
- Assignment notes no solution, this answer. Data NAME EMPID AGE.

**Age between 30 and 50:**

- Pass data file lower upper: `./checkage.sh datafile 30 50`
- Cut age check `if [ $age -gt $2 ] && [ $age -lt $3 ]`.
- Both true age greater 30 and less 50 only print name. `&&` AND both pass.
- Include 30 and 50 use `-ge` `-le`: `[ $age -ge $2 ] && [ $age -le $3 ]`
- Why AND not OR? OR almost every age pass one condition.
- Assignment notes no solution, this answer.

> ✅ **Result:** Exact age -eq, range AND two conditions.

📍 Notes only · not in recording

---

## 🟢 Topic 5 — Cron last day of every month 📅

**🏠 Real life first:** Month end date changes — 28, 30, 31. Cron needs extra check tomorrow is 01.

**💻 Teacher-notes extra meaning:**

- Last day tricky month ends 28, 30 or 31, normal crontab no L option last day.
- Schedule script 28-31 dates: `30 11 28-31 * *` script path.
- Inside script first check tomorrow date — tomorrow 01, today last day, only main work runs, otherwise exits.
- Triggers 28, 29, 30, 31 actually works only last day.
- Month-end jobs report, billing, cleanup.
- One-line cron: `30 11 28-31 * * [ "$(date -d tomorrow +\%d)" = "01" ] && /home/ec2-user/scripts.sh`
- Crontab `%` written `\%`, otherwise cron treats newline.
- Notes "schedule script to run last day of every month" no expression, this answer.
- Only 31? February and 30-day months never run.

> ⚠️ **Common mistake:** Cron date 31 only. Short months job never runs.

📍 Notes only · not in recording

---

## 🟢 Topic 6 — Weekday menu script complete, case odd/even days 📆

**Monday to Wednesday:**

- `case $1 in`
- `'mon'|'monday') touch log1 log2 ;;` creates both files.
- `'tue'|'tuesday') mv log1 log_1` and `mv log2 log_2` renames.
- `'wed'|'wednesday') cp log_1 log1_backup` and `cp log_2 log2_backup` backup copy, original remain.
- Each block `;;`.
- mv vs cp backup: cp original plus backup; mv only renames, original name goes.

**Thursday to Sunday:**

- `'thu'|'thursday') ls -lrt > log-list ;;` listing output log-list.
- `'fri'|'friday') rm log1_backup log2_backup ;;` deletes backup.
- `*)` default Saturday, Sunday any other echo today is holiday. Whole case `esac`.
- Notes solution Wednesday `mv log_1 log1-backup` rename hyphen name, assignment copy log1_backup — interview follow question wording: copy cp, backup name given question.
- Notes example thu ls log-list, fri rm log1-backup log2-backup, *) holiday.
- Full day monday instead mon pattern `'mon'|'monday'` handles both.

**Case odd/even, sixteen, day names:**

```bash
case $1 in
1|5|7|9) echo "this is odd number" ;;
2|4|6|8|10) echo "this is even number" ;;
16) echo "this is sixteen" ;;
mon) echo "this is monday" ;;
'tue'|'wed') echo "this is tuesday or wednesday" ;;
*) echo "Invalid number" ;;
esac
```

- Pass value $1 case checks. 1|5|7|9 odd, 2|4|6|8|10 even, 16 sixteen.
- String mon Monday, 'tue'|'wed' Tuesday or Wednesday, else invalid.
- Pass 11 invalid, not listed any pattern.
- Case numbers, strings, OR patterns together.

> 💡 **Remember:** Weekday case mon to fri work, *) holiday.

📍 Notes only · not in recording

---

## 🟠 Topic 7 — Zombie process, orphan process 👻

**🏠 Real life first:** Zombie child finished, parent didn't collect report. Orphan parent gone, child still working, system adopts child.

**Zombie process:**

- Child process completed execution, parent not collected exit status.
- Child actually dead, only entry remains process table, **Z state** ps output.
- Does not use CPU or memory, only entry stuck.
- Notes: Child process does not return status to Parent process, then process becomes zombie.
- Identify ps Z STAT column, or `<defunct>` command.

**Orphan process:**

- Child process parent died before child completed execution.
- Child still running doing work.
- init/systemd PID 1 becomes new parent adopts. Orphan PPID becomes 1.
- Notes: Parent dies before child completes, child orphan.
- Zombie dead child waiting parent; orphan running child parent died.

![Zombie vs orphan process](shell-notes-extra-zombie-orphan.png)

> 💡 **Remember:** Zombie dead, orphan running.

📍 Notes only · not in recording

---

## 🟠 Topic 8 — Kill zombie, kill orphan 🛑

**Kill zombie:**

- Cannot kill directly kill or kill -9, already dead only entry remaining.
- Find zombie parent PID `ps -ef` or `ps -o pid,ppid,stat,cmd`.
- Kill parent `kill parent-PID`. Parent dies zombie adopted init/systemd, collects status, entry cleared.
- Parent important service restart service instead killing blindly.
- Assignment notes get commands kill zombie and orphan, no commands notes, this answer.
- kill -9 zombie not work, already terminated nothing running kill.

**Kill orphan:**

- Still running, parent init/systemd PPID 1.
- Find PID `ps -ef`, `kill PID` normal terminate stops.
- Not stop `kill -9 PID` last option.
- Will not kill PID 1 init/systemd, only orphan child PID.
- kill requests terminate cleanly; kill -9 forces immediately.

> ⚠️ **Common mistake:** kill -9 zombie again and again. Kill/restart parent instead.

📍 Notes only · not in recording

---

## 🟠 Topic 9 — Monitor process mail if stopped, crontab every minute 📡

**🏠 Real life first:** Watchman checks services again and again. Service stopped, mail alert goes.

**Interview monitor script:**

- Service names variable `service="service1 service2 service3"`, for loop one service at a time.
- `ps -ef | grep "$i"` checks process running.
- Check `$?` — not equal 0 grep did not find, process stopped, send mail `mail -s "$i stopped"` pls take appropriate action.
- Status 0 process running, nothing do.
- Notes example:
  `service="service1 service2 service3"; for i in $service; do ps -ef | grep "$i"; if [ $? -ne 0 ]; then echo "pls take appropriate action" | mail -s "$i stopped" abc@gmail.com; fi; done`
- Class example ID abc@gmail.com as in notes.

**Crontab every minute, grep self-match fix:**

- Schedule `* * * * *` complete path script, runs every minute checks continuously.
- Problem `ps -ef | grep "$i"` match grep own process line, $? 0 even service stopped.
- Avoid `ps -ef | grep "$i" | grep -v grep`, second grep removes grep own line. Or `pgrep -f "$i"` directly.
- Notes schedule `* * * * * /home/ec2-user/script.sh`
- Complete path crontab, cron does not load PATH fully.

> ✅ **Result:** Monitor every minute, stopped service mail, no false running from grep itself.

📍 Notes only · not in recording

---

## 🟣 Topic 10 — Functions factorial, $1 inside function 🧩

**🏠 Real life first:** Same recipe used many times — write recipe once with name, call name whenever needed.

**Function meaning:**

- Block code with name, define once call name whenever needed.
- Syntax `function name { statements }`.
- Call writing name, like `factorial $i`.
- Same logic many times instead writing again, function once call. Script short easy maintain.
- Notes `function factorial { ... }`, calling `factorial $i` for loop.
- Function inside same script; other script separate file.

![Function write once, call many](shell-notes-extra-function.png)

**Factorial using function set numbers:**

- Define function factorial. Inside `num=$1` number passed function, `fact=1`.
- `while [ $num -gt 0 ]` loop `` fact=`expr $fact \* $num` ``, `` num=`expr $num - 1` ``.
- After loop echo factorial of $1 is $fact.
- Below function `for i in $*` calls `factorial $i` one by one, passing 2 3 4 factorial each.
- Notes example echo uses $i, correct $1 number given function.
- fact=1 every call fresh, previous factorial continue otherwise.

**$1 inside function vs script:**

- Different. Script $1 first argument running script.
- Inside function $1 first argument calling function, `factorial 5` inside $1 is 5.
- $# and $* inside function belong function arguments.
- Factorial works every i, each call $1 changes i value.
- Two values call `functionname value1 value2`, inside $1 $2.

> 💡 **Remember:** Function $1 means value given to function.

📍 Notes only · not in recording

---

## 🟣 Topic 11 — ssh remote, set +x / bash -x, "$@"/"$*", string correction 🌐

**Execute command/script remote server ssh:**

- `ssh -i key.pem user@server2 "command"` runs remote without logging manually.
- `ssh -i key.pem user@server2 "ls -lrt"` connects server2, executes ls -lrt there, output here, comes back.
- Remote script: `ssh -i key.pem user@server2 "/home/ec2-user/scripts/big2.sh 3 4"`, arguments 3 and 4 remote script.
- Command double quotes complete command sent executed remote, not local.
- Notes examples server2 as given, no real IP/credential.

**set +x and bash -x:**

- `set -x` starts step-by-step debug, `set +x` stops.
- Debug only one part set -x before, set +x after, normal output only.
- Don't edit script run `bash -x script.sh` command line, same step-by-step.
- Notes only set -x, set +x and bash -x missing pair.
- Debug output + sign commands traced set -x.

**"$@" vs "$*" for loop:**

- Both all arguments, difference double quotes.
- `for i in "$@"` each argument separately, argument space double quotes stays one value.
- `for i in "$*"` joins all arguments one single string, loop executes one time full string.
- Processing arguments one by one "$@" correct choice.
- Notes $* all args, $@ array format, quoted behaviour missing part.
- Without quotes $* and $@ same, words split space.

**String comparison correction:**

- Strings `[ ]` compare `=` / `==` and `!=` only; `>=` `<=` not valid there.
- `[ "$name" == "abc" ]` equal, != not equal.
- Greater-equal less-equal symbols strings single square brackets do not work, notes mistake — numeric use `-ge` `-le`.
- Empty string `[ -z "$var" ]` length zero true. Non-empty `[ -n "$var" ]` true.
- Notes string ==, >=, <=, != — >= <= wrong, do not say interview.
- Quotes "$var" empty without quotes condition incomplete error.

> ⚠️ **Common mistake:** String >= in [ ]. Numeric -ge, string == / !=.

📍 Notes only · not in recording

---

## 🟣 Topic 12 — Menu again and again while true, corrections list 🔁

**Repeat menu till exit:**

- Presently executes one option comes out.
- Put menu display, read opt, case inside **`while true`** loop.
- While true runs continuously — option completes loop back menu displays again, select another.
- Exit option `exit 0` case block comes out script.
- Invalid echo please select correct option, menu shows again, script will not exit.
- Assignment notes modify display menu again and again until exit explicitly chosen, no solution notes, this answer.
- break comes out loop only; exit complete script.

**Edit old item corrections from notes-extra list:**

- **Day 1 fg:** fg takes job number not PID — `jobs` see list, `fg %1` job 1 foreground. Notes fg PID; interview fg %jobnumber.
- **Day 1 permission:** chmod +x enough safer than chmod 777.
- **Day 2/Day 6 check link first:** `[ -L $name ]` before `[ -f $name ]`, soft link file also passes -f wrongly prints file instead link.
- **Day 6 empty:** `[ -s file ]` exists non-empty; `[ ! -s file ]` empty or does not exist. -e only exists, empty also exists.
- **Day 4 export:** `export VAR=1234` sets exports one line; already defined `export VAR` works. Exported parent shell to child script; child cannot change parent shell variable back.
- **Day 4 employee:** Notes age more than 50 log_odd/log_even; class age more than 40 odd_log/even_log. Interview threshold question given, pass argument not hard-code.
- **Day 4 cron date + weekday:** Both date and weekday given, cron runs either matches OR, not both. `30 11 04 07 01` runs 4th July and every Monday July. Only 4th July 11:30 `30 11 04 07 *` star weekday. Same notes `15 18 04 07 01`.
- **Day 6 sort -n:** Numbers always sort -n numeric. Plain sort alphabetical 10 before 2. Second biggest `echo $* | tr ' ' '\n' | sort -n | tail -2 | head -1`. Add uniq duplicate biggest count once.
- **Day 6 calculator exit:** Notes menu 5) Exit no 5) block, pressing 5 falls *) invalid. Add `5) exit 0 ;;`, *) only invalid.

> 🎓 **Remember:** Notes-extra is teacher-notes extra, not recording — say answers confidently, corrections included.

📍 Notes only · not in recording
