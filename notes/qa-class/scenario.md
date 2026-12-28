# QA Class — 🎭 Scenario questions

Topic: QA Class · Class day: Scenario questions
Source: All trainer Q/A questions in one place (moved from topic qa.md files Dec 29). Asked count = times sir asked. Asked once also important.

## 1. Push rejected — non-fast-forward, fix it
- One-line: Push is rejected when remote branch has commits we do not have locally; first pull, resolve conflict if any, then push again.
- Interview Q: Your push is rejected as non-fast-forward. What do you do?
- Speak answer: This happens when remote branch has new commits which are not in my local branch. Git rejects my push to protect those commits. First I run git pull to bring remote changes, resolve merge conflict if it comes, test, then git push again. I will not force push on a shared branch.
- Used for: Daily team work scenario question.
- Variations: Force push can overwrite team work, so avoid on shared branches.
- Example (Q/A): Sir explained remote branch has commits we do not have locally, so pull first, resolve conflict, then push back.
- Follow-up: Why not git push --force? It can delete others' commits on shared branch.
- Must know: Yes · Asked: 1 · Only Q/A · 📍 Dec 28 Q/A recording 46:25

## 2. Multiple CMD in Dockerfile — only last one works
- One-line: Dockerfile can have multiple CMD lines, but only the last CMD is effective when container starts.
- Interview Q: Can we use multiple CMD in a Dockerfile or multi-stage Dockerfile?
- Speak answer: We can write multiple CMD instructions, but Docker will use only the last CMD as the default command. Previous CMD lines are ignored. If I want to run multiple applications or multiple commands together, I should use one CMD with a shell script that starts them, or better, run separate containers for separate applications. In multi-stage build also, final stage CMD is what runs.
- Used for: Scenario question on Dockerfile behaviour.
- Variations: ENTRYPOINT plus CMD: ENTRYPOINT is fixed command, CMD gives default arguments.
- Example (Q/A): Sir gave this as tomorrow scenario example and asked it in multi-stage discussion.
- Follow-up: How to run two apps in one container? Use a startup script in CMD, but separate containers are better.
- Must know: Yes · Asked: 1 · Only Q/A · 📍 Dec 28 Q/A recording 54:07

## 3. AWS · Find instance in same network — VPC subnet private IP
- One-line: Instances in same VPC/subnet talk using private IP, check VPC, subnet, security group.
- Interview Q: How to find instance is in same network?
- Speak answer: In AWS console check both instances VPC ID and subnet. Same VPC means same network, they communicate with private IP. Security group must allow port. Different VPC needs VPC peering or public IP.
- Used for: EC2 networking troubleshooting.
- Variations: ping private IP from other instance to test.
- Example (Q/A): Example from old notes pic: How to find instance in same network?
- Follow-up: Same VPC different subnet? Still same network, route table decides.
- Must know: Yes · Asked: 1 · 📷 Old Q/A pics IMG_8886

## 4. Docker · Troubleshoot Docker container
- One-line: Check ps, logs, inspect, exec and stats step by step.
- Interview Q: How do you troubleshoot a Docker container?
- Speak answer: First docker ps -a to see status, docker logs for error, docker inspect for config, port and volume, docker exec to go inside running container, and docker stats for CPU memory. Based on error I fix image, command, port or volume.
- Used for: Debugging container problems.
- Variations: docker events also shows container events.
- Example (Q/A): Example: container exited, logs show application error.
- Follow-up: First command? docker ps -a and docker logs.
- Must know: Yes · Asked: 1 · 📍 Q/A class doc (previously asked)

## 5. Docker · Deleted Docker image — container stops?
- One-line: Running container keeps working, image delete does not stop it.
- Interview Q: Accidentally deleted Docker image, will container stop? If not how will it work?
- Speak answer: No, running container will not stop. Container has its own writable layer and filesystem already created from image. But new container cannot be created from that image until we pull or build image again. Also Docker normally does not allow deleting image used by container without force.
- Used for: Understanding image and container relation.
- Variations: docker rmi -f forces delete.
- Example (Q/A): Example: nginx container running, image deleted, website still works.
- Follow-up: Can we recreate container? Only after pulling image again.
- Must know: Yes · Asked: 1 · 📍 Q/A class doc (previously asked)

