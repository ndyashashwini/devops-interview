# 🐳 Docker Day 3 — Detailed Notes 🌈

Topic: Docker · Day 3
Source: Day 3 class recording learning list only. Examples are as sir showed in class.

**🌟 Today in one line:** Volume saves data after container goes. Networking lets containers talk.

- 🔵 **Blue topics** = why / concept
- 🟢 **Green topics** = steps / commands
- 🟠 **Orange topics** = careful points
- 🟣 **Purple topics** = sharing / next step

Read one topic at a time. Picture is inside the topic, only where it helps.
Your short Learning / practice points stay separate — your ✓ Learnt / Practised marks will not be erased.

---

## 🔵 Topic 1 — Container storage is temporary ⏳

**🏠 Real life first:** Writing on a whiteboard in a rented room. Room vacated, board cleaned, writing gone.

**💻 Technical meaning:**

- When container is created, by default some **temporary storage** from host machine is given. App data/logs store there.
- Lifetime of temporary storage is **associated with container lifetime**. Container goes down/deleted → temporary storage removed → **data lost**.
- **Stateless app:** not interested in storing user information; data loss is fine.
- **Stateful app:** must maintain user data persistently. If data lost, next visit user is considered completely new. Stateful apps need **persistent storage**.

> 💡 **Remember:** First decide — is app stateful or stateless? That decides volume need.

📍 Recording 05:13 – 06:19

---

## 🟢 Topic 2 — Volume: attach host folder to container 💾

**🏠 Real life first:** Instead of whiteboard, write in your own notebook kept outside the room. Room vacated, notebook stays with you.

**💻 Technical meaning:**

- While creating container, **attach/mount a host machine directory** to a container path. This is **Docker volume**.
- App feels it is writing on container path, but data actually writes on **host machine path**.
- Container goes down, data remains. Recreate container with same volume on same path, old data available as it is.
- Class example: host `/opt` mounted to `/etc/foo` inside container.
- **Real example:** private registry container without volume — if it goes down, **all pushed images lost**. Attach volume to registry container; recreating with same volume brings all images back.

![Without volume vs with volume](docker-day3-volume-persist.png)

> ⚠️ **Common mistake:** Thinking volume can be attached later, after container creation. No — attach **while creating container only**, in `docker run` itself.

📍 Recording 07:05 – 08:51, creation-time rule 54:08

---

## 🟢 Topic 3 — Proof in class: abc.txt lost, test.txt saved ✅

**👣 Without volume demo:**

1. Login inside container with `docker exec -it`, create `abc.txt` in /tmp (`echo test data > abc.txt`), like app-generated data.
2. Stop + remove container, create container again, login — only `app.py` there, **`abc.txt` not there**. Temporary storage cleaned up.

**👣 With volume demo:**

1. Attach volume: `-v /opt:/etc/foo` in docker run. Host directory first, container directory second. Destination path **created if not exists**. Whatever is in host `/opt` becomes available inside at `/etc/foo` (class: containerd folder visible inside).
2. Inside container create `test.txt` in `/etc/foo`. Come out, `ls /opt` on host also shows `test.txt`, because /opt is mounted.
3. Stop + remove container; `ls /opt` still shows `test.txt`.
4. Create container again with same mounting, login, `/etc/foo` again has `test.txt`.

> ✅ **Class result:** That is persistent storage — file survives container delete.

**Same volume, many containers:** one command attaches volume to only one container. Same volume can attach to **multiple containers using multiple separate docker run commands**, same `-v` in each. Multiple volumes can also attach to same container.

📍 Recording 12:23 – 17:59

---

## 🟢 Topic 4 — Private registry volume path 📦

**🏠 Real life first:** Keep boxes in the exact shelf where the storekeeper looks. Wrong shelf = boxes “lost” even if present.

