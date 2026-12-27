# Docker Day 4 — Learning List

Topic: Docker · Class day: Day 4
Source: Day 4 class recording, cross-checked with teacher Docker class notes. Examples below are as sir showed in class. When you upload your handwritten notes, Buddy will cross-check examples and add notes page numbers.

## 1. Default bridge network recap
- One-line: If no network is specified, container is created on default docker0 bridge with its own private subnet; virtual interface connects container to bridge.
- Interview Q: What happens if you don't specify a network while creating a container?
- Speak answer: When Docker is installed, a bridge network docker0 is created with its own private subnet range, like 172.17.0.0/16. If we don't specify any network, container gets created on this bridge and gets IP like 172.17.0.2, 0.3, 0.4. A virtual interface connects container interface to bridge interface, so container-to-container traffic goes via bridge.
- Used for: Default container communication.
- Example (class): `docker network inspect bridge` shows subnet range and containers.
- Must know: Yes · Asked: 0 · 📍 Recording 06:52

## 2. Security problem of default network
- One-line: All containers in same network can directly talk to each other; if one is compromised, hacker can find and access all others.
- Interview Q: What is the challenge/security issue with default bridge network?
- Speak answer: All containers in the same network can directly ping/talk to each other. If one container gets compromised due to some vulnerability, hacker can brute-force find other containers in the same network and access them. So if one is compromised, high chances all others also get compromised.
- Used for: Reason to create custom networks.
- Example (class): 10 microservices all in default network; C1 compromised = all 10 at risk.
- Must know: Yes · Asked: 0 · 📍 Recording 09:51

## 3. Group containers into separate networks
- One-line: Identify groups of containers that talk to each other and deploy each group in a separate network.
- Interview Q: How do you secure container networking?
- Speak answer: Identify the group of containers that talk to each other frequently, and deploy each group in a separate, separate network. Then one group cannot directly talk to another group, so security issue is avoided. We can create as many custom networks as we want.
- Used for: Network isolation/security.
- Example (class): 50 containers, 10 groups = 10 custom networks.
- Must know: Yes · Asked: 0 · 📍 Recording 11:36 / 19:29

## 4. Custom bridge network
- One-line: Our own bridge network with its own subnet range; containers in different networks cannot talk directly.
- Interview Q: What is a custom bridge network?
- Speak answer: We can create our own subnet network, like mynet, with its own private subnet range, for example 172.18.0.0/16, while docker0 uses 172.17.0.0/16. C1, C2 on docker0 can talk to each other, C3, C4 on mynet can talk to each other, but C1 cannot directly talk to C3 because they are in completely different networks.
- Used for: Isolating container groups.
- Must know: Yes · Asked: 0 · 📍 Recording 13:15

## 5. docker network create with --subnet
- One-line: Create custom network and give our own subnet range.
- Interview Q: How do you create a custom Docker network?
- Speak answer: Use docker network create with network name, and `--subnet` to give our own range. In class mynet was created with subnet 192.168.0.0/16.
- Used for: Creating isolated network for a container group.
- Example (class): `docker network create mynet --subnet=192.168.0.0/16`
- Must know: Yes · Asked: 0 · 📍 Recording 15:05

## 6. docker network ls and inspect
- One-line: ls lists networks; inspect shows subnet and containers in that network.
- Interview Q: How do you list and inspect Docker networks?
- Speak answer: docker network ls shows host, bridge, none and our custom mynet. docker network inspect mynet shows its subnet and containers section; initially empty because no container was created on it.
- Used for: Checking networks and container IPs.
- Example (class): `docker network ls`, `docker network inspect mynet`
- Must know: Yes · Asked: 0 · 📍 Recording 15:28

