# Shell Script Day 6 — Learning List

Topic: Shell Script · Class day: Day 6
Source: Day 6 class recording + sir's notes (shell-script-1.txt). Examples below are as sir showed in class.

## 1. Sort needs one value per line — tr space to newline
- One-line: sort works line by line, so first put one value per line by replacing space with newline using tr.
- Interview Q: Values are in one line separated by space. How do you sort them?
- Speak answer: Sort will work if values are in new lines, one value per line. If values are in same line separated by space, it will not sort properly. So I use tr command to replace space with newline, like tr ' ' '\n', then pipe to sort. Now each value comes in separate line and sort sorts them.
- Used for: Sorting space-separated values / arguments.
- Variations: If separator is something else, give that separator in tr instead of space.
- Example (class): Values in one line were not getting sorted; after tr space to newline, sort sorted them.
- Follow-up: What is tr? It translates/replaces one character with another.
- Must know: Yes · Asked: 0 · 📍 Recording 00:05

## 2. Second last line — tail and head
- One-line: After sorting, take last 2 lines with tail -n 2 and print first of those with head -n 1 to get second last / second biggest.
- Interview Q: How do you print second last line / second biggest number?
- Speak answer: After sorting, I take tail -n 2, it gives last two lines. Then I pipe it to head -n 1, it prints first line of those two, that is second last line. Same logic gives second biggest number after sorting numbers.
- Used for: Second biggest / second last value questions.
- Example (class): Sorted values, then tail and head combination printed second last line.
- Must know: Yes · Asked: 0 · 📍 Recording 01:01

## 3. Same sorting logic inside script using $*
- One-line: Inside script, put $* in place of fixed values; $* means whatever arguments we pass at run time.
- Interview Q: How do you write this sorting logic as a script for n numbers?
- Speak answer: I use same command inside script, instead of fixed values I put dollar star $*. Dollar star means whatever arguments I pass while running script will come there. So echo $* | tr ' ' '\n' | sort, and then tail/head for second last, works for any numbers passed.
- Used for: Making one-time command work for any arguments.
- Example (class): Sir said use same command and put $* inside script, arguments passed will come there.
- Must know: Yes · Asked: 0 · 📍 Recording 01:20

## 4. Remove newlines — xargs / tr
- One-line: To bring values back to same line, remove newlines using xargs, or using tr command only.
- Interview Q: Values are in new lines, I want them in same line to pass as argument again. What do you do?
- Speak answer: I can pipe output to xargs, it will remove new lines and print values in same line separated by space. Same thing can be done with tr command only, replacing newline with space, without using xargs.
- Used for: Converting one-per-line output back to space-separated line.
- Variations: tr '\n' ' ' replaces newline with space.
- Example (class): Sir showed both ways — first with xargs, then removed xargs and did it with tr only, values printed again in one line.
- Must know: Yes · Asked: 0 · 📍 Recording 01:57

## 5. Menu based script — calculator requirement
- One-line: Menu based script displays menu first, user selects option, script does that particular task.
- Interview Q: Write a menu based calculator script. / What is a menu based script?
- Speak answer: In menu based script, moment I run script it displays menu. For calculator, menu is 1) Add, 2) Subtract, 3) Multiply, 4) Division, 5) Exit. It asks select any option from above menu. If I press 1, it asks enter numbers to add and adds them. If I press 2, it subtracts, 3 multiplies, 4 divides, and 5 exits from script.
- Used for: Interactive scripts where user chooses task from menu.
- Example (class): calculator.sh / cal.sh with Add, Subtract, Multiply, Division, Exit menu.
- Must know: Yes · Asked: 0 · 📍 Recording 04:12

## 6. Display menu — echo -e with \n
- One-line: Print menu using echo -e and \n for new line, so each option comes in separate line.
- Interview Q: How do you display menu in shell script?
- Speak answer: First line is shebang #!/bin/bash, it invokes bash shell; if I don't write it, default shell is used. Then I print menu using echo -e "1) Addition\n2) Subtraction\n3) Multiplication\n4) Division\n5) Exit\n". Here -e enables \n, and \n prints next option in new line. Then I echo select any option from above menu.
- Used for: Showing options neatly, one per line.
- Example (class): Below is the Calculator Menu, then 1) Add, 2) Subtract, 3) Multiply, 4) Division, 5) Exit printed one below another.
- Follow-up: Why echo -e? Without -e, \n will print as it is, not as new line.
- Must know: Yes · Asked: 0 · 📍 Recording 07:26

