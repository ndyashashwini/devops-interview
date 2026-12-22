# Linux Q/A Questions — Trainer Asked

Topic: Linux · Class day: Q/A questions
Source: Dec 21 Q/A recording. Only new questions not already in Day 1-7 / Extra notes points are here; repeated questions are in asked-count-updates.md for +1 Asked today.

## 1. tail -f — monitor errors continuously
- One-line: Watch a log file live, new lines come as they are written.
- Interview Q: Application is giving errors continuously, what command to monitor errors live?
- Speak answer: I will use tail -f on the log file. It shows last lines and keeps following, so new error lines come live on screen. Ctrl+C to stop.
- Used for: Live log/error monitoring.
- Variations: tail -100f app.log shows last 100 lines then follows.
- Example (Q/A): Sir asked at start of Dec 21 Q/A — monitor errors coming continuously.
- Follow-up: How to stop tail -f? Ctrl+C.
- Must know: Yes · Asked: 1 · 📍 Dec 21 Q/A recording 00:17

## 2. curl — check website working
- One-line: curl checks whether a website/URL is responding from terminal.
- Interview Q: How to check whether google.com / a website is working fine?
- Speak answer: I will use curl with the URL, example curl https://www.google.com. If response/HTML comes, website is up. curl -I gives only headers and status code like 200.
- Used for: Checking HTTP website/API response.
- Variations: curl -I URL for status only.
- Example (Q/A): Sir gave google.com example in Dec 21 Q/A.
- Follow-up: Difference between ping and curl? Ping checks server reachable, curl checks website/HTTP response.
- Must know: Yes · Asked: 1 · 📍 Dec 21 Q/A recording 06:15

## 3. killall -u — kill all processes of a user
- One-line: Kill all processes started by one user in one command.
- Interview Q: How to kill all processes started by a user, example nirajan?
- Speak answer: I will use sudo killall -u nirajan. It kills all processes of that user. First I can list with ps -u nirajan, then kill.
- Used for: Stopping all processes of a user.
- Variations: pkill -u nirajan also does same.
- Example (Q/A): Sir gave user nirajan example in Dec 21 Q/A.
- Follow-up: How to list processes of a user? ps -u username.
- Must know: Yes · Asked: 1 · 📍 Dec 21 Q/A recording 11:17
