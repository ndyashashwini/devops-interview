# Docker Day 3 — Learning List

Topic: Docker · Class day: Day 3
Source: Day 3 class recording, cross-checked with teacher Docker class notes. Examples below are as sir showed in class. When you upload your handwritten notes, Buddy will cross-check examples and add notes page numbers.

## 1. Container temporary storage — data lost with container
- One-line: By default container gets temporary storage from host; its lifetime is associated with container lifetime.
- Interview Q: What happens to data generated inside a container?
- Speak answer: Whenever container gets created, by default some temporary storage from host machine is given to the container. Application data/logs are stored there. Lifetime of this temporary storage is associated with lifetime of container — if container goes down/deleted, temporary storage is removed and data is lost.
- Used for: Understanding need of volume.
- Must know: Yes · Asked: 0 · 📍 Recording 05:13

## 2. Stateful vs stateless application
- One-line: Stateless = not interested in storing user information, data loss is fine. Stateful = must maintain user data persistently.
- Interview Q: Stateful vs stateless application? Why volume for stateful?
- Speak answer: If application is stateless, even if data is lost it is completely okay. But if application is stateful and maintaining user data in temporary storage, we will lose it; next time user visits, user will be considered completely new. So stateful applications need persistent storage.
- Used for: Deciding volume need.
- Must know: Yes · Asked: 0 · 📍 Recording 06:19

## 3. Docker volume — attach host directory to container
- One-line: Attaching/mounting a host machine directory to a container path is Docker volume; data actually writes on host.
- Interview Q: What is Docker volume?
- Speak answer: While container creation, we attach some directory from host machine to container, mounting it on some path. Application feels it is writing on container path, but data is actually getting written on host machine path. Even if container goes down, data remains; recreate container with same volume on same path, old data is available as it is.
- Used for: Persistent storage for container data.
- Example (class): Host /opt mounted to /etc/foo inside container.
- Must know: Yes · Asked: 0 · 📍 Recording 07:05

## 4. Volume example — private registry images
- One-line: Private registry without volume loses all pushed images if container goes down; attach volume to registry container.
- Interview Q: Give a real example where volume is important.
- Speak answer: Yesterday we created private registry container without volume and pushed images. If that container goes down, we lose all pushed images. So attach volume to registry container; even if container goes down, pushed images remain on mounted storage, and recreating container with same volume brings all images back.
- Used for: Real use case of volume.
- Must know: Yes · Asked: 0 · 📍 Recording 08:51

## 5. docker run image search sequence — local, private, public
- One-line: docker run first checks image locally; if not available, checks private registry, then public registry; if nowhere, error.
- Interview Q: What happens when you run a container with an image not present locally?
- Speak answer: Whatever image we specify, Docker first checks locally. If available, it uses it. If not, it checks private registry, then public registry. If available on public registry, it pulls and creates container; if not available anywhere, it gives error saying no such image.
- Used for: Understanding docker run behaviour.
- Example (class): Image rajendrait99/first:1.0 not local, pulled from Docker Hub, container created.
- Must know: Yes · Asked: 0 · 📍 Recording 11:29

## 6. Without volume demo — abc.txt lost
- One-line: File created inside container without volume is lost after container delete; new container has only image files.
- Interview Q: How did you prove container data is temporary?
- Speak answer: We logged inside container with docker exec -it and created abc.txt in /tmp, like application-generated data. Then stopped and removed container, created container again and logged in — only app.py was there, abc.txt was not there, because temporary storage was cleaned up when container got deleted.
- Used for: Practical proof of temporary storage.
- Example (class): echo test data > abc.txt inside container; lost after docker stop + docker rm.
- Must know: Yes · Asked: 0 · 📍 Recording 12:23

## 7. Attach volume with -v host-path:container-path
- One-line: docker run -v /opt:/etc/foo mounts host /opt to container /etc/foo; destination path is created if not exists.
- Interview Q: How do you attach a volume to a container?
- Speak answer: In docker run command, use -v host-directory:container-directory. In class, /opt from host machine was mounted to /etc/foo inside container. Even if destination path doesn't exist, Docker will create it. Whatever is in /opt on host becomes available inside container at /etc/foo.
- Used for: Persistent data mounting.
- Example (class): -v /opt:/etc/foo — containerd folder from /opt visible inside container.
- Must know: Yes · Asked: 0 · 📍 Recording 14:58

