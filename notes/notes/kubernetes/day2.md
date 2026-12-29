# ☸️ Kubernetes Day 2 — Detailed Notes 🌈

Topic: Kubernetes · Class day: Day 2
Source: Day 2 class recording (Kubernetes 2- Kind Cluster Creation.mp4) from her Devops class/Kubernetes folder. Examples are as sir showed in class.

**🌟 Today in one line:** Create a full multi-node cluster on one machine with kind, see namespaces, and create your first Pod.

- 🔵 **Blue topics** = kind cluster creation
- 🟢 **Green topics** = kubectl, objects and namespaces
- 🟠 **Orange topics** = Pod creation and debugging
- 🟣 **Purple topics** = cleanup and persistence

Read one topic at a time. Picture is inside the topic, only where it helps.
Your short Learning / practice points stay separate — your ✓ Learnt / Practised marks will not be erased.

---

## 🔵 Topic 1 — Why kind? Create, use, delete 🔁

**🏠 Real life first:** A practice ground you book for one hour, play, and leave. You do not buy the ground.

**💻 Technical meaning:**

- Production cluster setup is mostly one-time work. But in **dev and test environments** we want to create a cluster again and again, use it, and delete it. We do not keep it running all the time.
- **kind** creates a multi-node Kubernetes cluster on a **single machine** in about **two minutes**. Deploy application, test it, delete the cluster.
- Host machine stays clean: only **Docker + kind utility** are needed, plus **kubectl** to access the cluster. Everything else happens inside the cluster.
- In **CI/CD pipelines** also, kind is used for integration testing and build activity: create, test, delete.
- For **production** with multiple real machines, use **kubeadm**. Internally kind also uses kubeadm, but the kind utility does that work for us.

> 💡 **Remember:** kind = dev/test, short life. kubeadm = production, multi-machine, persistent.

📍 Recording 08:27 – 14:40

---

## 🔵 Topic 2 — kind config file and create command 📄

**🏠 Real life first:** Before building rooms, you write on paper: one office room, two work rooms.

**Config file sir showed:**

```yaml
kind: Cluster
apiVersion: kind.x-k8s.io/v1alpha4
nodes:
- role: control-plane
- role: worker
- role: worker
```

- Every Kubernetes YAML object has **kind** and **apiVersion** and other attributes. Here kind is `Cluster`.
- Master node role is written as **control-plane**. Each worker is one `- role: worker` line. Need more workers? Keep adding lines. For learning, 1 control-plane + 2 workers is more than enough.
- Config file **name can be anything**; sir confirmed this doubt in class.
- **apiVersion alpha doubt:** alpha does not mean untested. kind team wants more people to use it and report issues. Since kind cluster lives only a few minutes for testing, any version is fine. If there is an issue, it shows during cluster creation itself.

**Create command:**

```bash
kind create cluster --config config.yaml
```

**What happens inside, step by step:**

1. kind pulls the ready-made **node image** from Docker Hub. Inside that image **kubeadm, kubelet and Docker** are already present.
2. It creates **three containers** — one per node mentioned in config.
3. On the control-plane container it runs **kubeadm init** internally. Master components get initialized and a join command is generated.
4. kind runs the **join command** on the worker containers automatically.
5. API server runs on control-plane on port **6443**, bound to a host port automatically, so **kubectl on the host** can talk to the API server.
6. First time image download takes time; after that, cluster creation is very fast.

![kind cluster creation flow](kubernetes-day2-kind-flow.png)

> ✅ **Result:** Multi-node cluster feel on a single EC2 instance, ready in a couple of minutes.

📍 Recording 09:42 – 13:00, 71:36 – 73:20, 103:37 – 104:02

---

## 🔵 Topic 3 — Requirements and installation 🛠️

**Requirements sir said:**

- Minimum **2 CPUs** and **2 GB RAM**. With only 1 GB, kind create cluster will fail.
- Minimum **20 GB hard disk** — learned from student errors in class.
- Stop the instance when not using, to avoid unnecessary cost.

**Change EC2 instance type:**

- EC2 instance is a virtual machine; resources **cannot be modified while running**. That is why Change instance type looks disabled.
- Steps: **stop instance** → wait till fully stopped → Actions → Instance settings → Change instance type → select **t2.medium** → start again.

**Install utilities:**

- Install **kind**: download utility, change permission to executable, move to `/usr/local/bin`. Type `kind` to confirm it is available.
- Install **kubectl** also, using the steps document sir shared.
- Docker must already be installed on the host.

**Validate:**

```bash
kubectl get nodes
```

- First, a couple of nodes may show **NotReady**. Wait a few seconds; all should become **Ready**.

