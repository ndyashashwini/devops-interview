# Docker Notes Extra — Learning List

Topic: Docker · Class day: Notes extra
Source: 📝 Notes only · not in recording. These points are from teacher Docker class notes (Docker-2.txt, Docker answers, docker config definitions, dockersqa, Docker scenario questions, Docker assignment) and were NOT covered in Day 1–5 recordings, so keep them separate from Day 1–5 in the app. Examples below are as given in teacher notes.

## 1. ENTRYPOINT instruction
- One-line: ENTRYPOINT fixes the main command that runs when container starts; runtime words become its arguments.
- Interview Q: What is ENTRYPOINT in Dockerfile?
- Speak answer: ENTRYPOINT defines the execution command of the container. It cannot be overridden by normal runtime command; whatever we give at runtime becomes parameters to ENTRYPOINT. Only --entrypoint option can override it.
- Used for: Container should always run same main program, like nginx or java -jar.
- Variations: Exec format ENTRYPOINT ["ls","-lrt"] is preferred; shell format ENTRYPOINT "ls -lrt". Multiple ENTRYPOINT in one Dockerfile — only last one is considered.
- Example (notes): ENTRYPOINT ["bash"] used so we can login to container and check env variables.
- Follow-up: Can we override ENTRYPOINT? Yes, with --entrypoint at runtime.
- Must know: Yes · Asked: 0 · 📍 Teacher notes

## 2. CMD vs ENTRYPOINT
- One-line: CMD can be overridden at runtime; ENTRYPOINT is fixed, CMD becomes its argument.
- Interview Q: Difference between CMD and ENTRYPOINT?
- Speak answer: Both define container starting command. CMD command can be overridden when we run container. ENTRYPOINT cannot be overridden normally; if both are present, ENTRYPOINT gets highest priority and CMD value becomes arguments to ENTRYPOINT.
- Used for: Choosing default command vs fixed command.
- Example (notes): ENTRYPOINT ["ping"] + CMD ["localhost"] — runtime host name replaces CMD argument.
- Follow-up: Multiple CMD in Dockerfile? Only last CMD is considered.
- Must know: Yes · Asked: 1 · 📍 Teacher notes · 🎙️ Q/A class doc

## 3. CMD vs RUN
- One-line: RUN executes at image build time and creates a layer; CMD executes at container start time.
- Interview Q: Difference between CMD and RUN?
- Speak answer: RUN is used while building image, to install packages and dependencies, and it creates a new layer. CMD is not executed during build; it runs only when container starts from the image.
- Used for: Installing software vs starting application.
- Example (notes): RUN apt install -y python3-flask at build; CMD ["python3","/tmp/app.py"] at container start.
- Must know: Yes · Asked: 0 · 📍 Teacher notes

## 4. ADD vs COPY
- One-line: Both copy files into image; ADD extra supports tar auto-extract and URL download.
- Interview Q: Difference between ADD and COPY?
- Speak answer: COPY simply copies files/directories from host to image. ADD also copies, but if source is compressed tar file it automatically uncompresses, and if source is a URL it downloads the file. Best practice is use COPY unless ADD extra feature is needed.
- Used for: Copying application code/files into image.
- Example (notes): COPY app.py /tmp/ ; ADD app.tar.gz /tmp/ auto-extracts.
- Follow-up: Source path is evaluated with reference to Dockerfile location.
- Must know: Yes · Asked: 1 · 📍 Teacher notes · 🎙️ Q/A class doc

## 5. ENV instruction and runtime -e / --env-file
- One-line: ENV sets environment variable inside container; -e sets at runtime, --env-file loads many from file.
- Interview Q: How do you set environment variables in Docker?
- Speak answer: In Dockerfile use ENV name=value. At container run time use -e name=value, multiple -e for multiple variables. Best way for many variables is --env-file file, where file contains lines like A=1, B=2.
- Used for: Giving config values like app status, DB host, without hardcoding in code.
- Example (notes): ENV test1=1 test2=2; docker run -it --rm --env-file env_list --name container image; then env command shows both Dockerfile and file variables.
- Follow-up: Assignment example — ENV appstatus=Running in webserver image.
- Must know: Yes · Asked: 0 · 📍 Teacher notes

## 6. ARG and --build-arg
- One-line: ARG takes input value at image build time using --build-arg.
- Interview Q: What is ARG in Dockerfile? ARG vs ENV?
- Speak answer: ARG is used to pass parameters to Dockerfile as user input at build time, like version number. We pass value with docker build --build-arg name=value. ENV is available inside running container; ARG is mainly for build time, can be stored into ENV if needed later.
- Used for: Passing build-time values like app version.
- Example (notes): ARG variable; ENV ARG_ENV=$variable; docker build -t image6 . --build-arg variable="this is from build".
- Must know: Yes · Asked: 0 · 📍 Teacher notes

