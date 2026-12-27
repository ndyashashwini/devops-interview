# Docker Discussion Day 2 — Image Snapshots, CI/CD Workflow and Dockerfile

Topic: Docker · Class day: Discussion Day 2
Source: Friend's notes, `Docker discussion class 2.docx` (missed discussion class). Examples below are as given in those notes.
Note: This overlaps Docker Day 1, Day 5 and Extra notes topics already covered, but examples, workflow explanation and student doubts are different.

## Pictorial representation — VM vs container recap

```text
Physical server (100 GB RAM / 100 core)
        ↓ Hypervisor
Red Hat VM 1 GB/1 core | Ubuntu VM 2 GB/2 core
Each VM has own Guest OS

Host VM → Docker → Containers share host memory/CPU
Container has no separate Guest OS
```

## 1. Virtual machines recap
- One-line: Hypervisor carves isolated VMs from physical server; total VM resources cannot exceed host capacity.
- Interview Q: How are virtual machines created?
- Speak answer: A hypervisor is installed on a high-capacity physical server, for example 100 GB RAM and 100-core CPU. It creates isolated VMs on demand, like 1 GB/1-core Red Hat VM and 2 GB/2-core Ubuntu VM. Total allocated VM resources cannot exceed physical host capacity. Deleting a VM returns resources to host pool.
- Used for: Running multiple virtual servers on one physical machine.
- Example (friend notes): 100 GB/100-core physical server, Red Hat and Ubuntu VMs.
- Follow-up: What if physical hardware fails? All VMs on it go down.
- Must know: Yes · Asked: 0 · 📍 Friend notes Part 1, 00:00-00:30

## 2. Containers recap — no separate Guest OS
- One-line: Containers run on VM/physical host and share its resources without separate Guest OS.
- Interview Q: How is container different from VM?
- Speak answer: Each VM has its own Guest OS, memory and CPU allocation. Containers have no separate Guest OS and no dedicated hardware resources. They run on top of a VM or physical host and share its memory and CPU.
- Used for: Lightweight application deployment.
- Example (friend notes): AWS EC2 UI over physical servers running hypervisors; containers share host resources.
- Follow-up: Does container need host? Yes, container needs host OS/VM environment.
- Must know: Yes · Asked: 0 · 📍 Friend notes Part 1, 00:00-00:30

## 3. docker pull and docker images
- One-line: `docker pull ubuntu` downloads Ubuntu image; `docker images` lists local images.
- Interview Q: How do you pull and list Docker images?
- Speak answer: Use `docker pull ubuntu` to pull Ubuntu base image from Docker Hub. If tag is not specified, latest tag is pulled by default. Use `docker images` to list downloaded/local images on the server.
- Used for: Getting base image before running container.
- Example (friend notes): `docker pull ubuntu`, then `docker images`.
- Follow-up: What tag comes by default? Latest.
- Must know: Yes · Asked: 0 · 📍 Friend notes Part 1, 00:00-00:30

## 4. docker run detached and interactive
- One-line: `docker run -d --name my-ubuntu ubuntu` runs background container; `docker run -it ubuntu` enters container shell.
- Interview Q: How do you run container in detached and interactive mode?
- Speak answer: To run container in background with custom name, use `docker run -d --name my-ubuntu ubuntu`. To run interactively and enter container shell immediately, use `docker run -it ubuntu`.
- Used for: Starting containers in background or terminal mode.
- Example (friend notes): `my-ubuntu` named container and interactive Ubuntu container.
- Follow-up: What does `-d` mean? Detached/background mode.
- Must know: Yes · Asked: 0 · 📍 Friend notes Part 1, 00:00-00:30

## 5. Port flag -p placement and need
- One-line: Options like `-d`, `--name`, `-p` come before image name; `-p` needed only for application listening on port.
- Interview Q: Should we include `-p` while running plain Ubuntu container?
- Speak answer: Options like `-d`, `--name` and `-p` go before image name, and image name comes at the end. But `-p` port mapping is needed only when running application/service listening on network port, like Jenkins or Tomcat. For plain Ubuntu OS container, `-p` is not required; `docker run -it ubuntu` is sufficient.
- Used for: Correct docker run command writing.
- Example (friend notes): Student doubt about `-p` in `docker run -d --name my-ubuntu ubuntu`.
- Follow-up: Where does image name come? At the end, after options.
- Must know: Yes · Asked: 0 · 📍 Friend notes Part 1, 00:00-00:30

