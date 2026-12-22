# Shell Script Day 5 — Learning List

Topic: Shell Script · Class day: Day 5
Source: Day 5 class recording + sir's notes (shell-script-1.txt). Examples below are as sir showed in class.

## 1. For loop — read set of values one by one
- One-line: When there is a set of values and we want to read them one by one and do something, we go for for loop.
- Interview Q: When do you use for loop in shell script?
- Speak answer: Suppose there are set of values like 2, 3, 7, 8. We want to read one value, do something, read second value, do something. For that we use for loop. For loop takes one value to a variable, executes the statements, goes back, takes next value and executes again.
- Used for: Reading values one by one from a set/list.
- Example (class): Values 2 3 7 8 — read one by one and do something with each.
- Must know: Yes · Asked: 0 · 📍 Recording 02:27

## 2. For loop syntax — for i in values; do ... done
- One-line: Syntax is for i in value1 value2 value3; do statements; done. for and in are keywords, i is a variable.
- Interview Q: What is the syntax of for loop?
- Speak answer: For loop syntax is: for i in value1 value2 value3, do, statements or any commands, done. Here for is a keyword, i is a variable — we can use any variable, normally we use i — and in is also a keyword. After in we pass the values.
- Used for: Writing any for loop in script.
- Example (class): for i in value1 value2 value3; do statements; done
- Must know: Yes · Asked: 0 · 📍 Recording 01:12

## 3. How many times for loop executes
- One-line: How many values we pass in for loop, those many times for loop will get executed.
- Interview Q: How many times will for loop execute?
- Speak answer: For loop takes first value to variable i and executes. Next time it goes back, takes second value and executes. Next time third value. So how many values we pass, those many times for loop gets executed. When no values are left, it comes out of the loop.
- Used for: Knowing loop count before writing logic.
- Example (class): Passing 4 values — loop executed 4 times; passing 8 arguments — loop executed 8 times.
- Must know: Yes · Asked: 0 · 📍 Recording 01:29

## 4. For loop vs while read line
- One-line: while read line reads a file line by line; for loop reads set of values one by one.
- Interview Q: Difference between while read line and for loop?
- Speak answer: If we want to read a file line by line, we use while read line. Same way, if there is a set of values and we want to read them one by one, we use for loop. Both take one at a time, but while read is for file lines and for is for values.
- Used for: Choosing correct loop for file vs values.
- Example (class): File lines — while read line; values 2 3 7 8 — for loop.
- Must know: Yes · Asked: 0 · 📍 Recording 02:56

## 5. Increment each value by 1 — expr $i + 1
- One-line: Inside for loop, expr $i + 1 increments each value by 1 and prints it.
- Interview Q: Write a script to increment each number by 1 using for loop.
- Speak answer: We write for i in 1 2 3 4, do expr $i + 1, done. It takes 1, increments by 1, prints 2. Next time i is overwritten with 2, prints 3. Then 3 becomes 4, 4 becomes 5. Any number we pass, it increments by 1 because it reads one value at a time. With expr, plus is considered mathematical operator.
- Used for: Doing same operation on every value in list.
- Example (class): for i in 1 2 3 4 — printed 2 3 4 5. Values 10 20 30 40 — printed 11 21 31 41.
- Must know: Yes · Asked: 0 · 📍 Recording 03:25

## 6. Values in a variable — for i in $var
- One-line: Put values in a variable like var="5 6 7 8 9" and use for i in $var; $var expands to those values.
- Interview Q: How do you pass values to for loop using a variable?
- Speak answer: Instead of hard-coding values in for loop, we can put them in a variable, like var="5 6 7 8 9", and write for i in $var. Dollar var means whatever values we put there will be expanded in the for loop, and loop reads them one by one.
- Used for: Keeping list of values in one variable.
- Example (class): var with 5 6 7 8 9 — incremented and printed 6 7 8 9 10.
- Must know: Yes · Asked: 0 · 📍 Recording 07:21