## 7. --network in docker run
- One-line: --network specifies on which network container should be created; without it, default bridge.
- Interview Q: How do you create a container on a custom network?
- Speak answer: In docker run, give `--network mynet`. If we don't provide it, container gets created on default bridge; if we provide, it gets created on that network and gets IP from that subnet.
- Used for: Placing container in correct group network.
- Example (class): First container on bridge got 172.17.0.2; second container with `--network mynet` got IP from 192.168 range. Host port also changed for second container.
- Must know: Yes · Asked: 0 · 📍 Recording 16:56

## 8. Ping test between networks
- One-line: Container in one network cannot ping container in another network.
- Interview Q: How do you verify network isolation?
- Speak answer: Log in to second container with docker exec -it, install ping if not present, and ping first container's IP. It will not ping because first container is in a completely different network. Vice versa also will not work.
- Used for: Testing isolation.
- Example (class): `apt install iputils-ping` inside container, then ping failed.
- Must know: Yes · Asked: 0 · 📍 Recording 18:46

## 9. Connect container to another network — concept
- One-line: To talk across networks, connect that container to the other network also, like adding one more LAN cable; container gets two interfaces.
- Interview Q: How can a container in one network talk to a container in another network?
- Speak answer: Connect the container to the other network as well, similar to adding another LAN cable, like laptop using LAN and Wi-Fi both. Then container will have two interfaces — one IP from first network, one IP from second network — so containers from both networks can talk to it.
- Used for: Cross-network communication when needed.
- Must know: Yes · Asked: 0 · 📍 Recording 32:37

## 10. docker network connect
- One-line: docker network connect <network> <container> adds container to that network.
- Interview Q: Which command connects a running container to another network?
- Speak answer: Use docker network connect with network name and container name. In class, second container running on mynet was connected to bridge network. If we try connecting to a network it already exists in, error comes: endpoint with name second already exists in network mynet.
- Used for: Adding extra network interface to container.
- Example (class): `docker network connect bridge second`
- Must know: Yes · Asked: 0 · 📍 Recording 34:43

## 11. eth0 / eth1 interfaces and ifconfig
- One-line: After connect, new interface eth1 gets added with IP from second network; ping starts working.
- Interview Q: How do you verify container is connected to two networks?
- Speak answer: Inside container, ifconfig shows interfaces. Before connect only eth0 with mynet IP was there. After connecting to bridge, eth1 got added with bridge IP. Then ping to bridge container worked, which earlier was not pinging.
- Used for: Verifying network interfaces/IPs inside container.
- Example (class): `apt install net-tools` for ifconfig; eth0 = mynet, eth1 = bridge.
- Must know: Yes · Asked: 0 · 📍 Recording 35:57

## 12. Why not public IP for container communication?
- One-line: Public IP is paid, and temporary public IP changes on restart; internal communication should use private network mechanism.
- Interview Q: Why can't containers communicate using public IP?
- Speak answer: Public IPs are not free, we have to pay, and static public IP is a paid service. The random public IP we get is temporary and changes if restart happens, so other services cannot keep changing it every time. For internal communication, use private IP/network mechanism instead.
- Used for: Understanding private networking need.
- Must know: No · Asked: 0 · 📍 Recording 36:56

## 13. docker network disconnect
- One-line: Same as connect, just use disconnect to remove container from a network.
- Interview Q: How do you disconnect a container from a network?
- Speak answer: Use docker network disconnect instead of connect, with network and container name.
- Used for: Removing extra network connection.
- Example (class): `docker network disconnect bridge second`
- Must know: Yes · Asked: 0 · 📍 Recording 39:11

## 14. Need of Docker Compose
- One-line: With 10 microservices, manually running 10 build + 10 run + push/pull and remembering sequence is burden and error-prone.
- Interview Q: Why do we need Docker Compose?
- Speak answer: One build command builds only one image and one run command creates only one container. For 10 microservices we need 10 build commands, 10 run commands, push/pull, and also remember sequence — like database container first, then frontend depending on it. This is burden on admin and human mistakes can happen. Docker Compose avoids this.
- Used for: Running multi-container application easily.
- Must know: Yes · Asked: 2 · 📍 Recording 51:14 · 🎙️ Q/A class doc

