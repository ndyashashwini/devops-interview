# Shell Script Q/A Questions — Trainer Asked

Topic: Shell Script · Class day: Q/A questions
Source: Old Q/A handwritten notes pics in Google Drive folder 'old Q/A' (IMG_8881-IMG_8892). Asked count = times topic/question appears in pics.

## 1. Shebang and run script — ./ vs sh vs bash
- One-line: First line #!/bin/bash tells which shell runs script; ./script.sh needs execute permission.
- Interview Q: What is shebang? Procedure to run a script?
- Speak answer: Shebang is first line #!/bin/bash, it tells OS to run script with bash. Give execute permission chmod +x script.sh, then ./script.sh from present path. bash script.sh or sh script.sh runs without execute permission, shebang ignored.
- Used for: Running shell scripts correctly.
- Variations: ./ means present directory path.
- Example (Q/A): Example from old notes: shebang 1st line, ./ sh bash, procedure to run script ./scriptname.sh.
- Follow-up: Why ./ needed? Current directory not in PATH for security.
- Must know: Yes · Asked: 2 · 📷 Old Q/A pics IMG_8881, IMG_8883

## 2. Special variables $# $* $@ $0
- One-line:  $# count of arguments, $* and $@ all arguments, $0 script name.
- Interview Q: What are $#, $*, $@ and $0 in shell script?
- Speak answer: $# is total number of arguments passed. $* and $@ give all arguments, $@ keeps each argument separate in quotes. $0 is name of script. $1, $2 are first, second argument.
- Used for: Reading command line arguments in script.
- Variations: "$@" is preferred in loops.
- Example (Q/A): Example from old notes: $# total no of args passed, $* all args, $@ array, $0 name of script.
- Follow-up: Difference $* vs $@? $@ preserves separate arguments.
- Must know: Yes · Asked: 1 · 📷 Old Q/A pics IMG_8881

## 3. Special variables $? $$ $!
- One-line:  $? last command status, $$ current script PID, $! last background process PID.
- Interview Q: What are $?, $$ and $! ?
- Speak answer: $? gives exit status of last command, 0 means success. $$ gives PID of current shell/script. $! gives PID of last background process started.
- Used for: Checking success and process IDs in script.
- Variations: echo $? after command.
- Example (Q/A): Example from old notes: $? status, $$ PID of current, $! PID of last background process.
- Follow-up: Status non-zero means? Command failed.
- Must know: Yes · Asked: 2 · 📷 Old Q/A pics IMG_8881, IMG_8883

## 4. if condition — if then fi
- One-line: if checks condition, then runs commands, fi ends if block.
- Interview Q: How to write if condition in shell script?
- Speak answer: Syntax: if [ condition ]; then commands; fi. fi is reverse of if and ends block. else and elif are optional for other cases.
- Used for: Decision making in script.
- Variations: if [ -f file ]; then echo exists; fi
- Example (Q/A): Example from old notes: if (condition) then condition, fi end.
- Follow-up: Check file exists? [ -f filename ].
- Must know: Yes · Asked: 1 · 📷 Old Q/A pics IMG_8881
