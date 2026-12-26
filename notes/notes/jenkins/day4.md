# ⚙️ Jenkins Job Triggers, Master–Slave and Webhook Day 4 — Detailed Notes 🌈

Topic: Jenkins · Day 4
Source: Recording 7 class recording only. Examples are as sir showed in class, using the C project job. Break time, password-reset waiting, slow-server waiting and repeated recap are not included. No password, token, key, email, IP or credential value is written here — only placeholders.

**🌟 Today in one line:** Jenkins job can start by time, by commit check, or instantly by GitHub webhook — and heavy compilation should run on slave machines, not on master.

- 🔵 **Blue topics** = job configure page, post-build, build environment
- 🟢 **Green topics** = build triggers: periodically, Poll SCM, other job
- 🟠 **Orange topics** = DevOps responsibility, broken build, deployment
- 🟣 **Purple topics** = master–slave concept and configuration
- 🌸 **Pink topics** = GitHub webhook, immediate trigger

Read one topic at a time. Picture is inside the topic, only where it helps.
Your short Learning / practice points stay separate — your ✓ Learnt / Practised marks will not be erased.

---

## 🔵 Topic 1 — Job configure page, section by section 🧩

**🏠 Real life first:** One form with sections: name and purpose, bring ingredients, cook, then what to do after cooking. Jenkins job configure page is same idea.

**💻 Technical meaning:**

- **General:** give description and purpose of the job.
- **Source Code Management (SCM):** Jenkins creates its **own workspace** and **checks out source code** from GitHub repository into it. Git or any other version control tool configured here, same checkout work.
- **Build:** this section **compiles** the source code. Steps run **serially, one after the other**.
- **Post-build actions:** what to do **once build is successful**.

**If one step fails:**

- It **will not go to next step**; job fails there.
- Build failed means it **will not go to post-build actions**.

**Post-build actions sir listed:**

- Send **email notification**
- **Build other projects** after this one is built
- Publish **JUnit test results**
- Run test cases / **basic sanity test** script, developer may give script
- **Deploy** build to some other environment
- Delete workspace when build is done

> 💡 **Remember:** Anything you want to do after build success comes in post-build actions.

> ⚠️ **Common mistake:** Thinking post-build runs even after failure. Sir said failed build will not go to post-build.

📍 Recording 01:45 – 04:08

---

## 🟢 Topic 2 — Build Triggers: how job starts automatically ⏰

**🏠 Real life first:** Alarm clock rings at fixed time whether you slept early or not. Checking door every 10 minutes only if parcel came is different. Jenkins has both types.

**Build periodically — time only:**

- In **Build Triggers**, choose **Build periodically**.
- Time format exactly like **crontab**: **minute, hour, date, month, day of week**.
- At that time job triggers automatically. **No path needed**, no commit check.
- Sir set time few minutes ahead; build triggered and page showed **Started by Timer**.
- Click build number anytime to see **who triggered**: Timer, or user name for manual build.

**Poll SCM — time plus commit:**

- **Poll SCM** triggers job **based on commit**.
- Sir wrote `*/10 * * * *` meaning **every 10 minutes** check.
- If commits happened **within that period**, trigger. Otherwise **will not trigger**.
- Class example: commit at **9:05 → trigger 9:10**; no commit till 9:20/9:30 → no trigger; commit **9:31 → trigger 9:40**.
- It checks the **repository given in SCM section** of that job. Master/main is branch, not repository.

**Build after other projects are built:**

- Dependency between jobs: other job completes, then this job triggers.
- Options sir showed: trigger **only if stable**, **even if unstable**, **even if it fails**, **always even if aborted**.

**Trigger by script:** sir mentioned job can be triggered based on scripts and token needs to be generated; he said we will see that later. Not configured in this recording.

**Manual build:** even with schedule, **Build Now manually anytime** works. Triggers are for automatic start.

![Three ways to trigger](jenkins-day4-triggers.png)

> 💡 **Remember:** Build periodically = time only, commit or no commit. Poll SCM = time check plus commit must be there.

> ✅ **Result:** Sir's scheduled build number 7 showed Started by Timer, proving automatic trigger worked.

