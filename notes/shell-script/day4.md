# Shell Script Day 4 — Learning List

Topic: Shell Script · Class day: Day 4
Source: Day 4 class recording + sir's notes (shell-script-1.txt). Examples below are as sir showed in class.

## 1. Local variable vs default variable — scope only inside script
- One-line: Variables we define in a script are local to that script; $1, $2 are default shell variables for arguments.
- Interview Q: Can we access script variables outside the script? What is $1?
- Speak answer: No. Whatever variables we define inside the script, like num and fact, are available only inside that shell script. Outside the script those values are not valid. $1 is a default shell variable, it means first argument we pass. We cannot rename $1 to var1 and expect it to print first argument; only $1 takes first argument. Our own variable we can name anything, like num, var1, var2, and use it as $num.
- Used for: Understanding scope of variables.
- Example (class): num5.sh / fact.sh — num and fact defined inside script; $1 is first argument.
- Follow-up: What are local variables? Variables whose scope is only inside the script.
- Must know: Yes · Asked: 0 · 📍 Recording 00:07

## 2. Environment variable — export your own variable
- One-line: Environment variable is global; use export to define your own and use it anywhere.
- Interview Q: What is environment variable? How do you set environment variables?
- Speak answer: Environment variable can be used anywhere, not only inside one script. To define our own, we use export command, like export VAR=1234. After that, wherever we print $VAR, value will be 1234 only. If we want to use it inside a shell script, export that variable name, then we can use that environment variable inside the script.
- Used for: Sharing a value globally, across scripts/subshell.
- Example (class): export VAR=1234 — print it anywhere, value is 1234.
- Follow-up: How is it different from local variable? Local is only inside script, environment/global can be used anywhere.
- Must know: Yes · Asked: 0 · 📍 Recording 03:12

## 3. Default environment variables — env, $PATH, $SHELL
- One-line: System already has default environment variables like PATH and SHELL; env lists all of them.
- Interview Q: How do you list all environment variables?
- Speak answer: We have default environment variables in the system, defined by the system only, like PATH and SHELL. Type env command, it will show all default environment variables. Our own exported VAR also gets added and can be seen in env list.
- Used for: Checking available environment variables and their values.
- Example (class): echo $PATH; env showed default variables plus VAR=1234 added by sir.
- Follow-up: How do you check default shell? echo $SHELL.
- Must know: Yes · Asked: 0 · 📍 Recording 03:57

## 4. Exported variable is only for the session — .bashrc for permanent
- One-line: Export in session goes away after logout/restart; put export in .bashrc to set it on every login.
- Interview Q: How do you make environment variable available always, on every login?
- Speak answer: If we export VAR=1234 in the session, it will not be there if system is restarted or session is closed. After logout and login again we need to set it again. If we don't want to set it every time, put the export command in .bashrc file. Whenever we log in, VAR value will be set automatically. That is why we use .bashrc to set environment variables; user-specific environment variables are already put there, like export PATH.
- Used for: Making environment variable permanent for the user.
- Example (class): export VAR=1234 put in .bashrc — on every login VAR is 1234.
- Must know: Yes · Asked: 0 · 📍 Recording 04:33

## 5. Overwriting a variable — latest value is taken
- One-line: If same variable is assigned again, latest/overwritten value is taken.
- Interview Q: Environment variable is 1234, inside script same variable is given different value. Which value prints?
- Speak answer: If we overwrite it, it will take overwritten value. If we don't overwrite inside script, it takes same global value. This is variable behaviour: num=$1, below that num is assigned again, latest value will be considered. Same with export also, last value we give will be set because we are overwriting every time.
- Used for: Understanding why variable value changes in script.
- Example (class): VAR printing 1234 first, after overwriting inside script it took new value; num decrementing in loop takes latest value.
- Follow-up: How to escape special characters like $#, $*? Use backslash \ before them.
- Must know: Yes · Asked: 0 · 📍 Recording 07:22

## 6. Script — segregate odd lines and even lines
- One-line: Pass file to script, read it line by line, odd lines to one file and even lines to another file.
- Interview Q: Write a script to segregate odd lines into log_odd and even lines into log_even.
- Speak answer: Pass the file as argument to script. First line is odd, store in separate file; second line is even, store in another file. Check line by line, so we need to read that file line by line using while read line.
- Used for: Separating lines of a file based on line number.
- Example (class): odd_even.sh with big2.sh file passed to it; sir's notes: log_odd and log_even files.
- Must know: Yes · Asked: 0 · 📍 Recording 12:05