## 15. Compose file — YAML
- One-line: Write all services in one compose file in YAML format; give file as input to docker compose, it does everything.
- Interview Q: What is Docker Compose? What is a compose file?
- Speak answer: In compose file we define all services in YAML format. YAML is a configuration language, also used in Ansible. Whatever we do in docker build or docker run command, same we specify here using attributes. Then docker compose checks where image needs to be built or pulled, and starts containers depending on dependency. Admin only writes compose file once; create/destroy with single command.
- Used for: Defining multi-container application in one file.
- Must know: Yes · Asked: 0 · 📍 Recording 54:22

## 16. Compose attributes — build, image, ports, volumes, networks, links
- One-line: build = Dockerfile path, image = ready image, ports = port binding, volumes = volume attach, networks = network, links = dependency.
- Interview Q: What are the main attributes in a compose file?
- Speak answer: Use only standard attributes. build with Dockerfile path if building image, or image if using ready-made image. ports for port binding, volumes for source:destination, networks for network name, links for dependency like web depends on db. Define every microservice same way, even 100 services.
- Used for: Writing compose file.
- Example (class): web service with build, ports 8000, links db, networks mynet; db service with image and ports.
- Must know: Yes · Asked: 0 · 📍 Recording 55:03

## 17. Distroless image
- One-line: Minimal image with very less size, used as base image in production to reduce image size.
- Interview Q: What is a distroless image? Can we use it in real time?
- Speak answer: Distroless images are minimal images, their size is very, very less. Yes, in production we use distroless image itself as base image and install required packages on top, to reduce image size. Normal images we use in dev environment. On Docker Hub we can compare normal Ubuntu image size vs distroless size.
- Used for: Reducing image size in production.
- Must know: Yes · Asked: 0 · 📍 Recording 59:04

## 18. Compose file structure — version, services, networks
- One-line: version (latest 3), services with service/container name and attributes, networks section to create network with optional subnet.
- Interview Q: Explain compose file structure.
- Speak answer: First specify version, latest is 3. Then services attribute, under it service name/container name, then build or image, ports, links, networks. At the end networks attribute defines network to create, like mynet; subnet is optional, if not provided random range is used. Compose first creates network, pulls/builds images, then creates containers in dependency order.
- Used for: Writing complete compose file.
- Example (class): web service build `.` (Dockerfile in current directory), redis service image.
- Follow-up: Container port in compose should be same as port in Dockerfile and in code.
- Must know: Yes · Asked: 0 · 📍 Recording 62:43

## 19. ports vs expose in compose
- One-line: ports binds to host for outside access; expose only gives container port for internal communication, no host binding.
- Interview Q: Difference between ports and expose in compose file?
- Speak answer: Web service should be accessible outside, so we bind host port to container port using ports. Redis should not be exposed to external user because only web container communicates with it, so we use expose with only container port 6379, no host port binding.
- Used for: Controlling external access.
- Example (class): web ports host:container; redis expose 6379.
- Must know: Yes · Asked: 0 · 📍 Recording 64:55

## 20. Why Docker Compose is not used in production
- One-line: Compose runs everything on single machine; if machine goes down whole application down. Production needs multiple machines — Kubernetes.
- Interview Q: Do we use Docker Compose in real time/production?
- Speak answer: With Docker/Compose everything is on a single machine, so if that system goes down whole application will be down. In real time we cannot deploy whole application on single machine; Kubernetes gives multiple machines, if one goes down others are there. Compose can be used to quickly deploy in dev environment and test.
- Used for: Knowing Compose limitation.
- Must know: Yes · Asked: 0 · 📍 Recording 67:42