📍 Recording 04:21 – 16:28

---

## 🔵 Topic 3 — Build Environment and /var/lib/jenkins 🗂️

**🏠 Real life first:** Before cooking, clean table fully for fresh start, or keep yesterday's items and continue. Workspace delete option is that choice.

- **Delete workspace before build starts:** workspace and intermediate files deleted, source **cloned from scratch**. Use when **full build** needed every time.
- If not deleted, pull happens into **existing workspace**, intermediate files remain.
- **Delete workspace when build is done** is post-build option. Choose before or after based on requirement.

**Where Jenkins stores things — `/var/lib/jenkins`:**

- **jobs folder:** job configuration, `config.xml`, build count, next build number. One job created means one job folder; more jobs, more folders.
- **workspace folder:** checked-out **source code**, separate workspace per project, for example C project workspace.

**Other Build Environment options sir explained:**

- **Use secret text and files:** compilation needs secret file or username-password file. Values never written in notes.
- **Add timestamps to console:** shows how much time each step took, like `time` before a Linux command.
- **Terminate build if stuck:** give minutes, for example stuck 3 or 5 minutes, then abort build.

> ⚠️ **Common mistake:** Mixing jobs folder and workspace. Config is in jobs; source code is in workspace.

📍 Recording 16:28 – 23:00

---

## 🟠 Topic 4 — Whose work is what: DevOps, developer, tester 👥

**🏠 Real life first:** Cook does not grow vegetables or taste-test for customer. Each person has own work; DevOps connects and runs the process.

- **Developers** put source code in repository. DevOps needs only **repository URL**.
- **DevOps** configures Jenkins job: pull source, go to **Makefile** or **pom.xml** path, compile, generate binary. Sir mentioned `mvn clean deploy` type command for Java, `make` for C.
- **Testing team** gives test script. DevOps job is to **trigger the script**; inside script understanding is not needed.
- **Test cases failing** → test team looks. **Script not getting triggered** → DevOps looks.
- **Code error** → development team. **Jenkins or build environment error** → DevOps.

**Build broken flow:**

1. Compilation fails because of one file.
2. Check **history of that file**, see **who committed** it. Sir showed big3.c history.
3. Contact that developer: build broken, this file you committed.
4. Developer pushes fix, DevOps triggers Jenkins job again.

**Deployment from Jenkins:**

- Build generated in workspace can be copied with **scp** to other server using passwordless connection, for example Tomcat path sir showed.
- Same **execute shell** can be given in **post-build actions**: stop Tomcat, log backup, copy new build.
- **Plugin** can also be installed for deployment configuration; sir said plugin installation will be shown.
- Failed build will not go to next step, so it will not copy wrongly; script `if` check can also be written.

> 💡 **Remember:** Instead of writing full automation script ourselves, Jenkins tool is configured to manage the process easily.

📍 Recording 23:51 – 42:30

---

## 🟣 Topic 5 — Master–slave concept: distribute the load 🖥️

**🏠 Real life first:** One person doing hundreds of heavy jobs will collapse. Give work to free helpers; manager only assigns work.

**Why master–slave:**

- Company has **hundreds of Jenkins jobs**, not one job.
- Compilation is **heavy process**. All jobs on one Jenkins server → **overloaded, may crash**.
- Other servers are free. Run jobs there to **distribute load**.
- **No need to install Jenkins** on those servers. This is master–slave concept.

**Meaning:**

- **Master:** server where **Jenkins is installed**. Any server with Jenkins becomes master by default.
- **Slave:** server where **Jenkins is not installed**; its details are added in master Jenkins to run jobs.
- Normally **no jobs run on master**; jobs always run on **slave machines only**.
- Specific job on specific server: **C slave** has make, gcc; **Java slave** has Java environment. C job always on C slave, Java job always on Java slave.

![Jenkins master slave](jenkins-day4-master-slave.png)

> 💡 **Remember:** Master manages jobs. Slave machines do compilation work.

📍 Recording 42:30 – 48:24, recap after break 60:51 – 61:35

---

## 🟣 Topic 6 — Configure slave step by step 🔧

