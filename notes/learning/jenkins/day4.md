# Jenkins Job Triggers, Master–Slave and Webhook Day 4 — Learning List

Topic: Jenkins · Day 4
Source: Recording 7 class recording only (Jenkins job configure page, build triggers, build environment, post-build actions, master–slave configuration, GitHub webhook). Examples below are as sir showed in class, using the C project job from the previous class. Break time, password-reset waiting, slow-server waiting and repeated recap are not included as new points. No password, token, key, email, IP or credential value is written here — only placeholders.

## 1. Jenkins job configure page — General, SCM, Build, Post-build sections
- One-line: Configure page sections: General description, Source Code Management checkout, Build compile, Post-build actions after success.
- Interview Q: What are the sections in a Jenkins freestyle job configure page?
- Speak answer: First General section, give description and purpose. Second Source Code Management: Jenkins creates its own workspace and checks out source code from GitHub repository. Next Build section compiles the source code. Next Post-build actions: what to do once build is successful.
- Used for: Setting up one complete job in order.
- Example (class): Sir opened configure page of the C project job pulling source from GitHub and compiling it.
- Follow-up: SCM section only for Git? No, Git or any other version control tool configured there, Jenkins checks out to its workspace.
- Must know: Yes · Asked: 0 · 📍 Recording 01:45

## 2. One step fails — next step and post-build do not run
- One-line: Steps run serially one after other; if a configured step fails, job fails and does not go to next section.
- Interview Q: What happens if Jenkins build step fails?
- Speak answer: Suppose any step you configured is failed, it will not go to the next step, it will fail. Suppose build is failed, it will not go to post-build actions. This is how it works.
- Used for: Knowing a failed compile will not deploy or notify as success.
- Example (class): Sir explained this on the configure page before showing post-build options.
- Follow-up: So post-build runs only after success? Yes, anything after build success comes in post-build.
- Must know: Yes · Asked: 0 · 📍 Recording 02:58

## 3. Post-build actions — email, other project, JUnit, sanity, deploy
- One-line: After build success: send email notification, build other projects, publish JUnit test results, run sanity test script, or deploy build to another environment.
- Interview Q: What can you configure in post-build actions?
- Speak answer: In post-build actions you can send email notification, build other projects after this one is built, publish JUnit test results, run test cases or basic sanity test script given by developers, or deploy that build to some other environment.
- Used for: Everything that must happen after a successful build.
- Example (class): Sir listed these options on the C project job configure page.
- Follow-up: Sanity script who gives? Developer may give those scripts; we automate running them.
- Must know: Yes · Asked: 0 · 📍 Recording 03:09

## 4. Build periodically — cron time fields trigger the job
- One-line: Build periodically triggers Jenkins job at specified time, exactly like crontab: minute, hour, date, month, day of week; no path needed.
- Interview Q: How do you trigger Jenkins job at a particular time?
- Speak answer: Use Build periodically in Build Triggers. Specify time like crontab: first minute, second hour, then date, month and day of week. At that particular time Jenkins job will get triggered automatically. No need of path or anything.
- Used for: Scheduled builds, for example daily at fixed time.
- Example (class): Sir set a time a few minutes ahead on the C project job and saved it.
- Follow-up: Commit needed for this trigger? No, time alone triggers it.
- Must know: Yes · Asked: 0 · 📍 Recording 04:36

## 5. Poll SCM — trigger only if commit in that time period
- One-line: Poll SCM checks repository at given interval; if there are commits within that period, job triggers, otherwise it does not.
- Interview Q: What is Poll SCM in Jenkins?
- Speak answer: Poll SCM will trigger the Jenkins job based on the commit. If I give star slash 10, star, star, star, star, every 10 minutes it checks. If there are any commits within 10 minutes, then it will trigger the Jenkins job. Otherwise it will not.
- Used for: Building only when code actually changed.
- Example (class): Sir wrote `*/10 * * * *` and explained every 10 minutes.
- Follow-up: Is Poll SCM also like crontab? Yes, time format is like crontab, but commit decides trigger.
- Must know: Yes · Asked: 0 · 📍 Recording 07:29

