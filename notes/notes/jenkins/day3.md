# ⚙️ CI/CD and Jenkins Day 3 — Detailed Notes 🌈

Topic: CI/CD / Jenkins · Day 3
Source: Recording 6 class recording only, second part. Examples are as sir showed in class. Break time, server stuck/restart waiting and repeated recap are not included. Jira and environments part of same recording is Recording 6 part A. No password, token, key, email, IP or credential value is written here — only placeholders.

**🌟 Today in one line:** Pull, compile, deploy repeats for every change — Jenkins job does it automatically with one Build Now click.

- 🔵 **Blue topics** = repetitive work, script idea, build server, build stages
- 🟢 **Green topics** = CI, continuous delivery, continuous deployment
- 🟠 **Orange topics** = Jenkins install, unlock, plugins, dashboard
- 🟣 **Purple topics** = first freestyle job, workspace, Build Now success

Read one topic at a time. Picture is inside the topic, only where it helps.
Your short Learning / practice points stay separate — your ✓ Learnt / Practised marks will not be erased.

---

## 🔵 Topic 1 — Repetitive work: pull, compile, deploy 🔁

**🏠 Real life first:** Same cooking steps every day by hand, again and again. One machine doing same steps saves time and mistake.

**💻 Technical meaning:**

- Development team pushes code to GitHub. DevOps pulls code, compiles, generates binary, deploys to testing environment.
- Every time developers make changes, **same process repeats**: pull, compile, generate, deploy. This is **repetitive task**.
- Sir asked: **can we automate this one?** Yes.
- First idea: write **shell script**, sir named **`build.sh`**.
- Script should get **updated source code** first: `git pull`; check last command with **`$?`**; if `$?` is not equal to zero, then `git clone`. Whether pull or clone, updated source is ready. Sir explained this flow; full script was not shown line by line in class.
- Then go to place where **Makefile** is, run `make`, generate build, copy / `scp` build to other server if needed.

**Build server:**

- Server where source code is pulled and compiled is **build server**: install all required software to build there.
- **Java project** server normally for Java only, **C project** server for C only. Do not disturb / mess up other source code and tools.
- One GitHub account can have **multiple repositories**.

**Three stages sir named:**

- **Pre-build action:** updated source code should be ready; required tools like make, gcc installed.
- **Build:** compilation stage, generate binary. In software terminology build also means binary / executable.
- **Post-build action:** deploy to environment, run **BVT**, send email, or any action after build.

> 💡 **Remember:** Script can automate, but sir said instead of writing script, we have tools for this.

📍 Recording 44:51 – 54:37

---

## 🟢 Topic 2 — CI, continuous delivery, continuous deployment ⚙️

**🏠 Real life first:** Student writes one answer, teacher checks immediately and tells mistake. Waiting till full exam end is waste of time.

**Why quick feedback:**

- Even small change, why build and deploy? To give **quick feedback to developers**.
- Test whether development is going in **right direction**, correct feature as per requirement.
- Developer should not wait for testing feedback. Waiting is waste of time.

**Continuous integration — CI:**

- **Integrating the changes continuously without manual intervention.**
- Developers push code, we compile, generate binary — **all changes integrated in a single build**.
- Doing build continuously without manual intervention is CI.

**Continuous delivery:**

- **Each change** from development team should be **built and deployed to test environment** to test the change.
- Even one developer small change: immediately pull, compile, generate binary, deploy to test environment, feedback immediately.

**Continuous deployment:**

- **Tested build** should be deployed to **production environment as early as possible**.

![CI CD flow](jenkins-day3-cicd-flow.png)

> ⚠️ **Common mistake:** Mixing delivery and deployment. Sir explained delivery = change to test environment; deployment = tested build to production.

📍 Recording 53:57 – 54:37, 69:36 – 74:42

---

## 🟠 Topic 3 — Install Jenkins on new server 🛠️

**👣 Steps as sir showed:**

1. Create **new EC2 instance**, sir named it Jenkins test, selected **Red Hat**, allowed all traffic, created **new key pair** and downloaded it. Key value is never written in notes.
2. Google **download Jenkins**, go to **jenkins.io** page, click download.
3. Choose **LTS — long term supported**, stable version. Normally we go for LTS only, sir said.
4. Server is Red Hat, so click **Red Hat** download option and run commands shown there. Ubuntu option was also shown.
5. **Java should be installed first** on server. Jenkins is built using Java.
6. `wget` was **not found**, so sir installed wget also. Install commands needed **`sudo`**. OpenJDK installed, then Jenkins installed, downloading packages.

