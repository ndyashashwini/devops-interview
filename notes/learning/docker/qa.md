# Docker Q/A Questions — Trainer Asked

Topic: Docker · Class day: Q/A questions
Source: Q/A class doc (previously asked questions). Only new questions not already in seeded points are here; repeated questions are in asked-count-updates.md for +1 Asked today. Asked count = times question appears in Q/A class doc.

## 1. docker run vs docker start
- One-line: run creates new container, start starts existing stopped container.
- Interview Q: Difference between docker run and docker start?
- Speak answer: docker run creates a new container from image and starts it, with options like name and port. docker start only starts an already created stopped container, options cannot change.
- Used for: Creating vs restarting container.
- Variations: docker restart is stop plus start.
- Example (Q/A): Example: docker run -d -p 8080:80 nginx first time, docker start mycontainer later.
- Follow-up: Can we change port in docker start? No, recreate container.
- Must know: Yes · Asked: 1 · 📍 Q/A class doc (previously asked)

## 2. Troubleshoot Docker container
- One-line: Check ps, logs, inspect, exec and stats step by step.
- Interview Q: How do you troubleshoot a Docker container?
- Speak answer: First docker ps -a to see status, docker logs for error, docker inspect for config, port and volume, docker exec to go inside running container, and docker stats for CPU memory. Based on error I fix image, command, port or volume.
- Used for: Debugging container problems.
- Variations: docker events also shows container events.
- Example (Q/A): Example: container exited, logs show application error.
- Follow-up: First command? docker ps -a and docker logs.
- Must know: Yes · Asked: 1 · 📍 Q/A class doc (previously asked)

## 3. Deleted Docker image — container stops?
- One-line: Running container keeps working, image delete does not stop it.
- Interview Q: Accidentally deleted Docker image, will container stop? If not how will it work?
- Speak answer: No, running container will not stop. Container has its own writable layer and filesystem already created from image. But new container cannot be created from that image until we pull or build image again. Also Docker normally does not allow deleting image used by container without force.
- Used for: Understanding image and container relation.
- Variations: docker rmi -f forces delete.
- Example (Q/A): Example: nginx container running, image deleted, website still works.
- Follow-up: Can we recreate container? Only after pulling image again.
- Must know: Yes · Asked: 1 · 📍 Q/A class doc (previously asked)

## 4. ECR ImagePullBackOff deployment failing
- One-line: Kubernetes cannot pull image from ECR due to permission, tag or repo issue.
- Interview Q: Pushed image to ECR successfully but deployment failing with ImagePullBackOff, how troubleshoot?
- Speak answer: I check pod events with kubectl describe pod for exact error. Common causes: wrong image name or tag, image not in ECR repository, node IAM role has no ECR pull permission, or private registry secret missing. I verify image exists in ECR, correct URI and tag in deployment, and IAM role permission.
- Used for: Debugging Kubernetes image pull.
- Variations: ErrImagePull comes before ImagePullBackOff.
- Example (Q/A): Example: tag latest pushed but deployment asks v2 tag.
- Follow-up: First command? kubectl describe pod.
- Must know: Yes · Asked: 1 · 📍 Q/A class doc (previously asked)

## 5. Jenkins pipeline success but Docker image failed
- One-line: Check which stage really failed, logs, Dockerfile and registry push.
- Interview Q: Jenkins pipeline completed successfully but Docker image failed, how troubleshoot?
- Speak answer: First I verify pipeline really succeeded or docker stage was skipped or error was ignored. Then check console logs of docker build and push stage, Dockerfile path, image tag, registry login credentials and disk space. I run docker build manually on agent to reproduce error.
- Used for: Debugging CI Docker stage.
- Variations: set -e or proper error handling so failure fails pipeline.
- Example (Q/A): Example: push failed due to expired Docker Hub password.
- Follow-up: Where check first? Jenkins console output docker stage.
- Must know: Yes · Asked: 1 · 📍 Q/A class doc (previously asked)

## 6. Docker build COPY failed error
- One-line: COPY fails when source file missing or outside build context.
- Interview Q: Docker build failed with COPY error, how troubleshoot?
- Speak answer: COPY failed usually means source file is not present in build context, wrong path or file name case, or file is in .dockerignore. I check Dockerfile COPY line, ls the files in build folder, and build from correct directory with correct context.
- Used for: Debugging Dockerfile build.
- Variations: Build context is folder given in docker build command.
- Example (Q/A): Example: COPY app.war but file name is app1.war.
- Follow-up: Can COPY take file outside context? No.
- Must know: Yes · Asked: 1 · 📍 Q/A class doc (previously asked)

## 7. Docker networking types — bridge, host, none
- One-line: Default types are bridge, host and none; custom bridge is used for our own isolated network.
- Interview Q: Explain Docker networking types.
- Speak answer: Bridge is the default network; container gets its own private IP and talks through the bridge. Host means container uses host machine network directly, no separate container IP, fast but less isolation. None means no network for the container, used for testing or isolated work. In projects we mostly create custom bridge network so our containers talk by name and stay separate from other containers.
- Used for: Container-to-container communication and isolation.
- Variations: Overlay network is used in Swarm or multi-host setup.
- Example (Q/A): Student answer: bridge default, none for testing, host takes host IP.
- Follow-up: Which network do you use in project? Custom bridge.
- Must know: Yes · Asked: 2 · Only Q/A · 📍 Dec 28 Q/A recording 22:39, 33:58


## 8. Common Docker commands — name seven
- One-line: Daily commands: docker build, images, run, ps, logs, exec, stop, rm, pull, push.
- Interview Q: Tell me common Docker commands you use daily.
- Speak answer: docker build to build image from Dockerfile. docker images to list images. docker run to create and start container. docker ps to see running containers, docker ps -a for all. docker logs to check container logs. docker exec -it to go inside running container. docker stop and docker rm to stop and remove container. docker pull and docker push for registry.
- Used for: Daily container work and troubleshooting.
- Variations: docker volume create for volume, docker network ls for networks.
- Example (Q/A): Sir asked to tell some seven common commands in one word each.
- Follow-up: Container is exited, how to check reason? docker ps -a and docker logs.
- Must know: Yes · Asked: 1 · Only Q/A · 📍 Dec 28 Q/A recording 39:54

## 9. Multiple CMD in Dockerfile — only last one works
- One-line: Dockerfile can have multiple CMD lines, but only the last CMD is effective when container starts.
- Interview Q: Can we use multiple CMD in a Dockerfile or multi-stage Dockerfile?
- Speak answer: We can write multiple CMD instructions, but Docker will use only the last CMD as the default command. Previous CMD lines are ignored. If I want to run multiple applications or multiple commands together, I should use one CMD with a shell script that starts them, or better, run separate containers for separate applications. In multi-stage build also, final stage CMD is what runs.
- Used for: Scenario question on Dockerfile behaviour.
- Variations: ENTRYPOINT plus CMD: ENTRYPOINT is fixed command, CMD gives default arguments.
- Example (Q/A): Sir gave this as tomorrow scenario example and asked it in multi-stage discussion.
- Follow-up: How to run two apps in one container? Use a startup script in CMD, but separate containers are better.
- Must know: Yes · Asked: 1 · Only Q/A · 📍 Dec 28 Q/A recording 54:07