- Registry application stores images under **`/var/lib/registry`** inside container.
- So mount host directory on that destination: `-v /opt:/var/lib/registry` (instead of sample `/etc/foo`).
- Pushed images then store on host under `/opt/docker/registry/v2/repositories`.
- Class proof: pushed `first:1.0`, removed registry container, recreated with same mount, `curl` catalog showed image again.

> 💡 **Remember:** Volume destination path must match where the application actually stores data.

📍 Recording 32:43

---

## 🟠 Topic 5 — Bind mount scattering vs named volumes 🗂️

**🏠 Real life first:** Keeping things in 10 different houses — finding anything is difficult. One store room with labelled boxes is easy.

- Directly attaching different host folders (`/opt`, `/abc`, `/xyz`) **scatters volumes**, difficult to find/manage. System space is limited; external volume can mount at **only one location**, so volumes should be under same location like `/opt/folder1`, `/opt/folder2`.
- Better way: **named volumes**.
  - `docker volume create myvol` creates named volume (create v1, v2, v3, as many as needed).
  - `docker volume ls` lists volumes.
  - All created under one location: `/var/lib/docker/volumes`. External volume can attach on that path.
- Mount named volume: instead of host path, give volume name — `-v myvol:/etc`. No need to specify host folder path.

> 💡 **Remember:** `-v /opt:/etc/foo` = host folder mount. `-v myvol:/etc` = named volume mount.

📍 Recording 54:40 – 57:39

---

## 🔵 Topic 6 — docker run image search order 🔍

**🏠 Real life first:** Looking for a book: first your shelf, then office library, then public library. Nowhere = error.

- `docker run` first checks image **locally**. Available? Use it.
- Not local → checks **private registry**, then **public registry**.
- Available on public registry → pulls and creates container. Class example: image not local, pulled from Docker Hub, container created.
- Not available anywhere → error, no such image.

📍 Recording 11:29

---

## 🔵 Topic 7 — Three default networks 🌐

**🏠 Real life first:** Three types of roads: private colony road (bridge), main city road shared with everyone (host), and no road at all (none).

**💻 Technical meaning:** As soon as Docker is installed, three networks are created: **bridge (default), host, none**. No network assigned in docker run → default bridge automatically. Most of the time, almost 100%, we use bridge only.

![Three default networks](docker-day3-three-networks.png)

**None network:** `--network none` = no network, no internet to container. Mostly used in **security industry**: run malicious sample inside container, understand behaviour, but it cannot connect/download anything, so no harm. Researcher analyzes safely.

**Host network:** `--network host` = container in same network as host, IP from same range (host 192.168.0.5, container 0.6, 0.7). Can be used if MySQL on host and app in container need to connect. **Not recommended:** organization subnet IPs limited, containers consume host IPs → **IP crunch**, not enough IPs.

📍 Recording 59:46 – 63:24

---

## 🟢 Topic 8 — Bridge network: docker0 and container IP 🌉

**🏠 Real life first:** Colony gate and internal roads. Each house gets a house number; houses inside colony can visit each other directly.

**💻 Technical meaning:**

- Bridge is default network. Docker creates bridge named **docker0** and a **private subnet** inside system.
- Container created without network specification goes inside bridge network.
- For each container, a **virtual interface** is created to connect container to docker0 bridge, automatically by Docker.
- Each container gets IP from subnet, like **172.17.0.2**, 172.17.0.5. Containers in same bridge network can **directly talk** to each other.
- Class check: `ifconfig` showed docker0 bridge; after creating container, virtual interface appeared.
- `docker network ls` lists bridge, host, none.
- `docker network inspect bridge` shows network name, ID, created time, IPAM (IP address management) driver, subnet range, and container section — empty initially, container appears after creation with its IP 172.17.0.2.
- **Range conflict rule:** bridge creates its own private range, never same as host/outside network. Creating custom network with same range as another network is **not allowed** — range conflict error.

> ✅ **Class result:** Inspect bridge after first container showed container with IP 172.17.0.2 inside network.

📍 Recording 65:33 – 71:28
