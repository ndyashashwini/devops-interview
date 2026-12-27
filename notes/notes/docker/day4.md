# 🐳 Docker Day 4 — Detailed Notes 🌈

Topic: Docker · Day 4
Source: Day 4 class recording learning list only. Examples are as sir showed in class.

**🌟 Today in one line:** Separate network groups for safety, Compose for many containers, then why Kubernetes.

- 🔵 **Blue topics** = why / concept
- 🟢 **Green topics** = steps / commands
- 🟠 **Orange topics** = careful points
- 🟣 **Purple topics** = sharing / next step

Read one topic at a time. Picture is inside the topic, only where it helps.
Your short Learning / practice points stay separate — your ✓ Learnt / Practised marks will not be erased.

---

## 🔵 Topic 1 — Default bridge recap and its security problem ⚠️

**🏠 Real life first:** One big hall, everyone can walk to everyone. If one bad person enters, he can reach everybody in the hall.

**💻 Technical meaning:**

- No network specified → container created on default **docker0 bridge**, own private subnet like 172.17.0.0/16, IP like 172.17.0.2, 0.3, 0.4. Virtual interface connects container to bridge; container-to-container traffic goes via bridge. `docker network inspect bridge` shows subnet + containers.
- **Security problem:** all containers in same network can directly ping/talk to each other. One container compromised due to vulnerability → hacker can brute-force find other containers in same network and access them. One compromised, high chances **all others also compromised**.
- Class example: 10 microservices all in default network; C1 compromised = all 10 at risk.

> 💡 **Remember:** Same network = direct talk. That is useful, and also the security risk.

📍 Recording 06:52 – 09:51

---

## 🟢 Topic 2 — Custom network: separate groups 🔐

**🏠 Real life first:** Separate rooms for separate teams. Team A talks inside room A, team B inside room B. A cannot walk into B directly.

**💻 Technical meaning:**

- Identify **groups of containers that talk to each other**, deploy each group in a **separate network**. One group cannot directly talk to another; security issue avoided. Create as many custom networks as wanted. Class example: 50 containers, 10 groups = 10 custom networks.
- **Custom bridge network:** our own bridge with own subnet range. Example docker0 uses 172.17.0.0/16, mynet uses another range. C1, C2 on docker0 talk; C3, C4 on mynet talk; **C1 cannot directly talk to C3**, different networks.

**👣 Steps as sir showed:**

1. Create: `docker network create mynet --subnet=192.168.0.0/16` (`--subnet` gives our own range).
2. Check: `docker network ls` shows host, bridge, none, mynet. `docker network inspect mynet` shows subnet + containers section, initially empty.
3. Run container on it: give `--network mynet` in docker run. Without it, default bridge. With it, container gets IP from that subnet. Class: first container on bridge got 172.17.0.2; second with `--network mynet` got IP from 192.168 range, host port also changed.
4. **Ping test:** login to second container with `docker exec -it`, install ping if not present (`apt install iputils-ping`), ping first container IP → **will not ping**, different network. Vice versa also will not work.

![Custom network safety groups](docker-day4-custom-network.png)

> ✅ **Class result:** Ping failed across networks. Isolation verified practically.

📍 Recording 11:36 – 19:29

---

## 🟢 Topic 3 — Connect container to another network 🔌

**🏠 Real life first:** Laptop with LAN cable + Wi-Fi both. Now it can talk to both networks.

**💻 Technical meaning:**

- To talk across networks, **connect container to other network also**, like adding one more LAN cable. Container gets **two interfaces**: one IP from first network, one from second. Containers from both networks can talk to it.
- Command: `docker network connect bridge second` — network name first, container name second. Class: second container on mynet connected to bridge.
- Connecting to network it already exists in → error: endpoint with name second already exists in network mynet.
- Verify inside container with `ifconfig` (`apt install net-tools` for ifconfig): before connect only **eth0** with mynet IP; after connect **eth1** added with bridge IP. Then ping to bridge container **worked**, which earlier was not pinging.
- Disconnect: `docker network disconnect bridge second` — same as connect, just disconnect word.
- **Why not public IP for container talk?** Public IPs are paid, static public IP is paid service; random public IP is temporary and changes on restart, other services cannot keep changing it. Internal communication should use private network mechanism.

> ⚠️ **Common mistake:** Expecting cross-network talk automatically. It needs explicit `docker network connect`.

📍 Recording 32:37 – 39:11

---

## 🔵 Topic 4 — Why Docker Compose? 🎼

**🏠 Real life first:** Cooking for 10 guests one dish at a time, remembering order yourself — burden and mistakes. One written plan for full menu is easier.

**💻 Technical meaning:**

- One build command builds only one image; one run command creates only one container.
- 10 microservices = 10 build + 10 run + push/pull + remember **sequence** (database container first, then frontend depending on it). Burden on admin, human mistakes can happen.
- **Docker Compose** avoids this: write all services in one **compose file in YAML format** (YAML is configuration language, also used in Ansible). Whatever we do in build/run command, same specified here using attributes. Compose checks where image needs build or pull, starts containers depending on dependency.
- Admin writes compose file once; create/destroy with **single command**.

📍 Recording 51:14 – 54:22

---

## 🟢 Topic 5 — Compose file: structure and attributes 📄

**💻 Structure as sir showed:**

