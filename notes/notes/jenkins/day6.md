# 🔧 Jenkins Plugins Day 6 — Detailed Notes 🌈

Topic: Jenkins · Day 6
Source: Recording 9 class recording only. Examples are as sir showed in class. Opening pre-class doubts, opening recap and motivation talk are not repeated as new topics here. No password, token, key, email, IP or credential value is written here — only placeholders.

**🌟 Today in one line:** Plugin plugs another tool or feature into Jenkins — pass values, pass job output, or keep Jenkins highly available.

- 🔵 **Blue topic** = parameterized plugin — pass input to job
- 🟢 **Green topic** = upstream/downstream plugin — trigger plus pass values
- 🟠 **Orange topic** = Gearman plugin — high availability
- 🟣 **Purple topic** = plugin file .hpi

Read one topic at a time. Pictures are inside the topic, only where they help.
Your short Learning / practice points stay separate — your ✓ Learnt / Practised marks will not be erased.

---

## 🔵 Topic 1 — Parameterized plugin: pass input values to Jenkins job 🎛️

**🏠 Real life first:** Think of a form. Normally you press one button and work starts with fixed details. Sometimes the form first asks you: "Give me today's values." Then work runs with your values. *(Learning aid; sir's class example is Build Now asking for input below.)*

**💻 Technical meaning:**

- Sir started: "I want to integrate many tools with Jenkins. How do I integrate? We use **plugins**."
- First plugin: **parameterized plugin**.
- Parameterized plugin means when you are running a Jenkins job, you need to **pass some parameter/input to the Jenkins job**.
- Normally you click **Build Now** and Jenkins job gets triggered directly.
- With parameters, Jenkins job **asks for some input** first. At runtime you pass values, then job runs.

**👣 Class example:**

1. Inside Jenkins job, sir is running a shell script.
2. Script takes two parameters, for example **5 and 8**.
3. Those values are kept as **variables**.
4. At runtime you can pass two values; script works with those values.
5. Values can also be given as **dropdown**, numbers also for each value.

> 💡 **Remember:** Shell script can take parameters directly. Jenkins job cannot by default — **install parameterized plugin and configure it**, then you can pass parameters.

> ⚠️ **Common mistake:** Thinking parameterized plugin is only for trigger/scheduler. Sir said it depends on requirement; this plugin is for **passing values** to the job.

> ✅ **Result:** Same Jenkins job runs with different runtime values, without editing the job every time.

📍 Recording 07:58 – 10:45

---

## 🟢 Topic 2 — Upstream/downstream plugin: trigger next job and pass values 🔗

**🏠 Real life first:** One worker finishes work and calls the next worker. That is only calling. But sometimes first worker must also hand over his result paper to the next worker. Calling plus handing over — that is this plugin. *(Learning aid; sir's class example is job 1, job 2, job 3 below.)*

**💻 Technical meaning:**

- Job 1 completed → trigger job 2. Job 2 completed → trigger job 3.
- Only triggering can be done with **Build after other projects are built** option, learned earlier.
- New need sir added: **pass output of job 1 to job 2**, and output/parameters of job 2 to job 3.
- For trigger **plus** passing values, we go for **upstream and downstream plugin**. Install it.

![Upstream downstream passes values](jenkins-day6-upstream-downstream.png)

> 💡 **Remember:** Build after other projects = only trigger. Upstream/downstream = trigger **and** pass parameters/output to next job.

> ⚠️ **Common mistake:** Using only trigger option and expecting values to reach next job automatically. Sir's point: values passing needs this plugin.

> ✅ **Result:** Job chain runs one after another, and each next job receives previous job values.

📍 Recording 10:45 – 13:30

---

## 🟠 Topic 3 — Gearman plugin: Jenkins high availability 🛡️

**🏠 Real life first:** One main person is absent suddenly. If a trained backup person is already ready, work does not stop. In Jenkins, backup server is that ready person. *(Learning aid; sir's class example is master and second server below.)*

**💻 Technical meaning:**

- **Gearman plugin** is a **high availability plugin**. It makes Jenkins **highly available**. *(Recording hears the name as "German"; sir meant Gearman plugin.)*
- Slave machine down → Jenkins will **not** go down.
- Master machine down → **whole Jenkins goes down**, all jobs stop, even jobs on slave machines.
- Debugging and bringing master up takes time. That time Jenkins down is difficult.

**👣 Steps as sir showed:**

1. Take another server, also like a Jenkins master.
2. Go to **Manage Jenkins > Plugins**, search Gearman plugin in **Jenkins update centre**, download and install.
3. In Gearman plugin, **provide details of the other server** and save.
4. When main Jenkins is running, second server is not used; it is **backup server**. Sir said both servers will be in sync; it will copy.
5. If master goes down, **second server acts as master**. Jenkins starts running there.

![Gearman high availability](jenkins-day6-gearman-ha.png)

**Why sir stressed this:**

- Development team waits for feedback on their changes.
- Testing team waits for build/binary.
- Jenkins down even 1–2 hours: cannot pull source code, compile, or give binary.
- DevOps team is admin for GitHub repository and Jenkins setup; we automate this setup.

> 💡 **Remember:** Gearman = high availability. Master down, second server mentioned in plugin acts as master, Jenkins does not go down.

> ⚠️ **Common mistake:** Thinking slave down and master down are same. Slave down is small; master down stops whole Jenkins.

> ✅ **Result:** Jenkins stays available for development and testing teams even during master server problem.

📍 Recording 13:30 – 20:56

---

## 🟣 Topic 4 — Thousands of plugins and .hpi extension 🧩

**💻 Technical meaning:**

- There are **thousands of plugins** available.
- Interview question: "How do you integrate this tool in your Jenkins?" Sir said blindly tell them: **plugins**.
- We can **write our own plugins** also.
- Any plugin you download has **.hpi extension**. That is the Jenkins plugin file. *(Recording hears ".hpa"; correct extension is .hpi.)*
- Sir showed Gearman plugin file with this extension in update centre.
- Jenkins is also called **integration tool** because plugins integrate other tools with it.

> 💡 **Remember:** Plugin file = `.hpi`. Integrate any tool with Jenkins = plugin.

> ✅ **Result:** For parameterized, upstream/downstream, Gearman, Artifactory, quality gate — answer pattern is install plugin, configure it in job.

📍 Recording 20:56 – 21:47, 27:40 – 28:00
