# Shell Script Notes Extra — Learning List

Topic: Shell Script · Class day: Notes extra
Source mark: 📝 Notes only · not in recording. These points are from teacher notes (shell-script-1.txt + Shell-Script.txt) and were NOT covered in Day 1–6 class lists, or were given there only as assignment/question without the answer. Examples are as in teacher notes; where sir's notes leave a question unanswered, the correct answer is given.

## 1. chmod +x — make script executable
- One-line: chmod +x script.sh adds execute permission, then run it with ./script.sh.
- Interview Q: How do you make a shell script executable? Script gives permission denied, what do you do?
- Speak answer: I give execute permission using chmod +x script.sh, then I run ./script.sh. In class we used chmod 777, that gives all permissions to everyone. chmod +x is enough and safer, because script only needs execute permission to run. If I run bash script.sh, execute permission is not needed, because bash reads the file.
- Used for: Running script directly with ./ instead of bash.
- Example (notes): Sir's notes show ./example1.sh, sh example1.sh, bash example1.sh — chmod +x is the missing step before ./ works.
- Follow-up: Difference between chmod +x and chmod 777?
- Must know: Yes · Asked: 0 · 📍 Notes only · not in recording

## 2. Script — smallest of n numbers
- One-line: Same logic as biggest of n, only condition changes: small=$1, if [ $i -lt $small ] then small=$i.
- Interview Q: Write a script to find smallest of n numbers.
- Speak answer: I imagine first number is smallest, small=$1 before loop. Then for i in $*, I compare each number — if [ $i -lt $small ], that number is smaller, so I assign small=$i, overwrite. If number is bigger, I don't assign. After loop, echo smallest is $small. It is biggest-of-n logic only, -gt becomes -lt.
- Used for: Smallest value from arguments (sir's assignment in notes).
- Example (notes): Assignment: "write script to find smallest number" — no solution in notes, this is the answer.
- Follow-up: Why small=$1 and not small=0? If all numbers are positive, 0 will wrongly remain smallest.
- Must know: Yes · Asked: 0 · 📍 Notes only · not in recording

## 3. Script — 2nd smallest number
- One-line: Sort numbers ascending with sort -n, take head -2, then tail -1 gives 2nd smallest.
- Interview Q: Write a script to find 2nd smallest number.
- Speak answer: I put one number per line using echo $* | tr ' ' '\n', then sort -n sorts numerically in ascending order. Head -2 gives first two lines, smallest and 2nd smallest, then tail -1 prints last line of those two, that is 2nd smallest. Full command: echo $* | tr ' ' '\n' | sort -n | head -2 | tail -1. Sort -n is important, plain sort will treat 10 as smaller than 2.
- Used for: 2nd smallest / 2nd biggest type questions (sir's assignment in notes).
- Variations: If duplicate numbers should count only once, add uniq after sort: sort -n | uniq | head -2 | tail -1. For 2nd biggest, sort -n | tail -2 | head -1 (Day 6 logic).
- Example (notes): Assignment: "write script to find 2nd smallest number" — no solution in notes, this is the answer.
- Follow-up: What if smallest number repeats two times?
- Must know: Yes · Asked: 0 · 📍 Notes only · not in recording

## 4. Script — reverse a string
- One-line: echo "$1" | rev prints string in reverse; abcd becomes dcba.
- Interview Q: Write a script to reverse a string. If I pass "abcd", script should print "dcba".
- Speak answer: Simplest way, I use rev command: echo "$1" | rev, it reverses characters and prints dcba. If interviewer asks without rev command, I take length of string, then loop from last character to first using cut -c $i, and keep appending each character to a new variable. Finally I echo that variable.
- Used for: String manipulation questions (sir's assignment in notes).
- Variations: Without rev: str=$1; i=${#str}; while [ $i -gt 0 ]; do revstr="$revstr`echo "$str" | cut -c $i`"; i=`expr $i - 1`; done; echo $revstr
- Example (notes): Assignment: reverse string, "abcd" should print "dcba" — no solution in notes, this is the answer.
- Follow-up: Reverse a file is different — that reverses lines, not characters. See tac point below.
- Must know: Yes · Asked: 0 · 📍 Notes only · not in recording

## 5. Script — reverse a file, line by line
- One-line: Count lines, then print last line first using head -$lines file | tail -1 in a decreasing loop.
- Interview Q: Write a script to reverse a file — 1st line should be printed as last line, 2nd line as 2nd last, and so on.
- Speak answer: First I count total lines, lines=`cat $1 | wc -l`. Then while [ $lines -gt 0 ], I take head -$lines $1 | tail -1 — that gives that line number's line, first iteration last line, and append it to rev-log file. Then lines=`expr $lines - 1` and loop repeats, so lines come in reverse order. Finally cat rev-log to display and rm rev-log because it is temporary.
- Used for: Printing log/file in reverse line order.
- Example (notes): lines=`cat $1 | wc -l`; while loop with head -$lines $1 | tail -1 >> rev-log; cat rev-log; rm rev-log.
- Follow-up: Is there a direct command for this? Yes, tac — next point.
- Must know: Yes · Asked: 0 · 📍 Notes only · not in recording

## 6. tac — print file in reverse order
- One-line: tac filename prints file lines in reverse order, last line first.
- Interview Q: How do you print a file in reverse order with one command?
- Speak answer: I use tac filename. Cat prints first line to last line, tac is cat written reverse, it prints last line to first line. It does same work as reverse-file script in one command.
- Used for: Quickly seeing latest lines / reverse order of a file.
- Example (notes): tac filename ---> will print file in reverse order.
- Follow-up: tac vs tail? tail shows only last lines, tac shows full file reversed.
- Must know: Yes · Asked: 0 · 📍 Notes only · not in recording

## 7. Script — employees for a given age
- One-line: Same employee script, condition becomes [ $age -eq $2 ] — print name only if age is exactly given age.
- Interview Q: Write a script to find employees for a given age.
- Speak answer: I pass data file as $1 and age as $2, like ./checkage.sh datafile 30. I remove header with sed '1d' $1 > temp, read line by line, cut age column with awk '{print $3}', and check if [ $age -eq $2 ]. If age is exactly equal to given age, I print name column awk '{print $1}'. For age more than given age condition was -gt, for exact age it is -eq.
- Used for: Filtering employee data by exact age (sir's assignment in notes).
- Example (notes): "write a script to find employees for given age" — no solution in notes, this is the answer. Data file has NAME EMPID AGE columns.
- Follow-up: How to change it for age greater than or equal to given age? Use -ge.
- Must know: Yes · Asked: 0 · 📍 Notes only · not in recording

## 8. Script — employees age between 30 and 50
- One-line: Two conditions with AND: [ $age -gt $2 ] && [ $age -lt $3 ] prints name if age is between limits.
- Interview Q: Write a script to find employees whose age is between 30 and 50.
- Speak answer: I pass data file, lower limit and upper limit as arguments, like ./checkage.sh datafile 30 50. Inside, after cutting age column, I check if [ $age -gt $2 ] && [ $age -lt $3 ]. Both conditions should be true — age greater than 30 and age less than 50 — only then I print name. && means AND, both must pass.
- Used for: Range filtering in data file (sir's assignment in notes).
- Variations: If 30 and 50 should also be included, use -ge and -le: [ $age -ge $2 ] && [ $age -le $3 ].
- Example (notes): "write a script to find employees if their age is between 30 and 50" — no solution in notes, this is the answer.
- Follow-up: Why AND and not OR here? With OR, almost every age will pass one condition.
- Must know: Yes · Asked: 0 · 📍 Notes only · not in recording

## 9. Cron — last day of every month
- One-line: Cron has no direct last-day option; schedule on 28-31 and check tomorrow's date is 01, then only run.
- Interview Q: Schedule a script to run on last day of every month.
- Speak answer: Last day is tricky because month ends on 28, 30 or 31, and normal crontab has no L option for last day. So I schedule script on 28-31 dates, like 30 11 28-31 * * script path, and inside script first I check tomorrow's date — if tomorrow is 01, today is last day, then only main work runs, otherwise script exits. That way script triggers on 28, 29, 30, 31 but actually works only on last day.
- Used for: Month-end jobs like report, billing, cleanup.
- Variations: One-line cron form: 30 11 28-31 * * [ "$(date -d tomorrow +\%d)" = "01" ] && /home/ec2-user/scripts.sh — in crontab, % must be written as \% otherwise cron treats it as newline.
- Example (notes): "schedule script to run last day of every month" listed without expression — this is the answer.
- Follow-up: Why not put only 31? February and 30-day months will never run.
- Must know: Yes · Asked: 0 · 📍 Notes only · not in recording

## 10. Weekday menu script — Monday to Wednesday part
- One-line: case $1 in 'mon'|'monday') touch log1 log2 ;; 'tue'|'tuesday') mv rename ;; 'wed'|'wednesday') cp backup ;;
- Interview Q: Write menu based script: Monday create log1 and log2, Tuesday rename to log_1 and log_2, Wednesday copy to log1_backup and log2_backup.
- Speak answer: I use case $1 in. For 'mon' or 'monday', touch log1 log2 creates both files. For 'tue' or 'tuesday', mv log1 log_1 and mv log2 log_2 renames files. For 'wed' or 'wednesday', cp log_1 log1_backup and cp log_2 log2_backup takes backup copy, original files also remain. Each block ends with double semicolon ;;.
- Used for: Weekday-wise file tasks using case (sir's assignment, solution in notes).
- Example (notes): 'mon'|'monday') touch log1 log2 ;; 'tue'|'tuesday') mv log1 log_1, mv log2 log_2 ;;
- Follow-up: mv vs cp for backup? cp keeps original plus backup; mv only renames, original name goes.
- Must know: Yes · Asked: 0 · 📍 Notes only · not in recording

## 11. Weekday menu script — Thursday to Sunday part
- One-line: 'thu') ls -lrt > log-list ;; 'fri') rm backups ;; *) holiday ;;
- Interview Q: Same script: Thursday redirect ls -lrt output to log-list, Friday delete backup files, Saturday and Sunday holiday.
- Speak answer: For 'thu' or 'thursday', ls -lrt > log-list redirects listing output into log-list file. For 'fri' or 'friday', rm log1_backup log2_backup deletes backup files. Star *) is default — Saturday, Sunday or any other value, it echoes today is holiday. Whole case ends with esac.
- Used for: Completing weekday menu script.
- Variations: Sir's notes solution uses mv log_1 log1-backup on Wednesday (rename, hyphen name), but assignment says copy to log1_backup — in interview, follow question wording: copy means cp, backup name as given in question.
- Example (notes): 'thu'|'thursday') ls -lrt > log-list ;; 'fri'|'friday') rm log1-backup log2-backup ;; *) echo "today is holiday" ;;
- Follow-up: What if user passes full day name like monday instead of mon? Pattern 'mon'|'monday' handles both.
- Must know: Yes · Asked: 0 · 📍 Notes only · not in recording