## 7. Read option from keyboard — read opt
- One-line: read command waits for keyboard input and stores it in variable, like read opt.
- Interview Q: How do you read input from keyboard in shell script?
- Speak answer: To read input from keyboard I use read command. I write read opt, opt is a variable. Read command will wait till I enter input from keyboard. Moment I enter option, that input is stored in variable opt. Same way read num, read word, read file store entered value in that variable.
- Used for: Taking option/numbers/name from user at run time.
- Example (class): Select any option from above menu, user enters 1, it is stored in opt.
- Must know: Yes · Asked: 0 · 📍 Recording 09:38

## 8. Case statement for menu — case $opt in ... esac
- One-line: Use case on $opt value; whichever option user entered, that block executes; each block ends with ;; and case ends with esac.
- Interview Q: Which condition statement do you use in menu based script?
- Speak answer: I use case statement, case $opt in. User may enter 1, 2, 3, 4 or 5, that numeric value is stored in opt. Case checks opt value — if it is 1, first block executes, if 2 second block, like that. Each option block ends with double semicolon ;;, it is like break, and whole case ends with esac.
- Used for: Doing different task for each menu option.
- Variations: Patterns can be combined like 1|3|5, and *) is default for any other value.
- Example (class): case $opt in 1) add logic ;; 2) subtract logic ;; ... *) invalid option ;; esac
- Must know: Yes · Asked: 0 · 📍 Recording 10:26

## 9. Calculator Add — for loop, sum=0
- One-line: Read numbers, start sum=0, for loop takes values one by one and keeps adding using expr.
- Interview Q: In calculator script, how do you add n numbers?
- Speak answer: For option 1, I echo enter numbers to add and read numbers. All numbers entered will be in numbers variable. I set sum=0, then for i in $numbers loop takes values one by one, not line by line. Each time sum=`expr $sum + $i`, so first 0 plus first number, then that sum plus second number, like that. Finally echo sum of $numbers is $sum.
- Used for: Adding two or n numbers entered by user.
- Example (class): Enter 4 and 6, sum of 4 6 is 10. Enter 5 and 10, sum is 15.
- Follow-up: Why sum=0 before loop? Starting value for addition should be 0, otherwise old/empty value will disturb sum.
- Must know: Yes · Asked: 0 · 📍 Recording 11:27

## 10. Calculator Subtract — bigger minus smaller
- One-line: Read num1 and num2 separately, compare with -gt, subtract smaller number from bigger number.
- Interview Q: How do you subtract two numbers in calculator script?
- Speak answer: For option 2, I read first number in num1 and second number in num2 separately, because I need to compare them. I don't know which number is big and which is small, so I check if [ $num1 -gt $num2 ]. If true, sub=`expr $num1 - $num2`. Else sub=`expr $num2 - $num1`. So always smaller number is subtracted from bigger number, then I echo difference.
- Used for: Subtraction where answer should not be negative, as sir designed.
- Example (class): Enter 6 and 3, difference of 6 and 3 is 3. Enter 100 and 50, difference is 50.
- Follow-up: Why not read both in one variable like addition? We can, but then for loop comparison is needed; reading num1, num2 separately makes comparison easy.
- Must know: Yes · Asked: 0 · 📍 Recording 14:57

## 11. Calculator Multiply — mul=1 and expr \*
- One-line: Same as addition, but start mul=1 and multiply using expr $mul \* $i; star must be escaped.
- Interview Q: How do you multiply n numbers in calculator script?
- Speak answer: Option 3 is same concept as addition. I read numbers, set mul=1, for i in $numbers loop takes one by one and mul=`expr $mul \* $i`. Here star is escaped with backslash because * has special meaning to shell. Finally echo multiplication of $numbers is $mul.
- Used for: Multiplying two or n numbers.
- Example (class): Enter 4 and 5, multiplication is 20. Enter 6 and 5, multiplication is 30.
- Follow-up: Why mul=1 and not 0? If start with 0, 0 multiplied by anything becomes 0 only. For addition start 0, for multiplication start 1. Sir's script first gave syntax error because sum variable name was not changed to mul.
- Must know: Yes · Asked: 0 · 📍 Recording 20:53

