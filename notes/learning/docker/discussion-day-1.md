# Docker Discussion Day 1 — Ansible Recap, Virtualization and Containerization

Topic: Docker · Class day: Discussion Day 1
Source: Friend's notes, `Docker discussion class 1` (missed discussion class). Examples below are as given in those notes.
Note: This overlaps Docker Day 1 topics already covered, but examples, analogies and student doubts are different. Ansible recap is extra.

## Pictorial representation — Configuration management

```text
Control node (Ansible installed)
        ↓  SSH + Python, no agent
Managed Node 1   Managed Node 2   Managed Node 3 ... 1000 servers
        Same playbook runs in parallel on all servers
```

## 1. Server configuration management problem
- One-line: Installing or upgrading software manually on hundreds of servers through SSH is not practical.
- Interview Q: Why do we need configuration management tools?
- Speak answer: In a company there may be 20 QA servers or more than 1000 production servers. Installing, upgrading or uninstalling software like Tomcat manually on every server through SSH takes too much time and effort. Configuration management tools automate this work across all servers.
- Used for: Managing software on many servers together.
- Example (friend notes): Installing or upgrading Tomcat across 20 QA servers or 1000+ production servers.
- Follow-up: Name configuration management tools. Puppet, Chef, Salt and Ansible.
- Must know: Yes · Asked: 0 · 📍 Friend notes Part 1, 00:00-00:30

## 2. Agent-based vs agentless tools
- One-line: Puppet/Chef need agent running on every server; Ansible is agentless and needs only Python and SSH.
- Interview Q: What is difference between Puppet/Chef and Ansible?
- Speak answer: Puppet and Chef are agent-based tools. An agent daemon must be installed and continuously running on every managed server. If the agent stops, control server cannot manage that node. Ansible is agentless. It does not need an agent on managed nodes; only Python and SSH are required.
- Used for: Choosing configuration management tool.
- Example (friend notes): Agent stops on a server, so Puppet/Chef control server cannot manage that server.
- Follow-up: Does Ansible need agent? No, Ansible is agentless.
- Must know: Yes · Asked: 0 · 📍 Friend notes Part 1, 00:00-00:30

## 3. Ansible control node, managed nodes and playbook
- One-line: Ansible installed server is control node; target servers are managed nodes; YAML playbook contains tasks.
- Interview Q: How does Ansible work?
- Speak answer: The server where Ansible is installed is called control node. Target servers are managed nodes and their IP addresses, usernames and credentials are listed in inventory/configuration file. Playbooks are written in YAML format and contain tasks with conditions and logic, for example checking software version and upgrading it.
- Used for: Automating server configuration and application deployment.
- Example (friend notes): Inventory contains server IPs and credentials; playbook checks version and upgrades software.
- Follow-up: In which format is playbook written? YAML.
- Must know: Yes · Asked: 0 · 📍 Friend notes Part 1, 00:00-00:30

## 4. Ansible parallel execution
- One-line: Ansible runs command/playbook simultaneously on all target servers.
- Interview Q: How much time does Ansible take to upgrade 1000 servers?
- Speak answer: Ansible executes tasks in parallel across target servers. If an upgrade takes 2 minutes on one server, it can complete across 1000 servers in approximately 2 minutes, because it does not go server by server manually.
- Used for: Fast batch software installation and upgrade.
- Example (friend notes): 2 minutes for 1 server, approximately 2 minutes for 1000 servers.
- Follow-up: Is Ansible only for configuration? Main role is server configuration management and batch deployment; it can also provision cloud infrastructure like EC2.
- Must know: Yes · Asked: 0 · 📍 Friend notes Part 1, 00:00-00:30

## Pictorial representation — Physical server to virtual machines

```text
One high-capacity physical server
        ↓ Hypervisor installed
VM 1: Red Hat    VM 2: Ubuntu    VM 3: SUSE
Own Guest OS     Own Guest OS    Own Guest OS
1 GB / 1 core    2 GB / 2 core   Resources from same host pool
```

