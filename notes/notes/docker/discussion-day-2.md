# 🐳 Docker Discussion Day 2 — Detailed Notes 🌈

Topic: Docker · Discussion Day 2
Source: Friend's notes for missed discussion class (Docker discussion class 2), from discussion learning list. Examples are as given in those notes.

**🌟 Today in one line:** Snapshot with commit, Docker in CI/CD, COPY and correct base image.

- 🔵 **Blue topics** = why / concept
- 🟢 **Green topics** = steps / commands
- 🟠 **Orange topics** = careful points
- 🟣 **Purple topics** = sharing / next step

Read one topic at a time. Picture is inside the topic, only where it helps.
Your short Learning / practice points stay separate — your ✓ Learnt / Practised marks will not be erased.

---

> 🔁 **Same or different?** Same main topics as **Docker Day 1, Day 5 and Notes Extra** (run, port, image, Dockerfile, CI/CD war deployment) — revision with different examples. **Different:** `docker commit` snapshot workflow, manual vs Dockerfile comparison, ubuntu_5/ubuntu_7 examples, and student doubts are explained in more detail here. CMD/ADD/EXPOSE/ENTRYPOINT detail was postponed in this class to next session.

## 🔵 Topic 1 — VM and container recap 🏢

- Hypervisor on high-capacity physical server (example 100 GB RAM, 100-core CPU) creates isolated VMs on demand: 1 GB/1-core Red Hat VM, 2 GB/2-core Ubuntu VM. Total VM resources cannot exceed physical host capacity. Deleting VM returns resources to host pool. Physical hardware fails → all VMs on it go down.
- Each VM has own Guest OS, memory, CPU allocation. Containers have **no separate Guest OS**, no dedicated hardware resources; run on VM or physical host, share its memory and CPU. Container needs host OS/VM environment.
- AWS EC2 UI over physical servers running hypervisors — same picture as Discussion Day 1.

📍 Friend notes Part 1, 00:00–00:30

---

## 🟢 Topic 2 — Pull, run, -it vs -d, port flag ▶️

**👣 Commands as given in notes:**

- `docker pull ubuntu` downloads Ubuntu base image from Docker Hub. No tag specified = **latest** tag by default. `docker images` lists local images.
- Background with name: `docker run -d --name my-ubuntu ubuntu`.
- Interactive: `docker run -it ubuntu` enters container shell immediately.
- **Interactive vs detached:** `-it` drops us inside container terminal prompt. `-d` runs container in background, terminal stays on host. Later enter running container using `docker attach` or `docker exec`.
- **Port flag doubt:** options like `-d`, `--name`, `-p` come **before image name**; image name at end. But `-p` needed only when application/service listens on network port, like Jenkins or Tomcat. Plain Ubuntu OS container: `-p` not required, `docker run -it ubuntu` sufficient.
- **Environment isolation:** host Red Hat, Ubuntu container behaves like Ubuntu inside — `yum` fails, `apt` works. `touch f1` inside keeps f1 isolated inside container, not on host. Exit returns to Red Hat host prompt.
- **Container requires image:** cannot start container out of thin air. Must run image: `docker run <image>`. Image contains application/environment, container is running instance.

> ⚠️ **Common mistake:** Adding `-p` for plain Ubuntu container, or writing image name before options. Options first, image last; `-p` only for app port.

📍 Friend notes Part 1, 00:00–00:30

---

## 🟢 Topic 3 — docker commit: snapshot container as image 📸

**🏠 Real life first:** Photo of a decorated room. Later, recreate same room arrangement from photo, in another house also.

**👣 Steps:**

1. Verify running containers with `docker ps`, note container ID/name.
2. Make changes inside container: create f1/f2, or install Jenkins and create job1.
3. Snapshot: `docker commit <container-id-or-name> ubuntu_2` — complete snapshot as new **read-only image**.
4. Verify with `docker images`, run `docker run -it ubuntu_2`; new container contains f1 and installed software/jobs.

![docker commit snapshot](docker-discussion-day2-commit-snapshot.png)

- **Move image, not container:** running container cannot move to another server, like running OS process cannot move. Snapshot into image, copy/push image to another host, `docker run <image>` there. Jenkins still thinks it is running on Ubuntu even on Red Hat or SUSE VM.
- **Image compared to AWS AMI:** AMI launches identical EC2 instances; Docker image is single packaged file with code, configuration, dependencies, application state, running same image creates identical containers anywhere. Same image can create many containers.
- **Immutability:** image cannot be edited directly. Update through container, create new image ubuntu_3 (example add job2). Container stops before snapshot → unsaved changes lost. Old image does not change.

> 💡 **Remember:** Commit saves present container state. Dockerfile way is repeatable automation — next topics.

📍 Friend notes Part 1, 00:00–00:30

---

## 🟢 Topic 4 — Port mapping and pre-built images 🌐

- Jenkins inside container runs on port 80 or 8080 → map container port to host VM port using `-p`. Example `docker run -d -p 80:80 <image-name>`: host port 80 to container port 80, browser accesses Jenkins through host. Format: **host port:container port**.
- **Pre-built application images:** instead of pulling Ubuntu and manually installing Jenkins/Tomcat, Docker Hub provides official tool images like `jenkins` and `tomcat`. Pull and run directly with port mapping (`-p 80:80` or `8080:8080`). Create jobs inside Jenkins, snapshot container as jenkins_1 to preserve changes.
- **Where to start when nothing exists:** always start by pulling base image like `ubuntu`, `jenkins`, `tomcat` from Docker Hub with `docker pull`, or referencing it in Dockerfile with `FROM`. From base image, run container or build custom image. Normally FROM base image is starting point.

📍 Friend notes Part 1–2, 00:00–01:00

---