## 6. Interactive vs detached mode
- One-line: `-it` drops us inside container terminal; `-d` runs container in background and terminal stays on host.
- Interview Q: Difference between interactive and detached mode?
- Speak answer: Interactive mode with `-it` starts container and drops us directly inside container terminal prompt. Detached mode with `-d` starts container in background while terminal remains on host server. Later we can enter running container using `docker attach` or `docker exec`.
- Used for: Choosing how to run container.
- Example (friend notes): Interactive Ubuntu shell vs background named container.
- Follow-up: How to enter detached container later? `docker attach` or `docker exec`.
- Must know: Yes · Asked: 0 · 📍 Friend notes Part 1, 00:00-00:30

## 7. Environment isolation inside container
- One-line: Ubuntu container on Red Hat host behaves like Ubuntu inside; apt works, yum fails, files stay isolated.
- Interview Q: How is container environment isolated from host?
- Speak answer: Suppose host VM is Red Hat and we run Ubuntu container. Inside container it behaves like Ubuntu server, so `yum` will fail and `apt` works. Creating file with `touch f1` inside container keeps f1 isolated inside that container. Exiting returns us to Red Hat host prompt.
- Used for: Running application in its own OS environment.
- Example (friend notes): Red Hat host, Ubuntu container, `touch f1` inside.
- Follow-up: Does f1 appear on host? No, it stays inside container.
- Must know: Yes · Asked: 0 · 📍 Friend notes Part 1, 00:00-00:30

## 8. Starting container requires image
- One-line: Container cannot start out of thin air; we must run an image.
- Interview Q: Can we start container without image?
- Speak answer: No. We cannot start a container out of thin air. We must run an image using `docker run <image>`. Image contains application/environment, and container is running instance of that image.
- Used for: Basic Docker workflow understanding.
- Example (friend notes): `docker run ubuntu` starts Ubuntu container.
- Follow-up: What command starts container? `docker run <image>`.
- Must know: Yes · Asked: 0 · 📍 Friend notes Part 1, 00:00-00:30

## Pictorial representation — docker commit snapshot

```text
Ubuntu image → Run container → Create f1, f2 / install Jenkins + job1
                                      ↓ docker commit
                              New image ubuntu_2
                                      ↓ docker run
                              New container with f1/f2/job1
```

## 9. docker commit — snapshot container as image
- One-line: `docker commit <container> ubuntu_2` saves container changes as new read-only image.
- Interview Q: How do you save container changes into an image?
- Speak answer: First verify running containers with `docker ps` and note container ID/name. Make changes inside container, like create f1/f2 or install Jenkins and create job1. Then run `docker commit <container-id-or-name> ubuntu_2` to take complete snapshot as new read-only image. Verify with `docker images`, then run `docker run -it ubuntu_2`; new container contains f1 and installed software/jobs.
- Used for: Preserving container changes for future containers.
- Example (friend notes): f1/f2 and Jenkins job1 saved into ubuntu_2.
- Follow-up: Is committed image read-only? Yes.
- Must know: Yes · Asked: 0 · 📍 Friend notes Part 1, 00:00-00:30

## 10. Port mapping for application container
- One-line: Map container port to host port to access application from browser.
- Interview Q: How do you access Jenkins running inside container?
- Speak answer: If Jenkins inside container runs on port 80 or 8080, map container port to host VM port using `-p`. For example, `docker run -d -p 80:80 <image-name>` maps host port 80 to container port 80, so browser can access Jenkins through host.
- Used for: Accessing container application from outside.
- Example (friend notes): Jenkins container port 80 mapped to host port 80.
- Follow-up: Format of port mapping? Host port:container port.
- Must know: Yes · Asked: 0 · 📍 Friend notes Part 1, 00:00-00:30

