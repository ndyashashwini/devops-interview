# Kubernetes Day 1 — Learning List

Topic: Kubernetes · Class day: Day 1
Source: Day 1 class recording only (Kubernetes 1-Architecture.mp4). Examples below are as sir showed in class. The first part of the recording was Docker continuation, doubts and practice, then a break; Kubernetes teaching starts at 70:31, so only that part is in this day.

## 1. Why Kubernetes is required
- One-line: Containers on one machine is risky; if that machine goes down, the whole application goes down.
- Interview Q: Why do we need Kubernetes?
- Speak answer: We containerize each microservice, for example UI, business logic and database, and run containers on one system. If that system goes down, containers go down and end users cannot access the application. To handle high availability, scaling, scheduling, management and upgrade without downtime, we need a container orchestrator like Kubernetes.
- Used for: Managing containers on many machines smoothly.
- Example (class): Amazon-like application with UI, business logic and database containers on system A.
- Follow-up: What happens if the single machine goes down? Application down, users cannot access.
- Must know: Yes · Asked: 0 · 📍 Recording 71:07

## 2. High availability with proxy — primary and secondary
- One-line: Keep same deployment on machine B behind a proxy; if A is down, proxy sends traffic to B.
- Interview Q: How do we add high availability with Docker machines?
- Speak answer: We can keep the same containers on system B and put a proxy in front. Configure A as primary and B as secondary. Until A is up, requests go to A. If A goes down, proxy sends traffic to B, so users face no downtime. For more safety, add machine C also as backup.
- Used for: No downtime when one machine fails.
- Example (class): System A primary, system B secondary, system C extra backup behind proxy.
- Follow-up: How many backup machines? Depends on how critical the application is and recovery time.
- Must know: Yes · Asked: 0 · 📍 Recording 73:27

## 3. Management challenge with many machines
- One-line: More machines means admin must manage and upgrade every machine manually.
- Interview Q: What is the challenge of adding many machines manually?
- Speak answer: If we add multiple machines for high availability, the admin or DevOps engineer has to manage all those machines and upgrade all of them. Management work increases for the admin.
- Used for: Understanding why manual multi-machine setup is painful.
- Must know: Yes · Asked: 0 · 📍 Recording 76:41

## 4. Scheduling challenge
- One-line: Admin must go to each machine and create UI, business logic, database containers again and again.
- Interview Q: What is scheduling in container management?
- Speak answer: Scheduling means deciding on which machine which container should be created. Without an orchestrator, admin goes to machine A and creates containers, then B, then C — same work again. Admin must also track resources on each machine and distribute containers equally, not put everything on one machine.
- Used for: Placing containers on the right machine.
- Example (class): Five machines, admin creating containers on each one manually.
- Follow-up: Who does scheduling in Kubernetes? The scheduler component.
- Must know: Yes · Asked: 0 · 📍 Recording 77:11

## 5. Scaling requirement — scale up and scale down
- One-line: Traffic increases, increase containers; traffic decreases, reduce containers.
- Interview Q: What is scaling?
- Speak answer: Every application has a limit, for example 100 requests per second. If 200 requests come, one UI container is not enough, we need two with load balancing. During a sale, 1000 requests may come, so we increase instances from 2 to 10. After the sale, we terminate extra instances. This is scale up and scale down.
- Used for: Handling more or less traffic automatically.
- Example (class): Amazon sale — normal 200 requests per second, sale time 1000 requests per second.
- Follow-up: Why load balancing? To distribute requests equally to all instances.
- Must know: Yes · Asked: 0 · 📍 Recording 78:09

## 6. Upgrade without downtime
- One-line: Release new version 2.0 in production without giving downtime to end users.
- Interview Q: What is the upgrade requirement?
- Speak answer: UI 1.0 is deployed and working. The team improves it and creates 2.0 image. Now we want to release 2.0 in production without downtime for end users. For small changes, downtime should not be required. This is a modern application requirement.
- Used for: Releasing new versions smoothly.
- Example (class): UI image 1.0 to 2.0.
- Must know: Yes · Asked: 0 · 📍 Recording 81:53

## 7. Container orchestration
- One-line: Container orchestration manages containers to achieve high availability, scaling, scheduling and upgrade smoothly.
- Interview Q: What is container orchestration?
- Speak answer: To achieve all these requirements smoothly — management, scheduling, high availability, scaling and upgrade — we need something called a container orchestrator, or container orchestration.
- Used for: Automatic container management on many machines.
- Must know: Yes · Asked: 0 · 📍 Recording 83:04