## 21. Class example — web + Redis compose
- One-line: Flask web app counts visits and stores count in Redis; web image built, Redis ready image pulled, both on same mynet network.
- Interview Q: Explain a Docker Compose example you worked on.
- Speak answer: Two microservices — web and Redis. Web app.py uses Flask and Redis client, connects to Redis container by container name on port 6379, maintains visit count in Redis and prints visited this many times. Web image is built from Dockerfile, ports bind host 80 to container 5000, links dependency on redis, network mynet. Redis uses ready image redis:latest, expose 6379, same mynet network.
- Used for: Hands-on multi-container example.
- Example (class): `curl localhost` gave visited 1 time, 2 time, 3 time.
- Must know: Yes · Asked: 0 · 📍 Recording 70:31

## 22. docker compose up -d
- One-line: up creates network + containers in dependency order; -d runs in background; -f gives compose file name.
- Interview Q: How do you start application using Docker Compose?
- Speak answer: Run docker compose with `-f compose.yaml up -d`. up makes containers up and running, `-d` runs them in background. It first pulls Redis image, builds web image, creates network, creates Redis container first, then web container. docker ps shows both running.
- Used for: Starting all services with single command.
- Example (class): `docker compose -f compose.yaml up -d`
- Follow-up: Second time images already exist, so it directly creates network and containers, faster.
- Must know: Yes · Asked: 0 · 📍 Recording 74:08

## 23. docker compose down
- One-line: down removes containers and network created by compose.
- Interview Q: How do you stop/remove compose application?
- Speak answer: Use down instead of up; it will remove both containers and also remove the network.
- Used for: Destroying multi-container application with single command.
- Example (class): `docker compose -f compose.yaml down`
- Must know: Yes · Asked: 0 · 📍 Recording 84:32

## 24. Who writes app.py and Dockerfile?
- One-line: Developers write application code and nowadays Dockerfile also; DevOps writes compose file and gets source code from Git.
- Interview Q: Who writes Dockerfile in real time?
- Speak answer: Developers write app.py and put it on Git. Nowadays Dockerfile is also written by developer only, because they know dependencies and all answers. For DevOps, it is more about writing docker compose and getting source code from Git.
- Used for: Real-time role clarity.
- Must know: No · Asked: 0 · 📍 Recording 98:58

## 25. docker init
- One-line: New Docker Desktop feature; run in source code repo, answer setup questions, it writes Dockerfile and compose file automatically.
- Interview Q: What is docker init?
- Speak answer: docker init is recently developed and available only in Docker Desktop version. Go inside source code root folder and run docker init; it analyzes application and asks setup questions like mini OS, port, starting point, dependencies. If we answer, in background it writes Dockerfile as well as docker compose for us, instead of writing manually.
- Used for: Auto-generating Dockerfile + compose.
- Must know: No · Asked: 0 · 📍 Recording 99:24

## 26. Challenge of standalone Docker — single machine
- One-line: UI + business logic + database containers on one machine; machine down = user downtime.
- Interview Q: What is the challenge if we use only Docker?
- Speak answer: If we deploy UI, business logic and database containers on one machine and bind to host, end users access application. But if this machine goes down, end users get downtime, which we don't want in production. Adding machine B with same deployment and proxy primary/secondary helps, but if B also goes down, again no backup.
- Used for: Need of orchestration/Kubernetes.
- Must know: Yes · Asked: 0 · 📍 Recording 104:04

## 27. High availability, multiple machine management and scheduling
- One-line: Multiple machines give high availability, but need management of all machines and scheduling to create containers on right machine.
- Interview Q: What requirements come when we add multiple machines?
- Speak answer: To avoid downtime we add multiple machines depending on recovery time — A down, B serves; B down, C serves. This gives high availability. But we need management of multiple machines, and scheduling functionality which finds a machine without deployment and creates containers there, instead of manually running compose on all 10 machines.
- Used for: Container orchestration requirement.
- Must know: Yes · Asked: 0 · 📍 Recording 106:33