## 12. Calculator Division — bigger divided by smaller
- One-line: Read num1, num2, compare, divide bigger number by smaller number; answer is quotient.
- Interview Q: How do you divide two numbers in calculator script?
- Speak answer: Option 4 is same comparison logic as subtraction. I read num1 and num2, check if [ $num1 -gt $num2 ], then divide num1 by num2 using expr $num1 / $num2, else divide num2 by num1. So bigger number is divided by smaller number and I print division/quotient.
- Used for: Division in calculator menu, as sir designed.
- Example (class): Enter 100 and 25, division of 100 and 25 is 4. Enter 40 and 4, division of 40 by 4 is 10.
- Follow-up: What type of answer? expr gives integer quotient only, decimal part is not shown. Division by zero must be avoided.
- Must know: Yes · Asked: 0 · 📍 Recording 24:03

## 13. Exit option and invalid option — exit 0 / exit 1
- One-line: Exit option prints message and exit 0; any other option is invalid, print message and exit 1.
- Interview Q: How do you handle exit and invalid option in menu script?
- Speak answer: Fifth option is exit — echo you have selected option to exit from script, then exit 0. Zero means script exited successfully. If user enters some other option like 8, *) default block executes, echo invalid option and exit 1. One means script failed / invalid selection.
- Used for: Closing script properly and handling wrong input.
- Example (class): Press 5, exited from script. Press 8, invalid option. Press 3, multiplication worked.
- Follow-up: In sir's notes calculator, menu shows 5) Exit but 5 falls into *) invalid block; in class sir wrote separate 5) exit 0 block — write separate 5) block.
- Must know: Yes · Asked: 0 · 📍 Recording 29:11

## 14. Call one shell script from another shell script
- One-line: Put logic in separate script and call it from main script by giving complete path of that script.
- Interview Q: How do you call one shell script from another shell script?
- Speak answer: Instead of writing all logic in same file, I can put that part in separate script, for example addnum.sh, test it as individual script, then in main script option 1 block I just give complete path of that script, like /home/ec2-user/shellscript/addnum.sh. When option 1 is selected, main script calls addnum.sh and it runs. Same way that script can call some other script, we can keep on calling.
- Used for: Splitting big script into small scripts, reusing logic.
- Example (class): Addition logic moved to addnum.sh; calculator option 1 called addnum.sh, entered numbers, sum was printed. Enter 3 and 6 in addnum.sh alone, sum is 9.
- Must know: Yes · Asked: 0 · 📍 Recording 31:09

## 15. PATH variable — call script by name only
- One-line: If script path is added to PATH environment variable, we can call script by name only, without complete path.
- Interview Q: Do we always need to give complete path to call a script?
- Speak answer: Normally we give complete path of script to call it. But if we add that path to PATH environment variable, then we can give only script name like addnum.sh. PATH variable makes files available in those paths throughout server, without going inside that path or entering full path.
- Used for: Running scripts/commands from anywhere by name only.
- Example (class): Add /home/ec2-user/shellscript path to PATH, then only addnum.sh is enough.
- Follow-up: How to add? export PATH=$PATH:/home/ec2-user/shellscript — sir explained concept, this exact line is standard way.
- Must know: Yes · Asked: 0 · 📍 Recording 35:38

## 16. Why read from keyboard, not argument $1, for menu
- One-line: Menu is interactive — user must first see menu, then select option, so we read option from keyboard.
- Interview Q: Why don't you pass menu option as argument $1?
- Speak answer: We can pass option from command line also, but user doesn't know menu before running script — 1 means add, 2 means subtract, like that. So script first displays menu, then reads option from keyboard using read. That is why menu based script is interactive. Variable name can be opt or any name, we use same variable in case.
- Used for: Interactive scripts where choice depends on seeing menu.
- Example (class): Run cal.sh, see menu, then enter 1 to add.
- Must know: Yes · Asked: 0 · 📍 Recording 36:57