## 11. Move image across servers, not running container
- One-line: Running container cannot move to another server; snapshot it as image, copy/push image and run there.
- Interview Q: Why are Docker images portable, not containers?
- Speak answer: Just like we cannot move a running OS process from one Linux server to another, we cannot move running container across servers. Instead, snapshot container into image using `docker commit`, copy or push image to another host, and run `docker run <image>` there. Jenkins still thinks it is running on Ubuntu even on Red Hat or SUSE VM.
- Used for: Moving application environment between servers.
- Example (friend notes): Image moved from SUSE to Red Hat, Jenkins job still works.
- Follow-up: What do we move? Image, not running container.
- Must know: Yes · Asked: 0 · 📍 Friend notes Part 1, 00:00-00:30

## 12. Docker image compared to AWS AMI
- One-line: Like AMI launches identical EC2 instances, Docker image launches identical containers.
- Interview Q: How is Docker image similar to AWS AMI?
- Speak answer: Just like taking AWS AMI to launch 10 identical EC2 instances, Docker image is a single packaged file containing code, configuration, dependencies and application state. Running same image creates identical containers wherever we run it.
- Used for: Understanding image as reusable template.
- Example (friend notes): AMI for EC2 instances, Docker image for containers.
- Follow-up: Can same image create many containers? Yes.
- Must know: Yes · Asked: 0 · 📍 Friend notes Part 1, 00:00-00:30

## 13. Image immutability and unsaved changes
- One-line: Image cannot be edited directly; update through container and create new image, otherwise unsaved changes are lost.
- Interview Q: How do we update a Docker image?
- Speak answer: We cannot edit image file directly because it is read-only/immutable. To update it, run container from image, make changes like create job2, and create new image ubuntu_3. If container stops before snapshot, unsaved container changes are lost.
- Used for: Creating new image versions safely.
- Example (friend notes): job2 added, ubuntu_3 created; unsaved changes lost if no snapshot.
- Follow-up: Does old image change? No, new image is created.
- Must know: Yes · Asked: 0 · 📍 Friend notes Part 1, 00:00-00:30

## 14. Pre-built application images — Jenkins and Tomcat
- One-line: Docker Hub provides official Jenkins/Tomcat images, so manual OS package installation is not needed.
- Interview Q: Do we need to install Jenkins/Tomcat manually in Docker?
- Speak answer: Instead of pulling Ubuntu and manually installing Jenkins or Tomcat, Docker Hub provides official tool images like `jenkins` and `tomcat`. Pull and run Jenkins image directly with port mapping. As we create jobs inside Jenkins, snapshot container as jenkins_1 to preserve changes.
- Used for: Fast application setup using ready images.
- Example (friend notes): Jenkins image with `-p 80:80` or `8080:8080`, snapshot jenkins_1.
- Follow-up: Why snapshot Jenkins container? To preserve created jobs/changes.
- Must know: Yes · Asked: 0 · 📍 Friend notes Part 2, 00:30-01:00

## 15. Where to start when no image/container exists
- One-line: Always start by pulling base image from Docker Hub or referencing it in Dockerfile.
- Interview Q: At initial stage, when no image and no container exist, where do we start?
- Speak answer: We always start by pulling a base image like `ubuntu`, `jenkins` or `tomcat` from Docker Hub using `docker pull`, or referencing it in Dockerfile using `FROM`. From that base image we run container or build custom image.
- Used for: Starting Docker workflow correctly.
- Example (friend notes): Pull ubuntu/jenkins/tomcat base image first.
- Follow-up: Can Dockerfile start without base image? Normally FROM base image is starting point.
- Must know: Yes · Asked: 0 · 📍 Friend notes Part 2, 00:30-01:00

## Pictorial representation — Docker in CI/CD

```text
Traditional:
GitHub → Jenkins build → build.war → Copy to QA server
QA needs Tomcat installed for its OS

Containerized:
GitHub → Jenkins build → build.war → Tomcat image + build.war
        → build_image:1.1 → Push registry → QA pull image
        → docker run -p 8080:8080 → Application up
QA does not need Tomcat installed
```

