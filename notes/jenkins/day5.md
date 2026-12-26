# Jenkins Labels, Backup and Plugins Day 5 — Learning List

Topic: Jenkins · Day 5
Source: Recording 8 class recording only (Jenkins label for available slave machines, build-deploy-testing three-job assignment, Jenkins backup and migration, installing plugins with CVS example). Examples below are as sir showed in class. Opening CI/CD, webhook and master-slave recap, break time and waiting time are not included as new points. No password, token, key, email, IP or credential value is written here — only placeholders.

## 1. Slave down — job restricted to that slave waits for that node
- One-line: If job is restricted to slave 1 and slave 1 is down, job does not run on master; it waits for that node to come up.
- Interview Q: What happens if the slave machine for a Jenkins job is down?
- Speak answer: Suppose Jenkins job is running on slave 1 and slave 1 is down. Jenkins master is not down, but job will not run on master. It will wait for that particular node to come up.
- Used for: Understanding why urgent job can get stuck waiting.
- Example (class): Sir showed Jenkins master, job created to run on slave 1, then slave 1 down scenario.
- Follow-up: Then how to avoid waiting? Use label on similar slave machines, next points.
- Must know: Yes · Asked: 0 · 📍 Recording 09:55

## 2. Urgent job on any available similar slave — the label need
- One-line: Important job should not wait for one server; if one slave is down, it should run on another similar slave immediately.
- Interview Q: How do you run a Jenkins job on available servers?
- Speak answer: I have three similar slave machines added to Jenkins. This job is very important and urgent, it should not wait due to server issue. If one is down, job should run on any one of the available servers. For that we use label.
- Used for: High availability for important jobs.
- Example (class): Slave 1, slave 2, slave 3 similar machines; job must trigger on any one.
- Follow-up: What is label? A name given to node, same name groups machines.
- Must know: Yes · Asked: 0 · 📍 Recording 11:16

## 3. Node label field — give any label name in node configure
- One-line: In slave node configure page there is a label section; give any label name, for example label1.
- Interview Q: Where do you give label in Jenkins?
- Speak answer: Go to the slave machine node, open its configure page. There is a section called label. In the label section you give any label name, for example label1, and save it.
- Used for: Grouping slave machines under one name.
- Example (class): Sir opened node configure page and showed label section, gave label1.
- Follow-up: Number of executors 2 means? Two jobs can run parallel on that server. Root directory is path where job runs on slave, like /home/... path sir mentioned or own path.
- Must know: Yes · Asked: 0 · 📍 Recording 12:33

## 4. Same label1 on slave 1, slave 2 and slave 3 — one group
- One-line: Give the same label name on all three slave nodes and save; all three become one group.
- Interview Q: How do you group multiple slave machines in Jenkins?
- Speak answer: Go to slave 1 configure, give label1. Go to slave 2 configure, there also give label1 only, same name. Go to slave 3, there also give label1. Same label name for all three and save it. All three are one group.
- Used for: Making similar slaves interchangeable for a job.
- Example (class): Sir gave label1 on slave 1, slave 2 and slave 3 one by one.
- Follow-up: Different label names on each? Then they are not one group for that job.
- Must know: Yes · Asked: 0 · 📍 Recording 14:13

## 5. Restrict where project can run — give label name, not slave name
- One-line: In Jenkins job, in restrict where this project can run, give label name instead of slave machine name.
- Interview Q: How do you configure job to use label?
- Speak answer: Go to Jenkins job configure. You can see restrict where this project can run. Instead of slave machine name, you give label name there, label1, and save. Whichever machines are attached to that label, job will try to run on available servers.
- Used for: Connecting job to the slave group.
- Example (class): Sir gave label1 in job restrict field instead of slave name.
- Follow-up: Where is restrict option? In General section of job configure page.
- Must know: Yes · Asked: 0 · 📍 Recording 14:57

## 6. Label result — job runs on available labelled server
- One-line: With label, if one labelled slave is down, job picks an available labelled server and runs; no waiting for the down one.
- Interview Q: Why do we use label in Jenkins?
- Speak answer: That is why we use label. If you give label1, it will try to run on available servers. This one is down, that one is up, it will pick available one and run. Job does not wait for one particular server.
- Used for: Urgent job completes even if one slave is down.
- Example (class): Sir explained 10 labelled servers example: some down, some up, pick available and run. Exact picking order was not clear in class, sir mentioned round robin / random in passing.
- Follow-up: One specific server only wanted? Then restrict to that one slave name, not label.
- Must know: Yes · Asked: 0 · 📍 Recording 15:06