## 7. while read line — read file line by line, done < $1
- One-line: while read line; do ... done < $1 reads the passed file one line at a time into variable line.
- Interview Q: How do you read a file line by line in shell script?
- Speak answer: Use while read line loop. Before loop put num=1 because first line is line number 1. Write do, then our checking code, then done < $1. $1 is file name we pass as argument, it will be replaced with that file name. This syntax will read any file line by line, one line at a time, whole line stored in variable line.
- Used for: Processing every line of a file in a script.
- Example (class): while read line; do ... done < $1 in odd_even.sh.
- Must know: Yes · Asked: 0 · 📍 Recording 14:00

## 8. Check odd or even — remainder when divided by 2
- One-line: Divide line number by 2; remainder 1 means odd, remainder 0 means even.
- Interview Q: How do you check whether a line/number is odd or even in script?
- Speak answer: If number is divisible by 2, remainder becomes zero, that is even number. Any odd number divided by 2 gives remainder 1. So dividing by 2 we get only two remainders, 0 or 1. Use expr with percent symbol for remainder: expr $num % 2. Percent means mod, remainder.
- Used for: Odd/even checking logic.
- Example (class): 1 divided by 2 remainder 1 (odd), 2 divided by 2 remainder 0 (even), 3 divided by 2 remainder 1.
- Must know: Yes · Asked: 0 · 📍 Recording 15:18

## 9. Backquotes — store output of a command in a variable
- One-line: To collect output of a command in a variable, put command in backquotes.
- Interview Q: How do you store output of a command in a variable?
- Speak answer: Use backquotes. Like rem=`expr $num % 2` — output of expr command, the remainder, will be stored in variable rem. If remainder is 0 it stores 0, if 1 it stores 1.
- Used for: Saving command output for checking/using later in script.
- Variations: status=`expr $number % 2` in sir's notes, same logic with variable name status.
- Example (class): rem=`expr $num % 2`
- Must know: Yes · Asked: 0 · 📍 Recording 16:57

## 10. if remainder is 1 append to odd log, else even log — >>
- One-line: If [ $rem -eq 1 ], echo "$line" >> odd_log, else echo "$line" >> even_log.
- Interview Q: In odd/even script, how do you store lines into separate files?
- Speak answer: Check if remainder is equal to 1. If condition is true, it is odd line, append whole line to odd log file using >>. Else it must be remainder 0, even line, append line to even log file. We use >> to append, so previous lines are not overwritten.
- Used for: Writing each line into correct output file.
- Example (class): First line, num=1, remainder 1, stored in odd_log; second line, num=2, remainder 0, condition false, stored in even_log.
- Must know: Yes · Asked: 0 · 📍 Recording 18:00

## 11. Increment counter — num=`expr $num + 1`
- One-line: After each line, increment num by 1 so it matches next line number.
- Interview Q: Why do we increment num in odd/even script?
- Speak answer: While loop automatically reads second line next, but we don't have count whether it is second line or not. So we increment num using num=`expr $num + 1` and assign back to same num. Now num value becomes 2 when second line is read. This way num always matches line number.
- Used for: Keeping line-number count while reading file.
- Example (class): num starts 1 for first line, becomes 2 for second line, and so on.
- Must know: Yes · Asked: 0 · 📍 Recording 19:57

## 12. Run odd/even script — display logs and delete temp files
- One-line: chmod 777, run script with file, cat odd/even logs to display, then rm those log files.
- Interview Q: How do you verify odd/even script output?
- Speak answer: Change permission chmod 777 odd_even.sh and run ./odd_even.sh big2.sh. It creates odd and even log files. In script we display with echo "odd lines", cat odd_log, echo "even lines", cat even_log, and then delete those files with rm odd_log even_log, because they are temporary.
- Used for: Checking output and cleaning temporary files created by script.
- Example (class): Running on big2.sh separated odd lines and even lines and displayed both.
- Must know: Yes · Asked: 0 · 📍 Recording 21:13

