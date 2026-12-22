# Shell Script Day 3 — Learning List

Topic: Shell Script · Class day: Day 3
Source: Day 3 class recording + sir's notes (shell-script-1.txt). Examples below are as sir showed in class.

## 1. Loop — execute statements till condition becomes false
- One-line: Loop means execute a set of statements again and again till the condition becomes false, then come out.
- Interview Q: What is a loop in shell script?
- Speak answer: Loop means we execute the set of statements till the condition becomes false. Till the condition is true it keeps on executing, once it becomes false we go out of the loop. Same loops are there in other computer languages also, like while loop and for loop.
- Used for: Repeating same statements without writing them again and again.
- Example (class): Sir started loops after if condition — if executes based on true/false once, loop keeps executing till condition becomes false.
- Must know: Yes · Asked: 0 · 📍 Recording 01:21

## 2. While loop syntax — while [ condition ]; do ... done
- One-line: Write condition after while, statements between do and done; done is end of while loop.
- Interview Q: Write the syntax of while loop.
- Speak answer: While loop syntax is: while [ condition ]; do, then statements, then done. Execution checks the condition first — if it is true, it executes the statements and comes back to check the condition again. It keeps on executing if condition is true; once it becomes false, it goes out of the loop and will not go inside at all. We can write multiple statements inside the loop.
- Used for: Repeating statements based on a condition.
- Example (class): while [ condition ] / do / statement / done (sir's notes).
- Follow-up: What is do and done? Do means while loop statements start after condition, done means end of while loop.
- Must know: Yes · Asked: 0 · 📍 Recording 02:15

## 3. Script — print numbers decrementing by 1 (num.sh)
- One-line: Pass any number, script prints it decrementing by 1 till 1, and comes out when it becomes 0.
- Interview Q: Write a script to print numbers from given number down to 1.
- Speak answer: If I pass 4, it has to print 4, 3, 2, 1. If I pass 5, it has to print 5, 4, 3, 2, 1. Whatever number we pass, decrement it by 1 and print it till it becomes 0; once it is 0, come out of the loop. For this we use while loop.
- Used for: Countdown / decrementing a number in a loop.
- Example (class): num.sh — passing 5, 10, 100, 20 printed decrementing numbers; in sir's notes same script is named print5.sh.
- Must know: Yes · Asked: 0 · 📍 Recording 03:22

## 4. Take argument into a variable — num=$1
- One-line: Before while loop, assign passed argument to another variable: num=$1.
- Interview Q: How do you read the passed number inside the script and change it in loop?
- Speak answer: Number passed at run time is $1, first argument. Before writing while loop, take it into another variable, like num=$1. Dollar 1 will be assigned to variable called num. We can give any variable name, var1 or num, anything. Then we work with $num inside the loop and keep changing its value.
- Used for: Changing the value again and again inside loop.
- Example (class): num=$1 in num.sh; same way num=$1 in fact.sh.
- Follow-up: What is $0? Name of the script itself (sir revised in class).
- Must know: Yes · Asked: 0 · 📍 Recording 05:25

## 5. While condition — [ $num -gt 0 ] vs -ge 0
- One-line: -gt 0 stops before printing 0; -ge 0 also prints 0.
- Interview Q: In countdown script, why -gt 0 and not -ge 0?
- Speak answer: While condition is [ $num -gt 0 ], number should be greater than 0. If we give -ge 0, greater than or equal to 0, then 0 also will be printed. Sir showed passing 20 with -ge printed till 0, and we don't want 0, so we give only greater than 0, -gt 0, then it will not print 0.
- Used for: Deciding exactly where loop should stop.
- Example (class): Passing 20 printed 20, 19 ... and 0 with -ge; after changing to -gt 0, 0 was not printed.
- Must know: Yes · Asked: 0 · 📍 Recording 05:38

## 6. Condition false first time — loop will not execute at all
- One-line: If condition is false in the beginning itself, while loop body never runs.
- Interview Q: What happens if you pass 0 to countdown script?
- Speak answer: If we give 0, 0 greater than 0 is false, so it will come out of the loop and will not print anything. If we give 1, it prints 1. Condition is checked first; if it is false, it will not go inside the while loop at all.
- Used for: Understanding loop entry check.
- Variations: Sir said we can also check with if statement before/inside — if greater than 0 go inside while loop, otherwise go out.
- Example (class): Passing 0 printed nothing; passing 1 printed 1.
- Must know: Yes · Asked: 0 · 📍 Recording 19:08

## 7. Countdown logic — echo $num, then decrement and overwrite
- One-line: Inside loop print $num first, then num becomes num-1, overwriting old value, and go back to condition.
- Interview Q: Explain how countdown script works step by step.
- Speak answer: If we pass 4, num value is 4. 4 greater than 0 is true, come inside and echo $num prints 4. Then 4 minus 1 is 3, num already has 4, it will overwrite as 3. Go back, 3 greater than 0, print 3, overwrite as 2. Same way print 2, overwrite as 1, print 1, overwrite as 0. Go back, 0 greater than 0 is false, come out of the script. Output is 4, 3, 2, 1.
- Used for: Tracing any while loop script in interview.
- Example (class): Sir traced passing 4 step by step on board: 4, 3, 2, 1, then exit at 0.
- Must know: Yes · Asked: 0 · 📍 Recording 13:19

## 8. expr — mathematical operations, give spaces
- One-line: expr command does maths like plus, minus, divide; write spaces around operator: expr $num - 1.
- Interview Q: How do you do arithmetic in shell script?
- Speak answer: We use expr command for mathematical operations. Expr $num - 1 will decrement the number. Plus, minus, divide, all these will work only if we use expr in this syntax, and we need to give space before and after the operator, like expr 10 + 5 prints 15.
- Used for: Increment, decrement and all calculations in script.
- Example (class): expr 6 - 4 printed 2; expr 10 - 4 printed 6; expr 10 + 5 printed 15.
- Must know: Yes · Asked: 0 · 📍 Recording 06:27

## 9. Collect command output in a file — > and >> append
- One-line: > filename stores output in file; >> filename appends output to file.
- Interview Q: How do you collect output of a command in a file?
- Speak answer: To collect output of a command in a file, use greater than symbol and file name, output will be stored in that file. We can also use double greater than >>, that will append, meaning add at the end without removing old content. If we don't want to append, we want to write to file, use single >.
- Used for: Saving command/script output in a file.
- Example (class): ls -lrt output collected in a file using > filename (sir revised while explaining backquote).
- Follow-up: Difference > vs >>? > writes to file, >> appends to file.
- Must know: Yes · Asked: 0 · 📍 Recording 07:30

## 10. Backquote — collect command output in a variable
- One-line: To store output of a command in a variable, put command in backquotes: num=`expr $num - 1`.
- Interview Q: How do you store output of a command in a variable?
- Speak answer: If output of a command has to be stored in a variable, we need to use backquote. Like num=`expr $num - 1` — expr command will run, its output will be collected and stored back in same variable num. Any command output we want to collect in a variable, we use backquote and store it.
- Used for: Using command output further in script.
- Example (class): num=`expr $num - 1` in num.sh; words=`echo "$line" | wc -w` in countwords.sh, comment in sir's notes: assigning output of command to variable.
- Must know: Yes · Asked: 0 · 📍 Recording 08:21

## 11. Backquote is not single quote — below Esc key, RHS executes first
- One-line: Backquote ` is below escape key, different from single quote '; right hand side executes first, output stored in left hand side variable.
- Interview Q: What is backquote? Can we use single quote to collect command output?
- Speak answer: Backquote is not single quote. It is below the escape key on keyboard. We cannot use single quote here; to collect output of any command in a variable we need to use backquote symbol. In any computer language, right hand side expression will get executed first, and output of that will be stored to left hand side variable.
- Used for: Writing backquote correctly in scripts.
- Example (class): Sir showed single quote and backquote separately — var=`ls -lrt` type assignment, echo $var prints stored output.
- Must know: Yes · Asked: 0 · 📍 Recording 15:57

## 12. Backquote examples — ls -lrt and pwd stored in variable
- One-line: Any random command in backquotes, its whole output gets stored in variable; echo $var prints it.
- Interview Q: Give an example of storing command output in a variable.
- Speak answer: For example, ls -lrt output I want to collect in a variable, I put var=`ls -lrt` in backquotes and echo $var prints it. Same way pwd output stored in var1 using backquote, echo $var1 prints present working directory. Whole output of the command is stored in that variable.
- Used for: Capturing any command output for later use.
- Example (class): var with ls -lrt output, var1 with pwd output, printed using echo $var and echo $var1.
- Must know: Yes · Asked: 0 · 📍 Recording 17:05

## 13. Factorial — multiply all numbers down to 1
- One-line: Factorial of 4 is 4 into 3 into 2 into 1 = 24; factorial of 5 is 120.
- Interview Q: What is factorial of a number? Write a script to find factorial.
- Speak answer: Factorial of 4 means 4 into 3 into 2 into 1, that is 24. Factorial of 5 is 5 into 4 into 3 into 2 into 1, multiply all these, we get 120. We should not multiply with 0. To write script for this, we use while loop and keep multiplying and decrementing.
- Used for: Common interview script using while loop.
- Example (class): Factorial of 4 = 24, factorial of 5 = 120, factorial of 3 = 6.
- Must know: Yes · Asked: 0 · 📍 Recording 20:31

## 14. Factorial script logic — fact=1, while [ $num -gt 1 ]
- One-line: num=$1, fact=1; while num greater than 1, fact=`expr $fact \* $num`, then decrement num.
- Interview Q: Write factorial script and explain it.
- Speak answer: In fact.sh, first shebang, then num=$1 and fact=1, one more variable for multiplication starting with 1. While [ $num -gt 1 ], do fact=`expr $fact \* $num`, multiply fact with num and collect output back to fact variable. Then num=`expr $num - 1`, decrement number because we need to decrement and multiply. Done. After loop, echo "fact of $1 is $fact".
- Used for: Finding factorial of any given number.
- Variations: Condition can be -gt 0 or -gt 1, sir said anything is fine; sir's notes use -gt 1.
- Example (class): fact.sh run with 4 gave factorial of 4 is 24; with 5 gave 120 (after fixing \* error).
- Must know: Yes · Asked: 0 · 📍 Recording 24:16

## 15. Factorial trace — fact value keeps overwriting
- One-line: For 4: fact 1×4=4, 4×3=12, 12×2=24; num becomes 1, condition false, print 24.
- Interview Q: Explain factorial script execution for number 4.
- Speak answer: $1 is 4, num is 4, fact is 1. 4 greater than 1, come inside, 1 into 4 is 4, fact overwrites as 4, num becomes 3. Go back, 3 greater than 1, fact 4 into 3 is 12, fact overwrites as 12, num becomes 2. 2 greater than 1, 12 into 2 is 24, fact overwrites as 24, num becomes 1. 1 greater than 1 is false, condition fails, come out and echo factorial of 4 is 24.
- Used for: Explaining script flow in interview.
- Example (class): Sir traced fact and num values step by step for 4 on board.
- Must know: Yes · Asked: 0 · 📍 Recording 26:08

## 16. \* in expr — backslash before star for multiplication
- One-line: In expr, multiplication star must be written \*, otherwise syntax error.
- Interview Q: Why do we write \* in expr $fact \* $num?
- Speak answer: When we ran fact.sh with only star, it gave syntax error, unexpected argument. In expr we need to use backslash before star. Star is a wild/special character, first meaning of star in Linux is all. If we use backslash, it will escape the special meaning, then star will be considered as multiplication, into.
- Used for: Multiplication inside expr.
- Example (class): fact.sh gave error with `expr $fact * $num`; after `expr $fact \* $num` it printed factorial of 4 is 24.
- Must know: Yes · Asked: 0 · 📍 Recording 31:17

## 17. Special characters — special meaning to shell
- One-line: *, $*, $$, $?, $1, $SHELL, $PATH are special characters; they have special meaning to shell.
- Interview Q: What are special characters in shell script?
- Speak answer: Special characters have special meaning to shell. Star means all in Linux, $$ means PID, $? means status of last command, $1 means first argument, $SHELL and $PATH also have special meaning. If we print them as it is, shell will replace them with their special meaning value, not print as it is.
- Used for: Understanding why \ is needed in some places.
- Example (class): echo "$?" printed 0, echo "$$" printed a number (PID), instead of printing $? and $$ as it is.
- Must know: Yes · Asked: 0 · 📍 Recording 32:30

## 18. Escape character \ — escape special meaning
- One-line: Backslash \ is escape character; it escapes special meaning to shell so character prints as it is.
- Interview Q: What is escape character? How do you print $? or $$ as it is on screen?
- Speak answer: Backslash is escape character. It will escape the special meaning to shell. If I want to print dollar question mark only on screen, I write echo "\$?", it prints $?. Same way echo "\$$" prints $$ as it is. For $SHELL or $PATH also, use backslash to print as it is. Once escaped, star in expr is taken as multiplication.
- Used for: Printing special characters as it is, and \* multiplication.
- Example (class): echo "\$?" and echo "\$$" (sir's notes); echo "this is shell script class" prints as it is because no special character.
- Must know: Yes · Asked: 0 · 📍 Recording 34:13

## 19. set -x — debug shell script, step by step execution
- One-line: set -x in script gives step by step execution; used to debug shell script.
- Interview Q: How do you debug a shell script?
- Speak answer: To debug shell script we use set -x. It will give step by step execution — for factorial of 4 it shows checking greater than 1, fact into 4, fact value becomes 4, decrement to 3, next 4 into 3, fact becomes 12, and so on. If we give bigger value like 10, it will have 10 steps. In which step it failed, we will get to know.
- Used for: Finding in which step script is failing.
- Example (class): Sir put set -x in fact.sh and ran with 4, step by step execution printed.
- Must know: Yes · Asked: 0 · 📍 Recording 37:57

## 20. Bug and debug meaning — identify root cause
- One-line: Bug means defect/error in product; debug means identifying root cause of error, not solving it.
- Interview Q: What is debug? What is a bug?
- Speak answer: Bug means there is a defect in the product or error in the product. Debug means not solving it, it is identifying it, identifying the root cause of that error. That is why we use set -x, to see step by step where error is.
- Used for: Answering basic interview follow-up on debugging.
- Example (class): Sir explained bug/debug meaning after showing set -x.
- Must know: No · Asked: 0 · 📍 Recording 38:57

## 21. While read line — read file line by line
- One-line: while read line; do echo $line; done < filename reads file one line at a time into variable line.
- Interview Q: How do you read a file line by line in shell script?
- Speak answer: In while loop we have one more option to read file line by line, that is while read. Syntax is while read line, do, echo $line or any statement, done < filename. While and read are keywords, line is variable name, we can give any variable name. File given with less than symbol is input to whole while loop. First line will be stored in variable line, execute statements, go back, second line stored, execute, same way third line.
- Used for: Doing something automatically on each line of a file.
- Example (class): file1 with first line, second line, third line — while read line reads one line at a time.
- Must know: Yes · Asked: 0 · 📍 Recording 50:36

## 22. While read iterations — as many lines, those many times
- One-line: No condition in while read; loop runs based on number of lines in file.
- Interview Q: How many times will while read loop execute?
- Speak answer: We don't have condition here in while read. It works based on number of lines in the file. If there are five lines, five times loop will execute; two lines, two times; hundred lines, hundred times; only one line, one time. Each iteration whole line is stored in line variable, overwriting previous line. When no line is left, end of file, it will not execute and comes out of script.
- Used for: Processing every line of any size file.
- Example (class): 5 lines file — 5 iterations explained by sir.
- Follow-up: What does done < $1 mean? Whichever file passed as argument is given as input to whole while loop.
- Must know: Yes · Asked: 0 · 📍 Recording 51:57

## 23. Script — add line number to each line (addline.sh)
- One-line: num=1 counter, while read line, echo "$num.$line", increment num, done < $1.
- Interview Q: Write a script to add line number to each line of a file.
- Speak answer: In addline.sh, shebang first, then num=1 for line number. While read line, do echo "$num.$line", it prints number, dot, and whole line. Then num=`expr $num + 1`, increment number because for next line line number should increase. Done < $1, whichever file we pass. First line prints 1.line, num becomes 2, second line prints 2.line, same way till end of file.
- Used for: Adding line numbers to any file automatically.
- Example (class): Passing big2.sh added line numbers 1 to 15; passing log file also added line numbers. Sir's notes use line_num variable: echo "$line_num.$line".
- Must know: Yes · Asked: 0 · 📍 Recording 53:22

## 24. Passing file name as argument — ./addline.sh file1, $1 replaced
- One-line: Pass file name at run time; inside script $1 is replaced with that file name.
- Interview Q: How do you execute addline.sh for file1?
- Speak answer: Execute like ./addline.sh file1. File1 passed is considered as $1 inside script, $1 will be replaced with file1. Any argument we can pass — file name, values, anything — that will be considered as $1. So same script works for any file we pass, like big2.sh or log.
- Used for: Using same script for any file without editing script.
- Example (class): ./addline.sh big2.sh and ./addline.sh log both printed with line numbers; chmod 777 addline.sh given before running.
- Must know: Yes · Asked: 0 · 📍 Recording 55:55

## 25. Script task — count number of words in each line
- One-line: Pass any file, script prints line number and number of words in that line, for every line.
- Interview Q: Write a script to count number of words in each line of a file.
- Speak answer: Requirement is, if I pass any file to script, it has to print line number on one side and number of words in that line on other side. First line 3 words, second line 10 words, third line 11 words, fourth line 0 words if empty line. For this we read each line using while read line and count words in that line.
- Used for: Checking words per line in log/data files.
- Example (class): Sir gave this as task after addline.sh, format: line number and words.
- Must know: Yes · Asked: 0 · 📍 Recording 61:15

## 26. wc -w — count words in a line
- One-line: echo "$line" | wc -w counts words in that line; collect output in words variable using backquote.
- Interview Q: How do you count words in one line inside script?
- Speak answer: Line variable stores one line at a time, whole line. To count words in that line we use wc -w: echo "$line" | wc -w. Output of this command I want to collect in a variable, so use backquote: words=`echo "$line" | wc -w`. Then words variable will have only number of words count.
- Used for: Counting words in each line.
- Example (class): Student suggested wc -w instead of printing line; sir used words=`echo "$line" | wc -w` (sir's notes).
- Must know: Yes · Asked: 0 · 📍 Recording 63:03

## 27. Countwords script — countwords.sh full logic
- One-line: num=1, while read line, words from wc -w, echo "$num $words", increment num, done < $1.
- Interview Q: Write countwords.sh and explain it.
- Speak answer: In countwords.sh, shebang first, num=1 to count lines. While read line, do words=`echo "$line" | wc -w`, count words and store in words variable. Then echo "$num $words", print line number and words. Then num=`expr $num + 1`, increment because next line number should be 2. Done < $1, file passed is input to whole while loop. Header line and words also can be printed above for format.
- Used for: Line-wise word count report for any file.
- Example (class): Running on big2.sh printed line numbers with words count, with header line / words on top.
- Must know: Yes · Asked: 0 · 📍 Recording 64:56

## 28. Countwords trace — line variable overwrites every iteration
- One-line: Each iteration line gets next line, words recounts, num increments; no lines left, come out.
- Interview Q: Explain countwords.sh execution step by step.
- Speak answer: $1 is replaced with file1. Num is 1, first line whole content stored in line variable, echo line piped to wc -w counts words, output stored in words, echo prints 1 and number of words, num increments to 2. Go back, automatically second line stored in line variable overwriting first, count words again, print 2 and words, increment to 3. Same way third, fourth, fifth line. Go back again, no other lines, come out of script.
- Used for: Tracing while read scripts in interview.
- Example (class): In big2.sh output, third line had 6 words, fourth line had 1 word.
- Must know: Yes · Asked: 0 · 📍 Recording 69:26

## 29. Assignment — segregate odd and even lines into separate files
- One-line: Sir gave assignment: pass a file, odd lines store in odd file, even lines store in even file.
- Interview Q: Write a script to segregate odd and even lines of a file.
- Speak answer: This was given as assignment at end of Day 3 class, to do today: if I pass any file, odd lines should get separated and stored in a file called odd, even lines stored in another file called even. One file with odd lines, another file with even lines. Solution was not done in Day 3 class.
- Used for: Separating lines based on line number, using while read.
- Example (class): Sir showed odd lines and even lines in a file and asked students to write script today. In sir's notes file names are log_odd and log_even.
- Must know: Yes · Asked: 0 · 📍 Recording 73:44

---
Next: Do the odd/even lines assignment. Upload handwritten notes pictures to cross-check examples and add page numbers.