## 5. Physical servers problem
- One-line: Buying separate physical server for every OS/team is costly and creates management conflicts.
- Interview Q: Why did companies move from physical servers to virtualization?
- Speak answer: Earlier companies bought dedicated physical hardware for each server. For example, 3 servers of 50 GB and 10 cores each cost more than one bigger server. Still they bought separate machines because deploying multiple operating systems like Ubuntu, Red Hat and SUSE, or sharing one server across Dev and Testing teams, caused conflicts and management overhead.
- Used for: Understanding need of virtualization.
- Example (friend notes): 3 physical servers ₹50k each = ₹1.5 lakh; one larger server 150 GB/30-core = ₹1 lakh.
- Follow-up: Why not share one physical server directly? OS and team conflicts and management overhead.
- Must know: Yes · Asked: 0 · 📍 Friend notes Part 1, 00:00-00:30

## 6. Virtualization and hypervisor
- One-line: Hypervisor divides one high-capacity physical server into isolated virtual machines.
- Interview Q: What is virtualization? What is hypervisor?
- Speak answer: In virtualization, we buy one high-capacity physical machine and install a hypervisor on it. Hypervisor dynamically creates isolated virtual machines from the physical resource pool. Each VM has its own Guest OS and dedicated memory/CPU allocation, so it feels like an independent server.
- Used for: Running multiple servers on one physical machine.
- Example (friend notes): Allocate 1 GB/1-core for testing, remaining 149 GB/29-core; allocate another 2 GB/2-core VM, remaining 147 GB/27-core.
- Follow-up: Can total VM resources exceed physical server capacity? No.
- Must know: Yes · Asked: 0 · 📍 Friend notes Part 1, 00:00-00:30

## 7. AWS EC2 and hypervisor
- One-line: AWS physical servers run hypervisors and EC2 UI launches virtual machines on demand.
- Interview Q: How is EC2 related to virtualization?
- Speak answer: AWS hosts massive physical servers in data centers, for example Mumbai region, and runs hypervisors on them. Through AWS UI we launch EC2 instances, which are virtual machines created from those physical servers on demand.
- Used for: Getting virtual servers in cloud.
- Example (friend notes): Mumbai region physical servers with hypervisor, EC2 launched through UI.
- Follow-up: Is EC2 a physical server? No, EC2 instance is a virtual machine.
- Must know: Yes · Asked: 0 · 📍 Friend notes Part 1, 00:00-00:30

## 8. Physical host dependency — live cricket match analogy
- One-line: If physical host shuts down, all VMs on it go down; deleting VM returns resources to host pool.
- Interview Q: What happens if physical server hosting VMs goes down?
- Speak answer: All virtual machines hosted on that physical server will go down. Deleting one VM only returns its resources to the host pool, but physical host failure affects every VM on it.
- Used for: Understanding VM dependency on physical host.
- Example (friend notes): Live cricket match in Sydney on TV; turning off TV does not stop match, but if match stops in Sydney, nobody can watch.
- Follow-up: What happens when VM is deleted? Its memory/CPU returns to physical host pool.
- Must know: Yes · Asked: 0 · 📍 Friend notes Part 1, 00:00-00:30

## 9. VM vs container student doubt
- One-line: VM has complete Guest OS; container shares host OS and is lightweight isolated application environment.
- Interview Q: Is container also a virtual machine without memory wastage?
- Speak answer: No. VM has its own complete Guest OS and allocated memory/CPU managed by hypervisor. Container is not a separate OS or virtual machine. It is a lightweight isolated application environment that shares host OS memory and CPU directly without running a separate guest OS kernel. VM resources can also be increased or decreased; VM is not necessarily static.
- Used for: Clearing basic VM/container confusion.
- Example (friend notes): Student doubt — VM static and container dynamic?
- Follow-up: Does container have separate Guest OS kernel? No.
- Must know: Yes · Asked: 0 · 📍 Friend notes Part 1, 00:00-00:30