## 7. Values from command line — for i in $*
- One-line: Use for i in $* to read all arguments passed to script one by one, however many we pass.
- Interview Q: How do you read all arguments passed to a script in a loop?
- Speak answer: I don't want to hard-code values in script or variable, I want to pass from command line — sometimes 2 arguments, sometimes 10 arguments. Inside script $1 is first argument, and $* is all arguments passed to script. So we write for i in $*. Dollar star is replaced with whatever arguments we pass, and for loop reads them one by one and executes that many times.
- Used for: Scripts that should work for any number of inputs.
- Example (class): Passing arguments from command line — each argument incremented by 1; passing 10 more arguments also incremented all.
- Follow-up: What is $*? All arguments passed to a script.
- Must know: Yes · Asked: 0 · 📍 Recording 08:38

## 8. No need to store $* in another variable
- One-line: No need to define list=$*; directly use for i in $* because $* itself expands to all arguments.
- Interview Q: Should we store $* in a variable before using it in for loop?
- Speak answer: No need to define another variable like list=$*. Whatever arguments we pass to script will be expanded where we write $*. Dollar star means all arguments passed to script, so directly write for i in $* and for loop will read one value at a time.
- Used for: Keeping script simple, avoiding extra variable.
- Example (class): Student suggested list=$*, sir said no need — use $* directly in for loop.
- Must know: No · Asked: 0 · 📍 Recording 15:22

## 9. Script — add n numbers (addn.sh)
- One-line: To add n numbers, loop over $* and keep adding each value to sum variable.
- Interview Q: Write a script to add n numbers passed to a script.
- Speak answer: Sometimes I pass 2 numbers, sometimes 10, sometimes 100 — script has to add all. First line shebang. Define sum=0. Write for i in $*, do sum=`expr $sum + $i`, done. After loop, echo sum. For loop reads one value at a time and adds it to sum, so finally sum of all numbers is printed.
- Used for: Adding any count of numbers given as arguments.
- Example (class): ./addn.sh with 2 3 4 added all; giving 10 more made total 19, one more 10 made 29; giving only 2 numbers adds only 2, giving 100 numbers adds all 100.
- Must know: Yes · Asked: 0 · 📍 Recording 10:57

## 10. Adding two numbers vs n numbers
- One-line: Two numbers can be added with expr $1 + $2, but for n numbers we need for loop over $*.
- Interview Q: How do you add two numbers? How is adding n numbers different?
- Speak answer: To add two numbers we use expr, like expr 5 + 6 gives 11, expr 5 + 9 gives 14. In script we can pass two arguments and use expr $1 + $2. But if sometimes 2 and sometimes 10 arguments are passed, $1 and $2 is not enough — we use for loop with $* to add all of them.
- Used for: Deciding fixed arguments vs loop.
- Example (class): expr 5 + 6 printed 11; addn.sh added however many arguments were passed.
- Must know: Yes · Asked: 0 · 📍 Recording 11:19

## 11. sum=0 for adding, mul=1 for multiplying
- One-line: When adding, start variable with 0; when multiplying, start with 1.
- Interview Q: Why do we initialise sum=0 before loop? What for multiplication?
- Speak answer: When we are adding, we define a variable and give zero, because adding with zero gives same number. When we are multiplying, we take variable and assign one, because multiplying with one gives same number. That is the reason initially sum is 0 in add script, and fact/mul starts with 1 in factorial/multiply scripts.
- Used for: Correct starting value for accumulation in loop.
- Example (class): sum=0 in addn.sh; multiply variable assigned 1.
- Must know: Yes · Asked: 0 · 📍 Recording 18:57

