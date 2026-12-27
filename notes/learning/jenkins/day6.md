# Jenkins Plugins Day 6 — Learning List

Topic: Jenkins · Day 6
Source: Recording 9 class recording only (parameterized plugin, upstream/downstream plugin, Gearman high-availability plugin, plugin file extension). Examples below are as sir showed in class. Opening pre-class doubts about parameterized-plugin choice and Jenkins backup / thin-backup, the opening CI/CD, webhook, master–slave, label and executors recap, and the motivation talk are not included as new points. No password, token, key, email, IP or credential value is written here — only placeholders.

## 1. Integrate many tools with Jenkins — plugins
- One-line: To integrate many tools with Jenkins, we use plugins; Jenkins is also called an integration tool.
- Interview Q: How do you integrate another tool with Jenkins?
- Speak answer: I want to integrate many tools with Jenkins. How do I integrate? We use plugins. That is why Jenkins is also called an integration tool. For any tool, first answer is: install and configure its plugin.
- Used for: Connecting other tools to a Jenkins job.
- Example (class): Sir started this part by asking how to integrate many tools, then explained parameterized, upstream/downstream and Gearman plugins one by one.
- Follow-up: Which plugins did sir explain today? Parameterized, upstream/downstream and Gearman.
- Must know: Yes · Asked: 0 · 📍 Recording 07:58

## 2. Parameterized plugin — pass input values to Jenkins job
- One-line: Parameterized plugin is used when, while running a Jenkins job, we need to pass some parameter/input to the job.
- Interview Q: What is the parameterized plugin in Jenkins?
- Speak answer: Parameterized plugin means when you are running a Jenkins job, you need to pass some parameter to the Jenkins job. The job asks for some input, and we give that input at runtime.
- Used for: Giving values to a job when it runs, instead of fixed values inside the job.
- Example (class): Sir said normally these are the plugins we install, and first took parameterized plugin.
- Follow-up: Is it only for triggering or scheduling? No — sir said it depends on requirement; this plugin is for passing values.
- Must know: Yes · Asked: 0 · 📍 Recording 08:18

## 3. Build Now asks for input — runtime values
- One-line: Normally Build Now triggers the job directly; with parameters, the job asks for input values first.
- Interview Q: What changes when a Jenkins job is parameterized?
- Speak answer: You click Build Now and normally Jenkins job will get triggered. But now what we need is, Jenkins job will ask for some input. At runtime you can pass the values, then the job runs with those values.
- Used for: Running the same job with different values each time.
- Example (class): Sir showed Build Now in the Jenkins job and explained the job asking for input.
- Follow-up: Can values be given as dropdown? Yes, sir said you can give it as dropdown, numbers also for each value.
- Must know: Yes · Asked: 0 · 📍 Recording 08:42

## 4. Script values as variables — 5 and 8 example
- One-line: Values passed to the script inside the job are kept as variables, so runtime values can change.
- Interview Q: Give an example of passing parameters to a Jenkins job.
- Speak answer: Inside the Jenkins job I am running a script and passing two parameters, for example 5 and 8. I will put these as variables. At runtime I can pass two values, and the script works with those values.
- Used for: Passing changing numbers/values into the script run by the job.
- Example (class): Sir took a shell script inside the job passing two parameters, 5 and 8, as variables. Exact script name was not clear in the recording.
- Follow-up: Any value can be passed? Sir said any value you need to pass, you can pass using parameterized plugin.
- Must know: Yes · Asked: 0 · 📍 Recording 08:58

## 5. Shell script can take parameters, Jenkins job needs plugin and configure
- One-line: In shell script we can pass parameters directly; in Jenkins job, by default we cannot — install the plugin and configure it.
- Interview Q: Can we pass parameters to a Jenkins job by default?
- Speak answer: In shell script, can you pass parameters? Yes. In Jenkins job, can you pass it by default? No. You need to install the parameterized plugin and you need to configure it. Then you can pass parameters to the Jenkins job.
- Used for: Knowing the setup needed before a job can take input.
- Example (class): Sir compared shell script parameter passing with Jenkins job parameter passing.
- Follow-up: Only install is enough? No, configure also.
- Must know: Yes · Asked: 0 · 📍 Recording 10:15

## 6. Job chain need — output of job 1 must go to job 2
- One-line: Triggering job 2 after job 1 is not enough when job 1 output/values must also be passed to job 2.
- Interview Q: When is simple job chaining not enough in Jenkins?
- Speak answer: If job 1 is completed, it has to trigger job 2. If job 2 is completed, it has to trigger job 3. But I want to pass output of this job to the next job also. Once job 1 completes, it has to trigger job 2 and also pass some values to job 2. For that we need another plugin.
- Used for: Passing values between jobs in a chain.
- Example (class): Sir took job 1, job 2, job 3 chain and added the output-passing need.
- Follow-up: Only trigger needed, no values? Then Build after other projects are built option can just trigger it, as learned earlier.
- Must know: Yes · Asked: 0 · 📍 Recording 10:45

## 7. Upstream and downstream plugin — trigger plus pass parameters
- One-line: Upstream/downstream plugin triggers the next job and also passes parameters/output from one job to another job.
- Interview Q: What is the upstream and downstream plugin in Jenkins?
- Speak answer: We go for upstream and downstream plugin. You need to install it. Using upstream and downstream plugin, you can pass output of one job to another job and also you can trigger the next job.
- Used for: Job chain where next job needs previous job values.
- Example (class): Job 1 completes, triggers job 2 with values; job 2 completes, triggers job 3 with parameters.
- Follow-up: Difference from Build after other projects are built? That option only triggers; this also passes values.
- Must know: Yes · Asked: 0 · 📍 Recording 12:29