## 8. Volume data survives container delete — test.txt
- One-line: File created in mounted path is visible on host, remains after container removal, and comes back in new container with same mount.
- Interview Q: How does volume make data persistent? Explain with example.
- Speak answer: Inside container we created test.txt in /etc/foo. Coming out, ls /opt on host also showed test.txt, because /opt is mounted. We stopped and removed container; ls /opt still showed test.txt. Created container again with same mounting, logged in, /etc/foo again had test.txt. That is persistent storage.
- Used for: Stateful application data safety.
- Must know: Yes · Asked: 0 · 📍 Recording 15:55

## 9. Same volume to multiple containers
- One-line: Same volume can attach to multiple containers, but using multiple separate docker run commands, not one command.
- Interview Q: Can we attach one volume to multiple containers?
- Speak answer: By using one command we can attach volume to only one container. Same volume can definitely be attached to multiple containers, but we have to use multiple different commands — one docker run for first container, same -v in another docker run for second container. Also multiple volumes can attach to same container.
- Used for: Sharing data between containers.
- Must know: Yes · Asked: 0 · 📍 Recording 17:59

## 10. Volume only at container creation time
- One-line: Volume cannot be attached after container is created; attach while creating container only.
- Interview Q: Can we attach a volume after creating a container?
- Speak answer: No, we can't do that. We have to attach volume while creating the container only, in the docker run command itself.
- Used for: Correct container creation planning.
- Must know: Yes · Asked: 0 · 📍 Recording 54:08

## 11. Private registry volume path — /var/lib/registry
- One-line: Registry application stores images under /var/lib/registry inside container; mount host path on that destination.
- Interview Q: How do you attach volume to private registry container?
- Speak answer: Private registry application stores images under /var/lib/registry. So while creating registry container, mount host directory like /opt on /var/lib/registry destination path, instead of /etc/foo used in sample. Then pushed images get stored on host under /opt/docker/registry/v2/repositories. Even if registry container is removed, image remains; recreate with same mount and curl catalog shows image again.
- Used for: Making private registry persistent.
- Example (class): -v /opt:/var/lib/registry, pushed first:1.0, removed container, recreated, image still available.
- Must know: Yes · Asked: 0 · 📍 Recording 32:43

## 12. Bind mount folder scattering problem
- One-line: Directly attaching different host folders (/opt, /abc, /xyz) scatters volumes; external volume can mount at only one location.
- Interview Q: What is the problem with directly attaching host folders?
- Speak answer: If every container attaches a different folder from different locations, volumes are scattered and difficult to find/manage. System space is limited; if we attach external volume to machine, it can mount at only one location, so volumes should be under same location, like /opt/folder1, /opt/folder2.
- Used for: Reason for docker volume create.
- Must know: No · Asked: 0 · 📍 Recording 54:40

## 13. docker volume create / ls — named volumes
- One-line: docker volume create myvol creates named volume; docker volume ls lists volumes; all created under one location.
- Interview Q: How do you create and list Docker volumes?
- Speak answer: Docker provides better way: docker volume create v1, v2, v3 — create as many volumes as needed. docker volume ls lists them. All volumes are created under one location, /var/lib/docker/volumes, so external volume can be attached on that path.
- Used for: Managed persistent volumes.
- Example (class): docker volume create myvol, then docker volume ls showed myvol.
- Must know: Yes · Asked: 0 · 📍 Recording 56:27

## 14. Mount named volume with -v volume-name:container-path
- One-line: Instead of host path, give volume name: -v myvol:/etc — no need to specify host folder path.
- Interview Q: How do you mount a named volume to a container?
- Speak answer: While creating container, instead of /opt host path, provide volume name like -v v1:/etc. Volume is already created under /var/lib/docker/volumes, so we don't need to specify specific host path.
- Used for: Easy volume mounting.
- Must know: Yes · Asked: 0 · 📍 Recording 57:39