## 12. Case script — odd/even, sixteen, day names
- One-line: case $1 in 1|5|7|9) odd ;; 2|4|6|8|10) even ;; 16) sixteen ;; mon) Monday ;; 'tue'|'wed') Tuesday or Wednesday ;; *) invalid ;; esac
- Interview Q: Write a case script to check odd/even number and day name from argument.
- Speak answer: I pass value as $1 and check with case $1 in. Pattern 1|5|7|9 means value is 1 or 5 or 7 or 9, it echoes this is odd number. 2|4|6|8|10 echoes even number. 16 echoes this is sixteen. String patterns also work — mon echoes this is monday, 'tue'|'wed' echoes this is tuesday or wednesday. Anything else goes to star and echoes invalid number.
- Used for: Showing case works for numbers, strings and OR patterns together.
- Example (notes): case $1 in 1|5|7|9) echo "this is odd number" ;; 2|4|6|8|10) echo "this is even number" ;; 16) echo "this is sixteen" ;; mon) echo "this is monday" ;; 'tue'|'wed') echo "this is tuesday or wednesday" ;; *) echo "Invalid number" ;; esac
- Follow-up: If I pass 11, what prints? Invalid number, because 11 is not listed in any pattern.
- Must know: No · Asked: 0 · 📍 Notes only · not in recording