## 10. Containerization and Docker tool
- One-line: Containerization simplifies application deployment; Docker is industry-standard tool for it.
- Interview Q: What is containerization? Which tool is used?
- Speak answer: Containerization is a technology designed to use virtual machines efficiently and simplify application deployment. Docker is the industry-standard tool for containerization, just like Jenkins is the famous tool for CI/CD.
- Used for: Packaging and running applications in containers.
- Example (friend notes): Docker for containerization, Jenkins for CI/CD.
- Follow-up: Is Docker the technology or tool? Containerization is technology, Docker is tool.
- Must know: Yes · Asked: 0 · 📍 Friend notes Part 2, 00:30-01:00

## 11. Traditional deployment vs Docker deployment
- One-line: Traditional method installs Tomcat on VM OS; Docker method pulls Tomcat image and runs container.
- Interview Q: How is Docker deployment different from traditional deployment?
- Speak answer: In traditional method, we take a VM, install Tomcat directly on the OS and deploy `build.war`. In Docker method, on any server with Docker installed, we pull a pre-packaged Docker image like Tomcat or Ubuntu from Docker Hub and run it using `docker run`.
- Used for: Easy and consistent application deployment.
- Example (friend notes): Tomcat installed on VM vs Tomcat image pulled from Docker Hub.
- Follow-up: What is Docker Hub? Place to store Docker images, similar to GitHub for code.
- Must know: Yes · Asked: 0 · 📍 Friend notes Part 2, 00:30-01:00

## 12. What is a container — small server for one application
- One-line: Running an image starts a container, like a very small server dedicated to one application.
- Interview Q: What is a container?
- Speak answer: When we run a Docker image using `docker run`, Docker starts a container. We can think of container as a very small server dedicated to running a single application. It gives isolated environment but shares host memory and CPU.
- Used for: Running one application in isolated environment.
- Example (friend notes): `docker run -it ...` starts container for single application.
- Follow-up: Does container have own physical memory/CPU? No, it borrows from host.
- Must know: Yes · Asked: 0 · 📍 Friend notes Part 2, 00:30-01:00

## 13. Ubuntu container on Red Hat host
- One-line: Inside container environment is Ubuntu, outside host remains Red Hat; container shares host resources.
- Interview Q: Can Ubuntu container run on Red Hat host?
- Speak answer: Yes. Suppose host VM is Red Hat and we pull Ubuntu image and start container. Outside container environment is Red Hat, inside container it provides Ubuntu environment. Container does not have its own physical memory or CPU; it borrows memory and CPU from host Red Hat VM.
- Used for: Running application in required OS environment on any host.
- Example (friend notes): Red Hat host, Ubuntu container inside.
- Follow-up: Does host OS change? No, only container environment is Ubuntu.
- Must know: Yes · Asked: 0 · 📍 Friend notes Part 2, 00:30-01:00

## 14. OS dependency problem
- One-line: Traditional packages are OS-specific; Ubuntu package cannot simply install on Red Hat.
- Interview Q: What OS dependency problem does Docker solve?
- Speak answer: Traditional software packages are made for specific operating systems. On Jenkins website, separate installers exist for Red Hat, Ubuntu/Debian, OpenSUSE, Windows and macOS. A package built for Ubuntu cannot simply be copied and installed on Red Hat. Docker solves this by packaging application with its required environment in an image.
- Used for: Running same application on different host OS.
- Example (friend notes): Jenkins separate packages for Red Hat, Ubuntu, SUSE, Windows and macOS.
- Follow-up: Why image is portable? Application environment is packaged inside image.
- Must know: Yes · Asked: 0 · 📍 Friend notes Part 2, 00:30-01:00

