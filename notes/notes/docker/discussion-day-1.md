# 🐳 Docker Discussion Day 1 — Detailed Notes 🌈

Topic: Docker · Discussion Day 1
Source: Friend's notes for missed discussion class (Docker discussion class 1), from discussion learning list. Examples are as given in those notes.

**🌟 Today in one line:** Ansible recap first, then VM to container with plant-and-soil example.

- 🔵 **Blue topics** = why / concept
- 🟢 **Green topics** = steps / commands
- 🟠 **Orange topics** = careful points
- 🟣 **Purple topics** = sharing / next step

Read one topic at a time. Picture is inside the topic, only where it helps.
Your short Learning / practice points stay separate — your ✓ Learnt / Practised marks will not be erased.

---

> 🔁 **Same or different?** Same main topics as **Docker Day 1** (virtualization, container, image, Dockerfile) — so this is revision, not new syllabus. **Different:** Ansible recap is extra, and examples/analogies/student doubts are different (cricket match, plant and soil, Jenkins portability, ubuntu_2/ubuntu_3). Read this for stronger understanding, Day 1 for class commands.

## 🔵 Topic 1 — Configuration management problem 🖥️

**🏠 Real life first:** Updating software in 1000 rooms by visiting each room yourself — whole day gone. One announcement to all rooms together is better.

- Company may have 20 QA servers or more than 1000 production servers.
- Installing, upgrading or uninstalling software like Tomcat **manually on every server through SSH** takes too much time and effort.
- **Configuration management tools** automate this across all servers. Names: Puppet, Chef, Salt, Ansible.

📍 Friend notes Part 1, 00:00–00:30

---

## 🔵 Topic 2 — Ansible: agentless, control node, playbook 🤖

**💻 Technical meaning:**

- **Puppet/Chef = agent-based:** agent daemon must be installed and continuously running on every managed server. Agent stops → control server cannot manage that node.
- **Ansible = agentless:** no agent on managed nodes; only **Python and SSH** required.
- Server where Ansible installed = **control node**. Target servers = **managed nodes**; their IP addresses, usernames and credentials listed in inventory/configuration file. (In notes, never write real credentials — placeholders only.)
- **Playbooks** written in **YAML** format, contain tasks with conditions and logic, example checking software version and upgrading it.
- **Parallel execution:** Ansible runs task simultaneously on all target servers. Upgrade takes 2 minutes on one server → across 1000 servers approximately 2 minutes, not server by server manually.
- Ansible main role is server configuration management and batch deployment; it can also provision cloud infrastructure like EC2.

![Ansible parallel execution](docker-discussion-day1-ansible-parallel.png)

> 💡 **Remember:** Ansible = agentless. That one word answers many interview questions.

📍 Friend notes Part 1, 00:00–00:30

---

## 🔵 Topic 3 — Physical server problem to virtualization 🏢

**🏠 Real life first:** Buying separate small house for each family member costs more than one big house with separate rooms — but sharing without rooms creates fights.

- Earlier companies bought dedicated physical hardware for each server. Friend-notes example: 3 servers of 50 GB and 10 cores each cost more than one bigger server (3 × ₹50k = ₹1.5 lakh vs one 150 GB/30-core = ₹1 lakh).
- Still separate machines were bought, because multiple OS like Ubuntu, Red Hat, SUSE, or sharing one server across Dev and Testing teams, caused conflicts and management overhead.
- **Virtualization:** buy one high-capacity physical machine, install **hypervisor**. Hypervisor dynamically creates isolated VMs from physical resource pool. Each VM has own **Guest OS** and dedicated memory/CPU, feels like independent server.
- Example: allocate 1 GB/1-core for testing, remaining 149 GB/29-core; allocate another 2 GB/2-core VM, remaining 147 GB/27-core. Total VM resources **cannot exceed** physical capacity.
- **AWS EC2:** AWS hosts massive physical servers in data centers (example Mumbai region), runs hypervisors; through AWS UI we launch EC2 instances, which are VMs created on demand. EC2 is not a physical server.
- **Host dependency:** physical host shuts down → all VMs on it go down. Deleting one VM returns its resources to host pool. Sir's analogy: live cricket match in Sydney on TV — turning off TV does not stop match, but if match stops in Sydney, nobody can watch.

📍 Friend notes Part 1, 00:00–00:30

---

## 🔵 Topic 4 — VM vs container doubt cleared ❓

**Student doubt:** Is container also a virtual machine without memory wastage? VM static and container dynamic?

- **No.** VM has complete Guest OS and allocated memory/CPU managed by hypervisor.
- Container is **not separate OS or virtual machine**. It is lightweight isolated application environment that **shares host OS** memory and CPU directly, without separate guest OS kernel.
- Friend notes also say VM resources can be increased or decreased; VM is not necessarily static. (Day 1 class point was: changing VM resources needs stopping/downtime — keep both wordings as given in each class.)
- **Containerization** is technology to use machines efficiently and simplify app deployment. **Docker** is industry-standard tool for it, like Jenkins is famous tool for CI/CD. Containerization = technology, Docker = tool.

> 💡 **Remember:** VM = own guest OS. Container = shares host OS, no guest OS kernel.

📍 Friend notes Part 1–2, 00:00–01:00

---

## 🟢 Topic 5 — Traditional vs Docker deployment, what is container 📦