## 8. Docker Swarm vs Kubernetes
- One-line: Both are open-source orchestrators; Swarm has limitations, Kubernetes has many features and flexibility.
- Interview Q: Difference between Docker Swarm and Kubernetes?
- Speak answer: Docker Swarm is from the Docker community, open source, but it does not have many features, so it is good only for small-scale applications. Kubernetes is popular, has a lot of features and flexibility, and nowadays almost everyone uses Kubernetes. Hardly anyone uses Docker Swarm in the industry.
- Used for: Choosing an orchestrator.
- Follow-up: Are both open source? Yes.
- Must know: Yes · Asked: 0 · 📍 Recording 86:08

## 9. Kubernetes as a service — EKS, AKS, GKE
- One-line: Cloud providers give Kubernetes as a paid service and manage the cluster for us.
- Interview Q: What are EKS, AKS and GKE?
- Speak answer: AWS calls it Elastic Kubernetes Service, Azure calls it Azure Kubernetes Service, Google calls it Google Kubernetes Engine. They say cluster management we will do, you just deploy your application. That is a paid service. OpenShift, Rancher, Mesos and Nomad are other orchestrator tools; apart from Swarm and Kubernetes, others are mostly paid with community editions without support.
- Used for: Using Kubernetes without managing the cluster ourselves.
- Example (class): AWS, Azure and Google cloud Kubernetes services.
- Follow-up: When to use paid service? If the organisation does not want to manage the cluster.
- Must know: Yes · Asked: 0 · 📍 Recording 87:39

## 10. Master node and worker node
- One-line: Master node is for management; worker nodes are where actual application containers are created.
- Interview Q: What are master and worker nodes in Kubernetes?
- Speak answer: In Kubernetes we have two types of nodes. Master node is for management purpose. Worker nodes are where actual application containers will be created. Some containers may be on master also, but those are for management. How many worker nodes we want depends on our requirement.
- Used for: Understanding cluster structure.
- Example (class): One master node and three worker nodes.
- Must know: Yes · Asked: 0 · 📍 Recording 91:13

## 11. How many worker nodes — capacity example
- One-line: Count containers and RAM needed, then decide node count and size.
- Interview Q: How do you decide how many worker nodes are needed?
- Speak answer: Suppose 20 microservices: 10 need 5 replicas each, that is 50 containers, plus 10 single containers, total 60 containers. If each needs 1 GB RAM, total 60 GB capacity is needed. We can take three nodes of 20 GB, or two nodes of 30 GB. It depends on recovery time and how we want to distribute.
- Used for: Cluster capacity planning.
- Example (class): 60 containers, 60 GB, three 20 GB nodes.
- Must know: Yes · Asked: 0 · 📍 Recording 91:56

## 12. Kubernetes cluster
- One-line: A Kubernetes cluster is a group of machines — master plus worker nodes together.
- Interview Q: What is a Kubernetes cluster?
- Speak answer: When we say Kubernetes cluster, it is basically a group of machines. One master node and the worker nodes together form the cluster.
- Used for: Naming the whole setup.
- Must know: Yes · Asked: 0 · 📍 Recording 94:03

## 13. Components on every node — kubelet and Docker
- One-line: Every node, master and worker, has kubelet and Docker; also kube-proxy and a CNI plugin.
- Interview Q: Which components are present on all nodes?
- Speak answer: As soon as we set up a cluster, two components are on all nodes: kubelet and Docker. Apart from these, kube-proxy and a CNI plugin are also on each node, master and all workers.
- Used for: Node-level working of the cluster.
- Follow-up: Who creates containers on the node? Kubelet works with Docker.
- Must know: Yes · Asked: 0 · 📍 Recording 94:32

## 14. Master node components — API server, etcd, scheduler, controller
- One-line: Four important components on master: API server, etcd, scheduler and controller.
- Interview Q: What are the master node components?
- Speak answer: On the master node we have four important components: API server, etcd, scheduler and controller. API server is the entry point, etcd stores cluster information, scheduler finds the best node, and controller maintains desired state for high availability.
- Used for: Cluster management and decisions.
- Must know: Yes · Asked: 0 · 📍 Recording 95:01

## 15. Kubelet — captain of the node
- One-line: Kubelet continuously reports node status to API server and creates containers when asked.
- Interview Q: What is the role of kubelet?
- Speak answer: Kubelet running on each node sends complete information about the node to the API server — how much resource is available, how much is used, what containers are running and their status. It also accepts requests from API server and creates containers. Kubelet works like a captain of the node, in continuous interaction with the API server.
- Used for: Node reporting and container creation.
- Must know: Yes · Asked: 0 · 📍 Recording 96:07