## 15. Jenkins image portability example
- One-line: Jenkins installed in Ubuntu container can be snapshot as image and run on SUSE/Fedora/Amazon Linux with job intact.
- Interview Q: Explain Docker portability with Jenkins example.
- Speak answer: Start Ubuntu container on Red Hat host, install Jenkins inside it and create job1. Map container port 8080 to host port 8080 to access Jenkins UI. Capture snapshot image of container, for example `ubuntu_jenkins_1`. Copy and run this image on SUSE, Fedora, Amazon Linux or HP Linux. Jenkins starts with job1 intact and thinks it is running on Ubuntu, even though host is different.
- Used for: Moving application environment across servers.
- Example (friend notes): `ubuntu_jenkins_1` image with job1 runs on different Linux hosts.
- Follow-up: Why port mapping 8080? To access Jenkins UI from browser through host port.
- Must know: Yes · Asked: 0 · 📍 Friend notes Part 2, 00:30-01:00

## 16. Docker images are read-only
- One-line: Existing image cannot be directly modified; run container, change it and create new image.
- Interview Q: Can we modify a Docker image directly?
- Speak answer: Docker images are read-only. We cannot directly modify an existing image file. To modify it, we run a container from the image, make changes inside container and create a new image. For example, adding job2 and saving `ubuntu_jenkins_2`, or creating file1/file2 and saving image_2.
- Used for: Creating updated application image versions.
- Example (friend notes): `ubuntu_jenkins_1` to `ubuntu_jenkins_2` after adding job2.
- Follow-up: Does old image change? No, new image is created.
- Must know: Yes · Asked: 0 · 📍 Friend notes Part 2, 00:30-01:00

## 17. Container data loss if not saved in image
- One-line: Changes inside container are lost if container is removed before saving them into new image or external storage.
- Interview Q: If container stops after creating file3, can we recover file3 from old image?
- Speak answer: No. Anything created inside running container, like job3 or file3, exists only in that container unless saved into a new image or persisted through external storage. If container is gone, running previous image_2 creates brand-new container with only file1 and file2. To retain file3, create new image after creating file3.
- Used for: Understanding temporary container state.
- Example (friend notes): image_2 has file1/file2; file3 created later is lost if not snapshot.
- Follow-up: How to persist data? Save new image or use external storage/volume.
- Must know: Yes · Asked: 0 · 📍 Friend notes Part 2, 00:30-01:00

## 18. What is Docker image
- One-line: Docker image is single packaged file containing application, code, configuration and dependencies.
- Interview Q: What is a Docker image?
- Speak answer: Docker image is a single packaged file containing application, code, configuration and dependencies. It is ready to spin up an isolated single-application container when executed with `docker run`.
- Used for: Packaging application environment for deployment.
- Example (friend notes): Jenkins image contains Jenkins, job and Ubuntu environment.
- Follow-up: Image vs container? Image is package; container is running instance.
- Must know: Yes · Asked: 0 · 📍 Friend notes Part 2, 00:30-01:00

## Pictorial representation — Plant and soil analogy

```text
Plant = Application
Native soil in pot = Container image environment
Bangalore air/water/sunlight = Host CPU/RAM
Carry pot to Mumbai/Delhi = Run same image on another host
```

## 19. Plant and soil analogy
- One-line: Application grows in its own image environment while using host CPU/RAM, like plant in native soil pot.
- Interview Q: Explain container with plant and soil example.
- Speak answer: If a plant only grows in native soil and fails in Bangalore soil, we bring plant in a pot containing native soil. Kept in Bangalore, plant uses Bangalore air, water and sunlight, which is like host CPU/RAM, while growing in its own native soil, which is container image environment. We can carry pot to Mumbai or Delhi and plant still thrives.
- Used for: Understanding image portability and host resource sharing.
- Example (friend notes): Plant, native soil pot, Bangalore/Mumbai/Delhi.
- Follow-up: What is soil here? Container image environment.
- Must know: Yes · Asked: 0 · 📍 Friend notes Part 3, 01:00-01:30

## 20. Single-application principle
- One-line: Container should run only one application, not bundle multiple unrelated applications.
- Interview Q: How many applications should run in one container?
- Speak answer: A container is meant to act as a server for only one application. We do not bundle multiple unrelated applications into a single container. Each application/component should have its own container.
- Used for: Clean deployment and scaling of each application.
- Example (friend notes): Jenkins container for Jenkins, Tomcat container for Tomcat application.
- Follow-up: Why one application? Easy deployment, scaling and maintenance.
- Must know: Yes · Asked: 0 · 📍 Friend notes Part 3, 01:00-01:30

