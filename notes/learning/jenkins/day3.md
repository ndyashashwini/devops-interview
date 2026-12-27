# CI/CD and Jenkins Day 3 — Learning List

Topic: CI/CD / Jenkins · Day 3
Source: Recording 6 class recording only, second part (automation script idea, CI/CD, Jenkins install and first freestyle job). Examples below are as sir showed in class. Break time, server stuck/restart waiting and repeated recap are not included as new points. Jira and environments part of this same recording is in Recording 6 part A, separate file. No password, token, key, email, IP or credential value is written here — only placeholders.

## 1. Repetitive pull compile deploy — automate it
- One-line: Every developer change means same pull, compile, generate binary, deploy again; this repetitive task can be automated.
- Interview Q: Why do we automate build process?
- Speak answer: Development team pushes code, we pull, compile, generate binary and deploy to testing environment. Every time they make changes, same process repeats. It is repetitive task, so can we automate this one? Yes.
- Used for: Saving manual effort on every change.
- Example (class): Sir repeated pull, compile, generate, deploy many times to show repetition.
- Follow-up: Automate how? Write shell script, or use tool like Jenkins.
- Must know: Yes · Asked: 0 · 📍 Recording 44:51

## 2. build.sh script — pull or clone updated source, check $?
- One-line: Script first gets updated source: git pull, check $?; if pull fails, git clone, so updated source is ready.
- Interview Q: How will build script get updated source code?
- Speak answer: First pull the code. If it fails, check last command failed or not using dollar question mark. If dollar question mark is not equal to zero, then git clone. Whether pull or clone, you will have updated source code.
- Used for: Making sure compilation uses latest code.
- Example (class): Sir wrote build.sh idea on board; exact full script was explained, not shown line by line.
- Follow-up: First time source? Clone first time, pull after that.
- Must know: Yes · Asked: 0 · 📍 Recording 49:27

## 3. Build server — separate server for C and Java projects
- One-line: Build server is server with required software installed to compile source; keep C project and Java project on separate servers.
- Interview Q: What is a build server?
- Speak answer: Build server means take one server, install all required software to build. Java project server normally used for Java only, C project server for C only. We do not want to disturb or mess up other source code and tools.
- Used for: Compiling each project in clean correct place.
- Example (class): Sir took server one and server two for Java and C repositories.
- Follow-up: One GitHub account, many repositories? Yes, multiple repositories can be created in one account.
- Must know: Yes · Asked: 0 · 📍 Recording 46:32

## 4. Pre-build, build and post-build actions
- One-line: Pre-build: updated source ready. Build: compilation. Post-build: deploy, run BVT, send email or other action after build.
- Interview Q: What are pre-build and post-build actions?
- Speak answer: Pre-build action is you should have updated source code. Build is compilation stage, generate binary. Post-build action: deploy build to some environment, run BVT, send email, whatever you want after build.
- Used for: Dividing build job into clear stages.
- Example (class): Sir said cd to place where Makefile is, run make, then copy or scp build to other server as post-build example.
- Follow-up: Build means only compile? In software terminology build also means binary or executable generated.
- Must know: Yes · Asked: 0 · 📍 Recording 51:14

## 5. Quick feedback to developers — why build every small change
- One-line: Even small change is built and deployed quickly so developer gets feedback immediately and does not wait.
- Interview Q: Why build and deploy for every small change?
- Speak answer: We need to give quick feedback to developers. We need to test whether development is going in right direction, whether correct feature is developed as per requirement. Developer should not wait for testing feedback; waiting is waste of time.
- Used for: Finding mistakes early in development.
- Example (class): Sir said even one developer pushes code, immediately pull, compile, deploy to test environment.
- Follow-up: Wait for all changes together? No, each change should be tested.
- Must know: Yes · Asked: 0 · 📍 Recording 53:57

## 6. Continuous integration — integrating changes without manual work
- One-line: CI means integrating development changes continuously into one build without manual intervention.
- Interview Q: What is continuous integration?
- Speak answer: Continuous integration means integrating the changes continuously without manual intervention. Developers push code, we compile and generate binary, all changes integrated in a single build. Doing build continuously without manual intervention is CI.
- Used for: Combining all developer changes into build automatically.
- Example (class): Sir repeated this definition when student asked again.
- Follow-up: Is CI only writing script? No, integrating development changes to a build.
- Must know: Yes · Asked: 0 · 📍 Recording 70:51

## 7. Continuous deployment — tested build to production early
- One-line: Continuous deployment means deploying tested build to production environment as early as possible.
- Interview Q: What is continuous deployment?
- Speak answer: Continuous deployment means tested build should be deployed to production environment as early as possible. That is continuous deployment.
- Used for: Releasing tested build to customers without delay.
- Example (class): Sir defined this right after CI, then explained continuous delivery separately.
- Follow-up: Tested build or any build? Tested build.
- Must know: Yes · Asked: 0 · 📍 Recording 71:03

