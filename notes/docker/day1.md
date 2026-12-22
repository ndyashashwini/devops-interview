# Docker Day 1 — Learning List

Topic: Docker · Class day: Day 1
Source: Day 1 class recording, cross-checked with teacher Docker class notes. Examples below are as sir showed in class. When you upload your handwritten notes, Buddy will cross-check examples and add notes page numbers.

## 1. Bare metal deployment — old way
- One-line: Earlier, one application + dependencies were deployed directly on one physical system with its OS.
- Interview Q: How was application deployment done before Docker/Kubernetes?
- Speak answer: We bought a system, it had an operating system, and on top of that we deployed the application and its dependencies, so end users could access it. This was the way around 2005–2010.
- Used for: Understanding why Docker came.
- Must know: No · Asked: 0 · 📍 Recording 06:34

## 2. Resource wastage problem
- One-line: In production, multiple applications were not deployed on one machine, so extra resources were wasted.
- Interview Q: What was the challenge in bare metal deployment?
- Speak answer: If a machine has 16 GB RAM and the application uses only 8 GB, the extra 8 GB is wasted. In production we do not take the risk of deploying multiple applications on the same machine, because if something goes wrong and the application is down, it is business loss.
- Used for: Reason for virtualization.
- Example (class): 16 GB machine, application using 8 GB; Amazon app down = business loss. On our laptop we install hundreds of apps because downtime affects only us.
- Follow-up: Why can we install many apps on a laptop but not in production?
- Must know: Yes · Asked: 0 · 📍 Recording 07:10

## 3. Virtualization and hypervisor
- One-line: Hypervisor is software on the OS that creates multiple virtual machines, each with its own guest OS.
- Interview Q: What is virtualization? What is a hypervisor?
- Speak answer: In virtualization, on top of the operating system we install a hypervisor. Hypervisor creates multiple virtual machines, each VM has its own guest operating system, and on top of that we deploy application and dependencies. It gives complete isolation to each VM.
- Used for: Deploying multiple applications on one machine with isolation.
- Example (class): 16 GB machine divided as 8 GB, 4 GB, 4 GB VMs. If one VM has a problem, restart only that VM, other applications are not impacted.
- Follow-up: Why was isolation needed?
- Must know: Yes · Asked: 0 · 📍 Recording 09:59

## 4. VM challenges — static resources and slow start/stop
- One-line: VM resources are assigned statically at creation; changing them needs downtime, and full OS makes start/stop slow.
- Interview Q: What are the challenges of virtualization?
- Speak answer: Resource assignment for a VM is static — while creating the VM itself we assign resources and cannot modify while it is running. To modify, we must stop the VM, which means application downtime. Also each VM carries a full operating system, so start and stop takes time.
- Used for: Reason for containerization.
- Example (class): Out of 8 GB, 6 GB used and 2 GB free, but that 2 GB cannot be used by others without stopping the VM.
- Must know: Yes · Asked: 0 · 📍 Recording 11:57

## 5. Containerization and Docker
- One-line: Docker is a containerization tool/engine; instead of hypervisor, Docker creates multiple containers on one OS.
- Interview Q: What is Docker? What is containerization?
- Speak answer: To solve VM problems, containerization came, and Docker and Kubernetes are part of it. On the operating system, instead of a hypervisor, we install Docker, also called container runtime engine. Using Docker we create multiple containers; each container has a mini OS, the application and its dependencies.
- Used for: Packaging application with dependencies and running it as a container.
- Follow-up: Docker vs VM difference?
- Must know: Yes · Asked: 0 · 📍 Recording 13:34

## 6. Mini OS
- One-line: Mini OS = only the minimum operating system utilities required for the application, so image size is small.
- Interview Q: What is mini OS in a container? Why is container image size less?
- Speak answer: Full OS has thousands of utilities like calendar, calculator, control panel, file explorer, which an application like Chrome does not really need. In container we carry only the basic minimum required, maybe 50 utilities, plus application dependencies. So VM image is 10–30 GB, but container image is only in MBs, like 200–500 MB.
- Used for: Small size, fast start/stop.
- Example (class): Windows utilities example; mini OS images are already available on Docker Hub.
- Must know: Yes · Asked: 0 · 📍 Recording 14:17

## 7. Dynamic resources for containers
- One-line: Containers run as processes and get resources dynamically, on demand, unlike static VM assignment.
- Interview Q: How are resources assigned to containers?
- Speak answer: Docker creates containers as processes, and resources given to each process are dynamic. If a container needs 100 MB now, only 100 MB is given; when load increases and it needs 150 MB, 200 MB or 0.5 GB, that much is given, as long as host machine has it.
- Used for: Better resource utilization, no wastage.
- Follow-up: Static vs dynamic resource assignment?
- Must know: Yes · Asked: 0 · 📍 Recording 16:32