## 12. How sum builds up — trace addn.sh
- One-line: Each round, i takes next value, sum = old sum + i, and sum is overwritten with new total.
- Interview Q: Explain how add n numbers script works step by step.
- Speak answer: Suppose arguments are 1 2 3 4. Dollar star expands to 1 2 3 4. First i is 1, sum is 0, expr 1 + 0 is 1, assigned back to sum. Next i is overwritten with 2, sum is 1, becomes 3. Next i is 3, sum 3 plus 3 is 6. Next i is 4, sum 6 plus 4 is 10. Now no values left, loop comes out and prints sum 10.
- Used for: Explaining loop logic clearly in interview.
- Example (class): 1 2 3 4 — sum went 0, 1, 3, 6, 10 and printed 10.
- Must know: Yes · Asked: 0 · 📍 Recording 18:37

## 13. Script — factorial of n numbers (factn.sh)
- One-line: To find factorial of all numbers passed, put for loop over $* outside existing factorial logic.
- Interview Q: Write a script to find factorial of n numbers.
- Speak answer: Earlier fact.sh finds factorial of one number only — if we pass 5 and 6, it finds factorial of first argument only. Now I pass 3 4 5, it has to print factorial of all. So we use for loop to pass values one by one to the existing factorial logic. One for loop outside, and inside that the while loop which finds factorial of that one number.
- Used for: Repeating same logic for many inputs.
- Example (class): Passing 3 4 5 — factorial of 3 is 6, 4 is 24, 5 is 120. ./factn.sh 2 3 4 printed factorial of all numbers.
- Must know: Yes · Asked: 0 · 📍 Recording 20:37

## 14. num=$i — pass one value at a time to factorial logic
- One-line: Inside for i in $*, set num=$i so factorial logic works on current number, not only $1.
- Interview Q: What change is needed in fact.sh to make it work for n numbers?
- Speak answer: Copy fact.sh to factn.sh. Existing script finds factorial using num=$1. To pass one value at a time from for loop, change it to num=$i, where i is current value from for i in $*. Also change echo to print $i. Then for loop passes number one by one and factorial is found for each. Giving one number finds factorial of one, giving n numbers finds factorial of all.
- Used for: Connecting for loop value to inner logic.
- Example (class): cp fact.sh factn.sh, added for i in $*, num=$i, done at end; ran ./factn.sh 2 3 4.
- Must know: Yes · Asked: 0 · 📍 Recording 24:01

## 15. Script — biggest of n numbers (bign.sh) logic
- One-line: Imagine first number is biggest, compare with others, if other is bigger assign it to big variable.
- Interview Q: Write a script to find biggest of n numbers.
- Speak answer: We know biggest of two numbers. Now I pass 4 5 6 10 2 25 3, it has to print 25 is biggest. Logic: imagine first number is big and assign it to variable big. Compare big with second number — if second is bigger, assign it to big, overwrite. Compare with next — if bigger, assign; if smaller, don't assign. Continue for all numbers, finally print big.
- Used for: Finding maximum from any count of numbers.
- Example (class): 4 5 6 10 2 25 3 — big went 4, 5, 6, 10, stayed, then 25; printed 25. Making one number 60, then 700, printed that as biggest.
- Must know: Yes · Asked: 0 · 📍 Recording 27:33

## 16. big=$1 — start with first argument
- One-line: Before loop, big=$1 stores first number as imagined biggest; don't start big with 0.
- Interview Q: How do you initialise big variable in biggest of n numbers?
- Speak answer: We take first number as biggest, so big=$1 before for loop. Dollar one is first argument. We don't initialise big with zero, because first number itself is our imagined biggest and we compare other numbers with it.
- Used for: Correct starting point for comparison.
- Example (class): big=$1, then for i in $* compares each number with big.
- Must know: Yes · Asked: 0 · 📍 Recording 31:57