## 6. Poll SCM example — commit at 9:05, trigger at 9:10
- One-line: Poll every 10 minutes: commit at 9:05 triggers at 9:10; no commit till 9:20 or 9:30 means no trigger; commit at 9:31 triggers at 9:40.
- Interview Q: Explain Poll SCM with an example.
- Speak answer: Imagine 9 AM, somebody commits at 9:05, Jenkins job triggers at 9:10. Nobody committed till 9:20, job will not trigger. Somebody committed at 9:31, job triggers at 9:40. It compares commits in the last given minutes.
- Used for: Explaining polling delay clearly in interview.
- Example (class): Sir gave this 9 o'clock example on the board.
- Follow-up: Every minute polling? Then it compares last one minute commits.
- Must know: Yes · Asked: 0 · 📍 Recording 09:25

## 7. Poll SCM checks the repository given in SCM section
- One-line: Poll SCM checks the central repository configured in Source Code Management section of that job, not every repository.
- Interview Q: Which repository does Poll SCM check for commits?
- Speak answer: In the Source Code Management section, which repository is given, it will go and check that particular repository. Master or main is a branch; repository is the one configured in the job.
- Used for: Knowing which repo's commits can trigger this job.
- Example (class): Sir asked which repository it checks when multiple repositories exist; answer was the GitHub repo given in the job.
- Follow-up: Branch or repository? Repository from SCM section; branch is inside it.
- Must know: Yes · Asked: 0 · 📍 Recording 10:47

## 8. Build after other projects are built — job dependency trigger
- One-line: This job triggers after another job completes; choose trigger only if stable, even if unstable, even if it fails, or always even if aborted.
- Interview Q: What is "Build after other projects are built" trigger?
- Speak answer: That means there is a dependency. If job two is completed, then this job will get triggered. You can select trigger only if build is stable, trigger even if unstable, trigger even if it fails, or always trigger whatever the reason.
- Used for: Chaining dependent jobs one after another.
- Example (class): Sir showed these options in Build Triggers section.
- Follow-up: Based on time or commit? Neither; based on other job completion.
- Must know: Yes · Asked: 0 · 📍 Recording 12:03

## 9. Trigger by script using token — mentioned in class
- One-line: Jenkins job can also be triggered based on scripts; for that you need to generate a token, sir said he will show it later.
- Interview Q: Can a script trigger a Jenkins job?
- Speak answer: You can trigger this job based on scripts also. You need to generate the token. Sir mentioned this option in Build Triggers and said we will see that.
- Used for: External script starting a build.
- Example (class): Sir pointed to this trigger option but did not configure it in this recording; no token value is written here.
- Follow-up: Was it configured today? No, only mentioned.
- Must know: Yes · Asked: 0 · 📍 Recording 13:05

## 10. Build periodically vs Poll SCM — time only vs time plus commit
- One-line: Build periodically triggers by time, commit or no commit; Poll SCM triggers only if commit happened within that time period.
- Interview Q: Difference between Build periodically and Poll SCM?
- Speak answer: Build periodically will trigger Jenkins job based on time, commit or no commit, it will not check commits. Poll SCM will trigger based on commit: if there are any commits within that particular time period, then Jenkins job will get triggered.
- Used for: Choosing correct automatic trigger.
- Example (class): Sir repeated this difference and asked students to remember it.
- Follow-up: Both use cron-like time? Yes, both mention time, but Poll SCM also checks commit.
- Must know: Yes · Asked: 0 · 📍 Recording 13:22

## 11. Started by Timer or user — check who triggered the build
- One-line: Click the build number to see who triggered it: Started by Timer for Build periodically, user name if a user triggered it.
- Interview Q: How do you know who triggered a Jenkins build?
- Speak answer: Go to that build, click on it, it will show who triggered this particular build. Started by Timer means based on Build periodically time. If it is a user, it will show user name.
- Used for: Confirming automatic trigger really worked.
- Example (class): Sir's scheduled time came and build number 7 triggered; page showed Started by Timer.
- Follow-up: Manual build shows what? The user who clicked Build Now.
- Must know: Yes · Asked: 0 · 📍 Recording 14:01

