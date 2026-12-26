# 🚀 Jenkins Pipeline Syntax Options Day 12 — Detailed Notes 🌈

Topic: Jenkins · Day 12
Source: Recording 14 class recording only. Sir's mic was not audible at the start, so at 13:10 he repeated the pipeline options he had just explained in this same class. Examples are as sir showed in class. Long student practice time is not repeated as a new topic. No password, token, key, email or credential value is written here — only placeholders.

**🌟 Today in one line:** Small pipeline options that save big effort — retry, parallel, email, readFile, and generating declarative code instead of memorising it.

- 🔵 **Blue topics** = retry and parallel
- 🟠 **Orange topics** = extended email
- 🟣 **Purple topics** = declarative generator, post, triggers, when

Read one topic at a time. Pictures are inside the topic, only where they help.
Your short Learning / practice points stay separate — your ✓ Learnt / Practised marks will not be erased.

---

## 🔵 Topic 1 — retry and parallel blocks 🔁

**🏠 Real life first:** Retry is pressing the lift button again for one floor. Parallel is two counters working at the same time instead of one queue. *(Learning aid.)*

**💻 Technical meaning:**

- **retry:** run a specific stage or step multiple times.
  - Specify number of times to retry.
  - Generic pipeline script gives a retry block; stage/step goes inside the block.
- Normal stages run **sequentially**, one after another.
- **parallel:** stage blocks run side by side.
  - Stage name + block, comma, second stage + block, as many blocks as needed.
  - **failFast true/false** at the end tells which one failed first.
- **dir:** change to a folder, then block inside executes there. Like normal Linux change directory.
- Adding a new stage is simple: stage name block, steps inside.

> 💡 **Remember:** retry = same stage again. parallel = many stages together.

> ⚠️ **Common mistake:** Putting retry around everything. Sir said retry a specific stage or step.

> ✅ **Result:** Less manual re-run, less waiting time.

📍 Recording 13:42 – 16:13

---

## 🟠 Topic 2 — Extended email: receiver in job, sender global 📧

**🏠 Real life first:** Writing receiver address on a letter is not enough. Post office sender system must also be set up, then every letter goes from that sender. *(Learning aid.)*

**💻 Technical meaning:**

- **In the job (receiver information):**
  - Extended email option after build completes.
  - Receiver email ID (placeholder), subject like build status, body we want.
  - Then generate the script.
- **Globally (sender information):**
  - Manage Jenkins → global/system configuration → **extended email notification**.
  - Sir said extended email is the latest configuration; older email configuration is not usually used.
  - **SMTP server** = server responsible for sending email, with its port. This comes with purchased email configuration.
  - Jenkins automatically uses this sender for every email.
- **Default settings sir showed:**
  - Default user email / group that always gets email.
  - Default recipients and **reply-to list** — reply to Jenkins build email goes to that list.
  - Exclude recipients option also there.
  - Default subject automatically takes **project name, build number, build status** — default environment variables.
  - Attachment can be added.
  - Default body: check console output at the build URL.
- **readFile** also shown here: give file path, it automatically reads the file.

![Pipeline options and email flow](jenkins-day12-pipeline-options.png)

> 💡 **Remember:** Receiver details in job. Sender SMTP details global, one time.

> ⚠️ **Common mistake:** Only filling to/subject/body and expecting email. Without global sender configuration, email will not send properly.

> ✅ **Result:** Build result email goes to right people with build status and console link.

📍 Recording 16:16 – 22:34

---

## 🟣 Topic 3 — Declarative Directive Generator 🧩

**🏠 Real life first:** Like a form that writes the letter for you. Choose option, fill details, ready code comes. Slowly you learn to write yourself. *(Learning aid.)*

**💻 Technical meaning:**

- Generator options sir showed:
  - **stage / stages** block
  - **triggers** — cron periodically, poll SCM, or webhook
  - **when** condition
  - **environment** variables
  - **agent** section
  - **parameters**
  - **post** build action
- **post:** always run regardless of status, or only on **success**, or only on **failure**. Generate, then write normal code inside, like running another job.
- **triggers example:** cron schedule every minute generated a triggers cron block.
- **when examples:**
  - Execute stage if current **branch matches a pattern**.
  - Execute stage if **environment variable equals value**, example build status = success.
- Sir's main point: identify the option we have and see when we can use it.
- Practice method: syntax generator one side, pipeline job other side. Update, build, see output. With practice, write Groovy pipeline code on your own.

![Declarative generator flow](jenkins-day12-declarative-generator.png)

> 💡 **Remember:** Generator is for learning syntax, not for depending forever.

> ⚠️ **Common mistake:** Only copying generated code without building and seeing output.

> ✅ **Result:** Declarative pipeline code written correctly and understood.

📍 Recording 23:44 – 28:07