## 17. Compare in loop — if [ $i -gt $big ]
- One-line: Inside for i in $*, if [ $i -gt $big ], then big=$i; finally echo biggest is $big.
- Interview Q: How do you compare numbers inside biggest-of-n loop?
- Speak answer: Write for i in $*, do, if [ $i -gt $big ], then big=$i, fi, done. That means if other number is greater than big, assign that number to big. First time we compare first number with itself, second time onwards it compares with second, third and other numbers. After loop, echo biggest is $big. If we give 100 numbers, it prints biggest of those 100.
- Used for: Updating biggest whenever bigger number comes.
- Variations: Same logic can be written as [ $big -lt $i ].
- Example (class): bign.sh printed biggest correctly for given numbers, including 60 and 700 cases.
- Must know: Yes · Asked: 0 · 📍 Recording 34:08

## 18. Assignments — smallest, second biggest, second smallest
- One-line: Practice assignments: write scripts to find smallest, second biggest and second smallest numbers.
- Interview Q: Can you write script to find smallest / second biggest number?
- Speak answer: Sir gave assignment to write script to find smallest number, second smallest number and second biggest number, using same for loop logic as biggest of n numbers. We need to practise these ourselves.
- Used for: Practising for loop comparison logic.
- Example (class): Assignment given after bign.sh — smallest, second smallest, second biggest.
- Must know: Yes · Asked: 0 · 📍 Recording 37:58

## 19. Case statement — check multiple conditions
- One-line: To check multiple/many conditions, we use case statement instead of many if statements; it is like switch in C.
- Interview Q: When do you use case statement? Difference between if and case?
- Speak answer: If we need to check multiple conditions, say 10 conditions, normally we don't use if statement because execution of if is slow for many conditions. We go for case statement. Case is like switch statement in C. It is like if only, but to check multiple conditions we go for case. We can write hundreds of conditions in case.
- Used for: Checking one value against many conditions/options.
- Example (class): Checking 10 conditions — use case, not 10 if statements.
- Must know: Yes · Asked: 0 · 📍 Recording 39:28

## 20. Case syntax — case value in ... esac
- One-line: Syntax: case $var in value1) statements ;; value2) statements ;; *) default ;; esac
- Interview Q: What is the syntax of case statement?
- Speak answer: Case syntax is: case, then value — any variable or directly value — then in keyword. Then value1 with bracket, statements or commands, then double semicolon as break. Similarly value2, statements, break. At end star for default, statements, break, and esac to end case. Case, in and esac are keywords; esac is case written ulta, it means end of case.
- Used for: Writing any case/menu script.
- Example (class): case $1 in 1) echo this is one ;; 2) echo this is two ;; *) echo invalid number ;; esac
- Must know: Yes · Asked: 0 · 📍 Recording 40:38

## 21. How case executes — match, execute, come out
- One-line: If value matches a pattern, its statements execute and it comes out; it will not check remaining conditions.
- Interview Q: How does case statement execute?
- Speak answer: When execution starts, value we mentioned is checked with first pattern. If it matches, that statement executes and break means it comes out of case — it will not check other conditions. If false, it goes to next pattern and checks. If that matches, executes and comes out. If nothing matches, star matches anything and default statement executes.
- Used for: Understanding flow, only one block runs.
- Example (class): Passing 1 printed this is one; passing 4 matched fourth and printed this is four; passing 6 printed invalid number.
- Must know: Yes · Asked: 0 · 📍 Recording 41:27

## 22. *) — default / invalid option in case
- One-line: Star pattern *) matches anything not matching above values; write default/invalid statement there.
- Interview Q: What is *) in case statement?
- Speak answer: Star means anything. If value is not matching any of the above values, at least it will match star. So in star block we write default statement, like echo invalid number. That way any wrong input is handled.
- Used for: Handling invalid/default input.
- Example (class): Passing 6 when patterns were 1, 2, 3, 4 printed invalid number.
- Must know: Yes · Asked: 0 · 📍 Recording 41:57

