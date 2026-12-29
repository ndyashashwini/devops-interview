# Kubernetes Day 2 — Learning List

Topic: Kubernetes · Class day: Day 2
Source: Day 2 class recording only (Kubernetes 2- Kind Cluster Creation.mp4) from her Devops class/Kubernetes folder. Examples below are as sir showed in class. First ~7 minutes waiting/doubts, student setup troubleshooting and break are included only where they taught a fix; pure waiting time is excluded.

Total points: 39

## 1. kind tool — create and delete cluster quickly
- One-line: kind creates a multi-node Kubernetes cluster on one machine for dev/test, then deletes it after use.
- Interview Q: What is kind and why is it used?
- Speak answer: kind is used in dev and test environments where we create a cluster again and again, use it, and delete it. We do not keep it running all the time. It gives a multi-node cluster feel on a single machine in about two minutes.
- Used for: Dev/test cluster, CI/CD testing.
- Example (class): Class: create cluster, deploy application, test, delete cluster.
- Follow-up: Is kind for production? No, mainly dev/test.
- Must know: Yes · Asked: 0 · 📍 Recording 08:27

## 2. kind config file — control-plane and workers
- One-line: Config file says how many nodes: one control-plane and two workers in class.
- Interview Q: How do you specify nodes in kind?
- Speak answer: We create a configuration file. For a master node we write role control-plane, and for each worker we write role worker. In class we specified one control-plane and two worker nodes. Add more role lines if more nodes are needed.
- Used for: Deciding cluster size.
- Example (class):

```yaml
kind: Cluster
apiVersion: kind.x-k8s.io/v1alpha4
nodes:
- role: control-plane
- role: worker
- role: worker
```
- Follow-up: Can config file name be anything? Yes.
- Must know: Yes · Asked: 0 · 📍 Recording 09:42

## 3. kind create cluster command
- One-line: One command with config file creates the whole cluster.
- Interview Q: How do you create a kind cluster?
- Speak answer: Run kind create cluster with --config and the config file name. kind pulls the node image, creates the containers, runs kubeadm init and join internally, and gives a ready cluster in a couple of minutes.
- Used for: Creating cluster.
- Example (class):

```bash
kind create cluster --config config.yaml
```
- Follow-up: What if config name is different? Give that name after --config.
- Must know: Yes · Asked: 0 · 📍 Recording 10:13

## 4. kind node image — kubeadm, kubelet, Docker inside
- One-line: Ready-made node image from Docker Hub already has kubeadm, kubelet and Docker.
- Interview Q: How does kind create nodes as containers?
- Speak answer: Kubernetes community provides a ready-made node image on Docker Hub. Inside that image kubeadm, kubelet and Docker are already present. kind pulls that image and creates three containers for three nodes.
- Used for: Node containers.
- Example (class): Three containers for 1 control-plane + 2 workers.
- Follow-up: Where is image from? Public registry Docker Hub.
- Must know: Yes · Asked: 0 · 📍 Recording 10:58

## 5. Inside kind — kubeadm init and join
- One-line: kind runs kubeadm init on control-plane container and join on workers automatically.
- Interview Q: What happens internally in kind create cluster?
- Speak answer: On one container kind runs kubeadm init, so master components are initialized and a join command is generated. kind runs that join command on the other containers. That is how a multi-node cluster is created on a single machine.
- Used for: Internal working.
- Example (class): kubeadm init then kubeadm join, done by kind.
- Follow-up: Do we run join manually in kind? No, kind does it.
- Must know: Yes · Asked: 0 · 📍 Recording 11:49

## 6. kubectl talks to API server on host
- One-line: kubectl on host machine interacts with API server, port 6443 bound to host port.
- Interview Q: How does kubectl access kind cluster?
- Speak answer: We install kubectl on the host machine. API server runs on control-plane on port 6443 and kind binds it to a host port automatically. kubectl interacts with the API server to access the cluster.
- Used for: Accessing cluster.
- Example (class): kubectl get nodes from host.
- Follow-up: Which component does kubectl talk to? API server.
- Must know: Yes · Asked: 0 · 📍 Recording 12:20

