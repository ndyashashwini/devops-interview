# 🔧 Jenkins Labels, Backup and Plugins Day 5 — Detailed Notes 🌈

Topic: Jenkins · Day 5
Source: Recording 8 class recording only. Examples are as sir showed in class. Opening CI/CD, webhook and master–slave recap and break time are not repeated as new topics here.

**🌟 Today in one line:** Label sends the job to an available slave, backup saves Jenkins configuration, and a plugin plugs another tool into Jenkins.

- 🔵 **Blue topic** = label for available slave machines
- 🟢 **Green topic** = build, deploy, testing three-job assignment
- 🟠 **Orange topic** = Jenkins backup, restore and migration
- 🟣 **Purple topic** = plugins, with CVS plugin example

Read one topic at a time. Pictures are inside the topic, only where they help.
Your short Learning / practice points stay separate — your ✓ Learnt / Practised marks will not be erased.

---

## 🔵 Topic 1 — Label: run the job on an available slave 🏷️

**🏠 Real life first:** Imagine three similar workers can do one urgent work. One worker is absent today. Urgent work should not wait for that one worker only — any available worker should do it. In Jenkins, those workers are slave machines, and the group name is the **label**. *(This real-life picture is a learning aid; sir's class example is slave 1, slave 2 and slave 3 below.)*

**💻 Technical meaning:**

- Sir first asked the problem: Jenkins master is up, job is created to run on slave 1, but **slave 1 is down**. What will happen?
- Job will **not** run on the master. It will **wait for that particular node** to come up.
- Now sir changed the scenario: there are **three similar slave machines** — slave 1, slave 2, slave 3 — all added to Jenkins.
- This job is very important and urgent. It should not wait because of a server issue. If one slave is down, the job should run on **any one available server**.
- For that, we use **label**.

**👣 Steps as sir showed:**

1. Go to a slave node and open its **configure page**.
2. In the **label** section, give any label name. Sir gave `label1`.
3. Go to slave 2 configure page — there also give `label1` only, same name.
4. Go to slave 3 configure page — there also give `label1`. Save all three. All three are now **one group**.
5. Go to the Jenkins job configure page. In **Restrict where this project can run**, instead of one slave machine name, give the **label name** `label1` and save.
6. Now whichever machines are attached to that label, the job tries to run on an **available server**.

![Label sends job to available slave](jenkins-day5-label-available-slaves.png)

**Small node fields sir explained on the same page:**

- **Number of executors 2** means two jobs can run parallel on that server.
- **Root directory** means the path on the slave machine where the job runs, for example `/home/... path sir mentioned` or your own path if that directory is there.

> 💡 **Remember:** One slave name in the job = job waits for that one node. Label name in the job = job runs on any available labelled slave.

> ⚠️ **Common mistake:** Giving different label names on each slave and expecting them to work as one group. For one group, the **same** label name must be on all those slaves, and that same name goes in the job.

> ✅ **Result:** Slave 1 down does not stop the urgent job — an available labelled slave runs it. Sir mentioned the picking in passing as round robin / random; the exact picking order was not clearly explained in this recording, so do not quote an order in interview from this class.

📍 Recording 09:55 – 19:37

---

## 🟢 Topic 2 — Assignment: build, deploy and testing three jobs 🔗

**🏠 Real life first:** One person finishes his work successfully, only then the next person starts. If the first work fails, the next work should not start at all.

**💻 What sir asked to create:**

- **Three separate jobs:** one build job, one deploy job, one testing job. This is not the pipeline job yet — sir said in a pipeline job these are called stages in a single job, and he will show that later.
- **Build job** should get triggered automatically as soon as code is committed to the GitHub repository. It pulls the source code, compiles it and generates the binary.
- Once the build job is **success**, it should automatically trigger the **deploy job** — copy the build, deploy the war file to Tomcat, run BVT.
- Once deploy is **success**, it should automatically trigger the **testing job**.
- Deploy and testing jobs are **not** manually triggered.

> ⚠️ **Common mistake:** Triggering the next job even when the previous job failed. Sir's rule: build fails → deploy will not get triggered. Deploy fails → testing will not get triggered.

> ✅ **Result:** Commit starts the chain, and each next job starts only after the previous job succeeds.

📍 Recording 19:37 – 22:00

---

## 🟠 Topic 3 — Jenkins backup, restore and migration 💾

**🏠 Real life first:** Your phone has many settings you set slowly, one by one. If the phone is lost and you never took a backup, you cannot remember every setting. Jenkins jobs are like those settings — backup saves them before the server is lost. *(Learning aid; sir's example is the 40 jobs below.)*

**💻 Why backup is needed:**

- Imagine the Jenkins **master server is down** and does not come up at all. Old Jenkins is gone, **all jobs will stop**.
- You would have to set up a similar Jenkins on another server from scratch.
- Imagine you created **40 jobs**: one triggers based on commit, another based on another job, some based on scripts, some on other things. Nobody can remember all those configurations.
- So we take **backup of Jenkins configuration**.

**👣 Backup steps as sir showed:**

1. Jenkins configuration is in the **`/var/lib/jenkins`** folder on the master.
2. Take backup of the **whole folder**.
3. Store it in a **separate GitHub repository**. All Jenkins configs stay stored there.
4. **Ignore the workspace folder.** Workspace has source code; we do not need it. We need the **configuration** of Jenkins. Sir said only workspace needs to be ignored.

![Jenkins backup and restore flow](jenkins-day5-backup-restore.png)

**👣 Restore / migration steps:**

1. On the new server, **install Jenkins**. Again `/var/lib/jenkins` will get created there by default, with the same folder names.
2. **Clone from the GitHub backup repository** and copy the backup folders into `/var/lib/jenkins`.
3. Copying or pulling **overwrites** the local default folders with the backup configuration — a student asked this doubt and sir confirmed overwrite. No duplicate folders.
4. **Restart Jenkins** so the copied jobs become visible. Open the new Jenkins using that server's public IP with port `8080` — each server's public IP is different.
5. This same method is how we **migrate Jenkins from one server to another server**.

**Copying only some jobs between two Jenkins masters:**

- Jobs are folders inside `/var/lib/jenkins/jobs`. The other Jenkins also has the same path.
- Sir's example: one Jenkins has job 1, 2, 3, 4; the other has only job 1. Copy the needed job folders to the other Jenkins — sir mentioned `scp` for copying — then **restart Jenkins**. The copied jobs become visible; you do not create them again.

**Automatic daily backup:**

- A student asked: do we manually push to GitHub every time? Sir said no.
- Write a **script** that does `git add`, `git commit` and push to the GitHub repository.
- Run that script through **crontab once in a day**. Backup then happens automatically every day.

> 💡 **Remember:** Backup = `/var/lib/jenkins` configuration to a separate GitHub repository, ignoring workspace. Restore = install Jenkins on new server, copy backup folders over, restart.

> ⚠️ **Common mistake:** Forgetting the webhook after migration. **Webhook depends on the server IP**, so on the new server the webhook must be **configured again**, otherwise commit will not trigger the job on the new Jenkins.

> ✅ **Result:** Even if the master server is lost, jobs and their configuration come back from the GitHub backup on a new server.

📍 Recording 24:02 – 39:30

---

## 🟣 Topic 4 — Plugins: plug other tools with Jenkins 🧩

**🏠 Real life first:** A plug point lets you connect another device to power. A Jenkins plugin similarly lets you connect another tool to Jenkins. *(Learning aid; sir said the name itself indicates this.)*

**💻 Technical meaning:**

- **Plugin means plug other tools with Jenkins.** You want to integrate a tool with Jenkins, you install that tool's plugin.
- If an interviewer asks "how do you integrate this tool with Jenkins?", sir said the answer is: **through plugins**.
- Open any job's configure page: whatever options you see there are plugins. Sir showed the **Git** option in Source Code Management — that is the Git plugin, installed by default.
- Git came by default because at Jenkins installation time we selected **install suggested plugins**, and many people use Git in the industry.
- But imagine your project uses **CVS or SVN** version control instead of Git. There is **no option** in Jenkins to pull source code from a CVS repository, because nobody uses CVS/SVN now, so it is not installed by default. You must install that plugin yourself. Sir used the **CVS plugin** as the class example.

**👣 Install steps as sir showed:**

1. **Download the plugin file.** Sir searched for the CVS plugin on the Jenkins plugins download / update centre page he showed on screen and downloaded it, keeping it in a separate plugins folder. *(The exact page name was not clear in the recording; sir showed it on screen and later said: go to the Jenkins Update Center, search the plugin, it will be available.)*
2. Go to **Manage Jenkins → Plugins**.
3. See the four tabs:
   - **Updates** — plugins already installed; update them to the next version.
   - **Available** — plugin is available but not installed; you can install it.
   - **Installed** — plugins already installed.
   - **Advanced** — advanced settings, used to install a downloaded plugin file.
4. In **Advanced**, choose the downloaded plugin file and **deploy** it. Installation starts and shows pending status till it completes; it takes some time.
5. For major plugins, Jenkins is **restarted** after installation. In class it was automatically getting restarted.

**After installation:**

- Go to a job's configure page, **Source Code Management** section — now the **CVS option is visible** there.
- Give the **CVS repository URL** there. Jenkins creates its workspace and pulls source code from the CVS repository, same idea as Git.
- The plugin itself knows where to show: the CVS plugin appears in the Source Code Management section, not in the build section, because the plugin is written in that way.

> 💡 **Remember:** Any tool you want to integrate with Jenkins, a plugin is available for it — search it, install it, and its option appears in the correct section.

> ⚠️ **Common mistake:** Expecting every tool's option to already be in Jenkins. Only suggested plugins like Git are there by default; a tool like CVS needs its plugin installed first.

> ✅ **Result:** After installing the CVS plugin, Jenkins can pull source code from a CVS repository.

**Assignment sir gave at the end:**

- Install these plugins and come on Monday: **Artifactory plugin, downstream plugin, parameterized plugin, quality gate plugin** — and one more plugin name in sir's list was not clear in the recording, so it is not written here. Sir said he will explain what all these plugins are on Monday; today he only explained how to install a plugin.
- Also complete the build, deployment and testing three-jobs assignment from Topic 2.

📍 Recording 55:18 – 68:30