## 7. Assignment three jobs — build, deploy, testing chain
- One-line: Create three separate jobs: build job, deploy job and testing job, triggering one after another automatically.
- Interview Q: What assignment did sir give for build deploy test?
- Speak answer: You need to create three jobs, one build, another deploy job, another testing job. Build job should get triggered automatically as soon as you commit to GitHub repository. It pulls source code, compiles, generates binary. Once build job success, automatically it should trigger deploy job. Once deploy success, automatically trigger testing job.
- Used for: Practising complete CI/CD flow with separate jobs.
- Example (class): Build on slave machine, copy binary to QA server, deploy war file to Tomcat and run BVT, then testing job.
- Follow-up: Manual trigger for deploy and testing? No, only build by commit; deploy and testing automatic after success.
- Must know: Yes · Asked: 0 · 📍 Recording 19:37

## 8. Chain failure rule — build fails, deploy not triggered
- One-line: If build job fails, deploy job will not get triggered; if deploy fails, testing job will not get triggered.
- Interview Q: What happens if one job in the chain fails?
- Speak answer: I want it in this way: if build job fails, it will not trigger deployment job. If deploy job fails, testing job will not get triggered. Next job triggers only on success of previous job.
- Used for: Stopping bad build from reaching deploy and testing.
- Example (class): Sir repeated this rule while giving the three-job assignment.
- Follow-up: Is this pipeline job? No, these are three separate jobs now; pipeline stage in single job sir said he will show later.
- Must know: Yes · Asked: 0 · 📍 Recording 21:39

## 9. Master down risk — all Jenkins jobs stop
- One-line: If Jenkins master server is down and does not come up, old Jenkins is gone and all jobs will stop.
- Interview Q: Why do we take Jenkins backup?
- Speak answer: Imagine this is master server and this server is down due to some reason, Jenkins does not come up at all. All the jobs will be stopped. You need to set up similar another Jenkins on another server from scratch. That is why we take backup of Jenkins.
- Used for: Recovering Jenkins quickly after server failure.
- Example (class): Sir asked: master down, what will happen to all jobs?
- Follow-up: Slave down vs master down? Slave down, job waits; master down, whole Jenkins and all jobs stop.
- Must know: Yes · Asked: 0 · 📍 Recording 24:02

## 10. 40 jobs configuration cannot be remembered — backup the settings
- One-line: One job triggers by commit, another by other job, some by script; nobody can remember all 40 job configurations.
- Interview Q: Why cannot we recreate Jenkins jobs manually?
- Speak answer: Imagine you created 40 jobs. One job will get triggered based on commit, another job based on another job, some jobs based on scripts, some on other things. Can you remember all these things? No. So all the configuration, you need to take backup of Jenkins.
- Used for: Saving job configuration, not recreating from memory.
- Example (class): Sir gave 40 jobs example with different trigger types.
- Follow-up: What exactly to backup? /var/lib/jenkins folder, next point.
- Must know: Yes · Asked: 0 · 📍 Recording 25:28

## 11. Backup /var/lib/jenkins — whole folder to separate GitHub repository
- One-line: Take backup of whole /var/lib/jenkins folder and store it in a separate GitHub repository.
- Interview Q: How do you take Jenkins backup?
- Speak answer: Slash var lib Jenkins, you need to take backup of all these things, the whole folder, and store it in a separate repository, a separate GitHub repository. All Jenkins configs are stored in that GitHub repository.
- Used for: Keeping Jenkins configuration safe outside master server.
- Example (class): Sir showed /var/lib/jenkins folder on master and storing backup in GitHub repository.
- Follow-up: Same repository as source code? Sir said separate GitHub repository for Jenkins backup.
- Must know: Yes · Asked: 0 · 📍 Recording 26:18

## 12. Ignore workspace in backup — source code not required, configuration required
- One-line: Workspace has source code, we do not need it in backup; we need configuration of Jenkins, so ignore workspace folder.
- Interview Q: Which folder do we ignore in Jenkins backup?
- Speak answer: You need to ignore few folders. Workspace not required. Workspace source code, we don't need it. We need the configuration of the Jenkins. Only workspace we need to ignore.
- Used for: Backup stays only configuration, no repeated source code.
- Example (class): Sir pointed workspace folder inside /var/lib/jenkins and said ignore it.
- Follow-up: Jobs folder needed? Yes, jobs configuration is inside /var/lib/jenkins jobs folder.
- Must know: Yes · Asked: 0 · 📍 Recording 27:16

## 13. Restore on new server — install Jenkins, copy backup folders
- One-line: Install Jenkins on another server, /var/lib/jenkins gets created, then copy or clone backup folders from GitHub repository there.
- Interview Q: How do you restore Jenkins on a new server?
- Speak answer: This server is down. I want to set up Jenkins on another server. You install Jenkins, again var lib Jenkins will get created here. Then clone from GitHub repository and copy all the var lib Jenkins backup folders. All jobs will come back.
- Used for: Migrating Jenkins from one server to another server.
- Example (class): Sir explained migrating from one server to another server in this way.
- Follow-up: Copy only some jobs? Yes, copy those job folders from jobs folder to other Jenkins and restart, jobs become visible.
- Must know: Yes · Asked: 0 · 📍 Recording 27:58