📍 Recording 15:29 – 23:50

---

## 🔵 Topic 4 — Setup errors students faced in class ⚠️

These real errors came during student practice. Very useful for interview troubleshooting answers.

**1. Permission denied**

- Error: failure writing output, failed to open `.kind` file, permission denied.
- Fix: become root user first, then retry.

```bash
sudo -i
cd
```

**2. No space left on device**

- Error while preparing nodes: no space left. Root volume was only **8 GB** and 100% used.
- Fix: modify EBS volume to **20 GB** in EC2 console (volume is external storage, no need to stop for modify), **reboot** instance so system sees new size, check with `df -h`, run `kind delete cluster` to clean the stuck half-created cluster, then `kind create cluster` again.

```bash
df -h
kind delete cluster
kind create cluster --config config.yaml
```

**3. Docker does not exist**

- Error from `docker info` because Docker was not installed on a fresh machine.
- Fix: install Docker first, sir said `apt install docker.io` in class, then retry.

**4. kubectl not installed**

- Student could not check nodes because kubectl utility itself was missing. Install kubectl from the steps document first, then `kubectl get nodes`.

> ⚠️ **Common mistake:** Retrying create on a half-created cluster. First `kind delete cluster` for cleanup, then create fresh.

📍 Recording 37:32 – 57:00

---

## 🟢 Topic 5 — kubectl basics and api-resources ⌨️

**kubectl get nodes** shows: node name, **status**, **role** (control-plane for master, empty for workers), **age**, and **Kubernetes version**.

**Alias to save typing:**

```bash
alias k=kubectl
k get nodes
```

**All objects list:**

```bash
kubectl api-resources
```

Columns and meaning:

- **NAME** — object name, like pods, nodes, namespaces, deployments.
- **SHORTNAMES** — short name: `no` nodes, `po` pods, `ns` namespace, `pv` persistent volume, `svc` service, `deploy` deployment.
- **APIVERSION** — under which version the object was developed. Common objects are `v1`; some came in later versions like `apps/v1` for Deployment. Check here before writing YAML.
- **NAMESPACED** — `true` means object can be limited to a namespace, like Pod. `false` means cluster-wide, cannot be limited, like Node and Namespace.
- **KIND** — actual representation name to use, like `Pod`, `Node`, `Deployment`.

📍 Recording 73:25 – 78:30

---

## 🟢 Topic 6 — Namespace: logical grouping 🗂️

**🏠 Real life first:** One big school building, separate classrooms for separate classes. Same student name can exist in two classrooms.

**💻 Technical meaning:**

- **Namespace** is a **logical grouping / logical isolation** inside one cluster.
- Example sir gave: QA team and Dev team both use the same cluster and both want a pod named `abc`. Without namespace, same name is not allowed. QA creates namespace `qa`, Dev creates namespace `dev`; both can create `abc` pod inside their own namespace.
- Another example: app1 namespace holds its 5 microservices, app2 namespace holds its 5 microservices. Without grouping, `kubectl get pod` lists hundreds of pods and we cannot tell which belongs to what.
- **Real time:** we mainly create **our own namespace** for our application. We do not use default namespace for real deployment.

![Namespace logical grouping](kubernetes-day2-namespace.png)

**Default namespaces:**

- Created automatically with the cluster. Two are important: **default** and **kube-system**. Others can be ignored for now.
- **default:** if we do not specify namespace while creating or getting an object, it goes to / comes from default namespace.
- **kube-system:** all Kubernetes cluster components run here.

**Namespace commands:**

```bash
kubectl get ns
kubectl create namespace my-ns
kubectl get po
kubectl get po -n my-ns
kubectl get po -n kube-system -o wide
```

- `-n` means namespace. No `-n` = default namespace.
- `-o wide` gives more output: pod **IP** and **NODE** name along with name, ready, status, restarts, age.

**Inside kube-system, sir showed live:**

- **API server, etcd, controller, scheduler** pods on the master (kind-control-plane) node.
- **kube-proxy** — 3 pods, one on each node.
- **kindnet** CNI plugin — also on all 3 nodes.
- **CoreDNS** — 2 pods. Its use comes later with the Service topic.

> 💡 **Remember:** Day 1 architecture is now visible live as pods in kube-system.

📍 Recording 76:25 – 88:30

---

## 🟢 Topic 7 — How to explain cluster setup in interview 🎤

Sir clearly said: setup is one-time work, interviewer will not ask exact commands to write. Explain the flow:

- **kind:** create a config file specifying how many nodes, run `kind create cluster` passing the config file, ready cluster comes. Nothing more to run after that.
- **kubeadm:** multiple machines in a single network, install **kubelet, kubeadm and Docker** on each machine, run `kubeadm init` on one machine to set up master components, copy the **join command** and run it on all worker nodes. Cluster ready.

