# 🐳 Docker Notes Extra — Detailed Notes 🌈

Topic: Docker · Notes Extra (teacher notes only)
Source: 📝 Teacher Docker class notes only — NOT covered in Day 1–5 recordings. Keep labelled EXTRA, separate from Day 1–5. Examples are as given in teacher notes. No recording times for this unit.

**🌟 Today in one line:** Extra Dockerfile instructions, inside-Docker concepts, safety and troubleshooting scenarios.

- 🔵 **Blue topics** = why / concept
- 🟢 **Green topics** = steps / commands
- 🟠 **Orange topics** = careful points
- 🟣 **Purple topics** = sharing / next step

Read one topic at a time. Picture is inside the topic, only where it helps.
Your short Learning / practice points stay separate — your ✓ Learnt / Practised marks will not be erased.

---

> 📝 **Extra label:** Everything in this unit is **teacher-notes extra**, not Day 1–5 class recording. In interview, you can speak these points, but do not say “sir taught this in Day 1 recording” for these.

## 🟢 Topic 1 — ENTRYPOINT, CMD, RUN differences 🎯

**🏠 Real life first:** Fixed driver for a bus (ENTRYPOINT) vs default destination board that can change (CMD) vs building the bus in factory (RUN).

- **ENTRYPOINT:** defines execution command of container, fixed main command when container starts. Cannot be overridden by normal runtime command; runtime words become **parameters/arguments** to ENTRYPOINT. Only `--entrypoint` option can override it. Use when container should always run same main program, like nginx or java -jar.
  - Exec format `ENTRYPOINT ["ls","-lrt"]` preferred; shell format also given in notes. Multiple ENTRYPOINT in one Dockerfile — only last considered.
  - Notes example: `ENTRYPOINT ["bash"]` so we can login to container and check env variables.
- **CMD vs ENTRYPOINT:** both define container starting command. CMD can be overridden at runtime. ENTRYPOINT cannot normally; both present → ENTRYPOINT highest priority, **CMD value becomes arguments to ENTRYPOINT**. Example `ENTRYPOINT ["ping"]` + `CMD ["localhost"]`; runtime host name replaces CMD argument. Multiple CMD — only last CMD considered.
- **CMD vs RUN:** RUN executes at **image build time**, installs packages/dependencies, creates new layer. CMD not executed during build; runs only when **container starts**. Example `RUN apt install -y python3-flask` at build; `CMD ["python3","/tmp/app.py"]` at container start.

![CMD vs ENTRYPOINT extra](docker-notes-extra-cmd-vs-entrypoint.png)

> 💡 **Remember:** RUN = build time. CMD = default start, changeable. ENTRYPOINT = fixed start.

📍 Teacher notes extra

---

## 🟢 Topic 2 — ADD vs COPY, ENV, ARG 📋

- **ADD vs COPY:** both copy files into image. COPY simply copies files/directories from host to image. ADD also copies, but compressed tar source **automatically uncompresses**, URL source **downloads** file. Best practice use COPY unless ADD extra feature needed. Examples `COPY app.py /tmp/`; `ADD app.tar.gz /tmp/` auto-extracts. Source path evaluated with reference to Dockerfile location.
- **ENV:** sets environment variable inside container. Dockerfile `ENV name=value` (notes `ENV test1=1 test2=2`). Runtime `-e name=value`, multiple `-e` for multiple variables. Many variables best way `--env-file` file with lines like `A=1`, `B=2`. Notes example run with `--env-file env_list`, then `env` command shows Dockerfile + file variables. Used for config values like app status, DB host, without hardcoding in code. Assignment example `ENV appstatus=Running` in webserver image.
  - Secret care: do not write real passwords in ENV/Dockerfile/notes. Placeholder only.
- **ARG:** takes input value at **image build time** with `--build-arg`, like version number. `docker build --build-arg name=value`. ENV available inside running container; ARG mainly build time, can be stored into ENV if needed later. Notes example `ARG variable`, `ENV ARG_ENV=$variable`, build with `--build-arg variable="this is from build"`.

> ⚠️ **Common mistake:** ARG vs ENV confusion. ARG = build-time input. ENV = inside running container.

📍 Teacher notes extra

---

## 🟢 Topic 3 — WORKDIR, USER, HEALTHCHECK 🏠

- **WORKDIR:** sets working directory for following RUN, CMD, ENTRYPOINT, COPY instructions. All after it work relative to that path; avoids writing full path again and again, avoids `cd` in every RUN. Notes example `WORKDIR /home`, `RUN mkdir f1` creates `/home/f1`; `WORKDIR /home/f1`, `RUN touch f2` creates `/home/f1/f2`.
- **USER:** by default container runs as **root**. For security create app user, switch `USER appuser`, app does not run with full root power. `USER root` switches back if needed for install steps. Notes example `RUN useradd -m appuser`, `USER appuser`. Running as root is security risk if container compromised.
- **HEALTHCHECK:** tells Docker how to test whether container application is healthy. Runs command inside container at interval; success = healthy, fails repeatedly = marked unhealthy. Orchestrators can restart or stop sending traffic. Notes example `HEALTHCHECK --interval=30s --timeout=10s --retries=3 CMD curl -f http://localhost/ || exit 1`. Knowing app actually working, not only container running.