## 8. Host machine down risk
- One-line: If the host machine goes down, all VMs/containers on it also go down.
- Interview Q: What happens if the host machine goes down?
- Speak answer: If the host machine itself goes down, all applications running as containers or virtual machines on it will be down. With Docker alone there is only one machine, so this downtime risk is always there. Kubernetes solves this with multiple machines — if one goes down, others are there.
- Used for: Why Kubernetes is needed after Docker.
- Must know: Yes · Asked: 0 · 📍 Recording 18:16

## 9. Docker architecture — host, client, registry
- One-line: Docker host = machine where Docker is installed. Docker client = utility to interact with host. Registry = network storage for images.
- Interview Q: Explain Docker architecture.
- Speak answer: Docker host is a system where Docker is installed on top of the operating system. Docker client is the client utility to interact with the Docker host; usually both are on the same machine. Registry is network storage that understands how to store images.
- Used for: Basic Docker flow understanding.
- Must know: Yes · Asked: 0 · 📍 Recording 19:32

## 10. Questions to ask before containerizing an application
- One-line: Ask application owner: mini OS, dependencies, code location, port, starting point.
- Interview Q: What information do you collect before containerizing an application?
- Speak answer: As a DevOps engineer, first ask the application owner five things: which mini OS to use, what are the dependencies, where is the code to copy inside the image, on which port the application runs, and what is the starting point of the application.
- Used for: Writing a correct Dockerfile.
- Example (class): Python application on GitHub; mini OS decided as Ubuntu, dependencies Python + third-party packages.
- Must know: Yes · Asked: 0 · 📍 Recording 20:57

## 11. Dockerfile
- One-line: Dockerfile is a set of instructions that puts all application requirements in instruction form to build an image.
- Interview Q: What is a Dockerfile?
- Speak answer: Whatever requirements we collected — mini OS, dependencies, code, port, starting point — we write them as instructions in a Dockerfile. Dockerfile has special instructions like FROM, RUN, COPY, EXPOSE and CMD. Using this Dockerfile we build the image.
- Used for: Creating a custom image for our application.
- Example (class): File name must be exactly `Dockerfile` with capital D.
- Follow-up: What are the instructions in a Dockerfile?
- Must know: Yes · Asked: 0 · 📍 Recording 24:13 / 38:02

## 12. FROM instruction
- One-line: FROM specifies the mini OS / base image.
- Interview Q: What is FROM in Dockerfile?
- Speak answer: FROM is used to specify the mini OS, for example `FROM ubuntu:22.04`. All these mini OS images are already available on Docker Hub. 22.04 is the Ubuntu version, like Windows 8, 10, 11 versions.
- Used for: Base image on top of which everything is installed.
- Example (class): `FROM ubuntu:22.04`
- Follow-up: What is 22.04 in ubuntu:22.04? Version/release of Ubuntu.
- Must know: Yes · Asked: 1 · 📍 Recording 24:43 / 38:26 · 📷 Old Q/A pics IMG_8882

## 13. RUN instruction
- One-line: RUN installs dependencies on top of the mini OS.
- Interview Q: What is RUN in Dockerfile?
- Speak answer: RUN is used to install all dependencies. For Ubuntu we first do apt update, then install Python and Flask. If there are multiple commands, we join them with `&&`. We add `-y` so confirmation is given in advance itself.
- Used for: Installing application dependencies while building image.
- Example (class): `RUN apt update && apt install python3 -y && apt install python3-flask -y`
- Must know: Yes · Asked: 0 · 📍 Recording 25:16 / 38:57

## 14. COPY instruction
- One-line: COPY copies source code from host machine into the image.
- Interview Q: What is COPY in Dockerfile?
- Speak answer: COPY copies our code inside the mini OS, with source and destination. In class we copied app.py into /tmp. It is not compulsory to copy into /tmp; we can create any folder, like /myapp, and copy there. Even a whole project folder can be copied.
- Used for: Putting application code inside image.
- Example (class): `COPY app.py /tmp/`
- Follow-up: Why /tmp only? Any folder is fine.
- Must know: Yes · Asked: 0 · 📍 Recording 25:50 / 40:03

