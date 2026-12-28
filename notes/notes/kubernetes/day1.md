# ☸️ Kubernetes Day 1 — Detailed Notes 🌈

Topic: Kubernetes · Class day: Day 1
Source: Day 1 class recording (Kubernetes 1-Architecture.mp4). Examples are as sir showed in class. The first part of the recording was Docker continuation, doubts and practice, then a break; Kubernetes teaching starts at 70:31, so only that part is in this day.

**🌟 Today in one line:** One machine can fail — Kubernetes keeps your application running on many machines, automatically.

- 🔵 **Blue topics** = why Kubernetes is required
- 🟢 **Green topics** = cluster and its components
- 🟠 **Orange topics** = how a container gets created and stays alive
- 🟣 **Purple topics** = creating a cluster — kubeadm, kind, Minikube

Read one topic at a time. Picture is inside the topic, only where it helps.
Your short Learning / practice points stay separate — your ✓ Learnt / Practised marks will not be erased.

---

## 🔵 Topic 1 — Why Kubernetes? One machine is risky ⚠️

**🏠 Real life first:** One shop, one shutter. Shutter breaks, shop closed, customers go back. Same with one server machine.

**💻 Technical meaning:**

- To containerize an application, we write a Dockerfile, build an image, and create a container from the image.
- Example application like Amazon has three microservices: **UI**, **business logic** and **database**. Three Dockerfiles, three images, three containers, all in the same Docker network, talking to each other. External user talks to UI container.
- Problem: all this is deployed on **one system**. If that machine goes down, containers go down, application goes down, end users cannot access it.

**High availability idea with Docker:**

- Keep the same deployment on system B also, and put a **proxy** in front.
- Configure A as **primary**, B as **secondary**. Requests go to A; if A is down, proxy sends traffic to B.
- Still risky: B can also go down before A recovers. So add machine C also as backup behind the proxy.
- How many backup machines? Depends on how critical the application is and recovery time.

> 💡 **Remember:** More machines = more safety, but also more manual work. That manual work is the next problem.

📍 Recording 71:07 – 76:33

---

## 🔵 Topic 2 — Four requirements: management, scheduling, scaling, upgrade 🎯

**🏠 Real life first:** One house, you manage easily. Ten houses in ten streets — cleaning, repairs, deciding who stays where, everything becomes heavy work.

**1. Management:** With multiple machines, admin or DevOps engineer must manage and upgrade every machine. Management work is added.

**2. Scheduling:** Admin must go to each machine and create UI, business logic, database containers again and again. Also track resources on each machine and distribute containers equally — not all containers on machine B itself.

**3. Scaling:** Every application has a limit, say **100 requests per second**.

- 200 requests come → one UI container not enough → create two, with **load balancing** to distribute requests equally.
- Amazon sale time → **1000 requests per second** → increase instances from 2 to **10**.
- Sale over → terminate extra instances, back to normal.
- This is **scale up / scale down**. Modern applications need this capability.

**4. Upgrade:** UI **1.0** is deployed and working. Team creates **2.0** image with improvements. Release 2.0 in production **without downtime** for end users. Small changes should not need downtime.

**Solution — container orchestration:**

- To achieve all this smoothly, we need a **container orchestrator**.
- **Docker Swarm:** from Docker community, open source, but limited features — good for small-scale applications only.
- **Kubernetes:** popular, many features, lots of flexibility. Nowadays almost everyone uses Kubernetes; hardly anyone uses Swarm in the industry. Both are open source.
- **Cloud paid services:** AWS **EKS** (Elastic Kubernetes Service), Azure **AKS**, Google **GKE** — they manage the cluster, we only deploy the application. OpenShift, Rancher, Mesos, Nomad are other tools, mostly paid.

> ✅ **Result:** Kubernetes = the orchestrator we will learn in detail.

📍 Recording 76:41 – 90:18

---

## 🟢 Topic 3 — Cluster, master node, worker nodes 🖥️

**🏠 Real life first:** A school has one principal office for management, and many classrooms where actual teaching happens. Master is the office, workers are classrooms.

**💻 Technical meaning:**

- **Master node:** for management purpose.
- **Worker nodes:** where actual application containers are created. Some containers on master also, but those are for management.
- **Kubernetes cluster:** a group of machines — master plus workers together.
- How many workers? Depends on requirement.

**Capacity example from class:**

- 20 microservices: 10 need 5 replicas each = 50 containers, plus 10 single = **60 containers**.
- Each container needs about 1 GB RAM → **60 GB** total capacity.
- Options: three nodes of 20 GB, or two nodes of 30 GB. Decide by recovery time and distribution.

**Components on every node:**

- **kubelet** and **Docker** on all nodes, master and workers.
- Also **kube-proxy** and a **CNI plugin** on each node.

**Four master components:**

- **API server** — entry point; everyone talks to API server only.
- **etcd** — NoSQL database; complete cluster information stored here.
- **Scheduler** — finds the best node for a container.
- **Controller** — keeps desired count running, for high availability.