## 21. Minimal Dockerfile example
- One-line: `FROM ubuntu` and `RUN touch file1` creates image with file1 inside.
- Interview Q: Write a simple Dockerfile and build command.
- Speak answer: Create a file named Dockerfile with `FROM ubuntu` and `RUN touch file1`. Then build image using `docker build -t image_1 .`. This creates image_1 containing file1.
- Used for: Creating custom Docker image.
- Example (friend notes): `FROM ubuntu`, `RUN touch file1`, `docker build -t image_1 .`.
- Follow-up: What does `-t` do? Gives name/tag to image.
- Must know: Yes · Asked: 0 · 📍 Friend notes Part 3, 01:00-01:30

## 22. What docker build does internally
- One-line: docker build pulls base image, starts intermediate container, runs instructions, saves new image and cleans up.
- Interview Q: What happens internally during docker build?
- Speak answer: `FROM ubuntu` pulls Ubuntu base image from Docker Hub to host server. Docker starts intermediate container from Ubuntu, executes `RUN touch file1` inside it, saves resulting filesystem state as new image image_1 and cleans up/stops intermediate build container.
- Used for: Understanding image creation process.
- Example (friend notes): Ubuntu base, touch file1, save image_1.
- Follow-up: Is intermediate container kept? No, it is cleaned up after build.
- Must know: Yes · Asked: 0 · 📍 Friend notes Part 3, 01:00-01:30

## 23. Inspect running container with docker ps and exec
- One-line: `docker ps` lists running containers; `docker exec -it <container> /bin/bash` enters running container.
- Interview Q: How do you enter a running container and verify file?
- Speak answer: First run `docker ps` to list running containers. Then use `docker exec -it <container-id-or-name> /bin/bash` to open interactive bash shell inside running container. Inside container, use `ls` to verify file1 exists.
- Used for: Debugging and checking files inside container.
- Example (friend notes): Student doubt docker exec vs docker attach; instructor said docker exec is right approach here.
- Follow-up: Which command lists running containers? `docker ps`.
- Must know: Yes · Asked: 0 · 📍 Friend notes Part 3, 01:00-01:30

## 24. Multi-instruction Dockerfile ubuntu_2
- One-line: Dockerfile can create files/directories and install Git in Ubuntu image.
- Interview Q: Write Dockerfile to create file1, file2, dir1 and install Git.
- Speak answer: Dockerfile contains `FROM ubuntu`, `RUN touch file1 file2`, `RUN mkdir dir1` and `RUN apt update && apt install -y git`. Build with `docker build -t ubuntu_2 .` and run with `docker run -it ubuntu_2`. Inside container, file1, file2, dir1 and Git are present even if host VM is Red Hat.
- Used for: Automating image customization.
- Example (friend notes): ubuntu_2 image with files, directory and Git.
- Follow-up: Why apt update before install? To update package list before installing Git.
- Must know: Yes · Asked: 0 · 📍 Friend notes Part 3, 01:00-01:30

## 25. Custom image as base image ubuntu_3
- One-line: Custom image ubuntu_2 can be used as FROM base to create ubuntu_3 with extra wget and files.
- Interview Q: Can we use our custom image as base image?
- Speak answer: Yes. In new Dockerfile, write `FROM ubuntu_2`, `RUN apt install -y wget` and `RUN touch test1 test2`. Build `docker build -t ubuntu_3 .` and run `docker run -it ubuntu_3`. Because ubuntu_3 builds on ubuntu_2, container inherits file1, file2, dir1 and Git, plus wget, test1 and test2.
- Used for: Reusing already prepared image and adding more changes.
- Example (friend notes): ubuntu_2 base, ubuntu_3 adds wget/test1/test2.
- Follow-up: Does ubuntu_2 change? No, ubuntu_3 is new image.
- Must know: Yes · Asked: 0 · 📍 Friend notes Part 3, 01:00-01:30

