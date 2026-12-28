# Q/A Interview — 🎭 Scenario Questions

Topic: Q/A Interview · Class day: Scenario questions
Source: Trainer Q/A recordings from Dec 28 onwards (all topics, scenario/interview style). Asked count = times sir asked. Asked once also important.

## 1. Push rejected — non-fast-forward, fix it
- One-line: Push is rejected when remote branch has commits we do not have locally; first pull, resolve conflict if any, then push again.
- Interview Q: Your push is rejected as non-fast-forward. What do you do?
- Speak answer: This happens when remote branch has new commits which are not in my local branch. Git rejects my push to protect those commits. First I run git pull to bring remote changes, resolve merge conflict if it comes, test, then git push again. I will not force push on a shared branch.
- Used for: Daily team work scenario question.
- Variations: Force push can overwrite team work, so avoid on shared branches.
- Example (Q/A): Sir explained remote branch has commits we do not have locally, so pull first, resolve conflict, then push back.
- Follow-up: Why not git push --force? It can delete others' commits on shared branch.
- Must know: Yes · Asked: 1 · Only Q/A · 📍 Dec 28 Q/A recording 46:25

## 2. Multiple CMD in Dockerfile — only last one works
- One-line: Dockerfile can have multiple CMD lines, but only the last CMD is effective when container starts.
- Interview Q: Can we use multiple CMD in a Dockerfile or multi-stage Dockerfile?
- Speak answer: We can write multiple CMD instructions, but Docker will use only the last CMD as the default command. Previous CMD lines are ignored. If I want to run multiple applications or multiple commands together, I should use one CMD with a shell script that starts them, or better, run separate containers for separate applications. In multi-stage build also, final stage CMD is what runs.
- Used for: Scenario question on Dockerfile behaviour.
- Variations: ENTRYPOINT plus CMD: ENTRYPOINT is fixed command, CMD gives default arguments.
- Example (Q/A): Sir gave this as tomorrow scenario example and asked it in multi-stage discussion.
- Follow-up: How to run two apps in one container? Use a startup script in CMD, but separate containers are better.
- Must know: Yes · Asked: 1 · Only Q/A · 📍 Dec 28 Q/A recording 54:07