## 16. Traditional CI/CD deployment flow
- One-line: Jenkins builds `build.war` and deploy stage copies it to QA servers needing OS-specific Tomcat.
- Interview Q: What is traditional CI/CD deployment problem?
- Speak answer: Developer pushes code to GitHub. Jenkins pipeline build stage pulls code, compiles it and generates binary like `build.war`. Deploy stage copies `build.war` onto QA servers. This requires Red Hat Tomcat on Red Hat QA servers, Ubuntu Tomcat on Ubuntu QA servers and similar setup for each OS.
- Used for: Understanding old deployment dependency.
- Example (friend notes): Red Hat QA needs Red Hat Tomcat; Ubuntu QA needs Ubuntu Tomcat.
- Follow-up: Main problem? Server OS and Tomcat setup dependency.
- Must know: Yes · Asked: 0 · 📍 Friend notes Part 2, 00:30-01:00

## 17. Containerized CI/CD flow
- One-line: In build stage itself, package `build.war` into Tomcat image and deploy versioned image anywhere.
- Interview Q: How does Docker change CI/CD pipeline?
- Speak answer: In build stage itself, after `build.war` is generated, pull Tomcat Docker image, run it, copy `build.war` into Tomcat webapps folder and create versioned build image like `build_image:1.0`, `1.1`, `1.2`. Deployment simply means copying/pulling that Docker image onto QA or Production server and running it with `docker run -p 8080:8080`.
- Used for: Consistent deployment across QA and Production.
- Example (friend notes): build_image versions 1.0, 1.1, 1.2, 1.3 and 2.0 series.
- Follow-up: Where does Docker come in pipeline? In build stage itself.
- Must know: Yes · Asked: 0 · 📍 Friend notes Part 2, 00:30-01:00

## 18. Zero host prerequisites with Docker image
- One-line: QA/Prod servers do not need Tomcat installed or specific Linux distribution when deploying image.
- Interview Q: What is benefit of deploying Docker image to QA/Prod?
- Speak answer: QA and Production servers do not need Tomcat installed and do not depend on specific Linux distribution. Inside container, `build.war` thinks it is running on Tomcat. Starting container automatically starts application inside it, so target servers require zero manual Tomcat setup.
- Used for: Reducing server setup and OS dependency.
- Example (friend notes): Student doubt confirmed by instructor — image deployment starts app automatically.
- Follow-up: Does QA server need Tomcat? No.
- Must know: Yes · Asked: 0 · 📍 Friend notes Part 2, 00:30-01:00

## 19. Manual workflow vs Dockerfile automation
- One-line: Manual image customization has many steps; Dockerfile automates image creation.
- Interview Q: Why do we use Dockerfile instead of manual commit workflow?
- Speak answer: Manually customizing image requires many steps: `docker pull ubuntu`, `docker images`, `docker run -it ubuntu`, install vim/git/wget, touch f1/f2, then `docker ps` and `docker commit <container-id> ubuntu_2`. Instead of doing this manually every time, Dockerfile automates image creation in a repeatable way.
- Used for: Repeatable and automated image building.
- Example (friend notes): Manual pull/run/install/commit vs Dockerfile build.
- Follow-up: Which is better for pipeline? Dockerfile automation.
- Must know: Yes · Asked: 0 · 📍 Friend notes Part 2, 00:30-01:00

## 20. Dockerfile instructions uppercase and version tag
- One-line: Dockerfile instructions are written in uppercase; `FROM ubuntu:22.04` pins version, no tag means latest.
- Interview Q: How are Dockerfile instructions written?
- Speak answer: Dockerfile instructions like `FROM`, `RUN`, `COPY`, `CMD`, `ENTRYPOINT`, `ADD` and `EXPOSE` are written in uppercase. Example Dockerfile: `FROM ubuntu`, `RUN apt install -y vim git wget`, `RUN touch f1 f2`. If we write `FROM ubuntu:22.04`, version is pinned; omitting tag pulls latest.
- Used for: Writing correct Dockerfile.
- Example (friend notes): ubuntu_5 Dockerfile with vim, git, wget, f1, f2.
- Follow-up: What if version tag is not given? Latest image is pulled.
- Must know: Yes · Asked: 0 · 📍 Friend notes Part 3, 01:00-01:24