## 7. WORKDIR instruction
- One-line: WORKDIR sets working directory for following RUN, CMD, COPY instructions.
- Interview Q: What is WORKDIR in Dockerfile?
- Speak answer: WORKDIR sets the current directory inside image. All instructions after it, like RUN, CMD, ENTRYPOINT, COPY, work relative to that path. It avoids writing full path again and again and avoids cd in every RUN.
- Used for: Setting application folder inside image.
- Example (notes): WORKDIR /home; RUN mkdir f1 creates /home/f1; WORKDIR /home/f1; RUN touch f2 creates /home/f1/f2.
- Must know: Yes · Asked: 0 · 📍 Teacher notes

## 8. USER instruction — default root user
- One-line: By default container runs as root; USER instruction changes to non-root user for security.
- Interview Q: By default which user runs container commands? How to give root / non-root permission?
- Speak answer: By default container starts as root user. For security we should create app user and switch with USER appuser, so application does not run with full root power. USER root switches back to root if needed for install steps.
- Used for: Secure image, least privilege.
- Example (notes): RUN useradd -m appuser; USER appuser.
- Follow-up: Running as root is a security risk if container is compromised.
- Must know: Yes · Asked: 0 · 📍 Teacher notes

## 9. HEALTHCHECK instruction
- One-line: HEALTHCHECK tells Docker how to test whether container application is healthy.
- Interview Q: Purpose of HEALTHCHECK in Dockerfile?
- Speak answer: HEALTHCHECK runs a command inside container at interval. If command succeeds container is healthy, if it fails repeatedly container is marked unhealthy. Orchestrators can then restart or stop sending traffic.
- Used for: Knowing app is actually working, not only container running.
- Example (notes): HEALTHCHECK --interval=30s --timeout=10s --retries=3 CMD curl -f http://localhost/ || exit 1.
- Must know: No · Asked: 1 · 📍 Teacher notes · 🎙️ Q/A class doc

## 10. Multi-stage build — reduce image size
- One-line: Multi-stage build uses multiple FROM stages; only final stage image is kept, build tools left behind.
- Interview Q: What is multi-stage Dockerfile? Image is 2GB, how will you reduce size?
- Speak answer: In multi-stage build we define multiple FROM in single Dockerfile, naming stage with AS. First stage builds application with all build tools, final stage copies only required output using COPY --from=stage. Final image is small and more secure because build tools and source are not present. Also use slim/alpine base image.
- Used for: Small, secure production image, especially Java/Go apps.
- Example (notes): FROM maven AS build … FROM openjdk:slim; COPY --from=build /app/target/app.jar /app.jar.
- Follow-up: Larger image = larger attack surface.
- Must know: Yes · Asked: 2 · 📍 Teacher notes · 🎙️ Q/A class doc

## 11. Namespaces and cgroups
- One-line: Namespaces give isolation to container; cgroups limit CPU, RAM, disk resources.
- Interview Q: How does Docker isolate containers? Namespace vs cgroup?
- Speak answer: Docker uses Linux namespaces to give each container its own isolated workspace — separate process, network, mount, hostname view. Cgroups manage and limit hardware resources like CPU, RAM, disk I/O for container. Namespace is isolation, cgroup is resource limit.
- Used for: Container isolation and resource control.
- Variations: pid, net, mnt, uts, ipc, user namespaces; list with lsns, cgroups with lscgroup.
- Example (notes): Each container runs in different namespace, processes inside cannot see host processes.
- Must know: Yes · Asked: 0 · 📍 Teacher notes

## 12. Docker daemon and Docker socket
- One-line: Docker daemon is background service managing images/containers; CLI talks to it through socket /var/run/docker.sock.
- Interview Q: What is Docker daemon? What is Docker socket?
- Speak answer: Docker daemon is background process that manages Docker images, containers, networks and volumes, and listens for Docker API requests. Docker CLI sends commands to daemon through REST API over Unix socket /var/run/docker.sock.
- Used for: Understanding Docker architecture working.
- Follow-up: If daemon stops, docker commands will not work.
- Must know: Yes · Asked: 0 · 📍 Teacher notes