**🏠 Real life first:** New helper joins: give him entry permission, needed tools, register his name with manager, then assign only his type of work.

**👣 Steps as sir showed:**

1. Launch new EC2 server, sir named it **Jenkins slave one**. Any OS is fine, Ubuntu or Red Hat.
2. Enable **password connection** on slave: login as root, go to `/etc/ssh`, edit **sshd_config** related file, change password authentication to **yes**, restart sshd with **systemctl**, set password for ec2-user. Password value is placeholder only in notes.
3. Test SSH login from other server with password.
4. Install **Java on slave** — Jenkins is Java product, Java should run there. Jenkins itself is **not** installed.
5. In master Jenkins: **Manage Jenkins → Nodes → New node**, name **slave one**, select **Permanent Agent**. Built-in node shown there is master itself.
6. Node configuration:
   - **Number of executors** = how many jobs run **parallelly** on slave. Give 2 means 2 parallel; total jobs can be more. Give based on server configuration.
   - **Remote root directory** = path where job runs, workspace created there.
   - **Labels / usage:** use this node as much as possible, as sir selected.
   - **Launch method SSH:** host IP, add **credentials** username and password placeholder, host key strategy as shown on screen.
   - Save and **launch** node to establish connection.
7. In job **General** section, tick **Restrict where this project can be run**, give **slave name**, save. Now Build Now runs on slave, not master.
8. Install project tools on slave: for C project **git, gcc, make**.

**Failures sir showed and fixed:**

- First build failed: **git not installed** on slave, console output showed error cloning git repo. Install git, gcc, make.
- Next failure: build step path was **master path `/var/lib/jenkins`**, which is not slave workspace path. Sir changed `cd` to **slave workspace path** where source was checked out.
- Build again: **success**, `abc` generated on slave machine, shown with `ls`.

> ⚠️ **Common mistake:** Adding slave node but not restricting job to slave, or keeping master path in build step. Both make slave build fail or run in wrong place.

> ✅ **Result:** C project compiled on slave machine, not on master.

📍 Recording 61:35 – 88:30

---

## 🌸 Topic 7 — GitHub webhook: trigger immediately on commit 🔔

**🏠 Real life first:** Poll SCM is checking door every 10 minutes for parcel. Webhook is doorbell: parcel arrives, bell rings immediately.

**Why webhook:**

- Poll SCM 5 minutes means commit now, trigger **after 5 minutes only**.
- Sir wanted: moment commit happens, **immediately** Jenkins job should trigger, **no time delay**.
- For that, use **webhooks** in GitHub repository.

**👣 Steps as sir showed:**

1. Go to **that repository's Settings** — not account settings.
2. Click **Webhooks → Add webhook**.
3. **Payload URL:** give **master Jenkins URL** plus webhook path sir showed on screen. Exact suffix was unclear in recording audio, so copy it from Jenkins screen while practising; do not guess.
4. Select events: **just push event**, or select individual events like pull request, issues. Sir selected push related events.
5. Add webhook.
6. In Jenkins job configure page, **Build Triggers**: disable other triggers, enable **GitHub hook trigger for GITScm polling**, save.
7. Commit a file in GitHub. Job triggers automatically **without Build Now**.

**Class result:** Sir added a test file directly in GitHub and committed; **build number 11 triggered automatically**. Build page showed started by **GitHub push** by that person, not Started by Timer.

**Important points from doubts:**

- Payload URL uses **master Jenkins URL**, not slave. Jenkins is not installed on slave; which slave runs job is managed by Jenkins itself.
- Webhook in **another repository** will not trigger this job.
- **Multiple webhooks** can be created for different events. **Multiple jobs** can check out same repository.
- Public IP doubt: in project IP will not keep changing. **Elastic IP** stays permanent even after stop-start, sir said; for testing, if IP changes, update it in GitHub webhook also. AWS detail will come in AWS classes.

> 💡 **Remember:** Webhook needs both sides: GitHub webhook added **and** GitHub hook trigger enabled in Jenkins job.

> ⚠️ **Common mistake:** Adding webhook in account settings or wrong repository, or giving slave IP in payload URL.

📍 Recording 89:33 – 110:41