> 💡 **Remember:** Exact install commands were copied by sir from Jenkins download page on screen; he did not speak every command fully. Use commands shown for your OS on that page.

📍 Recording 74:52 – 82:44

---

## 🟠 Topic 4 — Start Jenkins, unlock, plugins, dashboard 🔓

**Open in browser:**

- Jenkins installed but **not running**, so sir **started Jenkins service**.
- Take **public IP** of server, browser, put **colon 8080**.
- **Site can't be reached** came. Sir went to **security group**, **edit inbound rules**, added **all traffic, anywhere**, saved, restarted Jenkins, refreshed. This was class demo setting sir showed.
- If Jenkins process is not running on server, browser cannot access it. Any website accessed in browser is running on some server at back end, sir explained with bank / Facebook example.

**Unlock Jenkins:**

- Unlock page asks **initial admin password** from server. Path is shown on unlock page.
- `cat` gave permission denied, sir used **`sudo cat`**, copied password, pasted, continued. Password value is never written in notes.

**Plugins and user:**

- Sir clicked **install suggested plugins**: default common plugins used in all companies. Select plugins means manually select each plugin.
- Plugins installed, then create **username and password** — placeholders only in notes — save, **start using Jenkins**.
- This is **Jenkins dashboard**. Jobs will be displayed there.

> ✅ **Result:** Jenkins running on Linux server, accessed in browser like a website.

📍 Recording 82:44 – 93:53

---

## 🟣 Topic 5 — First freestyle job: C project ▶️

**Create job:**

- Dashboard: **no jobs available**, welcome to Jenkins.
- Click **create job** or **New Item**, enter name — sir took **C project** — select **freestyle project**, OK.
- **Job configuration / configure page** opens. Configure steps needed in this job.
- Different types of project are there; sir said he will explain, first freestyle.

**Source code management section:**

- First section is **source code management**: pull source code from GitHub repository, pull or clone, updated source ready.
- Click **Git**, give **repository URL**. Just give URL, Jenkins takes care automatically.
- Branch **`master`** failed to connect; change to **`main`** because GitHub changed default branch to main recently. In Git and other tools it is master, sir said.
- Public repository clone needs no credentials. **Private repository** needs credentials added; real projects are private, sir said. Credential values are never written in notes.

**Build step — Execute shell:**

- **Build step** section, click **Execute shell**, give shell command / script run there.
- Sir first ran **`big2.sh`** script comparing two numbers, arguments **7 and 8**.
- Save job, click **Build Now** to run job.
- Build failed. Go inside build, **console output** — console output means **log** — reason was **permission denied**.

> ⚠️ **Common mistake:** Script works in our terminal, so it should work in Jenkins. No — job runs as **Jenkins user**, permission is different.

📍 Recording 93:53 – 98:12

---

## 🟣 Topic 6 — Jenkins user, workspace and Build Now success ✅

**Jenkins user and home:**

- Job runs as **Jenkins user**, not our user. Sir tried `sudo` in job, still failed.
- Jenkins by default installs in **`/var/lib/jenkins`**. Configs, plugins, jobs and workspace are there.
- Sir copied script to `/var/lib/jenkins`, changed path in job, **Build Now succeeded**, **green mark**, console output success: **8 is big**.

**Tools must be on Jenkins server:**

- **Fail to connect to repository** error came because **git was not installed** on Jenkins server: error performing git command. Sir installed **git and make**.
- Later build failed because **make / gcc not present**. Install required build tools on Jenkins server itself.

**Workspace and final build:**

- Jenkins **automatically creates its own workspace** and pulls source code to workspace. Sir deleted workspace first to show Jenkins creates it again on job run.
- Backend check: workspace created, inside it **C project**, `ls` showed source code.
- Build step: **cd to workspace C project path** and give **`make`**. Save, click **Build Now**.
- First this failed till gcc / make issue fixed. Then sir clicked Build Now, **6th build successful**, listing showed compiled files. **Sir did not run make manually** — Jenkins job pulled source and compiled automatically.
- **Configure once, next time just click Build Now.** Give repository and build step; Jenkins knows which command to use, where to pull, where to compile.
- Developer asks for build: come to Jenkins, click **Build Now**.

![Jenkins job flow](jenkins-day3-jenkins-job-flow.png)

> ✅ **Result:** One button build — pull source, compile with make, green success, log in console output.

📍 Recording 98:12 – 127:12