## 13. Docker only on Linux — Windows/Mac needs VM
- One-line: Docker containers need Linux kernel; on Windows/Mac Docker Desktop runs a Linux VM inside.
- Interview Q: Can Docker run directly on Windows?
- Speak answer: Docker can only run on Linux machines because containers share Linux kernel. On Windows or Mac we cannot install Docker directly; Docker Desktop automatically creates a Linux VM and runs Docker on top of that.
- Used for: Explaining why Docker Desktop is needed on laptop.
- Must know: No · Asked: 0 · 📍 Teacher notes

## 14. docker commit — save container content to image
- One-line: docker commit creates new image from a container's current changes.
- Interview Q: How to save content of container to an image?
- Speak answer: Create container, make changes inside like creating files or installing software, then docker commit container-name new-image creates image with those changes. New container from that image will have the files. But Dockerfile way is better for repeatable builds.
- Used for: Quick snapshot of container; assignment practice.
- Example (notes): docker run -it --name c8 alpine; touch f1 f2 f3; docker commit c8 image1; docker run -it --name c9 image1 — f1 f2 f3 visible.
- Must know: Yes · Asked: 0 · 📍 Teacher notes

## 15. docker save / load — copy image to another machine without registry
- One-line: docker save exports image to tar file; copy tar to other machine and docker load imports it.
- Interview Q: How to copy Docker image from one machine to another without registry?
- Speak answer: Use docker save -o myimage.tar image:tag to save image as tar file, copy file to other machine using scp, then docker load -i myimage.tar to import image there. This is used when registry is not allowed or no internet.
- Used for: Offline image transfer, client secured environment.
- Example (notes): docker save -o myimage.tar myrepo:tag; scp myimage.tar user@machine2:/path/.
- Follow-up: docker export is for container filesystem, save is for image with layers/history.
- Must know: Yes · Asked: 0 · 📍 Teacher notes

## 16. docker inspect
- One-line: docker inspect shows full details of container/image/network/volume in JSON.
- Interview Q: How do you see complete details of a container?
- Speak answer: docker inspect container-name gives IP address, mounts, environment variables, network, state and config in JSON format. Same way docker network inspect, docker volume inspect, docker image inspect.
- Used for: Troubleshooting and checking config.
- Example (notes): docker inspect <container_id>; docker network inspect <network>.
- Must know: Yes · Asked: 1 · 📍 Teacher notes · 🎙️ Dec 21 Q/A 03:22

## 17. docker attach vs docker exec
- One-line: attach connects to container main process; exec runs new command inside running container.
- Interview Q: Difference between docker attach and docker exec?
- Speak answer: docker attach connects our terminal to container's main process output/input; exiting may stop container. docker exec -it runs a new shell/command inside running container, exiting that shell does not stop main application. For login/debug we normally use exec.
- Used for: Debugging running container safely.
- Must know: No · Asked: 0 · 📍 Teacher notes

## 18. docker top — processes inside container
- One-line: docker top shows running processes inside a container from host.
- Interview Q: How to find background processes in Docker container?
- Speak answer: docker top container-name lists processes running inside container, like ps output, without logging inside. Helps check application process is running or stuck.
- Used for: Troubleshooting container process.
- Must know: No · Asked: 0 · 📍 Teacher notes

## 19. Restart policy — --restart
- One-line: --restart tells Docker to restart container automatically on failure or reboot.
- Interview Q: Can a container restart by itself?
- Speak answer: Yes, using restart policy in docker run. no means never restart, on-failure restarts only when container exits with error, always restarts always including after Docker/host restart, unless-stopped is similar but respects manual stop.
- Used for: Production containers should come back automatically.
- Example (notes): docker run --restart=always myapp.
- Must know: Yes · Asked: 0 · 📍 Teacher notes

## 20. Image prune / system prune / system df — disk cleanup
- One-line: docker system df shows Docker disk usage; prune removes unused images/containers/volumes.
- Interview Q: Docker host disk full, how will you free space?
- Speak answer: First check docker system df. Remove dangling/unused images with docker image prune, stopped containers with docker container prune, and all unused objects with docker system prune -a. Careful in production because volumes/data can be deleted. Also limit container log size.
- Used for: Disk full scenario.
- Example (notes): docker image prune; docker system prune -a; docker rmi $(docker images -q) deletes all images.
- Must know: Yes · Asked: 1 · 📍 Teacher notes · 🎙️ Dec 21 Q/A 01:24

