# Docker Day 2 — Learning List

Topic: Docker · Class day: Day 2
Source: Day 2 class recording, cross-checked with teacher Docker class notes. Examples below are as sir showed in class. When you upload your handwritten notes, Buddy will cross-check examples and add notes page numbers.

## 1. docker start — start stopped container
- One-line: Start an already created, stopped container again; name or container ID, any one.
- Interview Q: How do you start a stopped container?
- Speak answer: docker ps -a shows running as well as stopped containers. If the instance was stopped, the container inside also stopped. docker start with container name or ID starts it again, and the application becomes accessible.
- Used for: Restarting existing container without creating new one.
- Example (class): Yesterday's container was stopped because instance was stopped; docker start by name started it.
- Must know: Yes · Asked: 0 · 📍 Recording 03:57

## 2. docker stop + docker rm — remove container
- One-line: Container cannot be removed directly while running; first docker stop, then docker rm.
- Interview Q: How do you delete a container?
- Speak answer: First stop the container with docker stop container-name. It takes some grace period so application shutdown happens properly. Once stopped, docker rm container-name removes it. After removal, docker ps -a shows nothing for that container.
- Used for: Deleting container.
- Example (class): docker stop mycontainer, wait, then docker rm mycontainer.
- Follow-up: Why grace period? For proper application shutdown.
- Must know: Yes · Asked: 2 · 📍 Recording 04:27 · 🎙️ Dec 21 Q/A 03:02, 03:11

## 3. docker rmi — remove image, container link rule
- One-line: docker rmi removes image, but not if a container is running/existing on that image.
- Interview Q: How do you delete a Docker image? Why does it fail sometimes?
- Speak answer: docker rmi image-ID removes the image. If there is already a container running on that image, it will not be able to delete it, because container is linked with the image. First stop and remove the container, then delete the image.
- Used for: Deleting local image.
- Example (class): docker rmi failed while container was running; after stop + rm container, image deletion worked.
- Must know: Yes · Asked: 0 · 📍 Recording 05:37

## 4. Docker Hub account and repositories
- One-line: hub.docker.com — sign up with email, choose username; pushed images appear under Repositories.
- Interview Q: How do you create a Docker Hub account?
- Speak answer: Go to hub.docker.com, click sign up, provide email, password and username. After login, under Repositories we can see all images pushed under our account.
- Used for: Pushing images to public registry.
- Must know: Yes · Asked: 0 · 📍 Recording 07:11

## 5. Direct docker push — permission denied
- One-line: Pushing image name directly gives permission denied; only Docker community can push without username.
- Interview Q: Why does docker push give permission denied?
- Speak answer: If we directly do docker push first:1.0, we get permission denied, because apart from Docker community people, nobody else can directly push an image. We must create an account and provide our account name with the image.
- Used for: Understanding tagging need.
- Example (class): docker push first:1.0 → permission denied.
- Must know: Yes · Asked: 0 · 📍 Recording 09:27

## 6. docker tag — tag image with username
- One-line: docker tag old-image username/image-name — gives another name (alias) to same image.
- Interview Q: What is docker tag? Why do we tag before push?
- Speak answer: We tag the image with our Docker username, like docker tag first:1.0 username/first:1.0. This only creates another name for the same image — image ID, created time and size remain same. It is an alias, not a second image, so memory does not double.
- Used for: Telling Docker where/under which account to push.
- Example (class): After tagging, docker images showed one more entry with same image ID and size.
- Follow-up: After tagging, are there two images taking double memory? No, alias only.
- Must know: Yes · Asked: 0 · 📍 Recording 09:57

## 7. docker login — authenticate before push
- One-line: docker login asks username and password of Docker Hub account; login succeeded means authenticated.
- Interview Q: What is docker login?
- Speak answer: Even after tagging, push gives access denied if not authenticated. docker login asks username and password used while creating the account. If correct, we get login succeeded, then docker push works.
- Used for: Authentication to registry.
- Must know: Yes · Asked: 0 · 📍 Recording 11:10

## 8. docker push to Docker Hub — public by default
- One-line: docker push username/image:tag pushes image; by default image is public, anybody can pull it.
- Interview Q: How do you push an image to Docker Hub?
- Speak answer: Create account, tag image with username, docker login, then docker push username/first:1.0. Push completes in seconds. Refresh Docker Hub repositories to see image pushed just now. By default the image is public, so anybody can pull it.
- Used for: Sharing image through public registry.
- Example (class): Image pushed and visible in repositories, "pushed less than a minute ago".
- Must know: Yes · Asked: 0 · 📍 Recording 11:57