## 21. docker build internal execution ubuntu_5
- One-line: docker build pulls base, runs RUN instructions in temporary container, snapshots target image and cleans up.
- Interview Q: How does `docker build -t ubuntu_5 .` work internally?
- Speak answer: `FROM ubuntu` pulls Ubuntu image and starts temporary container. Docker executes each `RUN` instruction inside temporary container, snapshots container into target image ubuntu_5, then stops and cleans up temporary container, leaving only final ubuntu_5 image.
- Used for: Understanding Dockerfile build process.
- Example (friend notes): ubuntu_5 image created from Ubuntu base.
- Follow-up: Why unique image name? If ubuntu_1 already exists, use new name like ubuntu_5.
- Must know: Yes · Asked: 0 · 📍 Friend notes Part 3, 01:00-01:24

## 22. Push and reuse custom image
- One-line: Push custom image to Docker Hub account and reuse it as base image in later Dockerfile.
- Interview Q: How do we share and reuse custom Docker image?
- Speak answer: Push ubuntu_5 to Docker Hub account, for example `docker push abc/ubuntu_5`. Later, subsequent Dockerfiles can use it directly as base image with `FROM abc/ubuntu_5`. This reuses already prepared environment.
- Used for: Sharing image and reusing base environment.
- Example (friend notes): Docker Hub user `abc`, image `abc/ubuntu_5`.
- Follow-up: How to use pushed image as base? `FROM abc/ubuntu_5`.
- Must know: Yes · Asked: 0 · 📍 Friend notes Part 3, 01:00-01:24

## Pictorial representation — COPY instruction

```text
Host machine file1
        ↓ COPY file1 temp1/
Docker image ubuntu_7
        ↓ docker run
Container: /temp1/file1 present
```

## 23. COPY instruction — host file into image
- One-line: `COPY` copies existing host file into Docker image; normal cp/scp cannot do this during build.
- Interview Q: How do you copy host file into Docker image?
- Speak answer: Normal Linux `cp` or `scp` cannot copy files from Linux host into image/container build. Use `COPY` instruction in Dockerfile. Example: `FROM abc/ubuntu_5`, `RUN mkdir temp1`, `COPY file1 temp1/`. Build and run ubuntu_7; inside container `/temp1/file1` is present along with packages from abc/ubuntu_5.
- Used for: Adding application files/config into image.
- Example (friend notes): ubuntu_7 with temp1/file1.
- Follow-up: Commands? `docker build -t ubuntu_7 .`, `docker run -it ubuntu_7`.
- Must know: Yes · Asked: 0 · 📍 Friend notes Part 3, 01:00-01:24

## 24. COPY doubt — create or copy existing file
- One-line: COPY does not create source file; it copies existing host file into image.
- Interview Q: Does COPY create new file and directory?
- Speak answer: COPY does not create source file. It copies existing file from host machine into container image. In example, `RUN mkdir temp1` was added only because temp1 did not exist inside image yet. If destination folder already exists, we can directly `COPY file1 <existing-dir>/`.
- Used for: Clearing COPY confusion.
- Example (friend notes): Student doubt on COPY creating file/directory.
- Follow-up: Source file must exist where? On host machine/build context.
- Must know: Yes · Asked: 0 · 📍 Friend notes Part 3, 01:00-01:24

## 25. CMD, ADD, EXPOSE and ENTRYPOINT next session note
- One-line: Friend notes say CMD, ADD, EXPOSE, `-p` and ENTRYPOINT will be covered in detail in next session.
- Interview Q: Which Dockerfile topics were postponed in this discussion class?
- Speak answer: In this class, core image, build and COPY workflow was covered. Instructor said CMD, ADD, EXPOSE, `-p` publish and ENTRYPOINT will be covered in detail in next session because they are straightforward once core workflow is clear.
- Used for: Knowing class coverage boundary.
- Example (friend notes): Student asked CMD meaning; instructor postponed detailed explanation.
- Follow-up: Is CMD covered in Discussion Day 3? Yes, CMD vs ENTRYPOINT is covered there.
- Must know: Yes · Asked: 0 · 📍 Friend notes Part 3, 01:00-01:24