## 17. Case pattern can be expression / command output
- One-line: Case pattern can be value, word, or even expression output like `expr 2 + 11` which becomes 13.
- Interview Q: Can case pattern be an expression?
- Speak answer: Yes, in case we can use expression also. `expr 2 + 11` is 13, so if $1 value is 13, that block will get executed. Same way 'list' pattern can run ls -lrt, and odd/even numbers can be grouped like 1|3|5|7) odd number, 2|4|6|8) even number, *) invalid.
- Used for: Matching numbers, words and calculated values in case.
- Example (class): Sir said 2 + 11 is 13, then this block will get executed. Notes script: 'list') ls -lrt, `expr 2 + 11`) pwd.
- Must know: No · Asked: 0 · 📍 Recording 39:48

## 18. Second menu script — Searchword, Checkname, Findfile, Createlink, Editfile, Exit
- One-line: menu.sh displays 6 options; each option does one file task; 6 exits.
- Interview Q: Explain menu based script you wrote for file operations.
- Speak answer: I wrote menu.sh. Running it displays menu: 1) Search word, 2) Check name, 3) Find file, 4) Create link, 5) Edit file, 6) Exit. It asks select any option from above menu, reads option, and case calls separate script for that option — searchword.sh, checkname.sh, findfile.sh, createlink.sh, editfile.sh. Sixth option exits, any other option is invalid.
- Used for: Combining many file tasks in one interactive menu.
- Example (class): Sir gave this as assignment, gave 10 minutes break, then wrote it in class.
- Must know: Yes · Asked: 0 · 📍 Recording 40:21

## 19. grep vs find — content vs file information
- One-line: Search inside file content means grep; search based on file information like size, date, permission, location means find.
- Interview Q: When do you use grep and when do you use find?
- Speak answer: If question is to search inside content of file, I use grep command. For example list lines starting with Samsung, or list files having word Ericsson inside them — that is grep. If question is based on file information, like when it is modified, what permission, size, date, time, or location of file, then I use find command.
- Used for: Choosing correct command in interview/script questions.
- Example (class): Word Samsung inside files — grep. List files based on size/date/permission — find.
- Must know: Yes · Asked: 0 · 📍 Recording 42:27

## 20. Searchword script — grep -R -l word *
- One-line: Read word, grep -R -l searches recursively and lists only file names having that word.
- Interview Q: Write script to list files having a given word.
- Speak answer: In searchword.sh, I echo enter word to search and read word. Then I run grep -R -l "$word" * and redirect output to log file. Here -R is recursive, it searches in present path and sub-directories also. -l lists only file names where word is found, not matching lines. If I want exact whole word only, I also use -w, like searching word but not wording.
- Used for: Finding which files contain Samsung/Ericsson/any word.
- Variations: grep -R -l -w "$word" * for whole word; notes use grep -l -R "$word" * > file_list.
- Example (class): Enter far, far is found in below files and file list printed. Enter while, files having while printed. Enter random word, not found in any file.
- Follow-up: * searches files in current directory onwards; hidden files are not covered by *.
- Must know: Yes · Asked: 0 · 📍 Recording 66:09

## 21. Check command success using $? — found / not found
- One-line: After grep, if $? -eq 0 word is found, cat log file; else word not found. Delete log file after use.
- Interview Q: How do you check whether word is found or not in script?
- Speak answer: I redirect grep output to log_word file. Then I check if [ $? -eq 0 ]. Dollar question mark is status of last executed command, 0 means grep executed successfully and word is found, so I echo word is found in below files and cat log file. If $? is non-zero, command failed, word is not found in any file. After displaying, I remove log file using rm.
- Used for: Taking decision based on success/failure of previous command.
- Example (class): far found — file list displayed from log file. Random word — not found in any file.
- Follow-up: Check $? immediately after command, because next command will overwrite $? value.
- Must know: Yes · Asked: 0 · 📍 Recording 67:20