## 28. Scaling requirement
- One-line: Increase containers when traffic increases, decrease when traffic reduces, to not waste resources.
- Interview Q: What is scaling? Why is it needed?
- Speak answer: Every application has a limit, like UI container can process 100 requests per second. If 200 requests come, need two UI containers behind load balancer, 100 each. During Amazon sale traffic may become 1000, so scale from 2 to 10 containers; once sale is over, scale down to 2 so resources are not unnecessarily occupied.
- Used for: Handling traffic load.
- Example (class): Amazon sale example, load testing tells traffic capacity.
- Must know: Yes · Asked: 0 · 📍 Recording 107:45

## 29. Upgrade without downtime
- One-line: Release new image version/features/bug fixes without giving downtime to user.
- Interview Q: What is upgrade functionality requirement?
- Speak answer: If UI container 1.0 is running and we create image 2.0 with changes, we want to release 2.0 without downtime to user. We need upgrade functionality to release new features or bug fixes time to time without downtime.
- Used for: Production deployment requirement.
- Must know: Yes · Asked: 0 · 📍 Recording 109:42

## 30. Container orchestration
- One-line: Orchestrator tool gives high availability, scheduling, scaling and upgrade functionality out of the box, instead of doing manually.
- Interview Q: What is container orchestration? Why do we need an orchestrator?
- Speak answer: Modern production application needs multiple machine management, scheduling, high availability, scaling and upgrade without downtime. Instead of doing all this manually, we need a tool which does it for us — that is container orchestrator.
- Used for: Managing containers on multiple machines.
- Must know: Yes · Asked: 1 · 📍 Recording 110:27 · 🎙️ Q/A class doc

## 31. Docker Swarm vs Kubernetes
- One-line: Both open source; Swarm has very basic/limited functionality, Kubernetes has lot of functionalities, so 99% companies use Kubernetes.
- Interview Q: Docker Swarm vs Kubernetes? Which orchestrator is used in production?
- Speak answer: Docker Swarm is orchestrator from Docker community, open source, but has lot of limitations, like no scheduling container on specific node, very basic functionality, so nowadays nobody uses Swarm in production. Kubernetes is also open source with lot of functionalities, that's why almost 99% companies use Kubernetes.
- Used for: Choosing orchestrator.
- Must know: Yes · Asked: 1 · 📍 Recording 111:25 · 🎙️ Q/A class doc

## 32. OpenShift and cloud Kubernetes services
- One-line: OpenShift = Kubernetes + Red Hat wrapper + CI/CD integration; EKS/AKS/GKE are cloud Kubernetes as a service, paid.
- Interview Q: What other orchestrators are available?
- Speak answer: OpenShift is developed by Red Hat, exactly same as Kubernetes with one wrapper on top and integrated CI/CD tools. Clouds provide Kubernetes as a service — Amazon EKS, Microsoft AKS, Google GKE — readymade but paid. Rancher and Nomad are also there. Only Swarm and Kubernetes are open source free options, and we end up using Kubernetes.
- Used for: Orchestrator options awareness.
- Must know: No · Asked: 0 · 📍 Recording 112:41

## 33. Container life cycle
- One-line: Dockerfile → build image → run container (running) → stop (stopped); push/pull to share image.
- Interview Q: Explain container life cycle / Docker workflow.
- Speak answer: Create Dockerfile, build image, run container from image, it will be in running state; stop it, it goes to stopped state. To share image with someone else, push it to registry, from there pull it and again run it. Docker daemon/Docker host is the same.
- Used for: Overall Docker workflow revision.
- Must know: Yes · Asked: 0 · 📍 Recording 117:30

---
Next: Docker Day 5 — Jenkins CI/CD with Docker image push to ECR assignment recording. Upload handwritten notes + Q/A questions; Buddy will add notes page numbers and mark Asked count / Only Q/A points.