## 13. Verify with line numbers — cat -n file > log3
- One-line: Without line numbers it is difficult to identify odd/even, so add line numbers and check.
- Interview Q: How did sir verify odd/even separation is correct?
- Speak answer: Run cat -n big2.sh and redirect to another file log3, so log3 has lines with line numbers. Pass log3 to odd/even script. Then we can clearly see these are odd lines and these are even lines with their numbers.
- Used for: Verifying line-based script output.
- Example (class): cat -n big2.sh > log3, then passed log3 to script.
- Must know: No · Asked: 0 · 📍 Recording 23:26

## 14. Script task — employee names whose age is more than 40
- One-line: From data file with NAME EMPID AGE, print only names of employees with age more than 40.
- Interview Q: Write a script to list employee names if their age is more than 40.
- Speak answer: We have data file with name, employee ID and age. There can be lot of data in this file. Read file line by line, leave first header line, cut age column from each line, check if age is more than 40, if yes print name column, otherwise leave it.
- Used for: Filtering records from a data file based on a column value.
- Example (class): ABCD age 46, XYZA age 56, AJAY age 38, VIJAY age 28 type data; names above 40 should print. Sir's notes have same script for age more than 50.
- Must know: Yes · Asked: 0 · 📍 Recording 24:57

## 15. Delete header line — sed '1d' $1 > temp
- One-line: sed '1d' deletes first line; store remaining lines in temp file.
- Interview Q: Data file has header NAME EMPID AGE. How do you skip it in script?
- Speak answer: We don't want first line, header. Use sed '1d' $1 > temp. $1 is data file passed as argument. This deletes first line and rest of the lines are stored in temp file. Then read temp file line by line, it has only data, no header.
- Used for: Skipping header before processing data.
- Example (class): sed '1d' $1 > temp5 in checkage.sh; sir changed temp name because temp1 was already a directory, and temp file is deleted after use.
- Follow-up: Can we start num=2 from second line instead? Sir said then one more loop is needed; sed way is simpler.
- Must know: Yes · Asked: 0 · 📍 Recording 30:39

## 16. Cut age column with awk and store in variable age
- One-line: age=`echo "$line" | awk -F " " '{print $3}'` cuts third column and stores it in age.
- Interview Q: How do you cut third column from a line and store it in a variable?
- Speak answer: In while read line loop, whole line is stored in line variable. Echo "$line" and pipe it to awk command: awk -F " " '{print $3}'. It cuts third column, age. To store output of this whole command in a variable, use backquotes: age=`echo "$line" | awk -F " " '{print $3}'`. Right-hand side expression executes first and assigns to left-hand side variable.
- Used for: Extracting one column value from each line.
- Variations: $NF also can be used for last column, sir said.
- Example (class): First data line, third column age cut and stored in age variable.
- Must know: Yes · Asked: 0 · 📍 Recording 33:28

## 17. If age > 40, print name column $1
- One-line: if [ $age -gt 40 ]; then echo "$line" | awk -F " " '{print $1}'; fi
- Interview Q: How do you print only name if age condition is true?
- Speak answer: Check if [ $age -gt 40 ]. If age is more than 40 condition becomes success, go inside and cut first column from same line using awk '{print $1}' and print it. If age is less, condition fails, nothing prints. Then loop goes back, reads second line, overwrites line variable, cuts age again and checks. Till end of file it will do this.
- Used for: Printing selected column only for matching records.
- Example (class): checkage.sh printed ABCD and XYZA, whose age is more than 40.
- Must know: Yes · Asked: 0 · 📍 Recording 34:57

## 18. Pass age also as argument $2 — don't hard-code
- One-line: Instead of hard-coding 40 in script, pass age from command line as $2 and compare with $2.
- Interview Q: How do you make age script work for any age given at run time?
- Speak answer: Pass data file and age both in command line, like ./checkage.sh datafile 25. Inside script change 40 to $2, if [ $age -gt $2 ]. If we pass 25, employees age more than 25 will print; pass 30, more than 30 will print; pass 50, only one person above 50 printed. Instead of hard-coding inside script, we pass it from command line.
- Used for: Making script reusable for different values without editing.
- Example (class): Passing 25, 30, 40, 50 gave different name lists from same script.
- Must know: Yes · Asked: 0 · 📍 Recording 38:00