## 22. Checkname script — file, directory, link or does not exist
- One-line: Read name, check -f for file, -d for directory, -L for link, else does not exist.
- Interview Q: Write script to check given name is file, directory or link.
- Speak answer: In checkname.sh, I echo enter name to check and read name. Then if [ -f $name ], echo it is a file. Elif [ -d $name ], echo it is a directory. Elif [ -L $name ], echo it is a link. Else echo name does not exist.
- Used for: Identifying type of given name.
- Example (class): Enter big2.sh, big2.sh is a file. Enter directory name, it is a directory.
- Follow-up: Check -L before -f if link identification is important, because soft link pointing to a file also passes -f test, so -f first will report file, not link.
- Must know: Yes · Asked: 0 · 📍 Recording 44:55

## 23. Findfile script — find with -iname
- One-line: Read file name, find searches in home path with -iname and prints all locations of that file.
- Interview Q: I know file name but don't know location. Write script to find its location.
- Speak answer: In findfile.sh, I echo enter file name to find its location and read file. Then I run find /home/ec2-user -iname "$file" and redirect output to log_location file. Find will search in home path and if file is found in any location, it prints that location. If file is present in multiple locations, it prints all locations. -iname means name search ignoring case, capital/small letters.
- Used for: Finding location/path of a file.
- Example (class): Enter big2.sh, found in /home/ec2-user/shellscript/big2.sh. Enter file1 present in two places, both locations printed.
- Must know: Yes · Asked: 0 · 📍 Recording 45:27

## 24. Check file empty or not — [ -s file ]
- One-line: -s test is true if file exists and size is non-zero / not empty; if empty, condition fails.
- Interview Q: How do you check file is empty or not in if condition?
- Speak answer: I use -s option in if condition, if [ -s log_location ]. If file has content, size is more than zero, condition becomes true, so I echo file is found in below location and cat log file. If file is empty, size is zero, condition fails, else part executes — file is not found anywhere. This is another way instead of checking $?, decision based on content of log file. After use, rm log file.
- Used for: Found/not-found decision based on output file content.
- Variations: -e only checks exists or not, empty file also exists; -s checks exists and non-empty.
- Example (class): Random file name entered, log_location created but empty, message not found anywhere. file1 entered, log_location had content, location displayed.
- Must know: Yes · Asked: 0 · 📍 Recording 79:58

## 25. Create soft link — ln -s file link
- One-line: Link means soft/symbolic link by default; create it with ln -s file_name link_name, need two inputs.
- Interview Q: How do you create a soft link?
- Speak answer: To create soft link I need two parameters, file name and link name. Command is ln -s file_name link_name. By default link means soft link or symbolic link only. If it is hard link, they will explicitly tell hard link, otherwise it is soft link.
- Used for: Creating shortcut/link name pointing to original file.
- Example (class): ln -s file1 link1, then cat link1 displays content of file1. big2.sh link2 displayed content of big2.sh.
- Follow-up: Can soft link be created for non-existing file? Command will create it but link will not work, it will be broken/dangling link. That is why script checks file exists first.
- Must know: Yes · Asked: 0 · 📍 Recording 45:57

## 26. Createlink checks — file must exist, link must not exist
- One-line: If [ ! -f $file ] exit 1; if [ -L $link ] link already exists, exit 1; only then create link.
- Interview Q: Write script to create soft link with proper checks.
- Speak answer: In createlink.sh, first I read file name. I check if [ ! -f $file ] — exclamatory is NOT, so if file does not exist or is not a file, condition becomes true, I echo file does not exist and exit 1, no point continuing. If file exists, condition becomes false and script goes to next step. Then I read link name and check if [ -L $link ], if link already exists I echo link already exists and exit 1. Only if file exists and link does not exist, I create soft link with ln -s $file $link.
- Used for: Avoiding broken link and duplicate link name errors.
- Example (class): Wrong path/file name entered — does not exist. Correct file but link1 already present — link already exists, give different link name. Directory name temp2 entered — does not exist message, because -f checks file only, not directory; more logic can be added for directory message.
- Follow-up: -f test checks only given path/name, it is not find command, it will not search in other paths. Also check existing regular file with same link name, -L alone will not catch that.
- Must know: Yes · Asked: 0 · 📍 Recording 87:13