## 26. Dockerfile needed only to create or update image
- One-line: Once image is built, `docker run` is enough; Dockerfile is not needed again to run it.
- Interview Q: To run ubuntu_2, do we need to write Dockerfile again?
- Speak answer: No. We write Dockerfile only when creating or updating an image. Once ubuntu_2 is built, running `docker run ubuntu_2` directly starts container without needing another Dockerfile.
- Used for: Running existing images.
- Example (friend notes): Student doubt about running ubuntu_2.
- Follow-up: When is Dockerfile required? Image creation or update.
- Must know: Yes · Asked: 0 · 📍 Friend notes Part 3, 01:00-01:30

## 27. Modify custom image creates new image
- One-line: `FROM ubuntu_2` plus `RUN touch file3` creates brand-new image, keeping ubuntu_2 unchanged.
- Interview Q: If we modify ubuntu_2 through Dockerfile, what happens?
- Speak answer: It creates a brand-new image with a new name, while keeping ubuntu_2 unchanged. We can also push this new image to Docker Hub. Old image remains as it was because images are read-only.
- Used for: Versioning image changes.
- Example (friend notes): FROM ubuntu_2, RUN touch file3, new image created.
- Follow-up: Can new image be pushed? Yes, to Docker Hub.
- Must know: Yes · Asked: 0 · 📍 Friend notes Part 3, 01:00-01:30

## 28. Container capacity and host resource sharing
- One-line: Hundreds of containers can run depending on host capacity; total container usage cannot exceed host RAM/CPU.
- Interview Q: How many containers can run on a single server?
- Speak answer: We can run hundreds of containers on a single server depending on host VM capacity. Containers share host VM RAM and CPU. On a 2 GB RAM/2-core VM, containers together cannot exceed total 2 GB RAM and 2 cores. If Jenkins already needs around 2 GB RAM and 2 cores, launching more containers on same small VM makes applications slow due to resource contention.
- Used for: Planning host size for containers.
- Example (friend notes): 2 GB/2-core VM, Jenkins plus extra containers becomes slow.
- Follow-up: Do containers need memory? Yes, they share host memory/CPU.
- Must know: Yes · Asked: 0 · 📍 Friend notes Part 3, 01:00-01:30

## Pictorial representation — VM vs Container

```text
VM:        Physical Server → Hypervisor → VM → Guest OS → Application
Container: Host VM/OS → Docker → Container → Application
VM has own Guest OS. Container shares host OS.
```

## 29. VM vs container summary
- One-line: VM has own Guest OS and dedicated resources; container shares host OS, starts fast and is portable.
- Interview Q: What is difference between VM and Docker container?
- Speak answer: VM has its own complete Guest OS and dedicated memory/CPU allocated through hypervisor, so boot time is more. Docker container shares host OS, has no separate Guest OS kernel, uses host VM memory/CPU directly, starts immediately in fraction of a second and runs consistently on any Linux host.
- Used for: Interview comparison question.
- Example (friend notes): Table comparing OS, memory/CPU, boot time and portability.
- Follow-up: Which starts faster? Container.
- Must know: Yes · Asked: 0 · 📍 Friend notes Part 3, 01:00-01:30

## 30. Which came first — image or container
- One-line: Container needs image to start, but custom image is created from container during build/commit.
- Interview Q: Which came first, image or container?
- Speak answer: It is like chicken-and-egg question. We cannot start container without image because we run `docker run <image>`. At the same time, every custom image is created from a container because `docker build` spins up container to run instructions and snapshots it into image. Base OS images were originally packaged from root filesystems/containers.
- Used for: Understanding image/container relationship.
- Example (friend notes): Chicken-and-egg analogy.
- Follow-up: Can container start without image? No.
- Must know: Yes · Asked: 0 · 📍 Friend notes Part 3, 01:00-01:30
