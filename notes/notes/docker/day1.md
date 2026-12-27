# 🐳 Docker Day 1 — Detailed Notes 🌈

Topic: Docker · Day 1
Source: Day 1 class recording learning list only. Examples are as sir showed in class.

**🌟 Today in one line:** One machine, many small containers — Dockerfile makes image, image runs as container.

- 🔵 **Blue topics** = why / concept
- 🟢 **Green topics** = steps / commands
- 🟠 **Orange topics** = careful points
- 🟣 **Purple topics** = sharing / next step

Read one topic at a time. Picture is inside the topic, only where it helps.
Your short Learning / practice points stay separate — your ✓ Learnt / Practised marks will not be erased.

---

## 🔵 Topic 1 — Old way: bare metal, resources wasted 🏠

**🏠 Real life first:** One big house, only one person living inside. Many rooms empty, but nobody else can use them.

**💻 Technical meaning:**

- Earlier (around 2005–2010): buy one physical system, it has an OS, deploy **one application + its dependencies** directly on it. This is **bare metal deployment**.
- In production, multiple applications were **not** put on one machine. If something goes wrong and the app is down, it is business loss — sir's example: Amazon app down.
- So a 16 GB RAM machine where the app uses only 8 GB: the other **8 GB is wasted**.
- On our laptop we install hundreds of apps, because downtime affects only us. Production is different.

> 💡 **Remember:** Bare metal problem = one app per machine, extra resources wasted.

📍 Recording 06:34 – 07:10

---

## 🔵 Topic 2 — Virtualization: hypervisor and VM 👥

**🏠 Real life first:** One big house divided into separate flats. Each flat has its own kitchen and door. One flat's problem does not enter another flat.

**💻 Technical meaning:**

- On top of the OS, install a **hypervisor** (software).
- Hypervisor creates multiple **virtual machines (VMs)**. Each VM has its **own guest OS**, then app + dependencies on top.
- Class example: 16 GB machine divided as 8 GB, 4 GB, 4 GB VMs. One VM has a problem? Restart only that VM; other apps are not impacted. This is **complete isolation**.
- **VM challenges:** resources are assigned **statically** at creation. Out of 8 GB, if 6 GB is used, the free 2 GB cannot be given to others without stopping the VM — and stopping means **app downtime**. Also each VM carries a **full OS**, so start/stop is slow.

> ⚠️ **Common mistake:** Thinking VM resources can change freely while running. In class: modify = stop VM first = downtime.

📍 Recording 09:59 – 11:57

---

## 🔵 Topic 3 — Containerization and mini OS 🐳

**🏠 Real life first:** Instead of a full flat for every guest, give a small neat room with only what the guest needs. Many guests, same building, quick to enter and leave.

**💻 Technical meaning:**

- To solve VM problems, **containerization** came. **Docker** is the containerization tool, also called **container runtime engine**. Kubernetes is also part of this story, later.
- Instead of hypervisor, install Docker on the OS. Docker creates multiple **containers**. Each container has a **mini OS + application + dependencies**.
- **Mini OS** = only minimum OS utilities the app needs. Full OS has thousands of utilities — calendar, calculator, control panel, file explorer — a Chrome-like app does not need all that. Container carries maybe ~50 utilities.
- **Result:** VM image is 10–30 GB, container image is only in MBs, like 200–500 MB. Small size, fast start/stop.
- **Dynamic resources:** containers run as processes. Need 100 MB now, only 100 MB given. Load increases to 150 MB, 200 MB, 0.5 GB — that much is given, as long as host machine has it. No wastage like static VM.
- **One risk stays:** if the **host machine** itself goes down, all VMs/containers on it go down. Docker alone = one machine. Kubernetes solves this with multiple machines.

![VM vs container](docker-day1-vm-vs-container.png)

> 💡 **Remember:** Docker host = machine where Docker is installed. Docker client = utility to talk to host (usually same machine). Registry = network storage for images.

📍 Recording 13:34 – 19:32

---

## 🟢 Topic 4 — Before containerizing: ask 5 questions ❓

**🏠 Real life first:** Before packing a tiffin box for someone, ask: what food, how much, which box, when will they eat. Packing without asking = wrong box.

**👣 Ask the application owner five things:**

1. Which **mini OS** to use?
2. What are the **dependencies**?
3. Where is the **code** to copy inside the image?
4. On which **port** does the application run?
5. What is the **starting point** of the application?

Class example: Python application from GitHub. Mini OS decided as Ubuntu, dependencies Python + third-party packages.

> ✅ **Class result:** These 5 answers become the Dockerfile instructions in the next topic.

📍 Recording 20:57

---

## 🟢 Topic 5 — Dockerfile: 5 instructions 📝

