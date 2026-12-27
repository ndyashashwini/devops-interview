# Jenkins Pipeline Syntax Options Day 12 — Learning List

Topic: Jenkins · Day 12
Source: Recording 14 class recording only. Sir's mic was not audible for the first part, so at 13:10 he repeated/recapped the pipeline options he had just been explaining in this same class — those options are included here. Examples are as sir showed in class. Long student practice time after this part is not made into points. No password, token, key, email, IP or credential value is written here — only placeholders.

## 1. retry option — run a stage or step multiple times
- One-line: retry with a number re-executes a specific stage or step that many times.
- Interview Q: How do you retry a failed stage in a Jenkins pipeline?
- Speak answer: If we want to run a specific thing multiple times, or retry a specific stage or step, we use the retry option and specify the number of times to retry. The generic pipeline script gives a retry block, and inside it we add the stage or step we want to retry.
- Used for: Re-running one stage/step without re-running the whole pipeline manually.
- Example (class): Sir generated the retry block from the pipeline syntax options and put the stage/step inside it.
- Follow-up: Where does the stage go? Inside the retry block.
- Must know: Yes · Asked: 0 · 📍 Recording 13:42

## 2. parallel block — stage blocks side by side, failFast
- One-line: Stages normally run sequentially; parallel block runs stage blocks at the same time.
- Interview Q: How do you run stages in parallel in a pipeline?
- Speak answer: Normally multiple stages run sequentially, one after another. In a parallel block we give a stage name and its block, then a comma, then the second stage, and we can write as many blocks as we want to run in parallel. At the end we give failFast true or false, which tells which one failed first.
- Used for: Running independent stages together to save time.
- Example (class): Sir showed parallel with stage name, block, comma, second stage block, and failFast at the end.
- Follow-up: What does failFast tell? Which parallel stage failed first.
- Must know: Yes · Asked: 0 · 📍 Recording 14:21

## 3. dir step — change directory inside pipeline
- One-line: dir with a folder name changes directory, then the block inside executes there.
- Interview Q: How do you change directory in a Jenkins pipeline?
- Speak answer: It is like a normal Linux command. If we want to change to a specific directory and do something there, we write dir with that folder name and add the block we want to execute after changing directory.
- Used for: Running steps inside a specific folder.
- Example (class): Sir mentioned dir with a test folder name and a block inside it.
- Must know: No · Asked: 0 · 📍 Recording 15:31

## 4. Extended email step — receiver, subject and body
- One-line: Extended email sends mail after build completes, with to, subject and body we specify.
- Interview Q: How do you send an email from a Jenkins pipeline?
- Speak answer: Once the build is complete, if we want to send an email to a specific person, we use the extended email option. We give the receiver email ID as a placeholder, the subject like build status, and whatever body we want, then generate the script.
- Used for: Informing people about build result by email.
- Example (class): Sir filled receiver, subject "Build status" and body, then generated the script.
- Follow-up: Is receiver detail alone enough? No, sender must also be configured globally.
- Must know: Yes · Asked: 0 · 📍 Recording 16:16

## 5. Sender configuration is global — SMTP server in Manage Jenkins
- One-line: Receiver details are in the job; sender details are configured once globally so Jenkins sends from that sender.
- Interview Q: Where do you configure the email sender in Jenkins?
- Speak answer: The to, subject and body are receiver information. We also need to configure sender information globally under Manage Jenkins, in the system/global configuration, in the extended email notification section. There we provide the SMTP server, which is responsible for sending email, and its port. Then whenever we send any email, Jenkins automatically uses that as sender information.
- Used for: Making pipeline email actually send.
- Example (class): Sir opened Manage Jenkins global configuration and showed the extended email notification section; he said we usually use extended email, the latest configuration, not the older email one.
- Follow-up: What is SMTP server here? The server responsible for sending the email, given when we purchase email configuration.
- Must know: Yes · Asked: 0 · 📍 Recording 17:03

