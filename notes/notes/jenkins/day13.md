# 🚀 Jenkins Docker Container as Slave Day 13 — Detailed Notes 🌈

Topic: Jenkins · Day 13
Source: Recording 14 class recording only. Examples are as sir showed in class. Important honest point: in class the container was created, but the agent stayed offline because of credential and Java-version/image problems, so the job did not complete on the container in this recording. Sir said this will be shown again after the Docker part of the course. Break time and long cleanup waiting are not repeated as topics. No password, token, key, email, IP or credential value is written here — only placeholders.

**🌟 Today in one line:** No separate slave machine — Jenkins creates a fresh Docker container for the job, runs it there, then cleans it up.

- 🔵 **Blue topics** = Docker Remote API preparation
- 🟢 **Green topics** = Jenkins cloud and agent template
- 🟠 **Orange topics** = what failed in class and why
- 🟣 **Purple topics** = Docker meaning in simple words

Read one topic at a time. Pictures are inside the topic, only where they help.
Your short Learning / practice points stay separate — your ✓ Learnt / Practised marks will not be erased.

---

## 🔵 Topic 1 — Prepare Docker: Remote API on port 4243 🐳

**🏠 Real life first:** Earlier slave was a separate room kept ready all the time. Container slave is a temporary cabin made only when work comes, removed after work. *(Learning aid.)*

**💻 Technical meaning:**

- Goal: as soon as a job runs, **new container spins up**, runs the job, then **clean up** that container. On-demand slave.
- For this we need **Docker Remote API** configuration + **Docker plugin** in Jenkins.
- Sir's server did not have Docker:
  - Install **docker.io**; conflicting dependency came, so dependency installed first, then docker.io.
  - On Amazon Linux type server, apt command will not be used — student pointed this out.
- Edit **docker.service** file under systemd system folder:
  - In **ExecStart** line where dockerd runs, add **-H tcp option with port 4243**.
  - Add another **-H option for Docker socket** path under /var/run.
  - Keep other stuff as is, save. Sir shared exact line in chat to copy.
- Apply it:
  - `systemctl daemon-reload`
  - restart Docker service
  - check status — running means configuration fine.
- Validate:
  - `curl localhost:4243/version`
  - Earlier Docker was accessible only locally. Now Remote API is enabled on port 4243 and version information comes.

> 💡 **Remember:** Remote API first, then Jenkins can talk to Docker.

> ⚠️ **Common mistake:** Editing docker.service but not doing daemon-reload and restart. New configuration will not apply.

> ✅ **Result:** Docker reachable through Remote API, checked by curl version.

📍 Recording 45:54 – 54:07

---

## 🟢 Topic 2 — Jenkins cloud and Docker agent template ☁️

**🏠 Real life first:** Cloud configuration is the address book. Agent template is the cabin design: which label, which image, which tools inside. *(Learning aid.)*

**💻 Technical meaning:**

- Install **Docker plugin**: Manage Jenkins → Plugins → Available → search Docker → install. Confirm in Installed.
- Create cloud:
  - Manage Jenkins → manage nodes → **Clouds** → New cloud.
  - Name like docker, **type Docker** (option comes because plugin installed), Create.
- Docker cloud details:
  - **Docker host URI:** tcp with **private IP** of machine and **port 4243**.
  - No server credential defined in class, so okay.
  - Enable, expose Docker host, container capacity example **100**.
  - **Test connection** — reached Docker Remote API, API version shown. ✅
- **Docker agent template:**
  - **Label** — very important, remember it. Class label was for Java Docker slave.
  - Template name, any name.
  - **Image name** where job should execute.
  - Image must already have tools: for Java Maven build/test, image needs **Java + Maven**.
  - Search image on **hub.docker.com** — Maven / Jenkins slave images.
  - In organisation: standard **base image** of the company is used.
  - Remote file system root example `/home/jenkins`.
  - Use only for jobs with **label expression**.
  - Registry authentication not required for Docker Hub image.
  - Image must have Java, so Jenkins remote agent can be copied into container and run.
- **Connect with SSH:** add username/password credential of the image (placeholder here) and select it in template.