## 7. Host machine needs only Docker, kind, kubectl
- One-line: Application environment stays inside cluster, host machine is not made complex.
- Interview Q: What is required on host machine for kind?
- Speak answer: Only Docker and the kind utility are required on the host, plus kubectl to access the cluster. Everything else happens inside the cluster, so we do not touch or make the host machine complex. After testing we clean up by deleting the cluster.
- Used for: Clean dev machine.
- Example (class): Docker + kind + kubectl only.
- Follow-up: Why not install everything on host? To avoid making host complex.
- Must know: Yes · Asked: 0 · 📍 Recording 13:29

## 8. kind in CI/CD pipeline
- One-line: kind is used in CI/CD for integration testing and build activity.
- Interview Q: Where is kind used in real time?
- Speak answer: On a day-to-day basis in dev and test environments kind is used very frequently. Even in CI/CD pipelines, for integration testing and build activity, we create a kind cluster, test, and delete it.
- Used for: Pipeline testing.
- Example (class): Create, test, delete in pipeline.
- Follow-up: How long is kind cluster kept? Short time, minutes.
- Must know: Yes · Asked: 0 · 📍 Recording 13:57

## 9. kind vs kubeadm — test vs production
- One-line: kind is single-machine test cluster; kubeadm is multi-machine production setup.
- Interview Q: Difference between kind and kubeadm cluster?
- Speak answer: With kind, on a single machine itself we get the feel of multiple machines, good for dev/test. For production where we need multiple real machines, we use kubeadm tool to set up the cluster. Internally kind also uses kubeadm, but kind utility does that work for us.
- Used for: Choosing setup tool.
- Example (class): kind = test, kubeadm = production multi-machine.
- Follow-up: Does kind use kubeadm internally? Yes.
- Must know: Yes · Asked: 0 · 📍 Recording 14:11

## 10. kind cluster requirements — 2 CPU, 2 GB, 20 GB
- One-line: Minimum 2 CPUs, 2 GB RAM and 20 GB disk; 1 GB instance will fail.
- Interview Q: What resources are needed for kind cluster?
- Speak answer: We need minimum two CPUs and 2 GB RAM. In class we also learned minimum 20 GB hard disk is needed. If the instance is only 1 GB, kind create cluster will fail. Stop the instance when not using to avoid cost.
- Used for: Avoid setup failure and cost.
- Example (class): t2.medium type instance in class.
- Follow-up: What happens with 1 GB? Cluster setup fails.
- Must know: Yes · Asked: 0 · 📍 Recording 15:29

## 11. Change EC2 instance type — stop first
- One-line: Running instance type cannot be changed; stop, change to t2.medium, start.
- Interview Q: How do you increase EC2 instance size?
- Speak answer: EC2 instance is a virtual machine, resources cannot be modified while running. First stop the instance, wait till fully stopped, then Actions, Instance settings, Change instance type, select t2.medium, and start it again.
- Used for: Increasing RAM/CPU.
- Example (class): Stop, change type, start.
- Follow-up: Why is change type disabled? Because instance is running.
- Must know: Yes · Asked: 0 · 📍 Recording 16:58

## 12. Install kind and kubectl utilities
- One-line: Download utility, give permission, move to /usr/local/bin.
- Interview Q: How do you install kind and kubectl?
- Speak answer: Download the kind utility, change its permission to executable, and move it to /usr/local/bin so kind command is available. Similarly install kubectl utility using the steps document. Then create the config file.
- Used for: Tool installation.
- Example (class): chmod +x and move to /usr/local/bin.
- Follow-up: How to check kind installed? Type kind command.
- Must know: Yes · Asked: 0 · 📍 Recording 19:33

## 13. Validate cluster — kubectl get nodes
- One-line: All nodes should come to Ready state in a few seconds.
- Interview Q: How do you validate kind cluster is ready?
- Speak answer: Run kubectl get nodes. Initially a couple of nodes may show NotReady, but in a few seconds all should come to Ready state. That means cluster setup is complete.
- Used for: Cluster validation.
- Example (class): kubectl get nodes, all Ready.
- Follow-up: What if NotReady? Wait a few seconds and check again.
- Must know: Yes · Asked: 0 · 📍 Recording 23:24