- **Traditional:** take VM, install Tomcat directly on OS, deploy `build.war`.
- **Docker:** on any server with Docker installed, pull pre-packaged image like Tomcat or Ubuntu from Docker Hub, run with `docker run`. Docker Hub = place to store Docker images, similar to GitHub for code.
- **Container:** running an image starts container, like very small server dedicated to **single application**. Isolated environment, but shares host memory and CPU; no own physical memory/CPU, borrows from host.
- **Ubuntu container on Red Hat host:** host VM is Red Hat, pull Ubuntu image, start container. Outside environment Red Hat, inside container Ubuntu environment. Host OS does not change.
- **OS dependency problem:** traditional packages are OS-specific. Jenkins website has separate installers for Red Hat, Ubuntu/Debian, OpenSUSE, Windows, macOS. Ubuntu package cannot simply install on Red Hat. Docker solves by packaging app with required environment in image.

📍 Friend notes Part 2, 00:30–01:00

---

## 🟢 Topic 6 — Jenkins portability, read-only image, data loss 🔁

**🏠 Real life first:** A packed suitcase with everything arranged. Carry to any city, open, same arrangement inside.

- Start Ubuntu container on Red Hat host, install Jenkins inside, create job1. Map container port 8080 to host port 8080 to access Jenkins UI.
- Capture snapshot image, example `ubuntu_jenkins_1`. Copy and run on SUSE, Fedora, Amazon Linux or HP Linux. Jenkins starts with job1 intact, thinks it is running on Ubuntu, even though host is different.
- **Images are read-only:** cannot directly modify existing image. Run container, make changes, create **new image**. Adding job2 → save `ubuntu_jenkins_2`; creating file1/file2 → save image_2. Old image does not change.
- **Data loss:** anything created inside running container (job3, file3) exists only in that container unless saved into new image or persisted through external storage/volume. Container gone → running previous image_2 creates brand-new container with only file1 and file2. To retain file3, create new image after creating file3.
- **What is Docker image:** single packaged file containing application, code, configuration and dependencies, ready to spin up isolated single-application container with `docker run`. Image = package; container = running instance.

> ⚠️ **Common mistake:** Thinking container change automatically saves into image. It does not — save new image or use volume.

📍 Friend notes Part 2, 00:30–01:00

---

## 🔵 Topic 7 — Plant and soil analogy + one app principle 🌱

**🏠 Real life first (sir's analogy):** Plant only grows in native soil, fails in Bangalore soil. Bring plant in pot containing native soil. Kept in Bangalore, plant uses Bangalore air, water, sunlight, while growing in its own native soil. Carry pot to Mumbai or Delhi, plant still thrives.

- Plant = application.
- Native soil in pot = container image environment.
- Bangalore air/water/sunlight = host CPU/RAM.
- Carry pot to another city = run same image on another host.

![Plant and soil container analogy](docker-discussion-day1-plant-soil.png)

**Single-application principle:** container acts as server for **only one application**. Do not bundle multiple unrelated applications into single container. Each application/component has own container — Jenkins container for Jenkins, Tomcat container for Tomcat app. Easy deployment, scaling, maintenance.

📍 Friend notes Part 3, 01:00–01:30

---

## 🟢 Topic 8 — Dockerfile examples: image_1, ubuntu_2, ubuntu_3 📝

**Minimal Dockerfile:**

```dockerfile
FROM ubuntu
RUN touch file1
```

Build `docker build -t image_1 .` (`-t` gives name/tag). Creates image_1 containing file1.

**What build does internally:** `FROM ubuntu` pulls Ubuntu base image from Docker Hub to host. Docker starts **intermediate container** from Ubuntu, executes `RUN touch file1` inside, saves resulting filesystem state as new image image_1, cleans up/stops intermediate build container. Intermediate container is not kept.

**Inspect running container:** `docker ps` lists running containers. `docker exec -it <container-id-or-name> /bin/bash` opens interactive bash inside. `ls` verifies file1 exists. Student doubt exec vs attach: instructor said exec is right approach here.

**Multi-instruction ubuntu_2:**

```dockerfile
FROM ubuntu
RUN touch file1 file2
RUN mkdir dir1
RUN apt update && apt install -y git
```

Build `docker build -t ubuntu_2 .`, run `docker run -it ubuntu_2`. Inside: file1, file2, dir1 and Git present, even if host VM is Red Hat. `apt update` before install updates package list.

**Custom image as base ubuntu_3:**

```dockerfile
FROM ubuntu_2
RUN apt install -y wget
RUN touch test1 test2
```

Build `docker build -t ubuntu_3 .`, run `docker run -it ubuntu_3`. Inherits file1, file2, dir1, Git from ubuntu_2, plus wget, test1, test2. ubuntu_2 does not change.

- **Dockerfile needed only to create or update image.** Once ubuntu_2 built, `docker run ubuntu_2` directly starts container, no Dockerfile again.
- **Modify custom image:** `FROM ubuntu_2` + `RUN touch file3` creates brand-new image with new name, ubuntu_2 unchanged. New image can be pushed to Docker Hub.

📍 Friend notes Part 3, 01:00–01:30

---

## 🟠 Topic 9 — Capacity, VM vs container summary, chicken-and-egg 🥚

- **Capacity:** hundreds of containers can run depending on host capacity. Containers share host RAM/CPU; on 2 GB RAM/2-core VM, containers together cannot exceed total 2 GB and 2 cores. Jenkins already needs around 2 GB/2 cores → more containers on same small VM makes apps slow due to resource contention.
- **VM vs container summary:** VM own complete Guest OS, dedicated memory/CPU through hypervisor, boot time more. Container shares host OS, no separate Guest OS kernel, uses host memory/CPU directly, starts immediately in fraction of second, runs consistently on any Linux host.
- **Which came first, image or container?** Chicken-and-egg. Cannot start container without image (`docker run <image>`). At same time every custom image is created from a container, because `docker build` spins up container to run instructions and snapshots it into image. Base OS images originally packaged from root filesystems/containers.

> 💡 **Remember:** Container needs image to start; custom image is made through a temporary container during build.

📍 Friend notes Part 3, 01:00–01:30