## 12. Manual Build Now works even when schedule is set
- One-line: Even if time schedule is configured, you can click Build Now manually any time; triggers are only for automatic triggering.
- Interview Q: If build is scheduled, can we build manually in between?
- Speak answer: Yes, you can trigger any time Build Now manually. Build Triggers are for how you want to trigger the build automatically, based on time or based on commit.
- Used for: Urgent build without waiting for schedule.
- Example (class): Student asked this doubt; sir said yes, trigger manually any time.
- Follow-up: Does manual build cancel schedule? No, sir did not say that; schedule stays for automatic trigger.
- Must know: Yes · Asked: 0 · 📍 Recording 15:40

## 13. Build Environment — delete workspace before build starts for full build
- One-line: Delete workspace before build starts removes workspace and intermediate files, so build clones from scratch — used when you want full build every time.
- Interview Q: Why delete workspace before build starts?
- Speak answer: If there is a workspace and every time you want to do full build, delete the workspace, all intermediate files are deleted, then trigger build. It will clone source code from scratch because whole workspace is deleted.
- Used for: Clean full build instead of patch build.
- Example (class): Sir showed this option in Build Environment section.
- Follow-up: If not deleted? It pulls into existing workspace and intermediate files remain.
- Must know: Yes · Asked: 0 · 📍 Recording 16:28

## 14. /var/lib/jenkins — jobs folder config, workspace folder source
- One-line: Jenkins home is /var/lib/jenkins: jobs folder stores job configuration like config.xml and build numbers; workspace folder stores checked-out source code per project.
- Interview Q: Where does Jenkins store jobs and workspace?
- Speak answer: Everything is stored in /var/lib/jenkins by default. Jobs folder has job configuration, config.xml, how many builds and next build number. Workspace folder has source code checked out for that project, separate workspace per project.
- Used for: Finding config and source on Jenkins server.
- Example (class): Sir showed one job in jobs folder and C project workspace with source code.
- Follow-up: Build output where? In that project's workspace where compilation happened.
- Must know: Yes · Asked: 0 · 📍 Recording 16:39

## 15. Build Environment options — secret text, timestamp, terminate stuck build
- One-line: Use secret text/files during compilation, add timestamps to console to see time per step, terminate build if stuck for given minutes.
- Interview Q: What other Build Environment options did sir explain?
- Speak answer: Use secret text and files when compilation needs secret file or username-password file. Add timestamp to console shows how much time each step took. Terminate the build if stuck: if stuck for three or five minutes, abort it, give that time.
- Used for: Secrets, timing logs and stopping hung builds.
- Example (class): Sir explained each option in Build Environment; secret values are never written in notes.
- Follow-up: Timestamp like Linux time command? Sir compared: time before a command shows how long it took.
- Must know: Yes · Asked: 0 · 📍 Recording 19:28

## 16. Delete workspace before build vs when build is done
- One-line: Build Environment deletes workspace before build starts; Post-build action can delete workspace when build is done; choose based on requirement.
- Interview Q: Difference between deleting workspace before build and after build?
- Speak answer: In post-build actions, delete the workspace when the build is done, compilation is complete. In Build Environment, delete workspace before build starts. Which one you want, prefer anyone based on your requirement.
- Used for: Clean start or clean finish, as project needs.
- Example (class): Sir compared both options on configure page.
- Follow-up: Before-build delete effect? Next build clones from scratch, full build.
- Must know: Yes · Asked: 0 · 📍 Recording 22:19

## 17. DevOps job is configure and trigger — code and test script are theirs
- One-line: Developers put source in repository, testing team gives test script; DevOps configures Jenkins job to pull, compile and trigger script — DevOps need not understand script inside.
- Interview Q: What is DevOps engineer responsibility in Jenkins build and testing?
- Speak answer: Developers put source code in repository, we just need URL. We configure job: pull source, go to Makefile or pom.xml path, compile, generate binary. Test script is given by testing team; our job is to trigger the script, we don't understand how script works inside.
- Used for: Explaining role boundary in interview.
- Example (class): Sir said for Java, `mvn clean deploy` type command in build section; make for C project.
- Follow-up: Script not getting triggered, who looks? DevOps engineer. Test cases failing, who? Test team.
- Must know: Yes · Asked: 0 · 📍 Recording 24:36