## 16. etcd — cluster database
- One-line: etcd is a NoSQL database where complete Kubernetes cluster information is stored.
- Interview Q: What is etcd?
- Speak answer: Whatever details come from kubelet, API server takes that information and saves it into etcd. Etcd is a NoSQL database where complete information about the Kubernetes cluster is stored, including node information.
- Used for: Storing cluster state.
- Follow-up: Who writes into etcd? API server.
- Must know: Yes · Asked: 0 · 📍 Recording 96:57

## 17. kubectl vs kubelet
- One-line: kubectl is the CLI tool we use to talk to API server; kubelet is the node agent. They are different.
- Interview Q: Difference between kubectl and kubelet?
- Speak answer: To interact with the master, we have three options: REST API, Kubernetes UI, and CLI. The popular command-line tool from the Kubernetes community is kubectl. Kubelet is different — it runs on each node and reports to API server. In the industry everyone uses kubectl; REST API and dashboard are hardly used.
- Used for: Talking to the cluster.
- Must know: Yes · Asked: 0 · 📍 Recording 97:31

## 18. Kubernetes objects — Pod, Deployment, StatefulSet, Job, CronJob
- One-line: Kubernetes has predefined objects; every object has a use case, choose the suitable one for your application.
- Interview Q: What are Kubernetes objects?
- Speak answer: In Kubernetes there are many predefined objects like Pod, Deployment, StatefulSet, Job and CronJob. Every object has a use case. Applications can be front end, back end, business logic or backup type. When we learn these objects, we will know which object is suitable for our application or microservice.
- Used for: Deploying different types of applications.
- Must know: Yes · Asked: 0 · 📍 Recording 99:09

## 19. YAML manifest file
- One-line: Every object has a standard YAML template where we define image, port, volume, environment variables and resources.
- Interview Q: What is a YAML manifest in Kubernetes?
- Speak answer: Every object has a standard YAML file, also called a manifest file. In that template we provide what image, on which port it is running, whether any volume is required, any environment variable, and how much resource is required for the container.
- Used for: Defining what we want to deploy.
- Must know: Yes · Asked: 0 · 📍 Recording 100:10

## 20. Deployment flow — YAML to container
- One-line: YAML via kubectl to API server, saved in etcd, queued, scheduler picks best node, kubelet creates container.
- Interview Q: Explain the Kubernetes deployment workflow.
- Speak answer: We write the YAML and through kubectl CLI send the request to API server. API server saves it into etcd and puts the request in a queue. Scheduler sees the new object, asks API server for node details, applies an algorithm to find the best node, and informs API server. API server sends the request to that node's kubelet, which works with Docker, pulls the image and creates the container.
- Used for: Understanding how a container gets created in the cluster.
- Example (class): Request scheduled on node 1 by the scheduler.
- Must know: Yes · Asked: 0 · 📍 Recording 100:54

## 21. Scheduler — finds the best node
- One-line: Scheduler checks resources available on each node and required for the request, then finds the best node.
- Interview Q: What is the role of the scheduler?
- Speak answer: Scheduler asks API server for all node details, which API server fetches from etcd. Scheduler knows what resources are available on each node and what is required for this request. It applies an algorithm to find the best node and informs API server where the container can be created.
- Used for: Automatic scheduling, no manual machine selection.
- Must know: Yes · Asked: 0 · 📍 Recording 101:16

## 22. kube-proxy and CNI plugin — networking
- One-line: kube-proxy and CNI plugin together provide networking for containers and clean it up on delete.
- Interview Q: What is the role of kube-proxy and CNI?
- Speak answer: Each container requires an IP and virtual interfaces. In a Kubernetes cluster, kube-proxy and a CNI plugin work together and provide all networking required for the container automatically. CNI is Container Network Interface, an overlay network with open-source plugins like Calico. Once the container is deleted, they also clean up the networking resources.
- Used for: Container networking in the cluster.
- Must know: Yes · Asked: 0 · 📍 Recording 102:48

## 23. Controller — desired state vs current state
- One-line: Controller continuously checks desired count vs current count; if a container goes down, it asks to create it again.
- Interview Q: What is the role of the controller?
- Speak answer: Controller provides high availability. It works on desired state and current state. If desired is one container and current is one, controller does nothing. If the container goes down, current does not match desired, so controller informs API server to create the container again. Scheduler picks the best node at that time. For two replicas, desired is two, and controller makes sure two containers are running all the time.
- Used for: High availability of containers.
- Example (class): Two replicas, one goes down, controller creates another.
- Must know: Yes · Asked: 0 · 📍 Recording 104:26