## 27. Createlink success check using $?
- One-line: After ln -s, if $? -eq 0 link created successfully, else link not created.
- Interview Q: How do you confirm soft link is created successfully?
- Speak answer: After ln -s $file $link command, I check if [ $? -eq 0 ]. Zero means last command succeeded, so I echo link has been successfully created for file. Else I echo link not created.
- Used for: Confirming link creation to user.
- Example (class): Complete path of file in temp2 given, link1 entered, successfully created message printed and link seen in ls.
- Must know: Yes · Asked: 0 · 📍 Recording 94:16

## 28. Editfile script — open in vim only if file exists
- One-line: Read file, if [ -f $file ] open vim $file in editing mode, else echo does not exist.
- Interview Q: Write script to edit file only if it already exists.
- Speak answer: In editfile.sh, I echo enter file name to edit and read file. I check if [ -f $file ], if file exists condition becomes true and I open it in editing mode using vim $file. Vim is editor like vi. Else I echo file does not exist, so new file is not opened/created by mistake.
- Used for: Editing existing file safely from menu.
- Example (class): Enter big2.sh, opened in editing mode. Enter file1, opened, it was empty. Enter random file, does not exist message.
- Follow-up: In class vim was not installed first, sir installed it, then it opened.
- Must know: Yes · Asked: 0 · 📍 Recording 48:54

## 29. File test operators — -e, -f, -d, -L, -r, -w, -x, -s
- One-line: -e exists, -f file, -d directory, -L link, -r read permission, -w write, -x execute, -s non-empty.
- Interview Q: What are file test operators in shell script?
- Speak answer: In if condition, -e checks element exists or not, whether file, directory or link, it will not tell type. -f means exists and should be a file, -d means exists and should be a directory, -L means exists and should be a link. -r checks read permission, -w checks write permission, -x checks execute permission — if permission is there, condition becomes true. -s checks file is non-empty.
- Used for: Checking type, existence, permission and empty status before taking action.
- Example (class): Sir explained all these while writing editfile and createlink scripts.
- Must know: Yes · Asked: 0 · 📍 Recording 101:27

## 30. Main menu.sh calling all sub-scripts
- One-line: Main script only displays menu, reads opt, case calls complete path of sub-script for each option; don't forget ;; break.
- Interview Q: How is your main menu script structured?
- Speak answer: Main menu.sh displays menu using echo -e, echoes select any option, reads opt, then case $opt in — 1) /home/ec2-user/shellscript/searchword.sh ;; 2) checkname.sh ;; 3) findfile.sh ;; 4) createlink.sh ;; 5) editfile.sh ;; 6) echo you have selected option to exit, exit 0 ;; *) echo invalid option, exit 1 ;; esac. Each option ends with ;; break. Main script is small, logic is in separate scripts.
- Used for: Organising big menu script into maintainable parts.
- Example (class): Select 2, enter big2.sh, is a file. Select 5, enter fact.sh, opened in editing mode. Select 6, exit message. Select 8, invalid option.
- Follow-up: Sir first missed exit 0 in option 6 and exit 1 in invalid option, then corrected it.
- Must know: Yes · Asked: 0 · 📍 Recording 74:57

## 31. Assignment — display menu again and again till exit is chosen
- One-line: Menu should keep displaying after each option; only explicit exit option should come out of script.
- Interview Q: How do you make menu repeat until user chooses exit?
- Speak answer: Presently if I choose any option, it executes and comes out of script. Requirement is it should display menu again and again, I select another option, like that, till I explicitly choose exit option 6. Only then it should come out. Even invalid option should say please select correct option from menu and show menu again, not exit. Sir gave this as assignment to do and come in next class — solution is to put menu, read and case inside a while loop that runs continuously, and exit option breaks/exits from loop.
- Used for: Real menu scripts where user does many tasks in one run.
- Example (class): Select findfile, then again menu, select createlink, then again menu, finally select 6 to exit.
- Follow-up: This was homework, loop solution was not written in Day 6 class; same assignment is in sir's notes for calculator also.
- Must know: Yes · Asked: 0 · 📍 Recording 108:26

---
Next: Do repeat-menu assignment at home and practise calculator + menu.sh scripts. Upload handwritten notes pictures to cross-check examples and add page numbers.