## 6. Docker · ECR ImagePullBackOff deployment failing
- One-line: Kubernetes cannot pull image from ECR due to permission, tag or repo issue.
- Interview Q: Pushed image to ECR successfully but deployment failing with ImagePullBackOff, how troubleshoot?
- Speak answer: I check pod events with kubectl describe pod for exact error. Common causes: wrong image name or tag, image not in ECR repository, node IAM role has no ECR pull permission, or private registry secret missing. I verify image exists in ECR, correct URI and tag in deployment, and IAM role permission.
- Used for: Debugging Kubernetes image pull.
- Variations: ErrImagePull comes before ImagePullBackOff.
- Example (Q/A): Example: tag latest pushed but deployment asks v2 tag.
- Follow-up: First command? kubectl describe pod.
- Must know: Yes · Asked: 1 · 📍 Q/A class doc (previously asked)

## 7. Docker · Jenkins pipeline success but Docker image failed
- One-line: Check which stage really failed, logs, Dockerfile and registry push.
- Interview Q: Jenkins pipeline completed successfully but Docker image failed, how troubleshoot?
- Speak answer: First I verify pipeline really succeeded or docker stage was skipped or error was ignored. Then check console logs of docker build and push stage, Dockerfile path, image tag, registry login credentials and disk space. I run docker build manually on agent to reproduce error.
- Used for: Debugging CI Docker stage.
- Variations: set -e or proper error handling so failure fails pipeline.
- Example (Q/A): Example: push failed due to expired Docker Hub password.
- Follow-up: Where check first? Jenkins console output docker stage.
- Must know: Yes · Asked: 1 · 📍 Q/A class doc (previously asked)

## 8. Docker · Docker build COPY failed error
- One-line: COPY fails when source file missing or outside build context.
- Interview Q: Docker build failed with COPY error, how troubleshoot?
- Speak answer: COPY failed usually means source file is not present in build context, wrong path or file name case, or file is in .dockerignore. I check Dockerfile COPY line, ls the files in build folder, and build from correct directory with correct context.
- Used for: Debugging Dockerfile build.
- Variations: Build context is folder given in docker build command.
- Example (Q/A): Example: COPY app.war but file name is app1.war.
- Follow-up: Can COPY take file outside context? No.
- Must know: Yes · Asked: 1 · 📍 Q/A class doc (previously asked)

## 9. Git · Recover accidentally deleted branch — git reflog
- One-line: git reflog shows old commit positions, branch can be recreated from commit hash.
- Interview Q: Branch accidentally deleted, how to recover?
- Speak answer: I will run git reflog to find last commit hash of deleted branch, then git branch branch-name hash to recreate it. If branch was on remote, fetch or restore from remote also possible.
- Used for: Recovering lost branch/commit.
- Variations: git fsck --lost-found also finds dangling commits.
- Example (Q/A): Example from old notes: git reflog, something sir said.
- Follow-up: Is reflog available forever? No, entries expire, default about 90 days.
- Must know: Yes · Asked: 1 · 📷 Old Q/A pics IMG_8888

## 10. Jenkins · Troubleshoot Jenkins pipeline failures
- One-line: Check console output, find failed stage, fix root cause, rerun.
- Interview Q: How do you troubleshoot Jenkins pipeline failures?
- Speak answer: First open console output and find exact stage and error line. Then check common causes: code compile error, test failure, credentials, agent offline, disk full, network or tool missing. Fix root cause and rerun, not just retry blindly.
- Used for: Debugging failed builds.
- Variations: Blue Ocean stage view shows failed stage quickly.
- Example (Q/A): Example: docker push fails, check credentials and registry login.
- Follow-up: First thing you check? Console output of failed stage.
- Must know: Yes · Asked: 2 · 📍 Q/A class doc (previously asked) · 📷 Old Q/A pics IMG_8890

## 11. Jenkins · Jenkins job stuck in queue
- One-line: Job waits because no free executor or matching agent label.
- Interview Q: How do you troubleshoot Jenkins job stuck in queue?
- Speak answer: Job stuck in queue usually means no executor free, agent offline, or label in Jenkinsfile does not match any agent. I check agent status, executor count and label, bring agent online or fix label.
- Used for: Debugging waiting jobs.
- Variations: Queue reason is shown on hovering build queue.
- Example (Q/A): Example: pipeline asks label docker but no agent has it.
- Follow-up: How check reason? Build queue shows why waiting.
- Must know: Yes · Asked: 1 · 📍 Q/A class doc (previously asked)