## 9. docker rmi -f — force delete image with multiple names
- One-line: If multiple image names are linked to same image ID, docker rmi asks force; use -f.
- Interview Q: When do you use docker rmi -f?
- Speak answer: When multiple names are linked to the same image, normal docker rmi does not delete and asks to do it forcefully. docker rmi -f image-ID deletes it. In class, both our image and Ubuntu image were deleted this way, so locally no image remained.
- Used for: Force removing image.
- Must know: Yes · Asked: 0 · 📍 Recording 13:13

## 10. docker pull — pull image from registry
- One-line: docker pull username/image:tag downloads image from Docker Hub to local machine.
- Interview Q: How do you pull an image?
- Speak answer: docker pull with image name pulls it from Docker Hub. In class, after deleting local image, docker pull brought back the same pushed image. Procedure summary: create account, get username, tag image, authenticate with docker login, push; anybody can pull and run.
- Used for: Getting image on another machine/developer system.
- Must know: Yes · Asked: 1 · 📍 Recording 13:57 · 🎙️ Dec 21 Q/A 00:57

## 11. Dockerfile in CI/CD — developers write it
- One-line: Writing Dockerfile cannot be automated; nowadays developers/service owners write it, kept in source code repo.
- Interview Q: In CI/CD pipeline, how do you automate writing Dockerfile?
- Speak answer: Writing Dockerfile we cannot automate; it has to be written in advance. Nowadays mostly developers, the service owners, write the Dockerfile because they know what their microservice requires. Dockerfile is part of source code repo itself; DevOps clones the repo and uses that Dockerfile for building the image.
- Used for: Real project working style.
- Must know: Yes · Asked: 0 · 📍 Recording 28:48

## 12. Image layers — FROM, RUN, COPY create layers
- One-line: For every FROM, RUN and COPY instruction, a layer gets created; EXPOSE and CMD do not create layer.
- Interview Q: What are layers in a Docker image?
- Speak answer: Our image had three layers — FROM Ubuntu base image, RUN installing Python and dependencies, COPY copying code. For EXPOSE and CMD instructions, layer does not get created. docker image inspect image-ID shows layers information.
- Used for: Understanding image structure, cache, push/pull speed.
- Example (class): docker image inspect showed three layers for first:1.0.
- Must know: Yes · Asked: 0 · 📍 Recording 30:26

## 13. Layer checksum / hash
- One-line: For each layer Docker creates a hash/checksum to identify if layer changed or is same.
- Interview Q: How does Docker know a layer is already present?
- Speak answer: Internally for each layer Docker creates one hash or checksum. From that it understands whether it needs to pull/push/rebuild that layer or not. If checksum is same, layer is same; if changed, checksum will not match.
- Used for: Layer identification in build, push and pull.
- Must know: Yes · Asked: 0 · 📍 Recording 31:12

## 14. Layer already exists — push/pull delta only
- One-line: Push/pull again says "layer already exists" / "image up to date"; only changed layer (delta) is pushed/pulled.
- Interview Q: What happens if you push or pull the same image again?
- Speak answer: If image is already pushed, docker push says layer already exists and does not push again. Similarly docker pull says image is already up to date. Only the changed layer, the delta, gets pushed or pulled; unchanged layers are ignored.
- Used for: Fast push/pull, less network usage.
- Example (class): After adding one extra dependency in RUN layer, push pushed only that changed layer; other layers said already there.
- Must know: Yes · Asked: 0 · 📍 Recording 29:54

## 15. Build cache — using cache
- One-line: Rebuilding same Dockerfile is very fast; Docker says "using cache" for unchanged layers.
- Interview Q: What is Docker build cache?
- Speak answer: When we rebuild the image with no change, Docker checks each layer checksum. FROM Ubuntu unchanged, Python dependency unchanged, so it does not re-pull or reinstall; it says using cache and build happens very quickly.
- Used for: Fast image builds.
- Example (class): Second docker build -t first:1.0 . finished fast with using cache, using cache.
- Must know: Yes · Asked: 0 · 📍 Recording 33:33

## 16. Changed layer rebuilds subsequent layers
- One-line: If one layer changes, that layer and all subsequent layers must re-execute.
- Interview Q: What happens when you change a dependency in Dockerfile and rebuild?
- Speak answer: If we add an extra dependency in RUN instruction, checksum does not match, so that layer rebuilds. If layer number two re-executes, all subsequent layers also need to re-execute, and Docker automatically does it. Next build again uses cache because rebuild is already done.
- Used for: Dockerfile change behaviour.
- Example (class): Added redis dependency with Python Flask; layer 2 rebuilt, next build again using cache.
- Must know: Yes · Asked: 0 · 📍 Recording 34:56

## 17. Public registry challenges — security and speed
- One-line: Public registry: anybody can pull/scan image, code risk; push/pull speed depends on public network.
- Interview Q: What are the challenges of public registry?
- Speak answer: First challenge is security — proprietary application image cannot be pushed to public registry because it is open to everybody; hackers can scan it and use our code inside the image. Second challenge is speed — push/pull goes through public network, time depends on individual network speed, and images are 200–500 MB.
- Used for: Reason for private registry.
- Must know: Yes · Asked: 0 · 📍 Recording 44:27