## 18. Build broken — find who committed that file, contact developer
- One-line: If compilation fails because of a file, check history of that file to see who committed it, inform that developer, after fix trigger Jenkins job again.
- Interview Q: Build is broken due to code issue, what will you do?
- Speak answer: Build will fail if there is issue with code. Check which file, see history of that file, who committed and pushed that code. Contact that person: build is broken, this file you committed. After they push again, trigger Jenkins job again.
- Used for: Quick feedback and fixing broken build.
- Example (class): Sir showed history of big3.c file with who committed it and date.
- Follow-up: Jenkins or build environment error, who fixes? DevOps engineer.
- Must know: Yes · Asked: 0 · 📍 Recording 27:10

## 19. Deploy from Jenkins — scp build or post-build execute shell
- One-line: After build generated in workspace, copy it with scp to other server using passwordless connection, or run deployment steps in post-build execute shell; plugin can also be used.
- Interview Q: How to deploy build from Jenkins to another server?
- Speak answer: Build will be in workspace. You can scp it to other server, for example Tomcat webapps path, using passwordless connection. Same execute shell you can give in post-build actions: stop Tomcat, take application log backup, copy new build. Plugin also can be installed to configure deployment.
- Used for: Moving successful build to test or other environment.
- Example (class): Sir gave scp example for abc build to Tomcat path; exact server address is not written here.
- Follow-up: Build failed, will it copy? No, failed step will not go to next step; script can also check with if statement.
- Must know: Yes · Asked: 0 · 📍 Recording 35:57

## 20. Master–slave concept — many jobs overload one Jenkins server
- One-line: Hundreds of jobs compiling on one Jenkins server overload and may crash it, so distribute load: run jobs on other free servers without installing Jenkins there.
- Interview Q: Why do we use master–slave concept in Jenkins?
- Speak answer: We create multiple jobs, hundreds of jobs. Compilation is heavy process; if all jobs run on Jenkins server, Jenkins may get overloaded and crash. Other servers are free, so run Jenkins jobs on those servers to distribute load. No need to install Jenkins on those servers.
- Used for: Load distribution and running specific job on specific server.
- Example (class): Sir showed job1 to job5 on one Jenkins and other EC2 instances free.
- Follow-up: Install Jenkins on slave also? No, that is the main point.
- Must know: Yes · Asked: 0 · 📍 Recording 43:17

## 21. Jenkins master and slave meaning — jobs normally on slave only
- One-line: Master is server where Jenkins is installed; slave is server where Jenkins is not installed, added in Jenkins to run jobs; normally no jobs run on master.
- Interview Q: What is Jenkins master and slave?
- Speak answer: Take any server, install Jenkins, that becomes master by default. Add other server details in Jenkins; those are slave machines, Jenkins not installed there. Normally we don't run any jobs on Jenkins master, we always run on slave machines only.
- Used for: Keeping master free for managing, slaves for compilation.
- Example (class): Sir created new EC2 server named Jenkins slave one for C project job.
- Follow-up: How many jobs per slave? Based on capacity and configuration of that server.
- Must know: Yes · Asked: 0 · 📍 Recording 45:28

## 22. Specific job on specific slave — C server and Java server separate
- One-line: Set up C environment with make and gcc on one slave, Java environment on another; C job always runs on C slave, Java job always on Java slave.
- Interview Q: Why run specific job on specific slave machine?
- Speak answer: This server we use only to run C project, I installed make, gcc there. Another server I set up environment for Java compilation. So C job will always run on this server only, Java job on that server only.
- Used for: Correct tools and clean environment per project.
- Example (class): Sir explained job1 C project and job2 Java project on different slaves.
- Follow-up: Tools missing on slave? Job will fail; required tools must be installed there.
- Must know: Yes · Asked: 0 · 📍 Recording 47:00