📍 Recording 88:34 – 90:00

---

## 🟠 Topic 8 — Pod: first Kubernetes object 📦

**🏠 Real life first:** In Docker we said "container". In Kubernetes, same container gets a new name tag: "Pod".

**💻 Technical meaning:**

- **Pod** is the first and very important Kubernetes object.
- Pod is just a **logical name**; inside the pod actually a **container** is created. Under pod specification we specify container details.
- One more difference between pod and container will come later; for now, pod = logical name given to the container.
- Two ways to create: **imperative command** (needed for certification) and **YAML file**. Today sir showed imperative way.

**Create first pod (class example):**

```bash
kubectl run firstpod --image=rajendrait99/first:1.0 --port=8080
kubectl get pod
kubectl get pod -o wide
```

- No namespace specified, so pod is created in **default namespace**.
- First status: `0/1 ContainerCreating` — image is pulling. In a few seconds it becomes **Running**.
- `-o wide` shows pod **IP** and **node** where it got created. In class, firstpod was created on **kind-worker2**.
- **Scheduler** decides the node based on available resources on each node. Option to force a specific node exists; that topic comes later.

![Pod creation and checking flow](kubernetes-day2-pod-flow.png)

📍 Recording 90:24 – 94:30

---

## 🟠 Topic 9 — Describe, logs, exec: checking a pod 🔍

**Full details and events:**

```bash
kubectl describe po firstpod
```

- Shows pod name, namespace, node, node IP, pod IP, container ID, image, image ID, port.
- **Events** at the end: scheduler assigned pod to node, kubelet pulling image, successfully pulled, created container, started container.
- If there is any issue while starting the pod, **events is the place to check first**.

**Application logs:**

```bash
kubectl logs firstpod
```

**Login inside pod:**

```bash
kubectl exec -it firstpod -- bash
exit
```

- Similar to `docker exec` earlier. We land inside the same container file system; sir showed `app.py` in the copied code location.
- Typing `exit` only comes out of the container shell. **Container and application keep running.**

📍 Recording 94:32 – 98:20

---

## 🟠 Topic 10 — Standalone pod: no high availability ⚠️

```bash
kubectl delete pod firstpod
kubectl get pod
```

- After deleting, **no pod remains**. Standalone pod does **not** come back automatically. It has **no high availability**.
- If pod goes down for some reason, it stays down. Scheduler will not recreate a standalone pod.
- **Production rule:** never create standalone pod. Use **Deployment** (next topic) for high availability, scaling and zero-downtime upgrade.
- Accessing pod from outside world needs **Service** object; that also comes later. Today only create, logs, and login were covered.

> ⚠️ **Common mistake:** Thinking scheduler recreates any deleted pod. Only pods managed by an object like Deployment get recreated.

📍 Recording 97:23 – 101:00

---

## 🟠 Topic 11 — Two pod errors: ImagePullBackOff and CrashLoopBackOff 🚨

**ImagePullBackOff — image problem:**

- Wrong image name or tag given, for example `first:2.0` when only `1.0` exists on Docker Hub.
- Kubernetes tries to pull, image not found, pull fails.
- Check: `kubectl describe po <pod>` events show image pull failure.

**CrashLoopBackOff — application problem:**

- Image is correct and pulled, but code inside has an issue. Application fails at starting point.
- Container keeps crashing instead of Running.
- Check: describe events plus `kubectl logs <pod>` for application failure log.

> 💡 **Remember:** ImagePullBackOff = image not found. CrashLoopBackOff = image fine, application crashing.

📍 Recording 101:44 – 103:20

---

## 🟣 Topic 12 — Delete cluster, persistence, and tomorrow 🧹

```bash
kind delete cluster
```

- kind node containers have **no volume**, like a container with temporary memory. If the machine stops, containers stop and **cluster data is lost**.
- So kind cluster is **not persistent**: create it, use it, destroy it. Do not keep it running all the time.
- For a persistent cluster, use **kubeadm** on multiple machines; even if a system goes down, cluster is accessible when it comes back.
- Stopping EC2 instance directly is fine, but next day **recreate the cluster fresh** instead of reusing the old one. Node image is already downloaded, so recreation is quick, within a minute.
- **Tomorrow:** Deployment object — high availability, zero-downtime upgrade, scaling. Sir said it is a very important topic.
- Course plan sir mentioned: Kubernetes around 32–34 hours, about 16–17 sessions, then Ansible and Terraform.
- Do not forget to **stop the instance** after class.

📍 Recording 104:17 – 119:42