## 14. Copy job folders between two Jenkins masters — scp and restart
- One-line: Jobs are folders under /var/lib/jenkins/jobs; copy needed job folders to other Jenkins same path using scp, restart Jenkins, jobs visible.
- Interview Q: How do you copy jobs from one Jenkins to another Jenkins?
- Speak answer: Here I have job 1, 2, 3, 4. Other Jenkins has job 1 only, I want job 2 and job 3 there. Jobs are in var lib Jenkins jobs folder. Other Jenkins also has same path. Copy these two job folders, you know scp, copy it and restart Jenkins. It will be visible there.
- Used for: Sharing or moving selected jobs without recreating.
- Example (class): Sir example: friend created jobs, copy four job folders instead of creating again; open other Jenkins by its public IP with 8080 and see jobs.
- Follow-up: Restart needed? Yes, after copying, restart Jenkins so copied jobs show.
- Must know: Yes · Asked: 0 · 📍 Recording 30:27

## 15. Daily backup script with cron — git add, commit, push automatically
- One-line: Write a script for backup and run it by crontab once in a day; script does git add, git commit and push to GitHub repository.
- Interview Q: Do we manually push Jenkins backup to GitHub every time?
- Speak answer: No, we can write a script and push it to GitHub repository. Add crontab, every once in a day script will run. Git add, git commit, push, all commands will run in script every day once. Backup happens automatically.
- Used for: Daily automatic backup without manual work.
- Example (class): Student asked manual push every time; sir gave script plus cron answer.
- Follow-up: How often? Sir said once in a day in class example.
- Must know: Yes · Asked: 0 · 📍 Recording 36:03

## 16. Webhook depends on server IP — configure again after migration
- One-line: Webhook depends on server IP, so after moving Jenkins to new server with different IP, webhook must be configured again.
- Interview Q: What must be reconfigured after Jenkins migration?
- Speak answer: Webhook depends on the server IP, right? We need to configure it again on the new server. Backup copy brings jobs and configuration, but webhook pointing to old IP will not work for new server.
- Used for: Commit trigger working again on new Jenkins server.
- Example (class): Sir mentioned this right after backup and migration discussion.
- Follow-up: Public IP different for two servers? Yes, each server public IP is different, open Jenkins with that IP and 8080.
- Must know: Yes · Asked: 0 · 📍 Recording 37:01

## 17. Restore overwrites default folders — same folder names
- One-line: New Jenkins install creates same folder names by default; copying or pulling backup overwrites local folders with backup configuration.
- Interview Q: When we pull backup, folders already exist, how does it work?
- Speak answer: When you install Jenkins, var lib Jenkins folders by default will get created, same folder names. When you pull or copy backup, it will overwrite the local one, overwrite all the folders. Same thing, it will update with backup configuration.
- Used for: Understanding restore does not create duplicate folders.
- Example (class): Student asked this doubt in class; sir confirmed overwrite.
- Follow-up: So no manual delete first? Sir said copy/pull overwrites local folders.
- Must know: Yes · Asked: 0 · 📍 Recording 38:47

## 18. Plugin meaning — plug other tools with Jenkins
- One-line: Name itself indicates: plugin means plug other tools with Jenkins; to integrate a tool, install its plugin.
- Interview Q: What is a plugin in Jenkins?
- Speak answer: Plugins means plug other tools with Jenkins. You want to plug other tools with Jenkins, then you need to use plugin. Anything you are using, you want to integrate with Jenkins, you can install that plugin.
- Used for: Integrating third-party tools with Jenkins.
- Example (class): Sir started plugins topic after break with this meaning.
- Follow-up: How do you integrate a tool with Jenkins, if interviewer asks? Tell: through plugins.
- Must know: Yes · Asked: 0 · 📍 Recording 55:35

## 19. Configure page options are plugins — Git option seen in job
- One-line: Whatever options you see in job configure page, like Git in source code management, are plugins installed by default.
- Interview Q: Are Jenkins job configure options plugins?
- Speak answer: Go to configure page of a job. There are many plugins by default installed. You can see Git here, Git plugin. Whatever things you are seeing here, all are plugins.
- Used for: Recognising default features come from plugins.
- Example (class): Sir opened job configure page and showed Git plugin option.
- Follow-up: Git plugin came from where? Installed by default when suggested plugins selected at Jenkins install time.
- Must know: Yes · Asked: 0 · 📍 Recording 56:23