## 8. Continuous delivery — every small change to test environment
- One-line: Continuous delivery means each change is built and deployed to test environment to test that change.
- Interview Q: What is continuous delivery?
- Speak answer: Continuous delivery means each change from development team should be built and deployed to test environment to test the change. Even small change, immediately pull code, compile, generate binary, deploy to test environment and give feedback immediately.
- Used for: Testing every change early.
- Example (class): Sir stressed even one developer small change should not wait.
- Follow-up: Delivery to production or test? Sir explained delivery to test environment; deployment to production.
- Must know: Yes · Asked: 0 · 📍 Recording 71:16

## 9. Jenkins tool — create job and define steps
- One-line: Jenkins is famous CI/CD tool; install Jenkins, create job, define pull, compile and deploy steps in job.
- Interview Q: What is Jenkins used for?
- Speak answer: For CI/CD we use tool called Jenkins. Install Jenkins and create a job. In job define multiple steps: first pull code, then compile source code, next deployment to test environment. Instead of writing script, we use tool.
- Used for: Automating build steps without manual script run.
- Example (class): Sir said Jenkins will take another one week to learn fully.
- Follow-up: Job has one step only? No, multiple steps can be defined.
- Must know: Yes · Asked: 0 · 📍 Recording 72:58

## 10. Install Jenkins — new EC2 server, jenkins.io LTS download
- One-line: Sir created new EC2 instance, Red Hat, allowed traffic, then went to jenkins.io download page and chose LTS stable version for Red Hat.
- Interview Q: How did sir start Jenkins installation?
- Speak answer: Sir created new instance named Jenkins test, selected Red Hat, allowed all traffic, created new key pair and downloaded it. Then Google download Jenkins, jenkins.io page, download. LTS means long term supported, stable version, normally we go for LTS. Server is Red Hat, so click Red Hat and run commands shown there.
- Used for: Getting correct Jenkins version for server OS.
- Example (class): Ubuntu option also shown; sir chose Red Hat because his server is Red Hat.
- Follow-up: Key pair value in notes? No, only placeholder, never write key value.
- Must know: Yes · Asked: 0 · 📍 Recording 74:57

## 11. Java first, then Jenkins — wget and sudo in class install
- One-line: Java should be installed before Jenkins; wget was missing so sir installed it, and install commands needed sudo.
- Interview Q: What is needed before installing Jenkins?
- Speak answer: Java should be installed on your server first. Sir installed Java, then copied Jenkins install commands from download page. wget was not found, so install wget also. Commands need sudo. OpenJDK installed, then install Jenkins, downloading packages.
- Used for: Jenkins is built using Java, so Java is required.
- Example (class): Exact install commands were copied from Jenkins page on screen; sir did not speak every command fully.
- Follow-up: Why Java? Jenkins is built using Java.
- Must know: Yes · Asked: 0 · 📍 Recording 77:48

## 12. Start Jenkins service — open public IP with 8080, fix security group
- One-line: After install Jenkins was not running, sir started service and opened server public IP colon 8080 in browser; site can't be reached was fixed by editing security group inbound rules.
- Interview Q: How do you access Jenkins in browser?
- Speak answer: Jenkins installed but not running, so start Jenkins service. Take public IP of server, go to browser, put colon 8080. Site can't be reached came, so sir went to security group, edit inbound rules, added all traffic anywhere, saved, restarted Jenkins and refreshed.
- Used for: Opening Jenkins dashboard from browser.
- Example (class): Sir showed security group edit in AWS console in class demo.
- Follow-up: Process not running, can browser open? No, Jenkins process should be running on server.
- Must know: Yes · Asked: 0 · 📍 Recording 82:44

## 13. Unlock Jenkins — initial admin password from server
- One-line: Jenkins unlock page asks password from server file; sir used sudo cat on initial admin password path shown on screen and pasted it.
- Interview Q: How do you unlock Jenkins first time?
- Speak answer: To unlock Jenkins, there is a password on the server. Go to initial admin password path shown on unlock page, take it and paste here. Cat gave permission denied, so sir gave sudo cat, copied password, pasted and continued.
- Used for: First time Jenkins setup security.
- Example (class): Password value is never written in notes, only placeholder.
- Follow-up: Exact path spoken? Sir showed path on screen; check unlock page for exact path.
- Must know: Yes · Asked: 0 · 📍 Recording 86:47

## 14. Install suggested plugins — create user, Jenkins dashboard
- One-line: Sir chose install suggested plugins, common plugins used in companies, then created admin user and reached Jenkins dashboard.
- Interview Q: Suggested plugins or select plugins?
- Speak answer: Sir clicked install suggested plugins: default common plugins used in all companies will be installed. Select plugins means manually select each plugin. After plugins, create username and password, save, start using Jenkins. This is Jenkins dashboard.
- Used for: Ready Jenkins with common plugins.
- Example (class): Username and email sir kept for testing purpose only; notes keep placeholders only.
- Follow-up: Dashboard shows what? Jobs will be displayed there.
- Must know: Yes · Asked: 0 · 📍 Recording 87:36

