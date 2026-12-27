# Shell Script Day 1 — Learning List

Topic: Shell Script · Class day: Day 1
Source: Day 1 class recording + sir's notes (shell-script-1.txt). Examples below are as sir showed in class.

## 1. Why shell script — automate repetitive tasks
- One-line: Put logically connected commands in a file and run it, instead of doing the same task manually every day.
- Interview Q: Why do we write shell scripts?
- Speak answer: In a project we log in to servers every day and do the same task again and again. Instead of running commands manually every day, we put logically connected commands in a file called a script and run it. That automates the repetitive task.
- Used for: Automating daily/repetitive server tasks.
- Example (class): Hundreds of files file1, file2, file3 — files having word ABC should be copied to temp4 folder every day using grep and copy. Automate it with a script.
- Follow-up: What is a script? Logically connected commands to do a particular task.
- Must know: Yes · Asked: 0 · 📍 Recording 02:27

## 2. Kernel and shell
- One-line: Kernel is core part of Linux and talks to hardware; shell is the covering layer through which we give instructions to kernel.
- Interview Q: What is kernel? What is shell?
- Speak answer: Core part of Linux is kernel, and kernel talks to hardware. We cannot directly give instructions to kernel, so we give instructions through shell. Shell interprets our commands and kernel talks to hardware.
- Used for: Understanding how our commands reach hardware.
- Example (class): Lift example — press button 5, lift takes you to 5th floor; phone example — we talk through phone to parents, same way we talk to kernel through shell.
- Follow-up: Where do we type ls/grep/find commands? In the shell.
- Must know: Yes · Asked: 0 · 📍 Recording 03:20

## 3. Types of shells — bash most widely used
- One-line: Different shells are there like C shell, K shell and bash; bash is most widely used.
- Interview Q: Which shell do you use? Do you know shell script or bash scripting?
- Speak answer: There are different types of shells like C shell and K shell. Most widely used shell is bash, and most of us use bash only, so shell scripting is also called bash scripting.
- Used for: Choosing which shell runs our commands/script.
- Example (class): Different phones example — use any phone depending on requirement; same way different shells.
- Must know: Yes · Asked: 0 · 📍 Recording 07:00

## 4. .sh extension
- One-line: A file with .sh extension is a shell script.
- Interview Q: How do you identify a shell script file?
- Speak answer: Script name is written like example1.sh. The moment we see a file with .sh extension, it is a shell script, like .xls is Excel file and .java is Java file.
- Used for: Identifying shell script files.
- Example (class): example1.sh
- Must know: Yes · Asked: 0 · 📍 Recording 07:58

## 5. Shebang — #!/bin/bash
- One-line: First line of shell script is #!/bin/bash, called shebang; it invokes bash shell.
- Interview Q: What is shebang? What is the first line of a shell script?
- Speak answer: Very first line of shell script is #!/bin/bash, we call it shebang. It invokes bash shell, so all commands below are executed using bash only, even if default shell of system is some other shell like C shell. First line should not be empty; after that empty lines are okay.
- Used for: Telling which shell should execute the script.
- Variations: If we don't write shebang, it uses default shell (sir's notes).
- Example (class): vi example1.sh — first line #!/bin/bash.
- Follow-up: What if shebang is not written? Default shell is used.
- Must know: Yes · Asked: 0 · 📍 Recording 09:12

## 6. First script — echo and commands inside script
- One-line: Write echo statements and any Linux commands inside the script file; running script runs all of them.
- Interview Q: Write a simple shell script.
- Speak answer: In example1.sh we write shebang, then echo "Hi this is ABC and I am from Blore", echo "below is the list of current dirs" and ls -lrt command. Any shell command can be written inside script, and when we run it all commands get executed.
- Used for: Running many commands together in one go.
- Example (class): echo "This is ABC and I am from Bangalore", ls -lrt, pwd — output printed name, list and present working directory.
- Follow-up: What is echo? Print statement.
- Must know: Yes · Asked: 0 · 📍 Recording 11:33

