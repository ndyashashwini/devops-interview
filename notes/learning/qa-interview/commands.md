# Q/A Interview — ⌨️ Commands

Topic: Q/A Interview · Class day: Commands
Source: Trainer Q/A recordings from Dec 28 onwards (all topics, scenario/interview style). Asked count = times sir asked. Asked once also important.

## 1. Commit ID / Git SHA — unique ID of every commit
- One-line: Every commit gets a unique SHA ID; with that ID we can find, checkout, cherry-pick or revert that exact change.
- Interview Q: What is commit ID or Git SHA? Why is it important?
- Speak answer: When we commit, Git generates a unique commit ID, also called SHA. No two commits have the same ID. In company work this ID helps to know exactly which code version is deployed, check logs for that version, cherry-pick one commit, or revert one commit. Image tag also often uses commit ID, so we pull that exact image from registry and deploy.
- Used for: Tracking exact code version in deployment and debugging.
- Variations: git log --oneline shows short commit ID.
- Example (Q/A): Sir explained commit ID and SHA help to pull the exact image from ECR and deploy, and to check logs.
- Follow-up: How to see commit IDs? git log --oneline.
- Must know: Yes · Asked: 1 · Only Q/A · 📍 Dec 28 Q/A recording 38:12


## 2. Common Docker commands — name seven
- One-line: Daily commands: docker build, images, run, ps, logs, exec, stop, rm, pull, push.
- Interview Q: Tell me common Docker commands you use daily.
- Speak answer: docker build to build image from Dockerfile. docker images to list images. docker run to create and start container. docker ps to see running containers, docker ps -a for all. docker logs to check container logs. docker exec -it to go inside running container. docker stop and docker rm to stop and remove container. docker pull and docker push for registry.
- Used for: Daily container work and troubleshooting.
- Variations: docker volume create for volume, docker network ls for networks.
- Example (Q/A): Sir asked to tell some seven common commands in one word each.
- Follow-up: Container is exited, how to check reason? docker ps -a and docker logs.
- Must know: Yes · Asked: 1 · Only Q/A · 📍 Dec 28 Q/A recording 39:54