![Kubernetes architecture — master and worker nodes](kubernetes-day1-architecture.png)

**Kubelet, captain of the node:**

- Continuously sends node information to API server: resources available, resources used, containers running, their status.
- Accepts request from API server and creates containers, working with Docker.
- API server saves whatever kubelet reports into **etcd**.

**Talking to the cluster:**

- Three options: **REST API**, **Kubernetes UI**, and **CLI**.
- Popular CLI tool is **kubectl**. Everyone in the industry uses kubectl; REST API and dashboard are hardly used.
- ⚠️ **kubectl ≠ kubelet.** kubectl is our command tool; kubelet is the node agent.

📍 Recording 91:13 – 99:00

---

## 🟠 Topic 4 — Objects, YAML and deployment flow 🚀

**🏠 Real life first:** YAML is like a form you fill: dish name, quantity, special needs. Kitchen reads the form and prepares exactly that.

**Kubernetes objects:**

- Predefined objects: **Pod, Deployment, StatefulSet, Job, CronJob** and more.
- Every object has a use case. Front end, back end, business logic, backup — choose the suitable object for your application.

**YAML manifest:**

- Every object has a standard YAML template.
- We provide: which **image**, which **port**, any **volume** required, any **environment variable**, how much **resource** is required.

**Deployment flow, step by step:**

1. Write YAML, send request through **kubectl** to **API server**.
2. API server saves it into **etcd** and puts the request in a **queue**.
3. **Scheduler** sees the new object. It asks API server for node details; API server fetches from etcd.
4. Scheduler knows resources available on each node and required for the request, applies an algorithm, finds the **best node**, informs API server.
5. API server sends the request to that node's **kubelet**.
6. Kubelet works with **Docker**, pulls the image, creates the container.

**Networking — kube-proxy + CNI:**

- Each container needs an IP and virtual interfaces.
- **kube-proxy** and **CNI plugin** (Container Network Interface, overlay network; open-source plugins like Calico) work together and provide networking automatically.
- Container deleted → they clean up the networking resources also.

![Deployment flow and controller keeping containers alive](kubernetes-day1-deploy-flow.png)

**Controller — desired state vs current state:**

- Controller object is created on master when a container is created. It continuously checks status through API server and etcd.
- **Desired = 1, current = 1** → controller does nothing.
- Container goes down → current does not match desired → controller informs API server to create it again → queue → scheduler picks best node at that time → new container.
- **Replicas = 2** → desired is two; controller makes sure two containers run all the time.
- This is how Kubernetes gives **high availability** to the application.

> 💡 **Remember:** Scheduler decides *where*. Controller decides *how many should keep running*. Kubelet does the *actual work* on the node.

📍 Recording 99:09 – 107:43

---

## 🟣 Topic 5 — Creating a cluster: kubeadm, kind, Minikube 🛠️

**🏠 Real life first:** kubeadm is building your own house, permanent. kind is a tent for testing — quick to put up, not permanent.

**Two community tools:** **kubeadm** and **kind**. After cluster creation, working is the same.

**kubeadm steps as sir explained:**

1. Decide how many nodes. All machines should be in the **same network**, reachable to each other. Example: one master, two workers.
2. Install three utilities on **each** node: **kubeadm, kubelet, Docker**. Manual install, or Ansible script can do it on all nodes.
3. On master, run **`kubeadm init`**. It internally creates API server, etcd, scheduler, controller, and kube-proxy on all nodes. No manual kube-proxy install.
4. At the end it gives a **join command**. Copy and run it on all worker nodes. Cluster ready; kubelet starts talking to API server.
5. **CNI plugin** is installed separately — one command on the master creates it on all nodes.
6. Use **kubectl** (separately or on master) to interact with API server.

**Minikube:**

- Ready-made virtual machine image; single machine works as both master and worker — a **single-node cluster**.
- Limitation: scheduling cannot be tested with one node. Nowadays nobody uses Minikube; kubeadm or kind is better.

**Docker Desktop on Windows:**

- Virtualization host OS can be anything, but containerization host OS should be **Linux**.
- Docker Desktop carries a **mini Linux kernel** on Windows; Docker/Kubernetes work actually runs on that Linux machine. Kind multi-node cluster can also be created there.

**Production vs testing:**

- **Production → kubeadm.** Persistent cluster; even after reboot, applications and content are accessible as is. Self-managed: setup, upgrade, maintenance are ours.
- **Testing → kind.** Multi-node cluster on a single machine, not persistent; machine down, cluster down. Quick create, deploy, test, done.
- **EKS** is different: AWS manages setup, upgrade and maintenance; we only deploy applications.

> ⚠️ **Cost care:** Practising on EC2 — stop instances when not using them, start again next day. Charges come only for usage time.

> ✅ **Class result:** Architecture understood today. Cluster setup practical (kind first, then kubeadm) is planned for the next class.

📍 Recording 108:15 – 124:29