## 19. Assignment — age between 30 and 50
- One-line: Pass data file, lower limit and upper limit; print names if age is between 30 and 50 using AND.
- Interview Q: Write/modify script to list employees whose age is between 30 and 50.
- Speak answer: Sir gave this as assignment to modify the script. Pass data file, lower limit 30 and upper limit 50 as arguments. In if condition use AND operator, check age greater than lower limit and age less than upper limit, then print name. Same way employees for a given age is also in sir's notes as assignment.
- Used for: Range checking with two conditions.
- Example (class): Assignment given before break; solution not shown in this class. Sir's notes: "find employees if their age is between 30 and 50" and "employees for given age".
- Must know: Yes · Asked: 0 · 📍 Recording 43:30

## 20. Disk full — cannot login, monitor disk size
- One-line: If disk/memory reaches 100% on server, we cannot login; so monitor and get email at 90%.
- Interview Q: You have username and password but cannot login to server. What could be issue?
- Speak answer: If memory/disk is 100% on that server, we can't login to that server. So we need to monitor disk size. When it reaches 80% or 90%, we should get email notification, then we can take action: delete unwanted data on server or increase disk size/storage.
- Used for: Real-time server monitoring scenario, interview script.
- Example (class): Logged in 10 minutes back, now not able to login, password correct — disk reached 100%.
- Must know: Yes · Asked: 0 · 📍 Recording 55:39

## 21. Check disk size — df -h .
- One-line: df -h . shows current disk size, used, available and usage percentage.
- Interview Q: How do you check disk size in script?
- Speak answer: Use df -h . command. Dot means present/current disk. It shows total size, used, available and usage percentage. In class total 8.8G, used 1.6G, available 7.3G, usage only 18%. This percentage parameter we need to check; when it reaches 90%, email should go.
- Used for: Getting disk usage percentage to monitor.
- Example (class): df -h . showed 18% usage.
- Must know: Yes · Asked: 0 · 📍 Recording 61:21

## 22. Cut percentage value — tail -1, awk $(NF-1), sed remove %
- One-line: disk_size=`df -h . | tail -1 | awk -F " " '{print $(NF-1)}' | sed 's/%//g'` gives only number like 18.
- Interview Q: How do you extract only disk usage number in script?
- Speak answer: df -h . output last line has percentage, take tail -1. Second last column is percentage, cut it with awk -F " " '{print $(NF-1)}'. It gives 18% with percent symbol. Remove percent using sed 's/%//g', replace % with nothing, so only 18 prints. Store whole command output in variable using backquotes: disk_size=`...`. Then echo $disk_size gives 18.
- Used for: Getting numeric value for comparison in if condition.
- Example (class): 18% became only 18 after sed; sir's notes checksize.sh uses size variable same way.
- Must know: Yes · Asked: 0 · 📍 Recording 62:57

## 23. Disk-size interview script — if > 90 send email
- One-line: If [ $disk_size -gt 90 ], send email notification "disk size reached 90%, please take appropriate action".
- Interview Q: Explain a script you have written in your project.
- Speak answer: I have written a script to check disk size. It checks disk usage using df -h, cuts percentage value and stores in variable. If disk size is more than 90%, it sends email notification saying disk size reached 90%, please take appropriate action. Then we can go to server, delete unwanted data or increase storage.
- Used for: Interview explanation and real monitoring.
- Example (class): check_disk_size.sh / checksize.sh in sir's notes: if [ $size -gt 90 ]; then mail...; fi
- Must know: Yes · Asked: 0 · 📍 Recording 64:50

## 24. mail / mailx command — -s subject, -c cc, to list
- One-line: mail -s "subject" -c "abc@gmail.com" xyz@gmail.com sends mail with subject and cc.
- Interview Q: How do you send email from shell script?
- Speak answer: We have mail command, mail or mailx both are same. Use -s for subject, write subject inside quotes. Use -c for carbon copy, cc email ID. Then give to email ID. Like mail -s "disk reached 90% take appropriate action" -c "abc@gmail.com" xyz@gmail.com. This will send email.
- Used for: Sending email notification from script.
- Example (class): Subject "disk size reached 90 percent", cc abc@gmail.com, to xyz@gmail.com.
- Must know: Yes · Asked: 0 · 📍 Recording 65:45

