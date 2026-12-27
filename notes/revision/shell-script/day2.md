# 🎨 Shell Script Day 2 — Revision Summary

Fast glance, 5 minutes. Full explanation is in Detailed Notes. Short practice points stay separate in Learning.

![Shell Script Day 2 revision summary](shell-day2-revision-summary.png)

## 🚦 if / else / elif
- `if [ condition ]; then statement1; else statement2; fi` — only one runs
- `elif` checks next condition when previous false; last `else` if all fail; `fi` ends if
- Spaces around `[ ]` are must: `if [ condition ]; then`, else syntax error
- num5.sh: `[ $1 -eq 5 ]` → 5 is five, 7 is not five

## 🔢 Compare
- Numbers: `-eq -ne -gt -ge -lt -le`; strings: `==` equal, `!=` not equal
- big2.sh: `[ $1 -gt $2 ]`; equal numbers need separate equal check
- big3.sh: `[ $1 -gt $2 ] && [ $1 -gt $3 ]`, elif `[ $2 -gt $3 ]`, else $3 big
- `&&` AND both true, `||` OR, `!` NOT

## 🛣️ PATH + Variables
- Local variable only inside script; environment variable global, exported to subshell
- `env` lists environment variables; `echo $SHELL` default shell, `chsh` change it
- `which ls` = `/usr/bin/ls`; `$PATH` colon-separated search paths
- `PATH="$PATH:/home/ec2-user/shellscripts"` → script works like command anywhere
- Path removed from PATH → command not found; complete path always works

## 🛡️ Guard + read + File Check
- `if [ $# -ne 2 ]; then echo "pass 2 args only"; exit 1; fi` — same `-ne 3` for big3
- `exit` stops script; exit value becomes `$?`: 1 failure, 0 success
- `read name` waits, keyboard input stored in variable name
- `-f` file, `-d` directory, `-L` link, `-e` exists, `-r -w -x` permissions