## 14. Permission denied error — become root user
- One-line: Failure writing .kind file permission denied; become root with sudo -i.
- Interview Q: How to fix kind permission denied error?
- Speak answer: In class the error was failure writing output, failed to open .kind file, permission denied. Solution was to become root user first with sudo -i, go to home directory with cd, then run the command again.
- Used for: Troubleshooting.
- Example (class): sudo -i, then cd, then retry.
- Follow-up: Why permission denied? Normal user cannot write there.
- Must know: Yes · Asked: 0 · 📍 Recording 37:32

## 15. No space left error — increase volume to 20 GB
- One-line: 8 GB volume full; modify volume to 20 GB, reboot, delete old cluster, recreate.
- Interview Q: How to fix no space left on device in kind setup?
- Speak answer: Check df -h; root volume was 8 GB and 100 percent used. Modify the EBS volume to 20 GB from EC2 console, reboot the instance so system sees new size, run kind delete cluster to clean the stuck setup, then kind create cluster again.
- Used for: Troubleshooting disk.
- Example (class): df -h shows root 8 GB 100%.
- Follow-up: Need to stop instance to modify volume? No, external storage can be modified, but reboot is needed to see size.
- Must know: Yes · Asked: 0 · 📍 Recording 39:03

## 16. Docker not installed error
- One-line: kind fails if Docker is missing; install Docker first.
- Interview Q: What if kind gives docker info error?
- Speak answer: kind needs Docker on the host. In class the error showed Docker does not exist because Docker was not installed on that fresh machine. Install Docker, for example apt install docker.io as sir said, then run kind create cluster again.
- Used for: Troubleshooting.
- Example (class): docker command not found.
- Follow-up: Is Docker compulsory for kind? Yes.
- Must know: Yes · Asked: 0 · 📍 Recording 45:19

## 17. kind apiVersion alpha — version choice
- One-line: Alpha version is tested; for short test cluster any version is fine.
- Interview Q: Why apiVersion is alpha in kind config, should we use stable?
- Speak answer: kind website gives different versions and accordingly the cluster image is used. Alpha does not mean untested; they want more people to use it and report issues. Since kind cluster is used only for a few minutes for testing, any version is fine. If there is an issue, it shows during cluster creation itself.
- Used for: Version understanding.
- Example (class): kind.x-k8s.io/v1alpha4 in class.
- Follow-up: Stable needed for kind? Not necessary for short test use.
- Must know: Yes · Asked: 0 · 📍 Recording 71:36

## 18. kubectl get nodes output columns
- One-line: Shows node name, status, role, age and Kubernetes version.
- Interview Q: What does kubectl get nodes show?
- Speak answer: kubectl is the command-line utility and node is a Kubernetes object. get nodes returns list of nodes, their status, role, age and current version. For master it mentions control-plane role, for worker nodes it does not mention a role.
- Used for: Checking nodes.
- Example (class): kind-control-plane, kind-worker, kind-worker2.
- Follow-up: Worker role column? Empty / none.
- Must know: Yes · Asked: 0 · 📍 Recording 73:25

## 19. alias k for kubectl
- One-line: alias k=kubectl, then type only k.
- Interview Q: How to avoid typing kubectl again and again?
- Speak answer: Use the Linux alias command: alias k=kubectl. From then onwards typing k means kubectl. k get nodes gives the same output as kubectl get nodes.
- Used for: Saving typing.
- Example (class): alias k=kubectl
- Follow-up: Is k a Kubernetes command? No, it is a Linux alias.
- Must know: Yes · Asked: 0 · 📍 Recording 74:00