## 15. Docker networking — three default networks
- One-line: As soon as Docker is installed, three networks are created: bridge (default), host and none.
- Interview Q: What are the default Docker networks?
- Speak answer: When Docker is installed, three types of network get created: bridge, which is default; host; and none. While creating container, if we don't assign network, default bridge network gets assigned automatically. Most of the time, almost 100%, we use bridge network only.
- Used for: Container communication basics.
- Example (class): docker network ls showed bridge, host, none.
- Must know: Yes · Asked: 0 · 📍 Recording 59:46

## 16. None network — no network, security use
- One-line: --network none = no network/internet to container; used in security industry to run malicious samples safely.
- Interview Q: What is none network? Where is it used?
- Speak answer: If we specify --network none while creating container, we are not giving any network to container; there will be no internet. It is mostly used in security industry — run malicious sample inside container, understand its behaviour, but it cannot connect/download anything, so no harm. Security researcher can analyze safely.
- Used for: Isolated container, security analysis.
- Example (class): docker run --network none ...
- Must know: Yes · Asked: 0 · 📍 Recording 60:28

## 17. Host network — same network as host, IP crunch
- One-line: --network host = container uses same network range/IPs as host machine; not recommended due to IP crunch.
- Interview Q: What is host network? Why not recommended?
- Speak answer: With --network host, container is in same network as host machine and gets IP from same range, like host 192.168.0.5, container 0.6, 0.7. It can be used if MySQL on host and app in container need to connect. But not recommended: organization subnet IPs are limited, containers will consume host network IPs and we will end up with IP crunch, not enough IPs.
- Used for: Special host-container communication only.
- Must know: Yes · Asked: 0 · 📍 Recording 63:24

## 18. Bridge network — docker0, private subnet, virtual interface
- One-line: Default bridge docker0 creates private subnet; each container gets IP like 172.17.0.2 and virtual interface to connect to bridge.
- Interview Q: Explain bridge network. How does container get IP?
- Speak answer: Bridge is default network. On host interface, Docker creates bridge network named docker0 and a private subnet inside system. Container created without network specification goes inside bridge network. For each container, a virtual interface is created to connect container to docker0 bridge, automatically by Docker. Each container gets IP from subnet, like 172.17.0.2, 172.17.0.5. Containers in same bridge network can directly talk to each other.
- Used for: Default container networking and communication.
- Example (class): ifconfig showed docker0 bridge; after creating container, virtual interface appeared; docker network inspect bridge showed container IP 172.17.0.2.
- Must know: Yes · Asked: 0 · 📍 Recording 65:33

## 19. docker network ls / inspect bridge
- One-line: docker network ls lists networks; docker network inspect bridge shows subnet, IPAM driver and containers in network.
- Interview Q: How do you see Docker networks and containers in a network?
- Speak answer: docker network ls shows default three networks: bridge, host, none. docker network inspect bridge shows network name, ID, created time, IPAM (IP address management) driver, subnet range from which containers get IP, and container section — empty initially, container appears there after creation with its IP.
- Used for: Checking network configuration.
- Example (class): After creating first container, inspect bridge showed container with IP 172.17.0.2.
- Must know: Yes · Asked: 0 · 📍 Recording 67:44

## 20. Bridge IP range conflict rule
- One-line: Bridge creates its own private range, never same as host/outside network; same range for multiple networks is not allowed.
- Interview Q: What if host network and bridge network have same IP range?
- Speak answer: That will never happen. Bridge network creates its own private range and will not impact or be same as outside network. While creating custom network with same range, Docker will not allow; it gives range conflict error.
- Used for: Network range planning.
- Must know: No · Asked: 0 · 📍 Recording 71:28

---
Next: Docker Day 4 — custom network creation and why, Docker Compose, and need of container orchestration, as sir said at the end of Day 3. Upload handwritten notes + Q/A questions; Buddy will add notes page numbers and mark Asked count / Only Q/A points.