## 7. How to execute shell script — ./ vs sh vs bash
- One-line: Run script using ./example1.sh or sh example1.sh or bash example1.sh.
- Interview Q: How do you execute a shell script?
- Speak answer: There are three ways sir showed: ./example1.sh, sh example1.sh, or bash example1.sh. Any of these can be used to execute shell script.
- Used for: Running the script.
- Example (class): ./example1.sh, sh example1.sh, bash example1.sh
- Must know: Yes · Asked: 0 · 📍 Recording 11:59

## 8. Permission denied — change permission of script
- One-line: If ./script gives permission denied, change file permission, then run it.
- Interview Q: You run ./example1.sh and get permission denied. What do you do?
- Speak answer: Permission denied means no permission to execute the file. Change permission of the file using chmod 777 example1.sh, then run ./example1.sh and it gets executed.
- Used for: Giving execute permission to script.
- Example (class): ./example1.sh gave permission denied; after chmod 777 it printed "This is ABC, I am from Bangalore", ls -lrt and pwd output.
- Must know: Yes · Asked: 0 · 📍 Recording 14:13

## 9. ./ present path vs complete path
- One-line: ./ means present working directory path; if script is in another directory, give complete path.
- Interview Q: Script is in another directory. How do you run it?
- Speak answer: Dot in ./ is replaced with present working directory path, so ./example1.sh works only when we are in same path as script. If we are outside, in home path, and script is inside shellscripts directory, we need to give complete path of script and run it.
- Used for: Running script from any location.
- Example (class): From home path, running with complete path of example1.sh inside shellscripts folder worked; ./example1.sh from wrong path gave file not found.
- Must know: Yes · Asked: 0 · 📍 Recording 15:54