## 25. Body of email — cat file pipe, < file, or echo pipe
- One-line: Body can come from a file using cat file | mail, mail < file, or echo "..." | mail.
- Interview Q: How do you write body of email in mail command?
- Speak answer: Write body content in a file, then cat filename | mail -s "subject" -c "abc@gmail.com" xyz@gmail.com, whatever is in file will go to body of email. Or mail ... < filename, less-than symbol with file. Or echo command: echo "disk size reached 90 percent, please take action" | mail ..., whatever we print in echo will go to body. For multiple people, separate email IDs by comma, in to list and also in cc.
- Used for: Adding message body and multiple receivers.
- Variations: echo -e "Hi,\n body of the mail" | mail ... in sir's notes; xyz@gmail.com,ajay@gmail.com for multiple to IDs.
- Example (class): echo body piped to mail; multiple IDs separated by comma.
- Must know: Yes · Asked: 0 · 📍 Recording 66:57

## 26. Mail needs SMTP — test script with echo and lower threshold
- One-line: Mail will not work without SMTP configuration; for testing comment mail line and use echo.
- Interview Q: Why mail command did not work in class? How did sir test disk script?
- Speak answer: This will not work because we need to configure SMTP. So sir commented mail line and put echo statement "disk size reached 90 percent" for testing. Present usage is 18%, checking greater than 18 will not print because it is equal, not greater. For testing put threshold 17, then condition true and echo prints. In real use put 90.
- Used for: Testing script logic without actual mail setup.
- Example (class): chmod 777 check_disk_size.sh, run with 17 threshold printed message; with 90 it prints nothing at 18% usage.
- Must know: Yes · Asked: 0 · 📍 Recording 70:43

## 27. Why scheduler — crontab to run script automatically
- One-line: We don't know when disk reaches 90%, so schedule script to run automatically using crontab scheduler.
- Interview Q: How do you run a script automatically at a particular time, like 3 AM?
- Speak answer: If we run script manually once, after five minutes disk may reach 90% and we will not know. Background run also runs only once. We cannot wake up at 3 AM and run script. For that we have schedulers; famous scheduler in Linux is crontab. Using crontab we can schedule script to run at particular time automatically.
- Used for: Automatic repeated/timed script execution.
- Example (class): Disk check script should run every minute; if less than 90% nothing happens, if more than 90% email comes.
- Must know: Yes · Asked: 0 · 📍 Recording 72:28

## 28. crontab -e and crontab -l — five fields
- One-line: crontab -e edits cron jobs, crontab -l lists them; five fields are minute hour date month day-of-week.
- Interview Q: How do you schedule a script in crontab? What are five stars?
- Speak answer: Command is crontab -e to edit crontab, crontab -l to list cron jobs. There are five stars/fields: first minute, second hour, third date, fourth month, fifth day of week, not year. After five fields give complete path of script. Day of week numbers: 00 Sunday, 01 Monday, 02 Tuesday, 03 Wednesday, 04 Thursday, 05 Friday, 06 Saturday.
- Used for: Writing cron job schedule correctly.
- Example (class): Today 10:30 AM, date 14, month 08, Wednesday 03 — 30 10 14 08 03 complete-path-of-script.
- Must know: Yes · Asked: 0 · 📍 Recording 74:14

## 29. Cron demo — script runs in background, redirect output to file
- One-line: Cron runs script in background; redirect output > log file to know whether it ran.
- Interview Q: How do you know cron script actually ran?
- Speak answer: Sir scheduled big2.sh in crontab with complete path and two numbers, and redirected output to a file log1234 using > symbol. At scheduled minute file got created with output "9 is big", that means script ran. If we don't redirect output, script runs in background and we can't see output at all. Greater-than is only for storing output; if we don't want to collect output, no need to give it.
- Used for: Verifying cron execution and storing output.
- Example (class): fact.sh scheduled at 21st minute, log_fact file created exactly at that time with factorial of 5 is 120. File created as root user because sir used sudo crontab.
- Follow-up: Can we write many cron jobs? Yes, hundreds of cron jobs/scripts in same crontab, one job per line; crontab -l lists them, edit like vi.
- Must know: Yes · Asked: 0 · 📍 Recording 78:06