![Docker container as slave flow](jenkins-day13-docker-slave-flow.png)

> 💡 **Remember:** Label connects job to template. Image decides tools inside container.

> ⚠️ **Common mistake:** Forgetting label, or job not restricted to that label. Then container will not be created for that job.

> ✅ **Result:** Jenkins knows where Docker is and what container to launch.

📍 Recording 54:10 – 87:10

---

## 🟠 Topic 3 — Run job on label, and what failed in class ⚠️

**🏠 Real life first:** Cabin got built, but door key was missing first, then Java version inside cabin was old. So worker could not enter and start. *(Learning aid.)*

**💻 Technical meaning:**

- Run the job:
  - Job configure → **restrict where this project can be run** → give Docker label.
  - Save and Build.
  - Build shows **pending, waiting for next available executor** — Jenkins does not have that label node until container launches.
- First failure — **credentials:**
  - Container got created, but **agent offline**, failed to launch agent process.
  - Log: **selected credentials not found**.
  - Login failing, so Jenkins kept creating multiple containers again and again.
  - Fix tried: add username/password credential and select it, save, run again.
  - Failed nodes cleaned from Manage Jenkins nodes, **delete agent one by one** — no select-all.
- Second failure — **Java version:**
  - Log showed Java path of **OpenJDK 1.8**, but requirement was **Java 11**.
  - Not configuration problem; public image dependency did not match requirement.
  - Simple image tried later did not have **SSH itself**, so connection failed again.
- **Template auto-disabled** after back-to-back failures, re-enable only after some minutes. That is why label was not available and build stayed pending.
- Company way, sir explained:
  - Organisation **builds its own slave image** as per requirement, with specific dependencies.
  - Image kept in **registry**, used whenever needed.
  - Then no dependency issue like public image.
- Sir closed honestly: follow the shared steps and try a sample job; after Docker part of course is done, this will be shown again.

> 💡 **Remember:** Container created is not enough. Agent must connect: credentials + SSH + correct Java.

> ⚠️ **Common mistake:** Thinking job failed. Here job was pending; **agent launch** was failing.

> ✅ **Result:** Full troubleshooting learning — read agent log first.

📍 Recording 87:32 – 119:57

---

## 🟣 Topic 4 — Docker meaning: VM vs container, image and Docker Hub 🌈

**🏠 Real life first:** VM is a full separate flat with fixed rooms. Container is a small ready cabin sharing the building resources as needed. *(Learning aid.)*

**💻 Technical meaning:**

- Old way: buy hardware, install application like Chrome on it.
- Production problem: many applications on one system — one goes wrong, others impacted; restart gives **downtime** to end users; resources wasted.
- **Virtualization:** multiple **virtual machines** on single machine, isolated environments.
  - But VM is slow.
  - CPU/RAM allocation is **static**, fixed at VM start.
  - To change it, stop VM → downtime again.
- **Containerization:**
  - Similar to VM, create container, run application inside.
  - Resource allocation is **dynamic** — uses host machine resources as available, no downtime.
  - Container is like a **mini system**, easy to deploy and manage.
  - For Jenkins: small mini environment on same server runs specific job, then gets cleared/deleted.
- **Image and Docker Hub:**
  - **Docker Hub** = remote location where images are stored.
  - VM needs ISO/VMDK file; container needs **image**.
  - Image contains **mini operating system + all dependencies** for the application.
  - Someone creates image and keeps it there, or we create our own.
- Interview extra from class:
  - **One pipeline per microservice** usually, with build, test, deploy stages.
  - Example answer: application with 10 microservices, each pipeline with a few jobs — commit, load repo, build, unit test, feedback, integration test, deploy production.
  - Keep number realistic, like 10 to 14 microservices, explain confidently.

![VM vs container](jenkins-day13-vm-vs-container.png)

> 💡 **Remember:** VM = static resources. Container = dynamic resources, mini OS from image.

> ⚠️ **Common mistake:** Calling image and container same. Image is ready template; container is running mini system created from image.

> ✅ **Result:** Docker slave idea becomes clear even before Docker course part.

📍 Recording 113:11 – 125:37