## 18. Private registry — benefit
- One-line: Registry hosted inside organization network: fast local push/pull, secured by firewall, no external access.
- Interview Q: What is a private registry? Why use it?
- Speak answer: Private registry is hosted inside our organization network itself. Push and pull happen on local network, so it is fast. Organization network is already secured with firewall, no external person can talk to internal network, so security and speed both issues are resolved.
- Used for: Storing proprietary images safely and fast.
- Must know: Yes · Asked: 0 · 📍 Recording 45:27

## 19. Create private registry — registry:2 container on port 5000
- One-line: Docker community registry application image is on Docker Hub; run it as container, it works as private registry on port 5000.
- Interview Q: How do you create a private registry?
- Speak answer: Registry is an application that understands how to store images. Docker community already created its image, registry:2, available on Docker Hub. We run a container from it with port binding 5000:5000 and name private. If image is not local, Docker automatically pulls it and creates container. That container works as private registry.
- Used for: Self-hosted registry in organization network.
- Example (class): docker run -d --name private -p 5000:5000 registry:2
- Follow-up: Where does private registry sit? On a server in organization network.
- Must know: Yes · Asked: 0 · 📍 Recording 46:27

## 20. Private registry catalog API — curl localhost:5000/v2/_catalog
- One-line: No UI for private registry; REST API curl localhost:5000/v2/_catalog lists images in registry.
- Interview Q: How do you check images in private registry?
- Speak answer: Like Docker Hub we don't have any UI to check images in private registry. There is a REST API: curl localhost:5000/v2/_catalog shows list of images available. Initially it was empty; after push, it showed first image.
- Used for: Verifying push to private registry.
- Must know: Yes · Asked: 0 · 📍 Recording 49:27

## 21. Push/pull private registry — tag with host:5000 path
- One-line: Tag image as localhost:5000/first:1.0 (or machine-IP:5000/...), then docker push/pull same path; no authentication locally.
- Interview Q: How do you push and pull image from private registry?
- Speak answer: First tag image with private registry path: docker tag first:1.0 localhost:5000/first:1.0. Then docker push localhost:5000/first:1.0. It is local network, no authentication needed. To pull, docker pull localhost:5000/first:1.0 — pulling is very fast because it is local. Anybody in same network can access using machine IP:5000 path.
- Used for: Sharing images inside organization.
- Example (class): Pushed first:1.0 to localhost:5000, deleted local image, pulled back fast.
- Must know: Yes · Asked: 0 · 📍 Recording 50:27

## 22. Why registry application, not normal storage
- One-line: Normal storage does not understand layered image; registry app checks layers, avoids duplicate push and space wastage.
- Interview Q: Why use registry image? Why not store images in normal storage?
- Speak answer: Registry application understands how to store layered images. If we repush, it understands this layer is already available and does not push again. Normal storage will happily copy everything again, occupy more and more space, and cannot optimize. That is why registry application is needed.
- Used for: Understanding registry purpose.
- Must know: Yes · Asked: 0 · 📍 Recording 55:18

## 23. ECR — cloud registry as a service
- One-line: AWS ECR (Elastic Container Registry) is registry as a service; push/pull with IAM authentication, charged by storage size.
- Interview Q: What is ECR? Private registry vs ECR?
- Speak answer: Clouds provide registry as a service, like AWS ECR. We can push and pull images there with IAM rules/authentication; only authorized people can access. They charge based on how many images and size stored, and they take care of backup and recovery. If we host private registry ourselves, backup/restore is our responsibility; if machine goes down or corrupts, we lose images.
- Used for: Real project registry choice.
- Follow-up: In ECR can we only push, not pull? No, both push and pull, with authentication.
- Must know: Yes · Asked: 0 · 📍 Recording 57:57

## 24. Docker Hub private repository caution
- One-line: Docker Hub also has private repositories, but images still sit on public network; free service means no responsibility if compromised.
- Interview Q: Can we create private repository on Docker Hub?
- Speak answer: On Docker Hub also we can create private repository/images, like GitHub private and public. But still it is available somewhere on the network; if Docker Hub itself gets compromised, images/code can be misused. Free service means nobody is responsible if something goes wrong; paid cloud registry takes responsibility and security.
- Used for: Registry security decision.
- Must know: No · Asked: 0 · 📍 Recording 59:51

---
Next: Docker Day 3 — Docker volumes and Docker networking, as sir said at the end of Day 2. Upload handwritten notes + Q/A questions; Buddy will add notes page numbers and mark Asked count / Only Q/A points.