## 24. Cluster creation tools — kubeadm and kind
- One-line: kubeadm and kind are community tools to create a Kubernetes cluster; after creation, working is the same.
- Interview Q: How can we create a Kubernetes cluster?
- Speak answer: There are two tools from the community: kubeadm and kind. Both help us create a Kubernetes cluster. Once the cluster is created by any tool, whatever we do after that is the same.
- Used for: Setting up the cluster.
- Must know: Yes · Asked: 0 · 📍 Recording 108:36

## 25. kubeadm cluster steps
- One-line: Install kubeadm, kubelet and Docker on all nodes, run kubeadm init on master, run join command on workers.
- Interview Q: How do you create a cluster using kubeadm?
- Speak answer: First decide how many nodes, and all machines should be in the same network, reachable to each other. Install three utilities on each node: kubeadm, kubelet and Docker. On the master node run kubeadm init; it initializes master components like API server, etcd, scheduler, controller and kube-proxy on all nodes, and gives a join command. Copy that join command and run it on all worker nodes. CNI plugin is installed separately with one command on the master. Then kubectl can be used to interact with API server.
- Used for: Production-style cluster setup.
- Example (class): One master and two worker machines.
- Follow-up: Do we install kube-proxy manually? No, kubeadm init creates it.
- Must know: Yes · Asked: 0 · 📍 Recording 109:31

## 26. Minikube — single-node cluster
- One-line: Minikube is a ready-made VM image where one machine works as both master and worker; scheduling cannot be tested.
- Interview Q: What is Minikube and its limitation?
- Speak answer: Minikube is a ready-made virtual machine image from the Kubernetes community. That single machine itself works like master and worker node, so it is a single-node cluster. Nowadays nobody uses Minikube because scheduling functionality cannot be tested with only one node. Better to use a kubeadm or kind cluster.
- Used for: Learning on one machine.
- Must know: Yes · Asked: 0 · 📍 Recording 114:45

## 27. Docker Desktop on Windows
- One-line: Containerization needs Linux host OS; Docker Desktop carries a mini Linux kernel on Windows.
- Interview Q: Why is Docker Desktop needed on Windows?
- Speak answer: In virtualization, host OS can be Windows, Linux or Mac. But in containerization, host OS should be Linux. So on Windows we cannot directly run Docker or Kubernetes. Docker Desktop is a mini Linux kernel carried with the Windows machine, and Docker or Kubernetes work actually runs on that Linux machine. There we can create a cluster using kind also.
- Used for: Running containers on Windows.
- Must know: Yes · Asked: 0 · 📍 Recording 115:50

## 28. kubeadm vs kind — production vs testing
- One-line: Production uses kubeadm, a persistent cluster; day-to-day testing uses kind, which is not persistent.
- Interview Q: kubeadm or kind, which one in real time?
- Speak answer: In companies, for production we use kubeadm because it is a persistent cluster — even after system reboot, applications and content are accessible as is. Kind creates a multi-node cluster on a single machine and is not persistent; if that machine goes down, the whole cluster is down. Kind is for testing: quickly create cluster, deploy application, test it, done.
- Used for: Choosing cluster type.
- Follow-up: Is kubeadm cluster self-managed? Yes, unlike EKS where AWS manages the cluster.
- Must know: Yes · Asked: 0 · 📍 Recording 118:29

## 29. Self-managed cluster vs EKS
- One-line: In self-managed cluster we set up and maintain it; in EKS, AWS does cluster setup, upgrade and maintenance.
- Interview Q: Difference between self-managed cluster and EKS?
- Speak answer: Kubeadm cluster is self-managed. In EKS, AWS says this is the cluster, go and use it. We only take care of deploying the application; setting up the cluster, cluster upgrade and maintenance are done by AWS.
- Used for: Understanding managed vs self-managed.
- Must know: Yes · Asked: 0 · 📍 Recording 119:38

## 30. EC2 cost care while practising
- One-line: Stop EC2 instances when not using them, so charges come only for usage time.
- Interview Q: How do you avoid extra AWS cost while practising Kubernetes?
- Speak answer: We use EC2 instances for practice. Depending on instance type and free tier usage, cost can come. Sir suggested creating a kind cluster on one instance, stopping instances when not using them, and starting again next day, so charges are only for what we use.
- Used for: Saving cost during practice.
- Example (class): Stop instance after class, start it tomorrow.
- Must know: No · Asked: 0 · 📍 Recording 121:39