📍 Teacher notes extra

---

## 🟣 Topic 4 — Multi-stage build: small final image 🍰

**🏠 Real life first:** Build furniture in big workshop with all tools, deliver only finished chair to home. Tools do not come home.

- Multi-stage uses **multiple FROM stages** in single Dockerfile, naming stage with `AS`.
- First stage builds application with all build tools. Final stage copies only required output using `COPY --from=stage`.
- Final image small and more secure; build tools and source not present. Also use slim/alpine base image.
- Notes example: `FROM maven AS build` … `FROM openjdk:slim`; `COPY --from=build /app/target/app.jar /app.jar`.
- Interview scenario: image is 2 GB, how reduce size? Multi-stage + slim/alpine. Larger image = larger attack surface.

![Multi-stage build extra](docker-notes-extra-multi-stage.png)

📍 Teacher notes extra

---

## 🔵 Topic 5 — Inside Docker: namespaces, cgroups, daemon ⚙️

- **Namespaces:** give isolation to container — separate process, network, mount, hostname view. Each container different namespace, processes inside cannot see host processes. Types in notes: pid, net, mnt, uts, ipc, user; list with `lsns`.
- **Cgroups:** manage and limit hardware resources like CPU, RAM, disk I/O for container; list with `lscgroup` in notes.
  - One line: **namespace = isolation, cgroup = resource limit.**
- **Docker daemon:** background service/process managing images, containers, networks, volumes; listens for Docker API requests. Docker CLI sends commands to daemon through REST API over Unix socket `/var/run/docker.sock`. Daemon stops → docker commands will not work.
- **Docker only on Linux:** containers need Linux kernel, share host kernel. Windows/Mac cannot install Docker directly; **Docker Desktop** automatically creates Linux VM and runs Docker on top.

📍 Teacher notes extra

---

## 🟢 Topic 6 — Useful commands: commit, save/load, inspect, top 🛠️

- **docker commit:** create container, make changes inside (files, install software), `docker commit container-name new-image` creates image with changes. New container from image has files. Dockerfile way better for repeatable builds. Notes example alpine container c8, touch f1 f2 f3, commit image1, run c9 from image1, f1 f2 f3 visible.
- **docker save / load:** copy image to another machine **without registry**. `docker save -o myimage.tar image:tag`, copy tar to other machine using scp (placeholder user/machine in notes), `docker load -i myimage.tar` imports image. Used when registry not allowed or no internet, client secured environment. `docker export` is for container filesystem; save is for image with layers/history.
- **docker inspect:** full details of container/image/network/volume in JSON — IP address, mounts, environment variables, network, state, config. Same way `docker network inspect`, `docker volume inspect`, `docker image inspect`. Troubleshooting and checking config.
- **attach vs exec:** `docker attach` connects terminal to container main process output/input; exiting may stop container. `docker exec -it` runs new shell/command inside running container; exiting shell does not stop main application. Login/debug normally use exec.
- **docker top:** `docker top container-name` lists processes running inside container, like ps output, without logging inside. Check app process running or stuck.

📍 Teacher notes extra

---

## 🟢 Topic 7 — Restart, cleanup, ports, network name 🔁

- **Restart policy `--restart`:** container restarts automatically on failure or reboot. `no` never restart; `on-failure` only when container exits with error; `always` always including after Docker/host restart; `unless-stopped` similar but respects manual stop. Example `docker run --restart=always myapp`. Production containers should come back automatically.
- **Disk cleanup:** `docker system df` shows Docker disk usage. `docker image prune` removes dangling/unused images; `docker container prune` stopped containers; `docker system prune -a` all unused objects. Careful in production, volumes/data can be deleted. Also limit container log size. Notes also `docker rmi $(docker images -q)` deletes all images — very careful command.
- **Publish ports:** small `-p` maps specific host:container, example `-p 8080:80`. Capital `-P` publishes **all EXPOSE ports** to random free host ports. Range mapping `-p 8080-8082:80` allocates 8080, 8081, 8082 for three containers; fourth fails, all ports allocated. Notes nginx example with range, next containers get 8081, 8082.
- **Default bridge vs custom bridge name talk:** default bridge containers talk **only by IP**, name communication not allowed. Custom bridge Docker DNS resolves container name, `ping container-name` works along with IP. That is why custom network preferred for microservices by service name. Notes example ping my_alpine2 works in custom bridge my_bridge, fails in default.
- **Volume location:** named volumes data stored on host under `/var/lib/docker/volumes/volume-name/_data`. `_data` contains actual files. Easier backup/migrate than bind mounts, support many drivers. `docker volume rm volume-name` deletes volume.