## 15. EXPOSE instruction
- One-line: EXPOSE specifies the port where the application is running.
- Interview Q: What is EXPOSE in Dockerfile?
- Speak answer: EXPOSE is used to specify the port where our application is running, so that we know on which port to access it. In class, the Flask application runs on port 8000.
- Used for: Declaring application port.
- Example (class): `EXPOSE 8000`
- Must know: Yes · Asked: 0 · 📍 Recording 26:07 / 40:33

## 16. CMD instruction — starting point
- One-line: CMD specifies the starting point command that starts the application.
- Interview Q: What is CMD in Dockerfile?
- Speak answer: CMD is used to specify the starting point of the application. Every application has one starting file; if we start it, the whole application gets initialized. In class, CMD runs python3 with /tmp/app.py, given in square brackets.
- Used for: Starting application when container runs.
- Example (class): `CMD ["python3", "/tmp/app.py"]`
- Follow-up: What if project has many files? Still one starting file must be identified.
- Must know: Yes · Asked: 0 · 📍 Recording 26:27 / 40:38

## 17. docker build — build the image
- One-line: docker build reads the Dockerfile and builds the image; -t gives image name and tag/version.
- Interview Q: How do you build a Docker image?
- Speak answer: From Docker client we run docker build with the Dockerfile location. It pulls the mini OS, installs dependencies, copies source code, exposes port and sets starting point, and creates the image. With `-t` we give image name and version; if version is not given, by default it is `latest`. The dot `.` means Dockerfile is in current directory.
- Used for: Creating image from Dockerfile.
- Example (class): `docker build -t first:1.0 .` — Ubuntu pulled, Python + Flask installed, code copied, image ready.
- Follow-up: What is default tag? latest.
- Must know: Yes · Asked: 1 · 📍 Recording 26:38 / 44:39 · 📷 Old Q/A pics IMG_8882

## 18. Image vs container + docker run
- One-line: Image is built from Dockerfile; container is the running instance of an image, started by docker run.
- Interview Q: Difference between Docker image and container?
- Speak answer: By reading the Dockerfile, Docker builds an image. Once image is ready, docker run starts a container from it. Container is just a running instance of the image — internally the starting point given in CMD is executed, so our application also runs inside the container.
- Used for: Running application as container.
- Example (class): Image `first:1.0`, container created from it, application returned "hello from container".
- Must know: Yes · Asked: 2 · 📍 Recording 27:18 · 🎙️ Q/A class doc · 📷 Old Q/A pics IMG_8882

## 19. Registry — why images cannot be shared directly
- One-line: Image has multiple internal layers, so it is shared through a registry that understands layer structure.
- Interview Q: How do you share a Docker image with another developer?
- Speak answer: An image internally has multiple layers, separate linked files, so it is not a single file and cannot be shared directly. We push it to a registry using docker push; whoever wants it pulls it using docker pull, then runs docker run to create a container. Registry is network storage that understands the layered structure of the image.
- Used for: Sharing images between developers/machines.
- Example (class): Developer 1 builds image; developer 2 should not repeat Dockerfile + build, he just pulls and runs.
- Follow-up: docker push vs docker pull?
- Must know: Yes · Asked: 0 · 📍 Recording 29:17

## 20. Docker Hub vs private registry
- One-line: Docker Hub is the public registry for open-source; proprietary applications should use a private registry in the organization network.
- Interview Q: What is Docker Hub? Public vs private registry?
- Speak answer: Docker Hub is a public registry from the Docker community; anybody can create an account, push images, and anybody can pull and use them. Use it only if the application is open source, because if a hacker gets the image, he can find the source code inside. For proprietary applications, use a private registry hosted in the organization network, so only organization people can access.
- Used for: Storing/sharing images safely.
- Must know: Yes · Asked: 0 · 📍 Recording 31:22

## 21. Install Docker on Ubuntu
- One-line: apt update first, then apt install docker.io.
- Interview Q: How do you install Docker on Ubuntu?
- Speak answer: First do apt update, then apt install docker.io and confirm yes. Installation of Docker is very simple. In class, a fresh Ubuntu EC2 instance was created for Docker practice.
- Used for: Making a machine a Docker host.
- Example (class): `apt update` then `apt install docker.io`
- Must know: Yes · Asked: 0 · 📍 Recording 35:24

## 22. Class application — Python Flask app.py
- One-line: Simple Python Flask web service on port 8000 returning "hello from container world", containerized in class.
- Interview Q: Explain one application you containerized.
- Speak answer: We took a simple Python application app.py using Flask module to create a web service. It runs on port 8000 and returns hello from container world. From the code itself we took requirements — Ubuntu mini OS, Python + Flask dependencies, app.py code, port 8000, starting point app.py — and wrote the Dockerfile.
- Used for: Hands-on containerization example.
- Example (class): Separate directory created for isolation so files do not collide with other files.
- Must know: No · Asked: 0 · 📍 Recording 37:05