## 10. Variables — no declaration or data type
- One-line: In shell script we directly assign value to any variable; no declaration and no data types like C.
- Interview Q: How do you define variables in shell script?
- Speak answer: In C we declare int a, char b and reserve memory for that data type. In shell script there is no declaration and no data type. We directly take any variable and assign value, like var=123, var1=xyz, and start using it. We can assign numbers, alphabets, anything.
- Used for: Storing values to use in script.
- Example (class): var=ABC, var1=Blore in example2.sh (sir's notes).
- Must know: Yes · Asked: 0 · 📍 Recording 17:44

## 11. Assign and use variable — $var
- One-line: Assign var1=ABC, use it as $var1; $var1 is replaced with its value when script runs.
- Interview Q: How do you assign and print a variable?
- Speak answer: We assign var1=ABC and var2=Bangalore. When printing we use dollar with variable, echo "This is $var1 and I am from $var2". Dollar var1 is replaced with ABC and dollar var2 is replaced with Bangalore when script runs.
- Used for: Using stored value anywhere in script.
- Example (class): This is ABC, I am from Bangalore. Also Ajay, Mumbai 123456 printed using var3.
- Follow-up: What is echo? Print statement; value of variable will be printed.
- Must know: Yes · Asked: 0 · 📍 Recording 21:18

## 12. Double quotes for multi-word value
- One-line: If assigning two/multiple words to a variable, use double quotes.
- Interview Q: How do you assign "xyz 1234" to a variable?
- Speak answer: If we assign single value, double quotes are optional. If we assign two values or multiple words to a variable, we need to use double quotes, like var2="xyz 1234", so it is taken as one value.
- Used for: Storing multi-word values in one variable.
- Example (class): var3="Ajay Mumbai 123456" type value printed as one value (class); var2="xyz 1234" in sir's notes.
- Must know: Yes · Asked: 0 · 📍 Recording 21:58

## 13. Assign one variable to another variable
- One-line: var4=$var3 assigns value of var3 to var4; use dollar while assigning.
- Interview Q: Can you assign one variable to another variable?
- Speak answer: Yes, we can assign one variable to another variable also. When assigning, we need to use dollar with that variable, like var4=$var3. Then echo $var4 prints same value.
- Used for: Copying value from one variable to another.
- Example (class): var4 assigned from var3 value Mumbai 12346, script ran fine and printed it.
- Must know: Yes · Asked: 0 · 📍 Recording 25:11

## 14. Comment — # (hash)
- One-line: # comments a line; commented line will not get executed.
- Interview Q: How do you comment a line in shell script?
- Speak answer: To comment something in shell script we use hash #. That line will not work and will not get executed even if we run the script. Only uncommented lines will print/run.
- Used for: Stopping a line from running without deleting it.
- Example (class): Commented one echo line; on running, only one line printed.
- Must know: Yes · Asked: 0 · 📍 Recording 26:49

## 15. Arguments — pass at run time, read with $1 $2 $3
- One-line: Pass values at execution time after script name; read inside script as $1, $2, $3.
- Interview Q: How do you pass arguments to shell script? How do you read them inside script?
- Speak answer: Instead of hard-coding values inside script, we pass them at run time, like ./example1.sh xyz Pune. Inside script $1 is first argument and $2 is second argument, echo "This is $1 and I am from $2" prints "This is xyz, I am from Pune". Whatever we pass, $1 and $2 are replaced with that value.
- Used for: Giving input to script at run time, without editing script.
- Variations: $3, $4, $5 for third, fourth, fifth argument — add $4 to read fourth argument like 78.
- Example (class): ./example1.sh Ajay Bangalore; ./example1.sh ABC Mysore xyz printed ABC, Mysore and xyz as $1, $2, $3.
- Follow-up: What if no argument is passed? It prints empty — "This is empty, I am from empty".
- Must know: Yes · Asked: 0 · 📍 Recording 27:58

## 16. ${10} — 10th argument onwards
- One-line: After $9, use flower brackets: ${10} for 10th argument, ${11} for 11th.
- Interview Q: How do you read 10th argument in shell script?
- Speak answer: $1 to $9 we write directly. After dollar 9, if there are two digits we cannot directly write $10, we need to use flower brackets like ${10}. Then it prints 10th argument, ${11} prints 11th argument.
- Used for: Reading two-digit position arguments.
- Example (class): ${10} ---> 10th argument (sir's notes).
- Must know: Yes · Asked: 0 · 📍 Recording 30:44

## 17. Argument values — alphanumeric and special characters
- One-line: Arguments can be alphanumeric and special characters also.
- Interview Q: What type of values can be passed as arguments?
- Speak answer: We can pass alphanumeric values like ABC123 as one argument and Bangalore123456 as second argument. Special characters can also be given, using double quotes where needed. But careful with & — ampersand means run process in background.
- Used for: Passing different types of input to script.
- Example (class): ABC123, Bangalore123456, xyz passed as three arguments and printed.
- Must know: No · Asked: 0 · 📍 Recording 34:33

## 18. Multi-word single argument — double quotes
- One-line: Multiple words as single argument must be given in double quotes, otherwise each word becomes separate argument.
- Interview Q: How do you pass "Ajay Sharma" as single argument?
- Speak answer: Arguments are separated by spaces, so Ajay Sharma Delhi without quotes becomes $1=Ajay, $2=Sharma, $3=Delhi. If Ajay Sharma is single name, give it in double quotes "Ajay Sharma" Delhi, then Ajay Sharma is $1 and Delhi is $2. Single word needs no quotes; multiple words as single argument need double quotes. There is no limit, ten or twenty words also can be given in quotes as one argument.
- Used for: Passing names/values with spaces as one argument.
- Example (class): "Ajay Kumar Sharma" as $1, Bangalore as third argument.
- Must know: Yes · Asked: 0 · 📍 Recording 37:13

## 19. $# — total number of arguments
- One-line: $# is total number/count of arguments passed to script.
- Interview Q: How do you count number of arguments passed to a script?
- Speak answer: Dollar hash $# is total number of arguments passed to script. If we pass three arguments it prints 3, if six arguments it prints 6, if one argument it prints 1. It is a numeric count value.
- Used for: Counting arguments, checking how many inputs user gave.
- Example (class): Passing 7 arguments printed 7.
- Must know: Yes · Asked: 0 · 📍 Recording 40:46

## 20. $* — all arguments
- One-line: $* prints all arguments passed to script, as it is.
- Interview Q: How do you print all arguments passed to a script?
- Speak answer: Dollar star $* is all arguments passed to a script. Whatever arguments we pass, $* prints them as it is inside the script. $# only counts them, $* prints the actual arguments.
- Used for: Printing/using all arguments together.
- Example (class): Passing many arguments, $* printed all of them; deleting one argument changed $# count and $* output.
- Follow-up: Difference $# vs $*? $# is count, $* is all arguments.
- Must know: Yes · Asked: 0 · 📍 Recording 43:24

## 21. $? — status of last executed command
- One-line: $? is exit status of last executed command; 0 means success, non-zero means failure.
- Interview Q: What is $? in shell script?
- Speak answer: Dollar question mark $? is status of last executed command. Zero means success and non-zero means failure. It stores only last command status, so after running any command we check $? to know whether it executed successfully.
- Used for: Checking success/failure of previous command.
- Variations: To keep an older command's status, store $? in a variable then and there, otherwise next command will overwrite it.
- Example (class): After ls command, echo $? printed 0. After grep failure, $? printed non-zero number.
- Follow-up: ls, then ls -lrt — $? shows which status? Only last command, ls -lrt.
- Must know: Yes · Asked: 0 · 📍 Recording 56:18

## 22. $@ — all arguments in array format
- One-line: $@ is also all arguments passed to script, but stored in array format; $* stored in string format.
- Interview Q: What is difference between $* and $@?
- Speak answer: Both $* and $@ print all arguments passed to script and both print same thing. Difference is $* stores all arguments in string format, in a single block, and $@ stores them in array format, each argument separately. If we want to store arguments in an array, we go for $@.
- Used for: Using all arguments separately, like in array.
- Example (class): Passing 7, 8, 9, 3 — $@ fits into array as separate values, $* stored in single block.
- Must know: Yes · Asked: 0 · 📍 Recording 60:45

## 23. $$ — PID of current running process
- One-line: $$ prints PID of current running process.
- Interview Q: What is $$ in shell script?
- Speak answer: Dollar dollar $$ is PID of current running process. Echo $$ prints a number, that number is PID of the process presently running, like bash process.
- Used for: Knowing PID of current process.
- Example (class): echo $$ printed a number; checked with ps and grep, it was bash process PID.
- Must know: Yes · Asked: 0 · 📍 Recording 64:43

## 24. Run script in background — & and $!
- One-line: & at end runs script in background; $! is PID of last command went into background.
- Interview Q: How do you run a script in background? What is $!?
- Speak answer: Use ampersand & at end of script, ./script1 &, it will run script in background and we come back to command prompt to do other tasks. Dollar exclamatory $! prints PID of last command went into background.
- Used for: Long-running scripts, doing other work while script runs.
- Example (class): Script taking 20 minutes to complete — put & at end and run in background.
- Must know: Yes · Asked: 0 · 📍 Recording 66:56

## 25. nohup vs & — closing session
- One-line: Plain & stops when session/terminal closes; nohup ./script & completes even after closing session.
- Interview Q: Difference between ./script & and nohup ./script &?
- Speak answer: With plain &, script runs in background but stops its execution once we close session or terminal. Nohup means no hang up — nohup ./script & runs in background and will complete execution even after closing session. Output of script will be stored in log file. This combination is normally used.
- Used for: Background script that should not stop on logout/closing terminal.
- Example (class): nohup with & at end of script, even after closing session script keeps running in background.
- Must know: Yes · Asked: 0 · 📍 Recording 68:57

## 26. ps -ef | grep and fg — bring background script to foreground
- One-line: Find background script PID with ps -ef | grep "script name", bring it to foreground with fg PID.
- Interview Q: Script is running in background. How do you bring it to foreground?
- Speak answer: First get PID of background script using ps -ef | grep "script name". Then use fg PID to bring the script back to foreground.
- Used for: Checking and controlling background scripts.
- Example (class): ps -ef | grep script name, take PID from there, run fg PID.
- Must know: Yes · Asked: 0 · 📍 Recording 71:03

## 27. $0 — name of the script itself
- One-line: $0 is name of the script itself.
- Interview Q: What is $0 in shell script?
- Speak answer: Dollar zero $0 is name of the script itself. If we print $0 inside script and run ./example1.sh abc xyz Mumbai, $1 is abc, $2 is xyz, $3 is Mumbai and $0 prints script name example1.sh.
- Used for: Knowing script name inside script.
- Example (class): ./example1.sh abc xyz Mumbai — $0 replaced with name of script.
- Must know: Yes · Asked: 0 · 📍 Recording 74:29

---
Next: Day 2 — sir said go through these things and come tomorrow. Upload handwritten notes pictures to cross-check examples and add page numbers.