## 20. kubectl api-resources — all objects
- One-line: Lists all Kubernetes objects with short name, API version, namespaced and kind.
- Interview Q: What does kubectl api-resources show?
- Speak answer: It returns all Kubernetes objects like Pod, Deployment, Job, CronJob, Node, Namespace. Columns are NAME, SHORTNAMES, APIVERSION, NAMESPACED and KIND. From this we know which objects exist and which API version to use in YAML.
- Used for: Exploring objects.
- Example (class): kubectl api-resources
- Follow-up: Why check API version? To use correct version in YAML.
- Must know: Yes · Asked: 0 · 📍 Recording 74:30

## 21. Short names of objects
- One-line: no for nodes, po for pods, ns for namespace, pv, svc, deploy.
- Interview Q: What are short names in Kubernetes?
- Speak answer: For most objects there is a short name. Instead of nodes we can type no, pods is po, namespace is ns, persistent volume is pv, service is svc and deployment is deploy. Kubernetes understands the short name.
- Used for: Faster commands.
- Example (class): kubectl get no, kubectl get po
- Follow-up: Where to see short names? api-resources second column.
- Must know: Yes · Asked: 0 · 📍 Recording 75:28

## 22. Namespaced true vs false
- One-line: True means object can be limited to a namespace; false means cluster-wide.
- Interview Q: What does NAMESPACED column mean?
- Speak answer: If NAMESPACED is true, we can create that object specific to a namespace and limit its visibility there, for example Pod. If it is false, we cannot limit it; it will be visible across the whole cluster, for example Node and Namespace.
- Used for: Object scope.
- Example (class): Pod true, Node false.
- Follow-up: Namespace itself namespaced? False, cluster-wide.
- Must know: Yes · Asked: 0 · 📍 Recording 76:14

## 23. Namespace — logical grouping and isolation
- One-line: Namespace is a logical group inside cluster for isolation between teams/apps.
- Interview Q: What is a namespace and why is it required?
- Speak answer: Namespace is a logical grouping inside the cluster. If QA and Dev teams use the same cluster, both may want a pod named abc; without namespace same name is not allowed. QA creates namespace qa and Dev creates namespace dev, both can create abc pod inside their own namespace. Similarly app1 namespace holds its five microservices and app2 holds its five.
- Used for: Isolation and organization.
- Example (class): qa namespace and dev namespace, same pod name allowed.
- Follow-up: Real time use? We create our own namespace, not default.
- Must know: Yes · Asked: 0 · 📍 Recording 76:25

## 24. Default namespaces — default and kube-system important
- One-line: Four default namespaces; default and kube-system are important.
- Interview Q: Which namespaces are created by default?
- Speak answer: As soon as cluster is created, default namespaces are created. Out of them two are important: default and kube-system; others can be ignored for now. kube-system holds all Kubernetes cluster components. default is where objects go if we do not specify a namespace.
- Used for: Default behaviour.
- Example (class): kubectl get ns
- Follow-up: Which namespace has cluster components? kube-system.
- Must know: Yes · Asked: 0 · 📍 Recording 78:30

## 25. Default namespace behaviour with -n flag
- One-line: No -n means default namespace; -n my-ns accesses that namespace.
- Interview Q: How to access resources in a specific namespace?
- Speak answer: If we do not specify namespace, command returns from default namespace and object is created in default namespace. To access another namespace use -n with namespace name, for example kubectl get po -n my-ns. Create namespace with kubectl create namespace my-ns and check with kubectl get namespace.
- Used for: Namespace commands.
- Example (class): kubectl create namespace my-ns
- Follow-up: Short name for namespace? ns.
- Must know: Yes · Asked: 0 · 📍 Recording 79:24

## 26. kube-system pods — master components and node components
- One-line: API server, etcd, controller, scheduler on master; kube-proxy and kindnet on all nodes; CoreDNS also.
- Interview Q: What pods run in kube-system namespace?
- Speak answer: In kube-system we saw API server, etcd, controller and scheduler pods running on the master node. kube-proxy has three pods, one on each node. kindnet CNI plugin also runs on all three nodes. There are also two CoreDNS pods, whose use we will learn with Service.
- Used for: Seeing architecture live.
- Example (class): kubectl get po -n kube-system -o wide
- Follow-up: CoreDNS use? Later with Service topic.
- Must know: Yes · Asked: 0 · 📍 Recording 81:58