## 8. Gearman plugin — high availability plugin for Jenkins
- One-line: Gearman plugin is a high availability plugin; it makes Jenkins highly available.
- Interview Q: What is the Gearman plugin in Jenkins?
- Speak answer: What is Gearman plugin? It is a high availability plugin. It makes the Jenkins highly available. If the master goes down, Jenkins should not go down; another server should act as master.
- Used for: Keeping Jenkins running even if master server goes down.
- Example (class): Sir introduced Gearman plugin after the master-down problem. Name is heard as "German" in the recording; sir meant the Gearman plugin.
- Follow-up: High availability means? Jenkins available all the time, even if one master server is down.
- Must know: Yes · Asked: 0 · 📍 Recording 13:30

## 9. Slave down vs master down — whole Jenkins stops
- One-line: Slave machine down does not bring Jenkins down; master machine down means whole Jenkins goes down and all jobs stop.
- Interview Q: What happens if Jenkins master goes down?
- Speak answer: Suppose slave machine is down — Jenkins will not go down. What happens if master is down? Jenkins will go down. The whole Jenkins will stop. If I have many jobs running on different slave machines, all the jobs will stop.
- Used for: Understanding why master high availability is needed.
- Example (class): Sir asked slave-down and master-down questions before explaining Gearman plugin.
- Follow-up: Then what is the solution? Keep another server ready with Gearman plugin, next points.
- Must know: Yes · Asked: 0 · 📍 Recording 14:17

## 10. Install Gearman — Manage Jenkins, Plugins, update centre
- One-line: Install Gearman plugin from Manage Jenkins > Plugins, searching in the Jenkins update centre, download and install.
- Interview Q: How do you install the Gearman plugin?
- Speak answer: You need to go to Manage Jenkins, Plugins. There you can install. You search for the Gearman plugin in the Jenkins update centre, download it and install it.
- Used for: Adding high-availability feature to Jenkins.
- Example (class): Sir showed Jenkins update centre, searched the plugin there and said you can download and install it.
- Follow-up: After install, what to configure? Details of the other server, next point.
- Must know: Yes · Asked: 0 · 📍 Recording 15:39

## 11. Give other server details in Gearman plugin
- One-line: In Gearman plugin, provide details of the other (second) server and save it; that server stays as backup server.
- Interview Q: What do you configure in the Gearman plugin?
- Speak answer: Once you install this plugin, in this plugin you need to provide the details of the other server. It will ask other server details. You save it. When this Jenkins is running, that other server will not be used; it is a backup server.
- Used for: Telling Jenkins which server should take over.
- Example (class): Sir took another available server, also like a Jenkins master, and gave its details in the plugin.
- Follow-up: Are both servers in sync? Sir said when master is running, both servers will be in sync; it will copy.
- Must know: Yes · Asked: 0 · 📍 Recording 15:58

## 12. Master down — second server acts as master
- One-line: If master goes down, the second server mentioned in Gearman plugin acts as master and Jenkins keeps running there.
- Interview Q: How does Gearman plugin help when master is down?
- Speak answer: If this master goes down, this second server acts as a master. The server which you have mentioned in the Gearman plugin will act as a master. Suppose this server goes down, Jenkins will not go down; Jenkins will start running on this second server.
- Used for: No Jenkins downtime during master server problem.
- Example (class): Sir showed master server and second server; master down, second server takes over.
- Follow-up: Is second server used normally? No, only when master goes down.
- Must know: Yes · Asked: 0 · 📍 Recording 16:58

## 13. Why high availability — teams wait for feedback
- One-line: Jenkins down even 1–2 hours is difficult because development and testing teams wait for build and feedback.
- Interview Q: Why do we make Jenkins highly available?
- Speak answer: It will take some time to debug and bring up the master server. By that time Jenkins will be running on the other server. We want Jenkins highly available because testing team is waiting, development team is waiting for their feedback. If Jenkins is down, I can't give the binary, I can't pull source code and compile it.
- Used for: Explaining business need, not only technical setup.
- Example (class): Sir explained developers waiting for feedback and testers waiting for build; DevOps is admin for GitHub repository and Jenkins setup.
- Follow-up: Who sets up this automation? DevOps team — we create repository, set up Jenkins, automate the setup.
- Must know: Yes · Asked: 0 · 📍 Recording 18:13

## 14. Thousands of plugins, .hpi extension, own plugin also
- One-line: Thousands of plugins are available; any downloaded Jenkins plugin has .hpi extension, and we can write our own plugin also.
- Interview Q: What is the extension of a Jenkins plugin file?
- Speak answer: There are many plugins, thousands of plugins available. For everything we have a plugin. We can write our own plugins also. Any plugin you download, it is a .hpi extension. That is the Jenkins plugin file.
- Used for: Recognising plugin files and answering integration questions.
- Example (class): Sir showed the Gearman plugin file with .hpi extension in the update centre. Recording hears it as ".hpa"; correct extension is .hpi.
- Follow-up: How to integrate any tool in Jenkins? Blindly tell: using plugins, sir said.
- Must know: Yes · Asked: 0 · 📍 Recording 20:56