📍 Teacher notes extra

---

## 🟠 Topic 8 — Security: scanning, secrets, best practices 🔐

- **Image scanning:** scan regularly using **Trivy** or Docker Hub scanning for known vulnerabilities. Notes examples `trivy myimage`; `docker scan myimage`. Use slim/alpine base, multi-stage, non-root USER, remove unnecessary files and secrets before build, keep base image updated.
- **Secrets management:** never hardcode passwords in Dockerfile or image; anyone with image can see them. Use Docker Secrets in Swarm, or external managers like AWS Secrets Manager or HashiCorp Vault, pass at runtime securely. Env variables used cautiously. For DB password, API keys protection. In notes always placeholder, never real secret.
- **Dockerfile best practices:** slim/alpine specific tag base, not latest. Multi-stage build. Combine RUN commands, clean cache in same layer. Copy dependency file first and install, then copy code, so cache reused. Use COPY not ADD, run non-root, add HEALTHCHECK, use `.dockerignore` to avoid sending unwanted files. Fast build, small and secure image.

> ⚠️ **Common mistake:** Secret inside Dockerfile/image. Once image shared, secret also shared.

📍 Teacher notes extra

---

## 🟠 Topic 9 — Troubleshooting scenarios 🩺

**Container restarting repeatedly / crashed:**

1. `docker ps -a` see exit status.
2. `docker logs container` see error.
3. Check missing dependency, wrong CMD/ENTRYPOINT, port already in use, permission issue.
4. Run `docker run -it image /bin/bash` interactively to debug, fix Dockerfile, rebuild.
Notes example Java container restarts manually but not via command — check CMD format, working directory, file permission, environment variable.

**Container exposed but not accessible:**

1. `docker ps` correct `-p` mapping?
2. App inside listening on `0.0.0.0`, not `127.0.0.1`?
3. Curl inside container and from host.
4. Firewall/security group inbound rule for host port?

**Logs of terminated container without volume:**

- Stopped container not removed → `docker logs container` still gives logs, stored by Docker on host.
- Container deleted → logs lost. Production should use central logging or log driver so logs survive deletion.

**Compose depends_on:** `depends_on` under service starts dependency before application, example web depends_on redis/db, Compose starts db first, then web. Note: depends_on only controls **start order**, not application ready condition; app should retry DB connection.

📍 Teacher notes extra

---

## 🟣 Topic 10 — Docker vs Kubernetes, Docker image vs AMI 🏆

- **Docker vs Kubernetes:** Docker containerization tool to build and run containers on **one host**. Kubernetes orchestration platform schedules, scales, heals, manages containers across **cluster of machines** with high availability. Docker creates container, Kubernetes manages many containers in production. Docker Swarm is Docker's own orchestration, less used; Swarm services are replicas managed by manager nodes (notes).
- **Why Docker image instead of AWS AMI:** AMI contains full OS, heavy, minutes to boot, works only in AWS. Docker image contains only app + dependencies, shares host kernel, small, starts in seconds, runs anywhere Docker installed — laptop, server, any cloud. Deployment faster and portable.

---

## 📌 Extra variations from teacher notes (same points, more options)

These are **variations of old Day 1–4 points**, not new learning points. Keep with extra label.

- **docker run:** `-it` interactive terminal, `--rm` auto-remove container after exit; `docker container ls` same as `docker ps`.
- **docker ps:** `docker ps -a --filter status=exited` only stopped; delete all stopped with filter command in notes — careful before using.
- **docker rm:** `docker rm -f` force delete running container; graceful remove after stop; `docker container prune` removes all stopped.
- **docker rmi:** delete all images command and `docker image prune` for dangling/unused — careful.
- **docker build:** `--no-cache` forces fresh build ignoring cache; `docker builder prune` clears build cache; Ctrl+C during build stops build, intermediate layers may remain incomplete.
- **docker logs:** limit log size with max-size logging config to avoid disk full.
- **docker network inspect:** also shows endpoints, MAC address, IPv4/IPv6; Docker objects are container, image, volume, network.
- **docker volume:** `docker volume rm` deletes volume; bind mount vs named volume — named is Docker-managed, easier backup/migrate.
- **Compose:** `docker compose build` only builds images; `docker compose up service-name` runs one service; compose file can also be JSON but YAML standard.
- **Dockerfile:** `LABEL maintainer="..."` adds metadata (placeholder); versioning by image tag like myapp:1.0, myapp:2.0.
- **Jenkins container assignment (notes):** Jenkins image run with ports 8080 and 50000, admin password from docker logs (never write real password in notes); second Jenkins use 8081:8080 and 50001:50000.
- **Capstone assignment (notes):** Ubuntu webserver + Apache, copy project to /var/www/html, `ENV appstatus=Running`, push image UbuntuServer to Docker Hub; MySQL container with volume for /mylogfiles so data survives container removal.

📍 Teacher notes extra
