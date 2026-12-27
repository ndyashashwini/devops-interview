# 🐳 Docker Day 2 — Detailed Notes 🌈

Topic: Docker · Day 2
Source: Day 2 class recording learning list only. Examples are as sir showed in class.

**🌟 Today in one line:** Push image to registry, understand layers and cache, make your own private registry.

- 🔵 **Blue topics** = why / concept
- 🟢 **Green topics** = steps / commands
- 🟠 **Orange topics** = careful points
- 🟣 **Purple topics** = sharing / next step

Read one topic at a time. Picture is inside the topic, only where it helps.
Your short Learning / practice points stay separate — your ✓ Learnt / Practised marks will not be erased.

---

## 🟢 Topic 1 — Start, stop, remove container and image 🧹

**🏠 Real life first:** A shop closed for the night can open again in the morning. But if shop is fully removed, first close it properly, then remove.

**👣 Steps as sir showed:**

1. Yesterday's container stopped because instance was stopped. `docker ps -a` shows running + stopped.
2. `docker start` with container **name or ID** (any one) starts stopped container again. App becomes accessible. No new container needed.
3. Remove container: **cannot remove directly while running**. First `docker stop mycontainer` — it takes some grace period so app shutdown happens properly. Then `docker rm mycontainer`. After removal, `docker ps -a` shows nothing for that container.
4. Remove image: `docker rmi <image-ID>`. If a container is running/existing on that image, deletion **fails** — container is linked with image. First stop + remove container, then delete image. In class it failed first, worked after stop + rm.
5. `docker rmi -f <image-ID>` = force delete, when **multiple image names are linked to same image ID** and normal rmi asks to do it forcefully. In class both our image and Ubuntu image were deleted this way; locally no image remained.

> ⚠️ **Common mistake:** Trying `docker rm` / `docker rmi` directly on running things. Order is: stop container → rm container → rmi image.

📍 Recording 03:57 – 05:37, force delete 13:13

---

## 🟣 Topic 2 — Push to Docker Hub: account, tag, login, push 📤

**🏠 Real life first:** To keep your box in a public store room, first make your account, write your name on the box, show your ID, then keep it.

**👣 Steps as sir showed:**

1. **Account:** hub.docker.com → sign up with email, password, **username**. After login, **Repositories** shows images pushed under our account.
2. Direct `docker push first:1.0` → **permission denied**. Apart from Docker community people, nobody can push without username.
3. **Tag:** `docker tag first:1.0 <username>/first:1.0` — gives **another name (alias)** to same image. Image ID, created time, size remain same. `docker images` shows one more entry, same ID. **Memory does not double** — it is not a second image.
4. **Login:** even after tagging, push gives access denied if not authenticated. `docker login` asks username + password of Docker Hub account. Correct = **login succeeded**.
5. **Push:** `docker push <username>/first:1.0` completes in seconds. Refresh Docker Hub repositories: image visible, “pushed less than a minute ago”. **By default image is public** — anybody can pull it.
6. **Pull back:** after deleting local image, `docker pull <username>/first:1.0` brought back same pushed image.

![Registry push pull flow](docker-day2-registry-push-pull.png)

> 💡 **Remember:** Full order — create account → tag with username → docker login → docker push → anybody can pull and run.

📍 Recording 07:11 – 13:57

---

## 🔵 Topic 3 — Who writes Dockerfile in real project? ✍️

**🏠 Real life first:** The cook who knows the dish writes the recipe. The person serving only follows it.

- Writing Dockerfile **cannot be automated**; it has to be written in advance.
- Nowadays mostly **developers / service owners** write it, because they know what their microservice requires.
- Dockerfile is part of **source code repo** itself. DevOps clones repo and uses that Dockerfile for building image.

📍 Recording 28:48

---

## 🔵 Topic 4 — Image layers and checksum 🍰

**🏠 Real life first:** A layered cake. Bottom layer sponge, next cream, top fruit. Change only top fruit — bottom layers stay same.

**💻 Technical meaning:**

- Our image had **three layers**: `FROM` Ubuntu base, `RUN` installing Python + dependencies, `COPY` copying code.
- For **EXPOSE and CMD, layer does not get created**.
- `docker image inspect <image-ID>` shows layers information; class image showed three layers.
- For each layer Docker creates a **hash / checksum**. From that it understands: layer changed or same? Need to pull/push/rebuild or not? Same checksum = same layer.