- First **version** (latest is 3).
- Then **services**: under it service name/container name, then attributes.
- At end **networks** section defines network to create, like mynet; subnet optional, if not provided random range used.
- Compose first creates network, pulls/builds images, then creates containers in dependency order.

**Main attributes (use only standard attributes):**

| Attribute | Meaning |
|---|---|
| `build` | Dockerfile path, if building image (`.` = Dockerfile in current directory) |
| `image` | Ready-made image to use |
| `ports` | Port binding, host:container, for outside access |
| `volumes` | Volume attach, source:destination |
| `networks` | Network name |
| `links` | Dependency, like web depends on db |
| `expose` | Only container port, internal communication, **no host binding** |

- **ports vs expose:** web service accessible outside → `ports`. Redis should not be exposed to external user, only web container talks to it → `expose` 6379 only.
- Container port in compose should be same as port in Dockerfile and in code.
- Define every microservice same way, even 100 services.
- **Distroless image** (asked in class): minimal image, very less size, used as base image in production to reduce image size; normal images in dev environment. Compare normal Ubuntu vs distroless size on Docker Hub.

📍 Recording 55:03 – 64:55

---

## 🟢 Topic 6 — Class example: web + Redis compose 🧪

**🏠 Real life first:** Shop counter (web) and notebook (Redis) where visit count is written. Counter asks notebook every time.

**💻 Class example:**

- Two microservices: **web** and **Redis**. Web `app.py` uses Flask + Redis client, connects to Redis container **by container name** on port 6379, maintains visit count in Redis, prints visited this many times.
- Web image **built** from Dockerfile, ports bind host 80 to container 5000, links dependency on redis, network mynet.
- Redis uses ready image `redis:latest`, expose 6379, same mynet network.
- Start: `docker compose -f compose.yaml up -d` — `-f` gives compose file name, `up` makes containers up, `-d` background. It pulls Redis image, builds web image, creates network, creates Redis container first, then web. `docker ps` shows both running. Second time images already exist, directly creates network + containers, faster.
- Test: `curl localhost` gave visited 1 time, 2 time, 3 time.
- Remove: `docker compose -f compose.yaml down` — removes both containers and also network.
- Who writes what: developers write `app.py`, nowadays Dockerfile also (they know dependencies); DevOps writes compose file, gets source code from Git.
- `docker init` (new, Docker Desktop only): run in source code root, it analyzes app, asks setup questions (mini OS, port, starting point, dependencies), writes Dockerfile + compose automatically.

![Compose web and Redis](docker-day4-compose-web-redis.png)

> ✅ **Class result:** One command up, count increased on every curl. One command down, everything removed.

📍 Recording 67:42 – 84:32, who writes 98:58, docker init 99:24

---

## 🟠 Topic 7 — Compose not for production: single machine 🏭

- With Docker/Compose everything is on **single machine**. Machine goes down = whole application down.
- Real time cannot deploy whole application on single machine. **Kubernetes** gives multiple machines; one goes down, others are there.
- Compose can be used to quickly deploy in **dev environment** and test.

> ⚠️ **Common mistake:** Saying Compose is production solution. In class: dev/test yes, production needs orchestration.

📍 Recording 67:42

---

## 🔵 Topic 8 — Why orchestration? HA, scheduling, scaling, upgrade 🚀

**🏠 Real life first:** One shop counter, long queue in sale time, shop closed = no sale. Many counters, load shared, one counter closed others continue.

**💻 Requirements sir listed:**

- **Standalone Docker challenge:** UI + business logic + database containers on one machine; machine down = user downtime. Adding machine B with same deployment and proxy primary/secondary helps, but B also down = again no backup.
- **High availability:** multiple machines depending on recovery time — A down B serves, B down C serves.
- **Multiple machine management + scheduling:** scheduling finds machine without deployment and creates containers there, instead of manually running compose on all 10 machines.
- **Scaling:** app limit like UI container 100 requests/second; 200 requests need two UI containers behind load balancer, 100 each. Amazon sale traffic 1000 → scale 2 to 10 containers; sale over, scale down to 2, resources not wasted. Load testing tells traffic capacity.
- **Upgrade without downtime:** UI 1.0 running, image 2.0 with changes; release 2.0 without downtime, new features/bug fixes time to time.
- **Container orchestration:** tool giving high availability, scheduling, scaling, upgrade **out of the box**, instead of doing manually. That tool is container orchestrator.

📍 Recording 104:04 – 110:27

---

## 🟣 Topic 9 — Swarm vs Kubernetes and other options 🏆

- **Docker Swarm:** orchestrator from Docker community, open source, but very basic/limited functionality (like no scheduling container on specific node). Nowadays nobody uses Swarm in production.
- **Kubernetes:** also open source, lot of functionalities, almost **99% companies use Kubernetes**.
- **OpenShift:** by Red Hat, same as Kubernetes + wrapper on top + integrated CI/CD tools.
- Cloud Kubernetes as a service: Amazon **EKS**, Microsoft **AKS**, Google **GKE** — readymade but paid. Rancher and Nomad also there. Only Swarm and Kubernetes are open source free options, and we end up using Kubernetes.

**Container life cycle (full revision):** create Dockerfile → build image → run container (running) → stop (stopped). Share image: push to registry, pull from there, run again. Docker daemon / Docker host is the same.

> 💡 **Remember:** Docker creates container. Orchestrator manages containers on many machines.

📍 Recording 111:25 – 117:30