## 🔵 Topic 5 — CI/CD: traditional vs containerized 🔁

**Traditional flow:**

- Developer pushes code to GitHub. Jenkins pipeline build stage pulls code, compiles, generates binary like `build.war`.
- Deploy stage copies `build.war` onto QA servers. Requires Red Hat Tomcat on Red Hat QA, Ubuntu Tomcat on Ubuntu QA, similar setup for each OS. Main problem: server OS + Tomcat setup dependency.

**Containerized flow:**

- In **build stage itself**, after `build.war` generated, pull Tomcat Docker image, run it, copy `build.war` into Tomcat webapps folder, create versioned build image like `build_image:1.0`, `1.1`, `1.2`.
- Deployment = copy/pull that Docker image onto QA or Production server, run `docker run -p 8080:8080`.
- **Zero host prerequisites:** QA/Prod servers do not need Tomcat installed, do not depend on specific Linux distribution. Inside container, `build.war` thinks it is running on Tomcat. Starting container automatically starts application. Student doubt confirmed by instructor.

![Traditional vs Docker CI/CD](docker-discussion-day2-traditional-vs-docker-cicd.png)

> 💡 **Remember:** Docker comes in build stage itself, not only at deploy time.

📍 Friend notes Part 2, 00:30–01:00

---

## 🟢 Topic 6 — Manual workflow vs Dockerfile automation 🤖

- **Manual:** `docker pull ubuntu` → `docker images` → `docker run -it ubuntu` → install vim/git/wget, touch f1/f2 → `docker ps` → `docker commit <container-id> ubuntu_2`. Many steps, every time manually.
- **Dockerfile:** automates image creation in repeatable way. Better for pipeline.
- **Instructions uppercase:** `FROM`, `RUN`, `COPY`, `CMD`, `ENTRYPOINT`, `ADD`, `EXPOSE` written in uppercase.
- Example ubuntu_5 Dockerfile: `FROM ubuntu`, `RUN apt install -y vim git wget`, `RUN touch f1 f2`. `FROM ubuntu:22.04` pins version; omitting tag pulls latest.
- **Build internal execution:** `docker build -t ubuntu_5 .` — FROM pulls Ubuntu image, starts temporary container, executes each RUN inside, snapshots into target image ubuntu_5, stops and cleans up temporary container, leaving only final image. If ubuntu_1 already exists, use new unique name like ubuntu_5.
- **Push and reuse:** push ubuntu_5 to Docker Hub account, example `docker push abc/ubuntu_5` (abc = example username in notes). Later Dockerfiles use it directly as base: `FROM abc/ubuntu_5`. Already prepared environment reused.

📍 Friend notes Part 2–3, 00:30–01:24

---

## 🟢 Topic 7 — COPY instruction and COPY doubt 📋

**🏠 Real life first:** Putting your own notebook from home bag into packed suitcase. Suitcase packing step must copy it; normal hand cannot reach inside closed suitcase.

- Normal Linux `cp` or `scp` cannot copy files from Linux host into image/container build. Use **COPY** instruction in Dockerfile.
- Example: `FROM abc/ubuntu_5`, `RUN mkdir temp1`, `COPY file1 temp1/`. Build `docker build -t ubuntu_7 .`, run `docker run -it ubuntu_7`; inside container `/temp1/file1` present, along with packages from abc/ubuntu_5.
- **COPY doubt:** COPY does **not create source file**. It copies existing file from host machine into container image. `RUN mkdir temp1` added only because temp1 did not exist inside image yet. Destination folder already exists → directly `COPY file1 <existing-dir>/`. Source file must exist on host machine/build context.
- **Postponed topics:** friend notes say CMD, ADD, EXPOSE, `-p` publish and ENTRYPOINT will be covered in detail in next session, because they are straightforward once core workflow is clear. CMD vs ENTRYPOINT is covered in Discussion Day 3.

> ⚠️ **Common mistake:** Thinking COPY creates the file. Source file must already exist on host.

📍 Friend notes Part 3, 01:00–01:24

---

## 🟠 Topic 8 — Host environment and correct base image 🎯

- **Container needs host:** cannot run standalone on laptop without host OS/VM environment. It borrows CPU and memory from host VM, grows dynamically like balloon as data is written inside.
- **Base image must provide runtime:** `.war` file inside plain Ubuntu container without Tomcat will **not run**. Use `FROM tomcat`, copy `.war` into Tomcat webapps directory. Python application: choose Python base image or install Python runtime, then snapshot/build image so app persists across container restarts.
- **Complete CI/CD Dockerfile for build.war:** store Dockerfile alongside application code in GitHub:

```dockerfile
FROM tomcat
COPY build.war /webapps/
```

  In production pipelines, `.war` filename/version is parameterized through build variable.

📍 Friend notes Part 3, 01:00–01:24

---

## 🟣 Topic 9 — Jenkins build, deploy, test stages ✅

- **Build stage:** Jenkins pulls code from GitHub, compiles to generate `build.war`. Builds Docker image with version tag, example `docker build -t build_image:1.1 .`, pushes `docker push <dockerhub-user>/build_image:1.1`. Minor version tag increments per build; each build separate image version.
- **Deploy stage:** on QA server, Jenkins pulls newly pushed image `docker pull <dockerhub-user>/build_image:1.1`, runs `docker run -d -p 8080:8080 <dockerhub-user>/build_image:1.1`. Application starts inside container without Tomcat setup on QA. `-p 8080:8080` to access application through host port 8080.
- **Test stage:** automated tests run against live application endpoint. Tests do not care whether application runs inside Docker container or directly on VM, as long as application is up and accessible.

> ✅ **Result:** Build image once, deploy same image to QA, test live endpoint.

📍 Friend notes Part 3, 01:00–01:24