**🏠 Real life first:** A recipe card. Ingredients and steps written in order, so anyone can make the same dish again.

**💻 Technical meaning:** **Dockerfile** = set of instructions putting all app requirements in instruction form, to build an image. File name must be exactly `Dockerfile` with capital D.

| Instruction | Meaning | Class example |
|---|---|---|
| `FROM` | Mini OS / base image | `FROM ubuntu:22.04` (22.04 = Ubuntu version, like Windows 8/10/11; mini OS images already on Docker Hub) |
| `RUN` | Install dependencies | `RUN apt update && apt install python3 -y && apt install python3-flask -y` (`&&` joins commands, `-y` = yes given in advance) |
| `COPY` | Copy code from host into image | `COPY app.py /tmp/` (/tmp not compulsory, any folder like /myapp; whole project folder also possible) |
| `EXPOSE` | Port where app runs | `EXPOSE 8000` (Flask app port) |
| `CMD` | Starting point command | `CMD ["python3", "/tmp/app.py"]` (one starting file starts whole app) |

Class app: simple Python **Flask** web service `app.py`, port 8000, returns “hello from container world”. Separate directory was created for isolation, so files do not collide.

> ⚠️ **Common mistake:** Many files in project, so which is starting point? Still one starting file must be identified for CMD.

📍 Recording 24:13 – 26:27, again 38:02 – 40:38

---

## 🟢 Topic 6 — Build image, run container ▶️

**🏠 Real life first:** Recipe card → packed tiffin box ready (image) → open and eat (container running).

**👣 Steps as sir showed:**

1. Install Docker on fresh Ubuntu EC2: `apt update`, then `apt install docker.io`, confirm yes. Now this machine is a Docker host.
2. `docker images` — list images. After fresh install nothing; after build, Ubuntu image + our `first:1.0` shown.
3. Build: `docker build -t first:1.0 .`
   - `-t` gives image name + tag/version. No version given = default tag `latest`.
   - `.` means Dockerfile is in current directory.
   - Build pulls mini OS, installs dependencies, copies code, exposes port, sets starting point, creates **image**.
4. Run: `docker run -d --name mycontainer -p 8000:8000 first:1.0`
   - `-d` = detached/background, terminal not occupied.
   - `--name` = our name, else Docker gives random name.
   - `-p` = **port binding**: first host port, then container port. User is outside, app inside container; traffic comes to host 8000, binding forwards to container.
   - Long ID returned = container ID.
5. **Image vs container:** image is built package; **container is running instance of image**. CMD starting point executes inside, so app also runs.

![Dockerfile to container 4 steps](docker-day1-dockerfile-to-container.png)

> ✅ **Class result:** Container created from `first:1.0`, application returned “hello from container”.

📍 Recording 26:38 – 27:18, install 35:24, build 44:39, run 60:11 – 61:28

---

## 🟣 Topic 7 — Registry: share image safely 📦

**🏠 Real life first:** A packed box with many layers inside cannot be sent as loose pieces. Send it through a proper store room that understands layers.

**💻 Technical meaning:**

- Image internally has **multiple layers**, separate linked files. It is not a single file, so it **cannot be shared directly**.
- Push to **registry** with `docker push`; whoever wants it does `docker pull`, then `docker run`. Developer 2 should not repeat Dockerfile + build; just pull and run.
- Registry = network storage that **understands layered structure** of image.
- **Docker Hub** = public registry from Docker community. Anybody can create account, push, and anybody can pull. Use only for **open source** — if a hacker gets the image, source code inside can be found.
- **Proprietary application** → **private registry** inside organization network, only organization people access.

> ⚠️ **Common mistake:** Pushing company private app image to public Docker Hub. That is a security risk.

📍 Recording 29:17 – 31:22

---

## 🟢 Topic 8 — Check your container: ps, logs, exec, stats 🔍

**🏠 Real life first:** Tiffin opened — now check: is food hot, is it enough, what is inside the box.

**👣 Commands as sir showed:**

- **Access app:** `curl localhost:8000` on host (curl = command-line browser) returned hello response. From browser: public IP of machine + `:8000`. No response? Open port 8000 inbound in **security group**.
- `docker ps` = running containers. `docker ps -a` = running + stopped. In class only one container, so both gave same output.
- `docker logs mycontainer` = application logs inside container.
- `docker exec -it mycontainer bash` = login inside running container. Prompt `root@container-ID` means we are inside; `ls` in /tmp showed `app.py` where we copied it. Type `exit` to come out.
- `docker stats` = CPU %, memory, network I/O. Class container used only 0.35% CPU and around 41 MB RAM. `Ctrl+C` to come out.

> 💡 **Remember:** EXPOSE says app port. `-p` binding makes it reachable from outside. Both are different steps.

📍 Recording 63:58 – 66:29