## 13. Zombie process
- One-line: Child process finished but does not return its status to parent process, then it becomes zombie.
- Interview Q: What is a zombie process?
- Speak answer: Zombie process is a child process which has completed its execution, but parent process has not collected its exit status. So child is actually dead, only its entry remains in process table, shown as Z state in ps output. It does not use CPU or memory, only one entry is stuck.
- Used for: Process troubleshooting questions.
- Example (notes): Zombie process --> Child process does not return its status to Parent process, then process becomes zombie process.
- Follow-up: How to identify zombie? ps output shows Z in STAT column, or <defunct> next to command.
- Must know: Yes · Asked: 0 · 📍 Notes only · not in recording

## 14. Orphan process
- One-line: Parent process dies before child completes execution, then child becomes orphan process.
- Interview Q: What is an orphan process?
- Speak answer: Orphan process is a child process whose parent died before child completed its execution. Child is still running and doing its work. System does not leave it alone — init or systemd process, PID 1, becomes its new parent and adopts it. So orphan's PPID becomes 1.
- Used for: Process troubleshooting questions.
- Example (notes): Orphan Process --> Parent process dies before child process completes its execution, then process becomes orphan process.
- Follow-up: Zombie vs orphan difference? Zombie is dead child waiting for parent; orphan is running child whose parent died.
- Must know: Yes · Asked: 0 · 📍 Notes only · not in recording

