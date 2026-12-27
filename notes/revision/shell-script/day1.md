# 🎨 Shell Script Day 1 — Revision Summary

Fast glance, 5 minutes. Full explanation is in Detailed Notes. Short practice points stay separate in Learning.

![Shell Script Day 1 revision summary](shell-day1-revision-summary.png)

## 🤖 Why + Basics
- Script = logically connected commands in a file, automate daily repetitive server task
- Kernel talks to hardware, shell interprets our commands; bash most widely used
- `.sh` = shell script; first line `#!/bin/bash` shebang invokes bash, no shebang = default shell
- `echo` = print; `#` = comment, line will not run

## ▶️ Run the Script
- `./example1.sh` or `sh example1.sh` or `bash example1.sh`
- Permission denied → `chmod 777 example1.sh`, run again
- `./` = present path only; script in another folder → give complete path

## 🏷️ Variables + Arguments
- No declaration, no data type: `var1=ABC`, use `$var1`; multi-word in double quotes `var2="xyz 1234"`
- `var4=$var3` copies value, dollar while assigning
- Arguments at run time: `$1 $2 $3`, 10th is `${10}`, `$0` script name
- Multi-word one argument in double quotes: `"Ajay Sharma" Delhi`

## ✨ Special + Background
- `$#` count, `$*` all arguments string, `$@` all arguments array format
- `$?` last command status: 0 success, non-zero failure, only last command
- `$$` PID of current process, `$!` PID of last background job
- `./script &` background, stops on closing; `nohup ./script &` completes after closing
- `ps -ef | grep "script name"`, then `fg PID` brings to foreground