![Image layers and cache](docker-day2-layers-cache.png)

> 💡 **Remember:** FROM, RUN, COPY create layers. EXPOSE, CMD do not.

📍 Recording 30:26 – 31:12

---

## 🟢 Topic 5 — Cache and delta: only changed layer moves ⚡

**🏠 Real life first:** Updating a photo album — only new photos are added, old pages are not printed again.

**💻 Technical meaning:**

- **Build cache:** rebuild same Dockerfile, no change → Docker checks each layer checksum, says **“using cache”**, does not re-pull Ubuntu or reinstall Python. Build finishes very quickly. Class second `docker build -t first:1.0 .` was fast with using cache, using cache.
- **Changed layer:** add extra dependency in RUN (class added redis with Python Flask) → checksum does not match → that layer rebuilds, and **all subsequent layers also re-execute** automatically. Next build again uses cache, because rebuild is already done.
- **Push/pull delta:** push again says **“layer already exists”**; pull again says **“image is already up to date”**. Only changed layer (delta) is pushed/pulled; unchanged layers ignored. After adding dependency, push pushed only that changed layer.

> ✅ **Class result:** Same layers are never sent or built again and again. That is why push/pull/build is fast.

📍 Recording 29:54, 33:33 – 34:56

---

## 🟠 Topic 6 — Public registry challenges: security + speed 🔐

**🏠 Real life first:** Keeping company secret files in a public locker on the road — anyone can open, and going there takes time in traffic.

- **Security:** proprietary app image cannot go to public registry. It is open to everybody; hackers can scan it and use our code inside image.
- **Speed:** push/pull goes through public network; time depends on individual network speed, and images are 200–500 MB.
- Docker Hub also has **private repositories** (like GitHub private/public), but image still sits on public network. If Docker Hub itself gets compromised, code can be misused. Free service = nobody responsible if something goes wrong; paid cloud registry takes responsibility and security.

> ⚠️ **Common mistake:** “Private repo on Docker Hub means fully safe for company code.” In class: still on public network, be careful.

📍 Recording 44:27, 59:51

---

## 🟣 Topic 7 — Private registry: your own store room 🏢

**🏠 Real life first:** Company store room inside office building. Fast to reach, and office security/firewall stops outsiders.

**💻 Technical meaning:**

- **Private registry** is hosted inside organization network. Push/pull on local network = **fast**. Organization network already secured with firewall, no external person can talk inside. Security + speed both solved.
- Registry is an **application** that understands how to store layered images. Docker community already made its image: `registry:2` on Docker Hub.
- Create it: `docker run -d --name private -p 5000:5000 registry:2`. If image not local, Docker automatically pulls it and creates container. That container works as private registry, on a server in organization network.
- **No UI** like Docker Hub. REST API to check images: `curl localhost:5000/v2/_catalog`. Initially empty; after push, it showed `first` image.
- Push/pull: tag with registry path `docker tag first:1.0 localhost:5000/first:1.0`, then `docker push localhost:5000/first:1.0`. Local network, **no authentication needed** in class setup. Pull `docker pull localhost:5000/first:1.0` is very fast, local. Anybody in same network can use machine-IP:5000 path.
- **Why not normal storage?** Normal storage does not understand layered image; repush copies everything again, occupies more space, cannot optimize. Registry app checks layers, avoids duplicate push and space wastage.

> 💡 **Remember:** Private registry address comes in image name itself: `localhost:5000/first:1.0`.

📍 Recording 45:27 – 55:18

---

## 🟣 Topic 8 — ECR: registry as a service ☁️

**🏠 Real life first:** Renting a bank locker instead of building your own store room. Bank takes care of safety and backup; you pay rent.

- Clouds provide registry as a service: AWS **ECR (Elastic Container Registry)**.
- Push/pull with **IAM rules/authentication**; only authorized people access. Both push and pull work, with authentication.
- Charged based on how many images and size stored. Cloud takes care of **backup and recovery**.
- Self-hosted private registry: backup/restore is **our responsibility**. Machine goes down or corrupts = images lost.

> 💡 **Remember:** Private registry = we manage. ECR = cloud manages, we pay by storage.

📍 Recording 57:57