## 15. How to kill zombie process
- One-line: Zombie cannot be killed directly because it is already dead; kill or restart its parent process.
- Interview Q: Get commands to kill zombie process. How do you kill a zombie process?
- Speak answer: We cannot kill zombie directly with kill or kill -9, because zombie is already dead, only entry is remaining. First I find zombie and its parent PID using ps -ef or ps -o pid,ppid,stat,cmd. Then I kill parent process, kill parent-PID. After parent dies, zombie gets adopted by init/systemd, which collects its status and entry is cleared. If parent is important service, restart that service instead of killing blindly.
- Used for: Clearing stuck Z-state entries (sir's assignment in notes).
- Example (notes): Assignment: "get commands to kill zombie process and orphan process" — no commands in notes, this is the answer.
- Follow-up: Why kill -9 on zombie does not work? Process is already terminated, there is nothing running to kill.
- Must know: Yes · Asked: 0 · 📍 Notes only · not in recording

## 16. How to kill orphan process
- One-line: Orphan is a running process, so kill it normally with kill PID; kill -9 only if it does not stop.
- Interview Q: How do you kill an orphan process?
- Speak answer: Orphan process is still running, its parent is now init/systemd with PPID 1. I find its PID with ps -ef, then kill PID sends normal terminate signal and process stops. If it does not stop, then I use kill -9 PID as last option. I will not kill PID 1, that is init/systemd, only orphan child's PID.
- Used for: Stopping leftover child processes (sir's assignment in notes).
- Example (notes): Assignment: "get commands to kill zombie process and orphan process" — no commands in notes, this is the answer.
- Follow-up: kill vs kill -9 difference? kill requests process to terminate cleanly; kill -9 forces it immediately.
- Must know: Yes · Asked: 0 · 📍 Notes only · not in recording

## 17. Interview script — monitor process, mail if stopped
- One-line: Loop over service list, ps -ef | grep service; if $? -ne 0, process stopped, send mail.
- Interview Q: Explain a script you have written. / Write a script to monitor processes and send email if process is stopped.
- Speak answer: I have written a script to monitor process. I keep service names in one variable, service="service1 service2 service3", and for loop takes one service at a time. Inside, ps -ef | grep "$i" checks whether that process is running. Then I check $? — if status is not equal to 0, grep did not find process, means process is stopped, so I send email using mail -s "$i stopped" saying pls take appropriate action. If status is 0, process is running, nothing to do.
- Used for: Interview explanation of real monitoring script.
- Example (notes): service="service1 service2 service3"; for i in $service; do ps -ef | grep "$i"; if [ $? -ne 0 ]; then echo "pls take appropriate action" | mail -s "$i stopped" abc@gmail.com; fi; done
- Follow-up: How often will this script run? Every minute through crontab — next point.
- Must know: Yes · Asked: 0 · 📍 Notes only · not in recording

## 18. Process monitor in crontab — every minute, grep self-match fix
- One-line: Schedule monitor script * * * * * in crontab; use grep -v grep so grep does not match itself.
- Interview Q: How do you schedule process monitor script? ps -ef | grep also shows grep process itself, how do you avoid it?
- Speak answer: I schedule monitor script in crontab with * * * * * and complete path of script, so it runs every minute and checks services continuously. One problem is ps -ef | grep "$i" can match grep's own process line also, then $? becomes 0 even if service is stopped. To avoid that, I write ps -ef | grep "$i" | grep -v grep, second grep removes grep's own line. Or I can use pgrep -f "$i" directly.
- Used for: Continuous monitoring without false "running" result.
- Example (notes): Schedule this script in crontab: * * * * * /home/ec2-user/script.sh
- Follow-up: Why complete path in crontab? Cron does not load our PATH fully, so script path should be complete.
- Must know: Yes · Asked: 0 · 📍 Notes only · not in recording

## 19. Functions — define once, call many times
- One-line: Function is a block of code with a name; define it once, call it by name whenever needed.
- Interview Q: What is a function in shell script? Why do we use functions?
- Speak answer: Function is a set of statements grouped under one name. Syntax is function name { statements }. We define function once in script, then call it by just writing its name, like factorial $i. If same logic is needed many times, instead of writing same code again and again, we write function once and call it. Script becomes short and easy to maintain.
- Used for: Reusing same logic many times in one script.
- Example (notes): function factorial { ... } and calling it as factorial $i inside for loop.
- Follow-up: Function vs calling another script? Function is inside same script; other script is separate file.
- Must know: Yes · Asked: 0 · 📍 Notes only · not in recording

## 20. Factorial using function — for set of numbers
- One-line: factorial function takes $1, while loop multiplies fact; for loop calls factorial $i for each argument.
- Interview Q: Write factorial script using function for a given set of numbers.
- Speak answer: I define function factorial. Inside function, num=$1 takes number passed to function, fact=1, while [ $num -gt 0 ] loop does fact=`expr $fact \* $num` and num=`expr $num - 1`. After loop, echo factorial of $1 is $fact. Below function, for i in $* loop calls factorial $i one by one, so passing 2 3 4 prints factorial of each number.
- Used for: Same factorial logic reused for many numbers.
- Example (notes): function factorial { num=$1; fact=1; while [ $num -gt 0 ]; do fact=`expr $fact \* $num`; num=`expr $num - 1`; done; echo "factorial of $i is $fact"; } — in notes echo uses $i, correct is $1, the number given to function.
- Follow-up: Why fact=1 before loop every time? Each call should start fresh, otherwise previous factorial value will continue.
- Must know: Yes · Asked: 0 · 📍 Notes only · not in recording

## 21. $1 inside function vs $1 of script
- One-line: Inside function, $1 means first argument passed to function, not first argument of script.
- Interview Q: In function, what does $1 mean? Is it same as script's $1?
- Speak answer: No, it is different. Script's $1 is first argument passed while running script. Inside function, $1 is first argument passed while calling function, like factorial 5 means inside function $1 is 5. Same way $# and $* inside function also belong to function arguments. That is why factorial function works for every i — each call, $1 changes to that i value.
- Used for: Passing values correctly to functions.
- Example (notes): for i in $*; do factorial $i; done — inside function num=$1 picks current i value.
- Follow-up: How to pass two values to function? Call like functionname value1 value2, inside use $1 and $2.
- Must know: Yes · Asked: 0 · 📍 Notes only · not in recording

## 22. Execute command/script on remote server — ssh
- One-line: ssh -i key.pem user@server2 "command" runs command on remote server without logging in manually.
- Interview Q: How do you execute a command or script on a remote server from your script?
- Speak answer: I use ssh with key file and remote user and server, and give command in double quotes. Like ssh -i key.pem user@server2 "ls -lrt" — it connects to server2, executes ls -lrt there, shows output here and comes back. Same way I can run a script present on remote server: ssh -i key.pem user@server2 "/home/ec2-user/scripts/big2.sh 3 4", arguments 3 and 4 are passed to that remote script.
- Used for: Running commands/scripts on other servers from one server.
- Example (notes): ssh -i key.pem user@server2 "/home/ec2-user/scripts/big2.sh 3 4" and ssh -i key.pem user@server2 "ls -lrt"
- Follow-up: Why command in double quotes? So complete command is sent and executed on remote server, not on local server.
- Must know: Yes · Asked: 0 · 📍 Notes only · not in recording

## 23. set +x and bash -x — stop / start debugging
- One-line: set -x starts step-by-step debug output, set +x stops it; bash -x script.sh debugs without editing script.
- Interview Q: How do you stop debug output? How do you debug script without modifying it?
- Speak answer: set -x inside script starts printing each command before execution. When I want debug output only for one part, I put set -x before that part and set +x after that part, then normal output only will come. If I don't want to edit script at all, I run bash -x script.sh from command line, same step-by-step output will come.
- Used for: Debugging only required portion of script.
- Example (notes): Notes give only "how to debug shell script: set -x" — set +x and bash -x are the missing pair.
- Follow-up: Debug output shows + sign before commands — what is that? It shows command is being traced by set -x.
- Must know: Yes · Asked: 0 · 📍 Notes only · not in recording

## 24. "$@" vs "$*" in for loop — quoted arguments
- One-line: for i in "$@" keeps each argument separate even if it has space; "$*" joins all arguments into one single string.
- Interview Q: Difference between "$@" and "$*" when used in for loop?
- Speak answer: Both give all arguments, difference comes with double quotes. for i in "$@" takes each argument separately, even if one argument has space inside double quotes, it stays as one value. for i in "$*" joins all arguments into one single string, so loop will execute only one time with full string. That is why for processing arguments one by one, "$@" is the correct choice.
- Used for: Handling arguments with spaces correctly.
- Example (notes): Notes list $* all args and $@ all args in array format — quoted behaviour in loop is the missing part.
- Follow-up: Without quotes, $* and $@ behave same — words split by space.
- Must know: Yes · Asked: 0 · 📍 Notes only · not in recording

## 25. String comparison correction — >= and <= do not work in [ ]
- One-line: In [ ], strings compare with = / == and != only; >= and <= are not valid there. -z checks empty string, -n checks non-empty.
- Interview Q: How do you compare strings in shell script? How do you check string is empty?
- Speak answer: For strings I use == for equal and != for not equal, like [ "$name" == "abc" ]. Greater-than-equal and less-than-equal symbols do not work for strings inside single square brackets, those are only written in notes by mistake — numeric comparison should use -ge and -le. To check string empty, I use [ -z "$var" ], true if length is zero. [ -n "$var" ] is true if string is non-empty.
- Used for: Correct string conditions in if.
- Example (notes): Notes list string comparison ==, >=, <=, != — >= and <= part is wrong, do not say it in interview.
- Follow-up: Why quotes around "$var" in [ -z "$var" ]? If var is empty, without quotes condition becomes incomplete and gives error.
- Must know: Yes · Asked: 0 · 📍 Notes only · not in recording

## 26. Menu again and again till exit — while true loop
- One-line: Put menu display, read opt and case inside while true loop; exit option breaks out with exit 0.
- Interview Q: Modify menu script to display menu again and again until exit option is explicitly chosen.
- Speak answer: Presently script executes one option and comes out. To repeat menu, I put complete menu, read opt and case statement inside while true loop. While true means loop runs continuously — after one option completes, loop goes back, menu displays again, user selects another option. Only when user selects exit option, exit 0 inside that case block comes out of script. Invalid option only echoes please select correct option, and menu shows again, script will not exit.
- Used for: Menu scripts where user does many tasks in one run (sir's assignment in notes).
- Example (notes): Assignment: "modify the script to display menu again and again until exit option is explicitly chosen" — no solution in notes, this is the answer.
- Follow-up: exit vs break here? break comes out of loop only; exit comes out of complete script.
- Must know: Yes · Asked: 0 · 📍 Notes only · not in recording

---

## Edit old item — Day 1 background script and fg

Add these corrections inside the existing Day 1 items in the app:

- **fg (Day 1):** fg takes job number, not PID — first run jobs to see job list, then fg %1 brings job 1 to foreground. Sir's notes write fg PID; in interview say fg %jobnumber.
- **Permission denied (Day 1):** chmod +x script.sh is enough and safer than chmod 777 — see Notes Extra point 1.

## Edit old item — Day 2 / Day 6 checkname and empty file

Add these variations inside the existing Day 2 and Day 6 items in the app:

- **Check link first (Day 2 / Day 6):** Check [ -L $name ] before [ -f $name ], because soft link pointing to a file also passes -f test and will wrongly print "file" instead of "link".
- **Empty file (Day 6):** [ -s file ] true means file exists and non-empty; opposite [ ! -s file ] true means file is empty or does not exist. -e only checks exists, empty file also exists.

## Edit old item — Day 4 environment variable and employee script

Add these variations inside the existing Day 4 items in the app:

- **export (Day 4):** export VAR=1234 sets and exports in one line; if variable already defined, export VAR also works. Exported variable goes from parent shell to child script; child script cannot change parent shell's variable back.
- **Employee age (Day 4):** Sir's notes say age more than 50 and log_odd/log_even names; class used age more than 40 and odd_log/even_log. In interview, say threshold as given in question, pass it as argument instead of hard-coding.

## Edit old item — Day 4 crontab date and weekday together

Add this correction inside the existing Day 4 crontab items in the app:

- **Date + weekday in cron (Day 4):** If both date field and day-of-week field are given, cron runs when either one matches (OR), not both. So 30 11 04 07 01 runs on 4th July and also on every Monday in July. For only 4th July 11:30am, write 30 11 04 07 * with star in weekday field. Same for sir's notes example 15 18 04 07 01.

## Edit old item — Day 6 sorting, second biggest and calculator exit

Add these variations inside the existing Day 6 items in the app:

- **sort -n (Day 6):** For numbers always use sort -n (numeric sort). Plain sort is alphabetical, it will put 10 before 2. Second biggest full command: echo $* | tr ' ' '\n' | sort -n | tail -2 | head -1. Add uniq after sort -n if duplicate biggest should count only once.
- **Calculator exit (Day 6):** Sir's notes menu shows 5) Exit but there is no 5) block, so pressing 5 falls into *) invalid. Add proper block: 5) exit 0 ;; and keep *) only for invalid option.