## 20. CVS or SVN project — no option by default, install that plugin
- One-line: If project uses CVS or SVN version control instead of Git, Jenkins has no option to pull from it until you install that plugin.
- Interview Q: What if project uses CVS instead of Git?
- Speak answer: We are using Git as version control repository. In my project I am using CVS or SVN. Do I have option to pull source code from CVS repository in Jenkins? No. I need to install that plugin, configure this plugin with Jenkins.
- Used for: Supporting tools not installed by default.
- Example (class): Sir took CVS plugin as class example for installing a plugin.
- Follow-up: Why CVS not default? Many people use Git in industry, no one uses CVS or SVN now, so not installed by default.
- Must know: Yes · Asked: 0 · 📍 Recording 56:57

## 21. Download plugin file — search plugin in Jenkins update centre
- One-line: Search for the plugin, for example CVS, in Jenkins plugins download / update centre page sir showed, and download the plugin file.
- Interview Q: Where do you download Jenkins plugin from?
- Speak answer: You need to go to Manage Jenkins, plugins option. Before that download the plugin. Search for CVS plugin, all plugins are available. Anything you want to integrate with Jenkins, plugins are available. Download the CVS plugin file.
- Used for: Getting plugin file to install in Jenkins.
- Example (class): Sir downloaded CVS plugin and kept it in a separate plugins folder on desktop. Exact download page name was not clear in recording, sir showed it on screen.
- Follow-up: Plugin search where later also? Jenkins Update Center, search plugin name there.
- Must know: Yes · Asked: 0 · 📍 Recording 57:51

## 22. Manage Jenkins Plugins tabs — Updates, Available, Installed, Advanced
- One-line: Updates: update installed plugin to next version. Available: plugin available but not installed. Installed: already installed. Advanced: advanced settings to install plugin file.
- Interview Q: What are the tabs in Jenkins Plugins page?
- Speak answer: Go to Manage Jenkins, click Plugins. You can see Updates, Available, Installed and Advanced. Updates means plugins already installed, you want to update to next version. Available means available plugin but not installed, you can install it. Installed means already installed plugin. Advanced tab is advanced settings.
- Used for: Managing plugins from one page.
- Example (class): Sir showed these four tabs in Manage Jenkins Plugins page.
- Follow-up: Install downloaded file from which tab? Advanced tab, next point.
- Must know: Yes · Asked: 0 · 📍 Recording 59:51

## 23. Install plugin from Advanced — choose file and deploy
- One-line: In Advanced settings, choose the downloaded plugin file and deploy it; plugin installation starts, status pending till complete.
- Interview Q: How do you install a downloaded plugin file in Jenkins?
- Speak answer: Go to Advanced tab, advanced settings. Here I can install new plugin file. Choose the file, go to plugins folder, select CVS plugin file and deploy it. I am installing CVS plugin now, it is still pending status, it has to complete.
- Used for: Adding new tool support to Jenkins.
- Example (class): Sir selected CVS plugin file from desktop plugins folder and clicked deploy; installation took time.
- Follow-up: Restart after plugin install? For major plugins we restart Jenkins; here it was automatically getting restarted.
- Must know: Yes · Asked: 0 · 📍 Recording 60:47

## 24. After CVS plugin — CVS option appears in Source Code Management
- One-line: After plugin install, go to job configure source code management, CVS option is visible; give CVS repository URL, Jenkins creates workspace and pulls source code.
- Interview Q: What changes after installing CVS plugin?
- Speak answer: Now in source code management, can you see CVS here? Yes. Here you need to give CVS repository URL. Jenkins will create workspace and pull source code from CVS repository. Plugin knows where to install, where to show: CVS plugin shows in source code management section, not build section.
- Used for: Pulling source code from CVS like Git.
- Example (class): Sir opened job after install and showed CVS option in SCM section.
- Follow-up: Plugin decides its place? Yes, plugin is written in such a way, it appears in its correct section.
- Must know: Yes · Asked: 0 · 📍 Recording 66:01

## 25. Install more plugins assignment — Artifactory, downstream, parameterized, quality gate
- One-line: Sir asked to install Artifactory, downstream, parameterized, quality gate and one more plugin whose name was not clear in recording, and come Monday; he will explain what these plugins are.
- Interview Q: Which plugins did sir ask to install as assignment?
- Speak answer: Any plugin, go to Jenkins Update Center, search, it will be available, install it. Artifactory plugin, downstream plugin, parameterized plugin, quality gate plugin, can you install these things and come on Monday? I will explain what are all these plugins. Also do build, deployment and testing three jobs assignment.
- Used for: Preparing plugins for next class explanation.
- Example (class): Sir gave two assignments at end: three jobs chain, and install these plugins. One plugin name in the list was not clear in recording, so not written here.
- Follow-up: Explain these plugins today? No, sir said Monday he will explain; today only how to install plugin.
- Must know: Yes · Asked: 0 · 📍 Recording 67:20