## 30. Schedule specific date/time — 24-hour format
- One-line: Give minute hour date month day-of-week; PM time in 24-hour format, 6:15 PM is 18.
- Interview Q: Schedule script tomorrow at 6:15 PM.
- Speak answer: First minute 15, hour 18 because it is 24-hour format, 6 PM means 18. Then date 15, month 08, day of week 04, then complete path of script: 15 18 15 08 04 /path/script.sh.
- Used for: One-time/date-specific scheduling.
- Variations: Sir's notes: 11:30 AM on 4th July — 30 11 04 07 01 /home/ec2-user/scripts.sh; 5:15 PM every day — 15 17 * * *.
- Example (class): Tomorrow 6:15 PM schedule worked out in class.
- Must know: Yes · Asked: 0 · 📍 Recording 88:52

## 31. Star means anything — Friday only, comma days, range Monday to Friday
- One-line: * means anything/every; comma gives selected days 01,05; hyphen gives range 01-05.
- Interview Q: Schedule script every Friday 7:45 PM; Monday and Friday; Monday to Friday.
- Speak answer: For every Friday 7:45 PM: minute 45, hour 19, date star, month star, day of week 05, script path. Star means it can be anything, date and month anything, but it will run only on Friday. Monday and Friday: put 01,05 in day-of-week. Monday, Wednesday, Friday: 01,03,05. Monday to Friday: put range 01-05, it will run all five days Monday to Friday.
- Used for: Weekly day-based scheduling.
- Variations: Sir's notes: Tuesday 7:30 PM — 30 19 * * 02; Monday and Friday 4:30 PM — 30 16 * * 01,05; Monday to Friday 4:30 PM — 30 16 * * 01-05.
- Example (class): 45 19 * * 05 script path for Friday only.
- Must know: Yes · Asked: 0 · 📍 Recording 90:02

## 32. Every N minutes — */30, */5, */2 and every minute * * * * *
- One-line: */30 means every 30 minutes, */5 every 5 minutes; all stars means every minute every day.
- Interview Q: Schedule script every 30 minutes on Monday; every minute every day.
- Speak answer: For every 30 minutes use star slash 30 in minute field: */30 * * * 01 script path, only on Monday. Writing 00,30 is not correct syntax for this. Every 5 minutes: */5, every 2 minutes: */2. For disk check script we need every minute: * * * * * complete-path-of-script. Star means every minute, every hour, every date, every month, every day. */1 also same as star.
- Used for: Frequent monitoring scripts like disk check.
- Variations: Sir's notes: every 30 mins Wednesday — */30 * * * 03; every 5 mins Monday — */5 * * * 01; every minute — * * * * *.
- Example (class): Check disk size script scheduled every minute; if more than 90% email, otherwise nothing.
- Must know: Yes · Asked: 0 · 📍 Recording 93:48

## 33. First of every month and last day of month problem
- One-line: First of month: date field 01, month star; last day is tricky because month ends on 28/30/31.
- Interview Q: Schedule script on 1st of every month at 11:45 AM. How about last day of every month?
- Speak answer: For 1st of every month 11:45 AM: 45 11 01 * * script path. Date is 01, month can be anything star, day can be anything star, it will run on first of every month. Last day of month at 2:35 PM is difficult because last day may be 28, 30 or 31. Putting 28-31 will run on all those days. One idea discussed: check tomorrow's date, if tomorrow is first of next month, today is last day; for that separate checking logic/variable is needed. Sir left this as thinking point, no final cron expression given.
- Used for: Monthly scheduling.
- Variations: Sir's notes: 1st of every month 11:30 AM — 30 11 01 * *; last day of every month listed without expression.
- Example (class): Salary example, first of every month.
- Must know: Yes · Asked: 0 · 📍 Recording 98:13

---
Next: Go through environment variables, odd/even script, employee age script, disk-size + mail script and crontab scheduling. Upload handwritten notes pictures to cross-check examples and add page numbers.
Notes check: sir's notes say employees age more than 50 and log_odd/log_even, class used age more than 40 and odd_log/even_log; notes name checksize.sh, class used check_disk_size.sh. Age-between-30-and-50 and last-day-of-month cron were given/discussed without final solution in class.