## 27. -o wide option — more output
- One-line: -o wide adds pod IP and node name to output.
- Interview Q: What does -o wide do?
- Speak answer: Normal get pod shows name, ready, status, restarts and age. With -o wide we get more information like IP of the pod and on which node it is created. Use it when we need extra details.
- Used for: More details.
- Example (class): kubectl get po -n kube-system -o wide
- Follow-up: What extra columns? IP and NODE mainly.
- Must know: Yes · Asked: 0 · 📍 Recording 81:30

## 28. Explain cluster setup in interview
- One-line: Explain kind config + create, and kubeadm install + init + join, exact commands not asked.
- Interview Q: How have you done cluster setup?
- Speak answer: For kind, create a config file specifying how many nodes, then run kind create cluster passing config file; ready cluster comes. For kubeadm, multiple machines in same network, install kubelet, kubeadm and Docker on each, run kubeadm init on one machine, copy join command and run on all worker nodes. Interviewer checks understanding, not exact command writing.
- Used for: Interview answer.
- Example (class): kind and kubeadm both explained.
- Follow-up: Is cluster setup daily work? No, one-time setup.
- Must know: Yes · Asked: 0 · 📍 Recording 88:34

## 29. Pod — logical name for container
- One-line: Inside pod actually container is created; in Kubernetes we say create a pod.
- Interview Q: What is a Pod?
- Speak answer: Pod is the first and very important Kubernetes object. Pod is just a logical name; inside the pod actually a container is created. In Docker we said create a container, in Kubernetes terminology we say create a pod. Under pod specification we specify container details.
- Used for: Core object.
- Example (class): Pod contains container.
- Follow-up: Pod vs container difference? One more difference later; for now pod is logical name.
- Must know: Yes · Asked: 0 · 📍 Recording 90:24

## 30. Create pod imperative way — kubectl run
- One-line: kubectl run firstpod with image and port creates pod in default namespace.
- Interview Q: How to create a pod using imperative command?
- Speak answer: Use kubectl run with pod name, --image and --port. In class: kubectl run firstpod --image=rajendrait99/first:1.0 --port=8080. Since namespace is not specified, pod is created in default namespace. Imperative way is needed for certification; YAML way also exists.
- Used for: Creating pod.
- Example (class):

```bash
kubectl run firstpod --image=rajendrait99/first:1.0 --port=8080
kubectl get pod
kubectl get pod -o wide
```
- Follow-up: Other way to create pod? YAML file.
- Must know: Yes · Asked: 0 · 📍 Recording 92:35

## 31. kubectl get pod and ContainerCreating
- One-line: 0/1 ContainerCreating means image is pulling; -o wide shows IP and node.
- Interview Q: What does ContainerCreating status mean?
- Speak answer: After creating pod, kubectl get pod shows 0/1 ready and ContainerCreating, meaning image is being pulled. In a few seconds it should become Running. kubectl get pod -o wide shows pod IP and on which node it got created.
- Used for: Checking pod.
- Example (class): firstpod on kind-worker2 in class.
- Follow-up: Ready 1/1 means? Container is ready.
- Must know: Yes · Asked: 0 · 📍 Recording 93:57

## 32. kubectl describe pod — events and errors
- One-line: Describe shows full details and events; check here for image pull errors.
- Interview Q: How to debug a pod that is not starting?
- Speak answer: kubectl describe pod with pod name gives a lot of information: namespace, node, node IP, pod IP, container ID, image, port, and events at the end. Events show scheduler assigned pod to node, kubelet pulling image, pulled, created and started container. If there is any issue while starting pod, check events here.
- Used for: Debugging pod.
- Example (class):

```bash
kubectl describe po firstpod
```
- Follow-up: Where to see image pull failure? Events in describe.
- Must know: Yes · Asked: 0 · 📍 Recording 94:32

## 33. kubectl logs — application logs
- One-line: kubectl logs pod-name shows application log.
- Interview Q: How to see logs of a pod?
- Speak answer: Very simple: kubectl logs and pod name. It shows the application log of the container inside the pod. If application is failing to start, logs help find the failure reason.
- Used for: Checking logs.
- Example (class):