## 23. Enable password connection on slave — sshd_config and restart
- One-line: On slave, login as root, edit SSH sshd_config to enable password authentication yes, restart sshd service, set password for user; then SSH login with password works.
- Interview Q: How did sir enable password login on slave server?
- Speak answer: Login as root, go to /etc/ssh, open sshd_config related file, change password authentication to yes, restart sshd service using systemctl. Set password for ec2-user. Then from other server, ssh ec2-user at slave server asks password and logs in.
- Used for: Jenkins master connecting to slave by SSH username and password.
- Example (class): Sir did this on new slave server; password value is not written here, use your own placeholder password.
- Follow-up: Key pair method also possible? Sir said passwordless or key credential can also be used; class used password connection.
- Must know: Yes · Asked: 0 · 📍 Recording 63:57

## 24. Java must be installed on slave machine also
- One-line: Jenkins is a Java product, so Java should be installed and running on slave machine even though Jenkins itself is not installed there.
- Interview Q: What must be installed on Jenkins slave?
- Speak answer: In this slave server, Java should be installed because Jenkins is a Java product, Java should be running on that machine. Jenkins not installed, but Java is needed.
- Used for: Slave agent connection with master.
- Example (class): Sir installed Java on slave one server before adding node.
- Follow-up: Any OS for slave? Sir said any server is fine, Ubuntu or Red Hat, not fixed.
- Must know: Yes · Asked: 0 · 📍 Recording 69:47

## 25. Add slave node — Manage Jenkins, Nodes, New node, Permanent Agent
- One-line: Dashboard, Manage Jenkins, Nodes section, New node, give name like slave one, select Permanent Agent; built-in node is Jenkins master itself.
- Interview Q: How do you add a slave machine in Jenkins?
- Speak answer: Go to Manage Jenkins, click Nodes. Built-in node is already available, that is Jenkins master. Click New node, give name slave one or node one, click Permanent Agent. It takes you to node configuration page.
- Used for: Registering slave server in master Jenkins.
- Example (class): Sir added slave one node this way.
- Follow-up: Job configuration or node configuration? This is node configuration, different from job configure page.
- Must know: Yes · Asked: 0 · 📍 Recording 68:59

## 26. Node configuration — executors, remote directory, SSH launch, credentials
- One-line: Number of executors means how many jobs run parallelly on slave; give remote root directory, usage, launch method SSH with host IP and username-password credentials, then launch node.
- Interview Q: What do you configure while adding Jenkins node?
- Speak answer: Number of executors: if I give two, two jobs can run parallelly on that slave, give based on server configuration. Remote directory: path where job should run and workspace created. Labels and usage: use this node as much as possible. Launch method SSH: give host machine IP, add credentials username and password, save and launch to establish connection.
- Used for: Master connecting and running jobs on slave correctly.
- Example (class): Sir configured slave one with SSH, credentials placeholder and non-verifying host key strategy shown on screen.
- Follow-up: 10 jobs but executors 2? 10 jobs can run, but only 2 parallelly at a time.
- Must know: Yes · Asked: 0 · 📍 Recording 71:18

## 27. Restrict where project can run — give slave name in job
- One-line: In job General section, tick Restrict where this project can be run and give slave machine name, so job always runs on that slave, not master.
- Interview Q: How do you make a job run only on a particular slave?
- Speak answer: Adding slave is not enough; go to that job, General section, click restrict this project can run option, give slave machine name and save. Then Build Now will not run on master machine, it will run on slave machine.
- Used for: Fixing C job to C slave, Java job to Java slave.
- Example (class): Sir restricted C project job to slave one.
- Follow-up: Without restrict option? Job runs by default on master.
- Must know: Yes · Asked: 0 · 📍 Recording 77:34

## 28. Slave needs project tools — git, gcc, make; check console output
- One-line: Compilation happens on slave, so git, gcc and make must be installed on slave; if job fails, check console output error log for reason.
- Interview Q: Jenkins job failed on slave, what will you check?
- Speak answer: For C project on another machine, gcc and make should be installed there, git also for cloning repository. If build fails, check console output; it showed error cloning git repo because git was not installed. Install missing tools and build again.
- Used for: Troubleshooting slave build failures.
- Example (class): Sir's first slave build failed, console output showed git clone error; then tools were installed.
- Follow-up: Console output meaning? Jenkins job log to check error.
- Must know: Yes · Asked: 0 · 📍 Recording 78:23