## 15. Freestyle job — New Item, C project, configure page
- One-line: Sir created freestyle project job named C project from New Item; configure page is where job steps are defined.
- Interview Q: How do you create first Jenkins job?
- Speak answer: On dashboard no jobs available, click create job or New Item. Enter item name, sir took C project, select freestyle project, click OK. Job configuration page opens; configure what steps you need in this job.
- Used for: Creating build job for C project.
- Example (class): Sir said different types of project are there, he will explain; first select freestyle.
- Follow-up: Job name in class? C project.
- Must know: Yes · Asked: 0 · 📍 Recording 93:53

## 16. Source code management — Git repository URL, main branch
- One-line: In job, source code management section: select Git, give GitHub repository URL, branch main for GitHub; Jenkins pulls or clones updated source.
- Interview Q: How does Jenkins get source code?
- Speak answer: First section is source code management. Click Git, give repository URL, Jenkins will pull or clone and have updated source code. Branch master failed, change to main because GitHub changed default branch to main recently; in Git and other tools it is master, sir said.
- Used for: Automatic updated source in Jenkins job.
- Example (class): Sir gave cproject GitHub repository URL in class; URL value not needed in notes.
- Follow-up: Just give URL enough? Yes, Jenkins takes care automatically, sir said.
- Must know: Yes · Asked: 0 · 📍 Recording 96:04

## 17. Execute shell build step — run script, Build Now, console output
- One-line: Build step Execute shell runs shell command or script; click Build Now to run job, console output shows log and failure reason.
- Interview Q: How do you run a script through Jenkins job?
- Speak answer: Go to build step, click Execute shell, give script run command with arguments, save job. Click Build Now to run job. If failed, go inside build, click console output; console output means log. First run failed with permission denied.
- Used for: Running shell work from Jenkins job.
- Example (class): Sir ran big2.sh script comparing two numbers, arguments 7 and 8, output 8 is big after fix.
- Follow-up: Build Now means? Run that job now.
- Must know: Yes · Asked: 0 · 📍 Recording 96:35

## 18. Jenkins user and /var/lib/jenkins — script copy, green success
- One-line: Jenkins job runs as Jenkins user; Jenkins home is /var/lib/jenkins, sir copied script there, then build succeeded with green mark.
- Interview Q: Why did script fail in Jenkins but work in terminal?
- Speak answer: Job is running as Jenkins user, not as our user. When Jenkins installed, by default it installs in /var/lib/jenkins; configs, plugins, jobs and workspace are there. Sir copied script to /var/lib/jenkins, changed path in job, Build Now succeeded, green mark, console output success, 8 is big.
- Used for: Understanding Jenkins user permission and home folder.
- Example (class): Sir first tried sudo in job, still failed, then copied script to Jenkins folder.
- Follow-up: Success mark colour? Green.
- Must know: Yes · Asked: 0 · 📍 Recording 98:12

## 19. Git, make, gcc missing — install tools on Jenkins server
- One-line: Fail to connect repository error came because git was not installed on Jenkins server; make and gcc missing also failed build, so install required tools on that server.
- Interview Q: Jenkins job fails to connect to repository. What to check?
- Speak answer: On this server git is not installed, that is error: fail to connect to repository, error performing git command. Install git and make also. Later build failed because make or gcc not present. Tools needed for build should be installed on Jenkins server.
- Used for: Jenkins can only run tools installed on its server.
- Example (class): Sir installed git and make; gcc missing was found from console output.
- Follow-up: Private repository credentials? Public repository clone needs no credentials; private repository needs credentials added, real projects are private, sir said.
- Must know: Yes · Asked: 0 · 📍 Recording 101:36

## 20. Jenkins workspace — Build Now pulls source and runs make
- One-line: Jenkins automatically creates workspace, pulls source there; build step cd to workspace project and give make, then Build Now pulls and compiles automatically.
- Interview Q: How does Jenkins build C project end to end?
- Speak answer: Source code management section pulls source, Jenkins creates its own workspace and pulls source code to workspace. In build step Execute shell, cd to workspace C project path and give make. Save, click Build Now. Jenkins pulled, compiled, build successful; sir did not run make manually, listing showed compiled files. Configure once, next time just click Build Now.
- Used for: One button build after configuration.
- Example (class): Sir deleted workspace first to show Jenkins creates workspace automatically on job run; build number 4, later 6th build successful.
- Follow-up: Developer asks build? Come to Jenkins, click Build Now, sir said.
- Must know: Yes · Asked: 0 · 📍 Recording 102:57