## 21. Publish all ports -P and port range mapping
- One-line: -P publishes all EXPOSE ports to random host ports; -p range maps many host ports.
- Interview Q: Difference between -p and -P? How to map range of ports?
- Speak answer: Small -p maps specific host port to container port, like -p 8080:80. Capital -P publishes all exposed ports of container to random free host ports. Range mapping like -p 8080-8082:80 allocates 8080, 8081, 8082 for three containers; fourth container fails all ports allocated.
- Used for: Running multiple same containers on one host.
- Example (notes): docker run -it -d --rm -p 8080-8082:80 --name my-nginx nginx; next containers get 8081, 8082.
- Must know: No · Asked: 0 · 📍 Teacher notes

## 22. Default bridge vs custom bridge — container name communication
- One-line: In default bridge containers talk only by IP; in custom bridge they talk by container name also.
- Interview Q: Can containers communicate using name in default bridge network?
- Speak answer: In default bridge network, container name communication is not allowed, only IP address ping works. In custom bridge network, Docker DNS resolves container name, so ping container-name works along with IP. That is why custom network is preferred.
- Used for: Microservices communication by service name.
- Example (notes): ping my_alpine2 works in custom bridge my_bridge, fails in default bridge.
- Must know: Yes · Asked: 0 · 📍 Teacher notes

## 23. Volume default location /var/lib/docker/volumes
- One-line: Named volumes data is stored on host under /var/lib/docker/volumes/volume-name/_data.
- Interview Q: Where are Docker volumes stored?
- Speak answer: Docker managed volumes are stored in /var/lib/docker/volumes on host. Inside volume folder, _data contains actual files. Volumes are easier to backup/migrate than bind mounts and support many drivers.
- Used for: Backup and checking volume data.
- Example (notes): sudo ls /var/lib/docker/volumes/my_volume/_data shows f1 f2 f3 created inside container.
- Follow-up: docker volume rm volume-name deletes volume.
- Must know: No · Asked: 0 · 📍 Teacher notes

## 24. Image security and scanning — Trivy
- One-line: Scan image for vulnerabilities with Trivy/Docker scan; use small base, non-root user, no secrets in image.
- Interview Q: What security measures you took to secure Docker image? Which scanning mechanism?
- Speak answer: We scan images regularly using Trivy or Docker Hub scanning for known vulnerabilities. We use slim/alpine base image, multi-stage build, run as non-root USER, remove unnecessary files and secrets before build, and keep base image updated.
- Used for: Secure production image.
- Example (notes): trivy myimage; docker scan myimage.
- Must know: Yes · Asked: 0 · 📍 Teacher notes

## 25. Secrets management in Docker
- One-line: Never hardcode passwords in Dockerfile; use Docker Secrets, env-file carefully, or AWS Secrets Manager/Vault.
- Interview Q: How do you securely manage secrets in Docker?
- Speak answer: We should not hardcode credentials in Dockerfile or image because anyone with image can see them. Use Docker Secrets in Swarm, or external secret managers like AWS Secrets Manager or HashiCorp Vault, and pass at runtime securely. Env variables should be used cautiously.
- Used for: DB password, API keys protection.
- Must know: Yes · Asked: 0 · 📍 Teacher notes

## 26. Best practices for writing Dockerfile
- One-line: Small base image, multi-stage, combine RUN, copy requirements first for cache, non-root, .dockerignore.
- Interview Q: Best practices for writing Dockerfile?
- Speak answer: Use slim/alpine specific tag base image, not latest. Use multi-stage build. Combine RUN commands and clean cache in same layer. Copy dependency file first and install, then copy code, so cache is reused. Use COPY not ADD, run as non-root, add HEALTHCHECK, and use .dockerignore to avoid sending unwanted files.
- Used for: Fast build, small and secure image.
- Must know: Yes · Asked: 0 · 📍 Teacher notes

## 27. Scenario: container restarting repeatedly / crashed
- One-line: Check docker logs, docker ps -a status, run image interactively with bash to debug.
- Interview Q: Your container keeps restarting / crashed, how do you troubleshoot?
- Speak answer: First docker ps -a to see exit status, docker logs container to see error. Check missing dependency, wrong CMD/ENTRYPOINT, port already in use, permission issue. Run docker run -it image /bin/bash interactively to debug, fix Dockerfile and rebuild.
- Used for: Docker troubleshooting scenario.
- Example (notes): Java container restarts manually but not via command — check CMD format, working directory, file permission, environment variable.
- Must know: Yes · Asked: 1 · 📍 Teacher notes · 🎙️ Q/A class doc