## 29. Wrong path in build step — master path fails on slave, cd to slave workspace
- One-line: Build step had master path /var/lib/jenkins which does not exist on slave; change cd path to slave workspace path where source is checked out, then build succeeds and abc is generated.
- Interview Q: Job runs on slave but compilation fails due to path, why?
- Speak answer: I had given master machine path in build section. On slave, workspace is created in remote directory path given in node configuration, source code is there. So change cd to that slave workspace path. Then Build Now succeeded and abc got generated on slave machine.
- Used for: Correcting job paths when moving job from master to slave.
- Example (class): Sir fixed cd path, rebuilt, success, and showed abc file on slave server with ls.
- Follow-up: Workspace created where? In remote root directory path configured for node.
- Must know: Yes · Asked: 0 · 📍 Recording 81:28

## 30. Webhook need — trigger immediately on commit, no polling delay
- One-line: Poll SCM waits till next poll time; webhook triggers Jenkins job the moment commit or push happens in GitHub, no time delay.
- Interview Q: Why use webhook instead of Poll SCM?
- Speak answer: If Poll SCM is five minutes, moment I commit, after five minutes only it will trigger. I want immediately Jenkins job should trigger, no time delay. For that we use webhooks in GitHub repository.
- Used for: Instant CI build on every push.
- Example (class): Sir asked how to trigger based on commit immediately, then opened GitHub repository settings.
- Follow-up: Poll SCM wrong? No, it works but with delay till poll time.
- Must know: Yes · Asked: 0 · 📍 Recording 89:33

## 31. Add GitHub webhook — repository Settings, Webhooks, payload URL
- One-line: In that GitHub repository Settings, Webhooks, Add webhook, give payload URL as master Jenkins URL plus webhook path sir showed, select events like push, and add.
- Interview Q: How do you configure GitHub webhook for Jenkins?
- Speak answer: Go to repository settings, not account settings. Click Webhooks, Add webhook. Payload URL: give Jenkins URL of master, with the webhook path sir showed on screen. Select event: just push event, or select individual events like pull request. Then add webhook.
- Used for: GitHub informing Jenkins immediately on push.
- Example (class): Sir added webhook in C project repository and selected push related events; exact payload suffix was shown on screen but unclear in recording audio, so copy it from Jenkins GitHub plugin screen in practice.
- Follow-up: Slave IP in payload URL? No, master Jenkins URL, because Jenkins is installed on master only; slave job running is managed by Jenkins itself.
- Must know: Yes · Asked: 0 · 📍 Recording 94:30

## 32. Enable GitHub hook trigger in job — commit triggers build automatically
- One-line: In job Build Triggers, enable GitHub hook trigger for GITScm polling and save; then committing a file in GitHub triggers build without Build Now, shown as started by GitHub push.
- Interview Q: After adding webhook, what setting is needed in Jenkins job?
- Speak answer: Go to configure page of job, Build Triggers, disable other triggers, check GitHub hook trigger option and save. Now commit anything in repository, Jenkins job triggers automatically. Build page shows started by GitHub push by that person, not started by timer.
- Used for: Completing webhook connection on Jenkins side.
- Example (class): Sir added test file directly in GitHub and committed; build number 11 triggered automatically.
- Follow-up: Webhook in another repository? Then it will not trigger this job; webhook must be in same repository.
- Must know: Yes · Asked: 0 · 📍 Recording 98:03

## 33. Multiple webhooks and jobs, elastic IP for changing public IP
- One-line: Multiple webhooks can be created for different events and multiple jobs can check out same repository; if Jenkins public IP keeps changing in practice, elastic IP stays permanent, else update webhook URL in GitHub.
- Interview Q: Can one repository have multiple webhooks or multiple Jenkins jobs?
- Speak answer: You can create multiple webhooks based on commit, push or other events. Job one, job two, job three can all check out same repository. For public IP changing, in project IP will not change; elastic IP is permanent even after stop-start, but for testing if IP changes, change it in GitHub webhook also.
- Used for: Handling many jobs/events and IP change problem.
- Example (class): Student asked public IP doubt at end; sir explained elastic IP and updating GitHub for testing.
- Follow-up: Elastic IP cost point sir mentioned? If not using, pay; if using, no pay, as per sir; detailed AWS later.
- Must know: Yes · Asked: 0 · 📍 Recording 103:13