```bash
kubectl logs firstpod
```
- Follow-up: Logs vs describe? Logs = app output, describe = pod details and events.
- Must know: Yes · Asked: 0 · 📍 Recording 96:25

## 34. kubectl exec -it — login inside pod
- One-line: exec -it pod-name -- bash logs into container; exit only comes out, container keeps running.
- Interview Q: How to login inside a pod?
- Speak answer: Use kubectl exec -it with pod name, similar to docker exec earlier. We get logged into the same container file system; in class we saw app.py in the copied code location. Typing exit only comes out of the container shell; container and application keep running.
- Used for: Inside pod check.
- Example (class):

```bash
kubectl exec -it firstpod -- bash
```
- Follow-up: Does exit stop container? No, only comes out.
- Must know: Yes · Asked: 0 · 📍 Recording 96:45

## 35. Standalone pod has no high availability
- One-line: Delete standalone pod and it does not come back; production uses Deployment.
- Interview Q: Does a standalone pod have high availability?
- Speak answer: No. We created a standalone pod and deleted it with kubectl delete pod firstpod; after deletion no pod remained. If pod goes down for some reason it will not come back automatically. In production we never create standalone pod; we use Deployment or similar object for high availability, scaling and zero-downtime upgrade, which is next topic.
- Used for: HA understanding.
- Example (class):

```bash
kubectl delete pod firstpod
```
- Follow-up: How to access pod from outside? Service object, later.
- Must know: Yes · Asked: 0 · 📍 Recording 97:23

## 36. Scheduler chooses node for pod
- One-line: Scheduler picks best node based on available resources; specific node option later.
- Interview Q: Who decides on which node pod is created?
- Speak answer: By default scheduler decides depending on available resources on each node and chooses the best node for the pod. In class firstpod was created on kind-worker2. There is also an option to specify a specific node, which we will learn later.
- Used for: Scheduling.
- Example (class): Pod on kind-worker2.
- Follow-up: Can we force a node? Yes, option exists, later topic.
- Must know: Yes · Asked: 0 · 📍 Recording 98:57

## 37. ImagePullBackOff — wrong image
- One-line: Wrong image name/tag, image not found on Docker Hub, pull fails.
- Interview Q: What is ImagePullBackOff error?
- Speak answer: If by mistake we give a wrong image, for example first:2.0 when only 1.0 exists on Docker Hub, Kubernetes tries to pull and fails because image is not available. We get ImagePullBackOff error and in describe pod events we can see image pull failed.
- Used for: Debugging image.
- Example (class): first:2.0 not available example.
- Follow-up: Where to check? Describe pod events.
- Must know: Yes · Asked: 0 · 📍 Recording 101:44

## 38. CrashLoopBackOff — application failing
- One-line: Correct image but code issue; container keeps crashing on start.
- Interview Q: What is CrashLoopBackOff error?
- Speak answer: If image is correct but code inside has an issue and application fails at starting point, container goes into CrashLoopBackOff instead of Running. Describe the pod to see events and use kubectl logs to find application failure log.
- Used for: Debugging app.
- Example (class): Untested code failing on start.
- Follow-up: Difference from ImagePullBackOff? Image pulled fine, app crashes.
- Must know: Yes · Asked: 0 · 📍 Recording 102:27

## 39. kind delete cluster and non-persistent nature
- One-line: kind cluster has no volume, data lost on stop; delete and recreate fresh.
- Interview Q: Is kind cluster persistent?
- Speak answer: No. kind creates node containers without any volume, like a container with temporary memory. If machine stops, containers stop and cluster data is lost. So kind is create, use and destroy. Use kind delete cluster to delete; next day recreate fresh with kind create cluster --config. Image is already downloaded, so recreation is quick. For persistent cluster use kubeadm.
- Used for: Cleanup and persistence.
- Example (class): kind delete cluster.
- Follow-up: Stop instance directly fine? Yes, but recreate cluster next time, do not reuse old.
- Must know: Yes · Asked: 0 · 📍 Recording 104:17
