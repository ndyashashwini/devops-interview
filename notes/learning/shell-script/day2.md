# Shell Script Day 2 — Learning List

Topic: Shell Script · Class day: Day 2
Source: Day 2 class recording + sir's notes (shell-script-1.txt). Examples below are as sir showed in class.

## 1. Condition statement — if
- One-line: if is the condition statement in shell script, like condition statements in other programming languages.
- Interview Q: What is the condition statement in shell script?
- Speak answer: In shell script, if is the condition statement. We write the condition inside square brackets, and based on whether the condition is true or false, the script decides which statement to execute.
- Used for: Taking decisions inside a script.
- Example (class): Sir started Day 2 with condition statement after revising arguments and special variables from Day 1.
- Must know: Yes · Asked: 0 · 📍 Recording 01:25

## 2. Simple if — if [ condition ]; then ... fi
- One-line: If condition inside [ ] is true, statement runs; if false, script goes out of if without running it.
- Interview Q: Write the syntax of simple if statement.
- Speak answer: Simple if syntax is: if [ condition ], then statement, fi. If the condition inside square bracket is true, it will execute the statement. If condition is false, it will go out of the if statement, it will not go inside the if statement at all. Fi is end of if statement.
- Used for: Running a statement only when condition is true.
- Variations: then can be written on same line with semicolon: if [ condition ]; then.
- Example (class): if [ condition ] / then / statement / fi (sir's notes).
- Follow-up: What is fi? End of if statement — fi is if written reverse.
- Must know: Yes · Asked: 0 · 📍 Recording 01:26

## 3. if...else — true statement1, false statement2
- One-line: Condition true runs statement1, condition false runs else statement2, then comes out.
- Interview Q: Write if-else syntax in shell script.
- Speak answer: In if-else, if condition is true it will execute statement1 and come out of the if statement. If condition is false, it will go to the else statement, execute statement2 and come out. Only one of the two statements runs.
- Used for: Two-way decision — one action for true, another for false.
- Example (class): if [ condition ] / then / statement1 / else / statement2 / fi (sir's notes).
- Must know: Yes · Asked: 0 · 📍 Recording 02:34

## 4. elif — check multiple conditions in same if
- One-line: elif checks one more condition when previous condition is false; last else runs if all conditions fail.
- Interview Q: How do you check multiple conditions in shell script?
- Speak answer: To check multiple conditions in the same if statement we use elif. If first condition is true, it executes that statement and comes out, it will not check below conditions. If it is false, only then it goes to elif and checks next condition. If all conditions fail, else statement will execute. Fi is end of if statement.
- Used for: Checking condition after condition, like biggest of three numbers.
- Variations: We can write many elif conditions — condition1, condition2, condition3 — and last one else.
- Example (class): if condition1 then statement1, elif condition2 then statement2, elif condition3 then statement3, else statement4, fi.
- Must know: Yes · Asked: 0 · 📍 Recording 03:15

## 5. Script — check given number is 5 or not (num5.sh)
- One-line: if [ $1 -eq 5 ] prints "$1 is five", else prints "$1 is not five".
- Interview Q: Write a script to check given number is 5 or not.
- Speak answer: Script name is num5.sh. First line is shebang, it invokes bash shell. Then if [ $1 -eq 5 ], then echo "$1 is five", else echo "$1 is not five", fi. Whatever number we pass, if it is equal to five condition becomes true and it prints is five, otherwise it prints is not five.
- Used for: Checking one passed value against a fixed value.
- Example (class): ./num5.sh 5 printed 5 is five; passing 7 printed 7 is not five.
- Follow-up: What if shebang is not written? It uses default shell.
- Must know: Yes · Asked: 0 · 📍 Recording 07:48

## 6. Numeric comparison operators — -eq -ne -gt -ge -lt -le
- One-line: For numbers use -eq equal, -ne not equal, -gt greater than, -ge greater than or equal, -lt less than, -le less than or equal.
- Interview Q: What are numeric comparison operators in shell script?
- Speak answer: For numeric comparison we use -eq for equals, -ne for not equal to, -gt for greater than, -ge for greater than or equal to, -lt for less than and -le for less than or equal to. These are used inside square brackets in if condition.
- Used for: Comparing numbers in if condition.
- Example (class): [ $1 -eq 5 ] in num5.sh, [ $1 -gt $2 ] in biggest of two script.
- Must know: Yes · Asked: 0 · 📍 Recording 10:21

## 7. Character/string comparison — == and !=
- One-line: Numeric operators are for numbers; for characters/strings sir showed symbols like == for equal and != for not equal.
- Interview Q: How do you compare strings/characters in shell script?
- Speak answer: -eq, -gt type operators we use for numerics. Suppose we are comparing characters or strings, we use symbols like == for equal to and != for not equal to.
- Used for: Comparing names/words in if condition.
- Example (class): Sir showed character symbols on screen while explaining numeric operators for biggest of two numbers.
- Must know: Yes · Asked: 0 · 📍 Recording 10:57

## 8. Script — biggest of two numbers (big2.sh)
- One-line: if [ $1 -gt $2 ] prints "$1 is big", else prints "$2 is big".
- Interview Q: Write a script to find biggest of two numbers.
- Speak answer: Script name is big2.sh, we pass two arguments. Condition is if [ $1 -gt $2 ], then echo "$1 is big", else echo "$2 is big", fi. If first number is greater than second number condition becomes true and it prints first is big and comes out. Otherwise condition is false, it executes else and prints second is big.
- Used for: Comparing two passed numbers.
- Example (class): Passing 4 and 6 — 4 greater than 6 is false, so it printed 6 is big. Passing 7 and 3 — condition true, printed 7 is big.
- Must know: Yes · Asked: 0 · 📍 Recording 13:00

## 9. Biggest of two — what if both numbers are equal?
- One-line: With only -gt, equal numbers print one of the numbers; write a separate condition to print "both numbers are equal".
- Interview Q: In biggest of two script, what happens if both numbers are equal?
- Speak answer: If both are equal, $1 -gt $2 condition becomes false, so it will print one of the numbers from else part. To tell user numbers are equal, we need to write a separate condition to check whether numbers are equal or not, and print a message saying both numbers are equal. Only using -ge also will not tell us numbers are equal.
- Used for: Handling equal-number case correctly.
- Example (class): Student asked "what if both are equal" for big2.sh; sir said write one more condition for equal check.
- Must know: Yes · Asked: 0 · 📍 Recording 14:28

## 10. Script works only with complete path, commands work anywhere
- One-line: ls/pwd work in any path, but our script needs complete path outside its folder — sir's question: make script work like a command.
- Interview Q: Why does ls work anywhere but your script does not?
- Speak answer: If I type ls command or pwd command anywhere, in any path, they will work. But if I try to execute big2.sh from another path, it says no such file or directory, we need to give complete path of the script. Sir then showed how to make our script also work like a command from anywhere.
- Used for: Understanding why PATH is needed for our scripts.
- Example (class): big2.sh from outside folder gave no such file or directory; with complete path of script it got executed.
- Must know: Yes · Asked: 0 · 📍 Recording 16:21

## 11. which ls — commands are in /usr/bin
- One-line: which ls shows /usr/bin/ls; commands we type are present in /usr/bin, each command also has logic inside it.
- Interview Q: Where is ls command present? How do you check?
- Speak answer: There is a command called which. If we type which ls, it shows /usr/bin/ls. That means ls command is there in /usr/bin, and it also has a logic inside it, like our script has logic to find biggest of two numbers. Whatever commands we type, they are all present there; if they are not present there, they will not work.
- Used for: Finding where a command is present.
- Variations: which pwd, which find — same way check any command location.
- Example (class): which ls and which pwd showed /usr/bin path; cd /usr/bin and ls showed all commands there.
- Must know: Yes · Asked: 0 · 📍 Recording 17:42

## 12. Local variable — scope only inside script
- One-line: Variable defined inside script can be printed only inside script, not outside.
- Interview Q: Can you access a script variable outside the script?
- Speak answer: If we define var=123 inside example1.sh, we can print $var only inside the script. Outside the script we cannot print its value. Scope of that variable is only inside that script. These are local variables, normal variables.
- Used for: Understanding variable scope.
- Example (class): var=123 inside example1.sh; echo $var outside script did not print 123.
- Must know: Yes · Asked: 0 · 📍 Recording 19:32

## 13. Environment variable — global, exported to subshell
- One-line: Environment variables are global variables, can be accessed anywhere in system, inside script and outside script, and can be exported to subshell.
- Interview Q: What is an environment variable?
- Speak answer: Environment variable is a variable which can be exported to subshell. These are global variables — we can access those variables anywhere in the system, inside the script also, outside the script also. Anywhere we print environment variable value, it will print same value throughout the system.
- Used for: Values needed everywhere, like PATH and SHELL.
- Example (class): $PATH value is same inside shell script and outside script.
- Follow-up: How do you set environment variables? Sir asked this in notes; in class he showed adding script path to PATH variable.
- Must know: Yes · Asked: 0 · 📍 Recording 21:14

## 14. env — list default environment variables
- One-line: env command lists all default/system environment variables; normally they are in CAPS like $PATH, $SHELL, $HOSTNAME, $USER.
- Interview Q: How do you list environment variables? How do you check default shell?
- Speak answer: System already has default environment variables defined by system itself. If we type env, it will list all system environment variables. Normally environment variables are in caps — $PATH, $SHELL, $HOSTNAME, $USER. Echo $SHELL tells which shell we use, the default shell.
- Used for: Seeing system variables and default shell.
- Example (class): env printed all default variables; echo $PATH printed path value.
- Must know: Yes · Asked: 0 · 📍 Recording 22:28

## 15. $PATH — if /usr/bin removed, ls also will not work
- One-line: $PATH holds paths where system searches for commands; remove /usr/bin from PATH and ls command also will not work.
- Interview Q: What is PATH variable? What happens if /usr/bin is removed from PATH?
- Speak answer: $PATH is a default environment variable holding different paths separated by colon. /usr/bin path should be there in PATH variable, that is why ls works from anywhere. If we remove /usr/bin from PATH variable, ls command also will not work, no other commands will work — then we need to give complete path like /usr/bin/ls.
- Used for: Making commands/scripts found from any path.
- Example (class): echo $PATH showed /usr/bin in it; sir explained removing it breaks ls also.
- Must know: Yes · Asked: 0 · 📍 Recording 24:07

## 16. Add script path to PATH — script works like a command
- One-line: Append script folder path to existing PATH with colon: PATH="$PATH:/home/ec2-user/shellscripts" type value, then script works from any path.
- Interview Q: How do you make your script work like a command from anywhere?
- Speak answer: I want my script to work like a command, so I add location of scripts to PATH variable. We retain existing PATH as it is and append our script path with colon — PATH="$PATH:<script path>". Meaning, to existing path I am appending my scripts path also, so that path is available throughout the system. Then go to any path, just type big2.sh 4 5, no need to give ./, no need to give path, it will work like a command.
- Used for: Running our scripts from anywhere, even giving to a person who doesn't know scripting.
- Variations: Remove .sh also possible — just big2 as a command name, if script file is named like that.
- Example (class): After adding shellscripts path to PATH, big2.sh 4 5 worked from a path where no script was present, and example script also worked like a command.
- Must know: Yes · Asked: 0 · 📍 Recording 25:04

## 17. Remove script path from PATH — command not found
- One-line: If script path is removed from PATH, running script like command gives "command not found"; complete path still works.
- Interview Q: Script was working like command, now it says command not found. Why?
- Speak answer: Sir removed script path from PATH variable, then big2.sh like a command said command not found, it is not working. If we add that path again to PATH variable, it will work like a command. Even without PATH, giving complete path of script will always work, same like /usr/bin/ls works.
- Used for: Debugging command not found for our script.
- Example (class): After removing shellscripts path from PATH, big2.sh gave command not found.
- Must know: Yes · Asked: 0 · 📍 Recording 29:27

## 18. Restrict user to pass only two arguments — $# -ne 2
- One-line: At start, if [ $# -ne 2 ] then echo "pass 2 args only" and exit 1; only two arguments will run the script.
- Interview Q: How do you restrict user to pass only two arguments?
- Speak answer: $# is total number of arguments passed to script. In beginning only we write if [ $# -ne 2 ], then echo "pass 2 args only", exit 1, fi. -ne means not equal to. If user passes more than two or less than two arguments, condition becomes true, it prints error message and exits from script. If exactly two arguments, 2 is not equal to 2 is false, it will not go inside, it goes to next statement and finds biggest.
- Used for: Stopping wrong usage — like passing 4 5 8 and script wrongly saying 6 is big type confusion.
- Variations: Same logic with $# -eq 2 and else error also works; sir preferred -ne check at beginning.
- Example (class): big2.sh with three arguments or one argument printed pass two arguments; with two arguments it worked fine.
- Must know: Yes · Asked: 0 · 📍 Recording 36:18

## 19. exit — exit from the script
- One-line: exit command exits from script immediately, below statements will not execute; exit 1 or exit 0, any number given exits.
- Interview Q: What does exit do in shell script?
- Speak answer: Exit command will exit from the script and come back to command prompt. It will not go to below statements. Exit 1 or exit 0, whatever number we give, it will exit from the script.
- Used for: Stopping script on error, like wrong number of arguments.
- Example (class): In restrict-arguments check, after echo "pass 2 args only", exit 1 stopped script there itself.
- Must know: Yes · Asked: 0 · 📍 Recording 41:40

## 20. exit 1 vs exit 0 — sets $? status of script
- One-line: exit 1 sets $? to 1 meaning script failed; successful run gives $? 0 meaning script executed successfully.
- Interview Q: Why exit 1 and not exit 0 in argument check?
- Speak answer: Whatever we set in exit, that value becomes $? value. If we exit 1, echo $? gives 1, non-zero means failure — script failed to find biggest of two numbers. If we pass only two arguments and script succeeds, $? is 0, script successfully executed. This section is for failure only, that is why sir put exit 1 there. Exit 0 we can put for success.
- Used for: Telling outside whether script succeeded or failed.
- Example (class): big2.sh 4 5 6 printed pass two arguments, echo $? gave 1. big2.sh with two arguments, echo $? gave 0. One argument also gave $? 1.
- Must know: Yes · Asked: 0 · 📍 Recording 43:30

## 21. Check and change default shell — echo $SHELL and chsh
- One-line: echo $SHELL checks default shell; chsh is command to change default shell.
- Interview Q: How do you check default shell? How do you change it?
- Speak answer: Echo $SHELL tells the default shell. If shebang is not written, script uses default shell. To change default shell, chsh is the command.
- Used for: Knowing which shell runs when shebang is missing.
- Example (class): Sir asked before big3.sh — what happens if shebang not written, how to check default shell, how to change it.
- Must know: Yes · Asked: 0 · 📍 Recording 57:48

## 22. Logical operators — && AND, || OR, ! NOT
- One-line: && is AND (both conditions true), || is OR, ! is NOT.
- Interview Q: What are logical operators in shell script?
- Speak answer: Double ampersand && is AND, double pipe || is OR, exclamatory ! is NOT. In AND, both conditions should be true, then only whole condition becomes true. If any one condition is false, whole statement is false.
- Used for: Combining two conditions in one if.
- Example (class): [ $1 -gt $2 ] && [ $1 -gt $3 ] in biggest of three script.
- Must know: Yes · Asked: 0 · 📍 Recording 58:57

## 23. Script — biggest of three numbers (big3.sh)
- One-line: Compare $1 with $2 and $3 using &&, elif compare $2 with $3, else $3 is big.
- Interview Q: Write a script to find biggest of three numbers.
- Speak answer: Script is big3.sh, three arguments $1 $2 $3. First if [ $1 -gt $2 ] && [ $1 -gt $3 ], then echo "$1 is big". Elif [ $2 -gt $3 ], then echo "$2 is big". Else echo "$3 is big", fi. Three arguments we need to compare two times for first number — $1 greater than $2 and $1 greater than $3, both true means $1 is big.
- Used for: Finding biggest among three passed numbers.
- Variations: Sir's notes write elif as [ $2 -gt $1 ] && [ $2 -gt $3 ]; in class sir simplified to $2 -gt $3 only.
- Example (class): big3.sh 4 7 8 printed 8 is big; passing 70 printed 70 is big; passing 400 printed 400 is big.
- Must know: Yes · Asked: 0 · 📍 Recording 60:31

## 24. Biggest of three logic — ruling out first number
- One-line: If first condition fails, $1 is not big, so compare only remaining two numbers $2 and $3 once.
- Interview Q: In biggest of three, why compare $2 only with $3 in elif?
- Speak answer: Here we are checking which number is big. If first condition fails and it goes to elif, that means first number is not big, we are ruling out $1. Big number is present only in remaining two numbers, so we need to compare only once, $2 with $3. If $2 greater than $3, $2 is big, else $3 is big. No need to compare $2 with $1 again.
- Used for: Writing short, correct comparison logic.
- Example (class): 4 7 8 — 4 greater than 7 false, go to elif, 7 greater than 8 false, print 8 is big. 4 70 8 — first false, 70 greater than 8 true, print 70 is big and come out.
- Must know: Yes · Asked: 0 · 📍 Recording 65:14

## 25. Restrict to only three arguments — $# -ne 3
- One-line: Same restrict method: if [ $# -ne 3 ] echo "pass 3 args" and exit 1 at beginning of big3.sh.
- Interview Q: How do you restrict biggest of three script to only three arguments?
- Speak answer: We use same $# method. In beginning, if [ $# -ne 3 ], then echo "pass 3 args" and exit 1, fi. If they pass three numbers, condition becomes false, it will not go inside, it goes to next statement and finds biggest. If more or less than three, it goes inside, prints pass three arguments and exits from script.
- Used for: Allowing only correct number of inputs.
- Example (class): big3.sh with three arguments found biggest; with two arguments it said pass three arguments.
- Must know: Yes · Asked: 0 · 📍 Recording 66:30

## 26. Space around square brackets — syntax error
- One-line: Wherever square bracket is there, give space: if [ $# -ne 3 ]; then — no space gives syntax error.
- Interview Q: Your script gives syntax error in if line. What will you check?
- Speak answer: Syntax writing is very important. We need to give space after if, space after opening square bracket, and space before closing square bracket — if [ condition ]; then. Otherwise it will consider square bracket and $1 as only one word and give syntax error.
- Used for: Avoiding if condition syntax errors.
- Example (class): Student shared screen with syntax error in 9th/10th line; sir corrected spaces in if lines and error went.
- Must know: Yes · Asked: 0 · 📍 Recording 68:23

## 27. Script task — checkname.sh: file or directory or link or does not exist
- One-line: checkname.sh takes a name and tells whether it is a file, directory, link, or name does not exist.
- Interview Q: Write a script to check given name is file or directory or link.
- Speak answer: Checkname.sh is used to check the name we pass, like file1 or test1. Script has to tell whether this is a file or directory or it is link or this name does not exist. We can pass name from command line as $1, or read it from keyboard directly using read command — sir used keyboard way in class.
- Used for: Identifying what a given name is on the system.
- Example (class): Passing big2.sh said file, temp1 said directory, junk name said does not exist.
- Must know: Yes · Asked: 0 · 📍 Recording 71:13

## 28. read — read input from keyboard into a variable
- One-line: read name waits for keyboard input and stores whatever we type in variable name; echo $name prints it.
- Interview Q: How do you read input from keyboard in shell script?
- Speak answer: Till now we entered input at run time using command line arguments. To enter input from keyboard we use read command. Echo "enter name to check", then read name. The moment script finds read command, it will wait for our input. Whatever we type and press enter, that whole thing will be stored in variable called name. Name is just a variable, we can give abc, var, anything. Echo $name prints whatever we typed.
- Used for: Taking input while script is running, dynamically.
- Variations: read var, read abc — any variable name can be used.
- Example (class): Entered abc from keyboard, echo $name printed abc / "this is abc". Same with read var outside script.
- Follow-up: Difference arguments vs read? Arguments given at execution time after script name; read takes input from keyboard while script runs.
- Must know: Yes · Asked: 0 · 📍 Recording 73:57

## 29. File check conditions — -f file, -d directory, -L link
- One-line: [ -f $name ] file, elif [ -d $name ] directory, elif [ -L $name ] link, else does not exist.
- Interview Q: How do you check if a name is file, directory or link in script?
- Speak answer: If [ -f $name ], then echo "$name is a file" — -f means check this is a file or not, condition true only if it is a file. Elif [ -d $name ], then echo "$name is a dir". Elif [ -L $name ], then echo "$name is a link". Else echo "$name does not exist", fi. If it is not a file, check for directory, if not directory check for link, else does not exist.
- Used for: Checking type of file/directory/link before working on it.
- Variations: For link use capital L, -L; sir said lowercase h, -h, also can be used.
- Example (class): big2.sh entered — is a file; created temp1/temp2 directories with mkdir, temp1 entered — is a directory; junk name — does not exist.
- Must know: Yes · Asked: 0 · 📍 Recording 77:59

## 30. File test operators — -e -r -w -x and empty file question
- One-line: -e exists or not, -r read permission, -w write permission, -x execute permission; checking file empty was given to find.
- Interview Q: What are -e, -r, -w, -x in shell script? How do you check file is empty or not?
- Speak answer: -f is file, -d is directory, -L is link. -e checks whether it exists or not, whether file or directory or anything. -r checks read permission or not, -w write permission, -x execute permission. Sir asked us to get the command to check file is empty or not for next class.
- Used for: Checking existence and permissions of a file in script.
- Example (class): Sir listed -f, -d, -L, -e, -r, -w, -x after checkname.sh and asked empty-file check as homework.
- Follow-up: How to check file empty or not? To find and come tomorrow (sir's notes also leave this question).
- Must know: Yes · Asked: 0 · 📍 Recording 80:44

---
Next: Day 3 — practice these scripts and come tomorrow, and find how to check file is empty or not. Upload handwritten notes pictures to cross-check examples and add page numbers.