## 23. Case script with $1 — case $1 in
- One-line: Pass argument from command line and check it with case $1 in; or hard-code value / use variable.
- Interview Q: Write a small script using case statement.
- Speak answer: First line shebang — it invokes bash shell, if we don't write it uses default shell. Then case $1 in, where $1 is first argument passed to script. Write 1) echo this is one ;; 2) echo this is two ;; 3) echo this is three ;; 4) echo this is four ;; *) echo invalid number ;; esac. We can also hard-code value directly or give variable like $var instead of $1.
- Used for: Checking user-given option/value.
- Example (class): case-example1.sh — passing 1 printed this is one, passing 4 printed this is four.
- Must know: Yes · Asked: 0 · 📍 Recording 43:40

## 24. OR pattern in case — 1|5|7
- One-line: Use pipe | for OR in case pattern: 1|5) means if value is 1 or 5, same block executes.
- Interview Q: How do you give multiple values for same block in case?
- Speak answer: In case, or means we use pipe symbol. Like 1|5) echo this is one ;; — if we pass 1 or if we pass 5, this condition becomes true and same statement executes. We can give many values like this or this or this for one block, numbers or characters also.
- Used for: Same action for multiple options/values.
- Example (class): 1|5 pattern — passing 5 printed this is one because condition 1 or 5 became true.
- Must know: Yes · Asked: 0 · 📍 Recording 47:17

## 25. Case checks only one value — OR, not AND
- One-line: In case we pass only one value to check, so patterns use OR; AND is not used there.
- Interview Q: Can we use AND condition in case statement?
- Speak answer: Normally we pass only one value in case, that is why we use OR here — this or this or this. That one value is checked against patterns. AND means both conditions should check, but here only one value is passed, so we give OR patterns.
- Used for: Writing correct case patterns.
- Example (class): Student doubt on AND — sir explained one value, so OR with pipe.
- Must know: No · Asked: 0 · 📍 Recording 52:21

## 26. Variables and strings in case pattern
- One-line: Case pattern can be variable value or string/character, not only numbers.
- Interview Q: Can case check string values and variables?
- Speak answer: Yes, we can put variables also in case. We can check if $1 is equal to $2, or var is equal to var2 — any variable also can be put. String also can be given as condition, single letter also. Like a) echo this is three ;; — passing a prints this is three. After pattern we need to give bracket.
- Used for: Menu options with words like mon, tue, list.
- Example (class): Passing a matched a) pattern and printed this is three.
- Must know: Yes · Asked: 0 · 📍 Recording 52:57

## 27. Multiple statements/commands in one case block
- One-line: In one case block we can write many statements and Linux commands; all execute if condition is true.
- Interview Q: Can we write multiple commands in one case block?
- Speak answer: Yes, how many statements we want, we can write in that block — echo statements and Linux commands like ls -lrt also. If condition is true, whatever statements or commands we mentioned there, all those will get executed, not just one. Then give break ;;. So we can write all logic in that block.
- Used for: Doing full task for one menu option.
- Example (class): 5) block with echo this is one, ls -lrt, echo this is five — passing 5 executed all of them.
- Must know: Yes · Asked: 0 · 📍 Recording 53:58

## 28. Assignment — menu based script for weekdays
- One-line: Menu script: Mon create log1/log2, Tue rename, Wed copy to backup, Thu ls -lrt to log-list, Fri delete backups, Sat/Sun holiday.
- Interview Q: Write a menu based script using case statement.
- Speak answer: Sir gave assignment: script has to display menu first and ask user to select option. If Monday, create files log1 and log2. Tuesday, rename log1 as log_1 and log2 as log_2. Wednesday, copy log_1 to log1_backup and log2 to log2_backup. Thursday, redirect output of ls -lrt to log-list. Friday, delete all backup files. Saturday Sunday holiday. First select 1 Monday to create files, then select 2 to rename, and so on. Write script and come tomorrow.
- Used for: Practising case with menu and file commands.
- Example (class): Menu displayed, user selects option like 1, 2, 3 or 5 and that day's task should happen.
- Must know: Yes · Asked: 0 · 📍 Recording 50:04

---
Next: Day 6 — menu based scripts continued. Upload handwritten notes pictures to cross-check examples and add page numbers.