## 28. Scenario: container exposed but not accessible
- One-line: Check port mapping in docker ps, app listening on 0.0.0.0 not 127.0.0.1, host firewall/security group.
- Interview Q: Container running and port exposed but not accessible from host/browser, how debug?
- Speak answer: Check docker ps for correct -p mapping, check application inside container is listening on 0.0.0.0 instead of 127.0.0.1, curl inside container and from host, verify firewall/security group inbound rule for host port.
- Used for: Port/access troubleshooting.
- Must know: Yes · Asked: 1 · 📍 Teacher notes · 🎙️ Q/A class doc

## 29. Scenario: logs of terminated container without volume
- One-line: If container still exists stopped, docker logs works; if container deleted, logs are lost without log driver/volume.
- Interview Q: Container stopped overnight and terminated, how collect logs without volume?
- Speak answer: If stopped container is not removed, docker logs container still gives logs because logs are stored by Docker on host. If container is deleted, logs are lost. In production we should use central logging or log driver so logs survive container deletion.
- Used for: Logging best practice.
- Must know: No · Asked: 0 · 📍 Teacher notes

## 30. Compose depends_on — start order
- One-line: depends_on in compose starts dependency container before application container.
- Interview Q: How ensure container 1 runs before container 2 in Docker Compose?
- Speak answer: Use depends_on under service in compose file. Example web service depends_on redis/db, so Docker Compose starts db first, then web. Note depends_on only controls start order, not application ready condition, so app should retry DB connection.
- Used for: App + database compose startup.
- Example (notes): services: web: depends_on: - redis.
- Must know: No · Asked: 0 · 📍 Teacher notes

## 31. Docker vs Kubernetes difference
- One-line: Docker runs containers on single machine; Kubernetes orchestrates containers across many machines.
- Interview Q: Difference between Docker and Kubernetes?
- Speak answer: Docker is containerization tool to build and run containers on one host. Kubernetes is orchestration platform that schedules, scales, heals and manages containers across cluster of machines with high availability. Docker creates container, Kubernetes manages many containers in production.
- Used for: Explaining Docker role in DevOps pipeline.
- Follow-up: Docker Swarm is Docker's own orchestration, less used than Kubernetes; Swarm services are replicas managed by manager nodes.
- Must know: Yes · Asked: 0 · 📍 Teacher notes

## 32. Why Docker image instead of AWS AMI?
- One-line: Docker image is lightweight, portable across any machine/cloud, starts in seconds; AMI is heavy VM image tied to AWS.
- Interview Q: Why can't we use AWS AMI instead of Docker image?
- Speak answer: AMI contains full OS, is heavy, takes minutes to boot and works only in AWS. Docker image contains only app and dependencies, shares host kernel, is small, starts in seconds and runs anywhere Docker is installed — laptop, server, any cloud. So deployment is faster and portable.
- Used for: Docker advantage explanation.
- Must know: No · Asked: 0 · 📍 Teacher notes

## Edit old item — variations from teacher notes (do not add as new points)
- docker run (Day 1): add -it interactive terminal, --rm auto-remove container after exit; docker container ls is same as docker ps.
- docker ps (Day 1): docker ps -a --filter status=exited lists only stopped containers; docker rm $(docker ps -aq --filter status=exited) deletes all stopped.
- docker rm (Day 2): docker rm -f force delete running container; graceful docker rm $(docker stop container-id); docker container prune removes all stopped.
- docker rmi (Day 2): docker rmi $(docker images -q) deletes all images; docker image prune deletes dangling/unused images.
- docker build (Day 1): docker build --no-cache -t my-app . forces fresh build ignoring cache; docker builder prune clears build cache; Ctrl+C during build stops build, intermediate layers may remain incomplete.
- docker logs (Day 1): limit log size with max-size logging config to avoid disk full.
- docker network inspect (Day 3/4): also shows endpoints, MAC address, IPv4/IPv6 of containers in network; docker objects are container, image, volume, network.
- docker volume (Day 3): docker volume rm deletes volume; bind mount vs named volume — named volume is Docker-managed, easier backup/migrate.
- Compose (Day 4): docker compose build only builds images; docker compose up service-name runs one service; compose file can also be JSON but YAML is standard.
- Dockerfile (Day 1): LABEL maintainer="..." adds metadata; versioning is done by image tag like myapp:1.0, myapp:2.0.
- Jenkins container assignment (notes): docker run -it -d -p 8080:8080 -p 50000:50000 jenkins/jenkins:lts; admin password from docker logs; second Jenkins use 8081:8080 and 50001:50000.
- Assignment CAPSTONE (notes): Ubuntu webserver + Apache, copy /home/ubuntu/myproject to /var/www/html, ENV appstatus=Running, push image UbuntuServer to Docker Hub; MySQL container with volume for /mylogfiles so data survives container removal.