## 6. Default email settings — recipients, reply-to, subject and body variables
- One-line: Global defaults cover default recipients, reply-to list, subject, body and attachments for build emails.
- Interview Q: What default email settings can be configured in Jenkins?
- Speak answer: In extended email configuration we can give a default user email or group that always gets the email, default recipients, and a reply-to list, so if someone replies to the Jenkins build email it goes to that list. The default subject automatically takes project name, build number and build status, which are default environment variables. We can also add attachments, and the default body says to check console output at the build URL.
- Used for: Same email format for every build without repeating details.
- Example (class): Sir showed default subject with project name, build number and status, and default body with console output build URL.
- Must know: No · Asked: 0 · 📍 Recording 20:35

## 7. readFile step — read a file from a path
- One-line: readFile with the file path automatically reads that file in the pipeline.
- Interview Q: How do you read a file in a Jenkins pipeline?
- Speak answer: It is very simple. We give the file path from where we want to read, just the file name or path to open, and it will automatically read it.
- Used for: Using file content inside pipeline steps.
- Example (class): Sir mentioned a sample file path and said readFile will automatically read it.
- Must know: No · Asked: 0 · 📍 Recording 22:15

## 8. Declarative Directive Generator — all declarative options in one place
- One-line: The declarative generator lists stage, stages, triggers, when, environment, agent, parameters and post options to generate code.
- Interview Q: What options does the Declarative Directive Generator give?
- Speak answer: In the declarative directive generator we have multiple options. We can create a stage or stages block, specify triggers, add a when condition, add environment variables, add the agent section, add parameters, and configure post build action. We select the option, fill it and generate the code.
- Used for: Writing declarative pipeline code correctly without memorising every syntax.
- Example (class): Sir opened the declarative generator and showed stage, stages, trigger, when, environment, agent, parameter and post options.
- Follow-up: Do we need the generator forever? No, with practice we write on our own.
- Must know: Yes · Asked: 0 · 📍 Recording 23:44

## 9. post section — always, success or failure action
- One-line: post block runs after the build depending on status: always, only on success, or only on failure.
- Interview Q: How do you configure post-build action in a declarative pipeline?
- Speak answer: In the post section we choose when to run it, like always run regardless of build status, or run when build status is success, or on failure. Then we generate it and write our normal code inside, for example running another job after this build.
- Used for: Actions after build based on result.
- Example (class): Sir generated post success, then changed it to failure and showed the code changing.
- Must know: Yes · Asked: 0 · 📍 Recording 24:14

## 10. triggers block in declarative pipeline — cron example
- One-line: triggers section decides how the pipeline starts: cron periodically, poll SCM, or webhook.
- Interview Q: How do you add a trigger in a declarative pipeline?
- Speak answer: In the trigger section we can add whether we want to execute it in cron periodically, poll the SCM, or on a webhook. Sir gave a cron build schedule, every minute for the example, generated it, and it produced a triggers cron block inside which we write the job details.
- Used for: Starting the pipeline automatically from code itself.
- Example (class): Cron schedule of every minute generated the triggers block.
- Must know: Yes · Asked: 0 · 📍 Recording 25:11

## 11. when branch or environment condition from generator
- One-line: when decides whether a stage executes, for example branch matches a pattern or environment value equals expected value.
- Interview Q: Give examples of when conditions in a pipeline.
- Speak answer: One when condition executes the stage if the current branch matches a pattern. Another executes the stage if an environment variable exists and equals a value, for example environment name build status with expected value success. If the condition is true, the section inside executes.
- Used for: Running a stage only in the right situation.
- Example (class): Sir generated when with environment name and value success.
- Follow-up: What is the main learning? Identify the option we have and see when we can use it.
- Must know: Yes · Asked: 0 · 📍 Recording 25:56

## 12. Practice method — syntax generator one side, job other side
- One-line: Keep syntax generator open on one side and the pipeline job on the other, update, build and see output.
- Interview Q: How did you practise writing pipeline code?
- Speak answer: We open the syntax generator on one side and the job with pipeline script on the other side. We generate the option, update it in the job, build it and see the output. Initially we use the generator, but as we keep doing it we understand how code is generated and we can write Groovy pipeline code on our own, because it is not much difficult.
- Used for: Learning pipeline syntax by trying options.
- Example (class): Sir asked students to try a few options quickly this way before the next part.
- Must know: No · Asked: 0 · 📍 Recording 27:44