## 23. docker images
- One-line: List all images present on the machine.
- Interview Q: How do you list Docker images?
- Speak answer: docker images lists all the images on this machine. After fresh Docker installation nothing was there; after build, Ubuntu image and our first:1.0 image were shown.
- Used for: Checking available images and size.
- Example (class): `docker images`
- Must know: Yes · Asked: 1 · 📍 Recording 44:13 · 🎙️ Dec 21 Q/A 02:47

## 24. docker run with -d, --name and -p port binding
- One-line: docker run -d runs container in background, --name gives our name, -p binds host port to container port.
- Interview Q: How do you run a container? Explain -d, --name and -p.
- Speak answer: docker run creates the container. `-d` runs it in detached/background mode so it does not occupy the terminal. `--name` gives our own name; otherwise Docker gives a random name. `-p` is port binding — first host machine port, then container port where application runs, like 8000:8000. Finally give the image name. The long ID returned is the container ID.
- Used for: Creating and running container accessible to users.
- Example (class): `docker run -d --name mycontainer -p 8000:8000 first:1.0`
- Follow-up: Why port binding? Application runs inside container, user is outside; traffic comes to host port 8000 and binding forwards it to container.
- Must know: Yes · Asked: 1 · 📍 Recording 60:11 / 61:28 · 🎙️ Dec 21 Q/A 03:43

## 25. Access application — curl, browser, security group
- One-line: curl is a command-line browser; access with localhost:8000 on host or public-IP:8000 in browser; open inbound port in security group.
- Interview Q: How do you access the application running in a container?
- Speak answer: On the host machine, curl localhost:8000 gives the application response. From browser, use public IP of the machine with port 8000. If response is not coming, make sure port 8000 inbound is open in the security group; if not, modify security group to open it.
- Used for: Testing container application.
- Example (class): `curl localhost:8000` returned hello from container; same response in browser with public IP:8000.
- Must know: Yes · Asked: 0 · 📍 Recording 64:11

## 26. docker ps and docker ps -a
- One-line: docker ps = running containers. docker ps -a = running + stopped containers.
- Interview Q: How do you see running containers? How do you see stopped containers also?
- Speak answer: docker ps shows all running containers. docker ps -a shows running as well as stopped containers. In class only one container was there, so both commands gave the same output.
- Used for: Checking container status.
- Example (class): `docker ps` and `docker ps -a`
- Must know: Yes · Asked: 2 · 📍 Recording 63:58 · 🎙️ Dec 21 Q/A 00:48 · 📷 Old Q/A pics IMG_8882

## 27. docker logs
- One-line: See logs of the application running inside the container.
- Interview Q: How do you check container logs?
- Speak answer: docker logs with container name shows the application log of that container.
- Used for: Troubleshooting / seeing application output.
- Example (class): `docker logs mycontainer`
- Must know: Yes · Asked: 0 · 📍 Recording 65:19

## 28. docker exec -it — login inside container
- One-line: docker exec -it opens an interactive shell inside the running container; exit to come out.
- Interview Q: How do you log in inside a container?
- Speak answer: docker exec with `-it` opens an interactive shell for the container, and bash gives the terminal. Prompt shows root@container-ID, meaning we are inside the container and can see its file system — app.py was present in /tmp where we copied it. Type exit to come out.
- Used for: Checking files/processes inside container.
- Example (class): `docker exec -it mycontainer bash`, then ls in /tmp showed app.py; `exit` to come out.
- Must know: Yes · Asked: 1 · 📍 Recording 65:38 · 📷 Old Q/A pics IMG_8882

## 29. docker stats
- One-line: Shows resource utilization of container — CPU %, memory, network I/O. Ctrl+C to come out.
- Interview Q: How do you check how much resources a container is using?
- Speak answer: docker stats shows container ID, name, CPU percentage, memory usage and network I/O. In class the container was using only 0.35% CPU and around 41 MB RAM. Press Ctrl+C to come out of docker stats.
- Used for: Monitoring container resources.
- Example (class): `docker stats`
- Must know: Yes · Asked: 0 · 📍 Recording 66:29

---
Next: Docker Day 2 — layers of images, pushing image to public registry (Docker Hub), creating private registry and pushing images there, and docker rmi to delete image, as sir said at the end of Day 1. Upload handwritten notes + Q/A questions; Buddy will add notes page numbers and mark Asked count / Only Q/A points.