## 26. Container needs host environment
- One-line: Container cannot run standalone without host OS/VM; it borrows CPU/memory and grows like balloon.
- Interview Q: Can container run without server or VM?
- Speak answer: No. Container cannot run standalone on laptop without host OS/VM environment. It acts like a broker that borrows CPU and memory from host VM and grows dynamically like a balloon as data is written inside it.
- Used for: Understanding host dependency.
- Example (friend notes): Balloon analogy for container resource usage.
- Follow-up: Where does container get CPU/RAM? From host VM/OS.
- Must know: Yes · Asked: 0 · 📍 Friend notes Part 3, 01:00-01:24

## 27. Base image must provide application runtime
- One-line: `.war` needs Tomcat base image; Python app needs Python runtime base or installed runtime.
- Interview Q: How do you choose FROM base image for application?
- Speak answer: FROM base image must provide runtime application needs. If we put `.war` file inside plain Ubuntu container without Tomcat, `.war` application will not run. We must use `FROM tomcat` and copy `.war` into Tomcat webapps directory. Similarly for Python application, choose Python base image or install Python runtime, then snapshot/build image so app persists across container restarts.
- Used for: Selecting correct base image.
- Example (friend notes): Student doubt Python app and `.war` file base image.
- Follow-up: Can Ubuntu alone run `.war`? No, Tomcat runtime is needed.
- Must know: Yes · Asked: 0 · 📍 Friend notes Part 3, 01:00-01:24

## 28. Complete CI/CD Dockerfile for build.war
- One-line: Store Dockerfile with source code: `FROM tomcat` and `COPY build.war /webapps/`.
- Interview Q: Write Dockerfile for Tomcat application in CI/CD.
- Speak answer: Store Dockerfile alongside application code in GitHub. Dockerfile contains `FROM tomcat` and `COPY build.war /webapps/`. In production pipelines, `.war` filename/version is parameterized through build variable.
- Used for: Packaging Java web application image in pipeline.
- Example (friend notes): `FROM tomcat`, `COPY build.war /webapps/`.
- Follow-up: Where is Dockerfile stored? With application source code in GitHub.
- Must know: Yes · Asked: 0 · 📍 Friend notes Part 3, 01:00-01:24

## 29. Jenkins build stage — build and push image
- One-line: Jenkins pulls code, compiles `build.war`, builds versioned Docker image and pushes to Docker Hub.
- Interview Q: What happens in Jenkins build stage with Docker?
- Speak answer: Jenkins pulls code from GitHub and compiles to generate `build.war`. Then it builds Docker image with version tag, for example `docker build -t build_image:1.1 .`, and pushes it using `docker push <dockerhub-user>/build_image:1.1`. Minor version tag increments per build.
- Used for: Creating deployable application image in CI.
- Example (friend notes): build_image:1.1 built and pushed.
- Follow-up: Why version tag? Each build gets separate image version.
- Must know: Yes · Asked: 0 · 📍 Friend notes Part 3, 01:00-01:24

## 30. Jenkins deploy stage — pull and run image on QA
- One-line: QA deploy stage pulls pushed image and runs it with port mapping.
- Interview Q: What happens in Jenkins deploy stage with Docker?
- Speak answer: On QA server, Jenkins deploy stage pulls newly pushed image from Docker Hub using `docker pull <dockerhub-user>/build_image:1.1` and runs it using `docker run -d -p 8080:8080 <dockerhub-user>/build_image:1.1`. Application starts inside container without Tomcat setup on QA server.
- Used for: Deploying application image to QA.
- Example (friend notes): build_image:1.1 pulled and run on QA.
- Follow-up: Why `-p 8080:8080`? To access application through host port 8080.
- Must know: Yes · Asked: 0 · 📍 Friend notes Part 3, 01:00-01:24

## 31. Jenkins test stage with containerized application
- One-line: Automated tests run against live application endpoint; container or VM does not matter if app is accessible.
- Interview Q: How does test stage work after Docker deployment?
- Speak answer: Jenkins test stage runs automated test suites against live application endpoint. Automated tests do not care whether application runs inside Docker container or directly on VM, as long as application is up and accessible.
- Used for: Validating deployed application.
- Example (friend notes): Test stage after QA deployment of build_image.
- Follow-up: What do tests check? Live application endpoint behaviour.
- Must know: Yes · Asked: 0 · 📍 Friend notes Part 3, 01:00-01:24
