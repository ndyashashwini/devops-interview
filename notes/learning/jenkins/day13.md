# Jenkins Docker Container as Slave Day 13 — Learning List

Topic: Jenkins · Day 13
Source: Recording 14 class recording only. Sir configured a Docker container as a Jenkins slave/agent; the container was created, but the agent stayed offline in class because of credential and Java-version/image problems, so the job did not complete on the container in this recording. Examples are as sir showed in class. Break time and long cleanup/retry waiting are not made into points. No password, token, key, email, IP or credential value is written here — only placeholders.

## 1. Docker container as Jenkins slave — on-demand container
- One-line: Instead of a separate machine as slave, a new container spins up when a job runs, runs the job, then cleans up.
- Interview Q: Can a Docker container work as a Jenkins slave?
- Speak answer: Yes. Earlier we saw a separate machine configured as Jenkins slave and running the job there. Now we configure a Docker container as a slave. As soon as we run any specific job, a new container will spin up, it will run our job, and then clean up that container. It is kind of on-demand Jenkins slave creation.
- Used for: Getting a fresh build environment only when a job runs.
- Example (class): Sir said in real-time projects also we use Docker for creating the slave.
- Follow-up: What happens after job completes? The container system created for it gets cleared up/deleted.
- Must know: Yes · Asked: 0 · 📍 Recording 45:54

## 2. Docker Remote API — Jenkins talks to Docker through it
- One-line: To create containers from Jenkins, Docker Remote API configuration is needed first.
- Interview Q: What is needed before Jenkins can create Docker container slaves?
- Speak answer: To achieve Docker container as slave, we have something called Docker Remote API. We need some configuration for that, and we also need Docker plugin installation in Jenkins. Sir did the Remote API configuration first, then plugin installation.
- Used for: Letting Jenkins reach Docker and launch containers.
- Example (class): Sir configured Remote API on the server, then installed the Docker plugin.
- Must know: Yes · Asked: 0 · 📍 Recording 47:18

## 3. Install Docker first — docker.io with its dependency
- One-line: If Docker is not on the server, install it first; its dependency may need to be installed before docker.io.
- Interview Q: What if Docker is not installed on the Jenkins server?
- Speak answer: Sir checked the docker service file and found Docker itself was not there. He ran apt install for docker.io, got a conflicting dependency, so he installed the required dependency first, and once that was done, installed docker.io again.
- Used for: Preparing the server for Docker slave configuration.
- Example (class): Docker missing on sir's server, dependency installed first, then docker.io.
- Follow-up: On Amazon Linux server? A student noted apt will not be used there; installation command differs by OS.
- Must know: No · Asked: 0 · 📍 Recording 49:24

## 4. docker.service ExecStart — add TCP port 4243 and Docker socket
- One-line: Edit the docker.service file ExecStart line to expose Docker on TCP port 4243 plus the local Docker socket.
- Interview Q: How do you enable Docker Remote API?
- Speak answer: The configuration is in the docker.service file under the systemd system folder. In that file, in the ExecStart line where dockerd runs, sir added a -H option with tcp and port 4243, and another -H option specifying the Docker socket path under /var/run. All other stuff is kept as is, then save the file. Sir shared the exact line in chat for students to copy.
- Used for: Making Docker accessible remotely, not only locally.
- Example (class): Existing local socket path in ExecStart was replaced/added with TCP 4243 and unix Docker socket options.
- Follow-up: Earlier Docker was accessible how? Only locally, not remotely.
- Must know: Yes · Asked: 0 · 📍 Recording 50:24

## 5. daemon-reload and restart Docker service
- One-line: After editing docker.service, reload daemon configuration and restart Docker, then check status.
- Interview Q: What do you do after changing docker.service?
- Speak answer: After saving the file, we run systemctl daemon-reload, then restart the Docker service with systemctl restart for docker. Sir then checked the status and it was running, so the configuration was fine.
- Used for: Applying the Remote API configuration.
- Example (class): Restart done, status checked, Docker running with new configuration.
- Must know: Yes · Asked: 0 · 📍 Recording 51:57

## 6. curl localhost port 4243 version — validate Remote API
- One-line: curl to localhost:4243/version checks whether Docker Remote API is working.
- Interview Q: How do you validate Docker Remote API is enabled?
- Speak answer: To validate, we run curl localhost:4243/version. This checks whether the Remote API we enabled is working or not. Earlier Docker was not accessible remotely, only locally; now we enabled it on port 4243, and the curl response gives version information.
- Used for: Confirming configuration before configuring Jenkins cloud.
- Example (class): Students also tried the curl version API and got version information.
- Must know: Yes · Asked: 0 · 📍 Recording 53:21

## 7. Install Docker plugin in Jenkins
- One-line: Manage Jenkins, Plugins, Available, search Docker and install the Docker plugin.
- Interview Q: Which plugin is needed for Docker container slaves?
- Speak answer: We need to enable the Docker plugin in Jenkins. Go to Manage Jenkins, plugins option, go to available plugins, search Docker and install it. After installation, Docker appears in the installed section.
- Used for: Getting Docker cloud option in Jenkins.
- Example (class): Sir installed Docker plugin and confirmed it in installed plugins.
- Must know: Yes · Asked: 0 · 📍 Recording 54:10

## 8. New cloud of type Docker — Manage Nodes, Clouds
- One-line: Container slaves are configured as a cloud: Manage Jenkins, nodes, Clouds, New cloud, type Docker.
- Interview Q: Where do you configure Docker container agents in Jenkins?
- Speak answer: Go to Manage Jenkins, find manage nodes, and under nodes click Clouds. We have already installed the plugin, so click New cloud, give a cloud name like docker, type is Docker because we installed that plugin, and click Create.
- Used for: Telling Jenkins where to create container agents.
- Example (class): Cloud name given as docker, type Docker, created.
- Must know: Yes · Asked: 0 · 📍 Recording 78:13

## 9. Docker host URI and test connection
- One-line: Docker host URI is tcp with private IP and port 4243; test connection should return API version.
- Interview Q: What Docker host details are given in the cloud configuration?
- Speak answer: In Docker host URI we provide tcp with the private IP of our machine and port 4243, where we configured the Remote API. No server credential was defined, so that is okay. We enable it, expose Docker host, give container capacity like 100, and do test connection. It was able to reach the Docker Remote API and gave the API version.
- Used for: Connecting Jenkins cloud to Docker on the server.
- Example (class): Test connection succeeded and showed version/API version.
- Must know: Yes · Asked: 0 · 📍 Recording 79:22

## 10. Docker agent template — label, name and image
- One-line: Agent template defines label, template name and the Docker image in which the job will execute.
- Interview Q: What is a Docker agent template in Jenkins?
- Speak answer: After cloud connection, we configure the Docker agent template. Click add Docker template, provide the label by which the container will be created, like java-docker-slave label in class, give a template name, and provide the image name where our job should get executed.
- Used for: Defining what kind of container Jenkins should launch.
- Example (class): Label remembered by sir as the important thing to use later in the job.
- Follow-up: Why remember label? Job must be restricted to that label to run on the container.
- Must know: Yes · Asked: 0 · 📍 Recording 80:34

## 11. Image must already have Java and Maven for Java build
- One-line: For Maven build/test, the image must already contain Java and Maven; search such an image on Docker Hub.
- Interview Q: How do you choose the Docker image for a Jenkins agent?
- Speak answer: If we want to run Java Maven build and test, Java and Maven should already be there in the image. So we use an image which already has Maven and Java installed. We can search on hub.docker.com for Maven or Jenkins slave images uploaded by users and copy the image name. In an organization, every organization has a standard base image and we use that image.
- Used for: Job tools available inside the container from the start.
- Example (class): Sir searched Docker Hub for a Jenkins slave/Maven image and copied its name into the template.
- Must know: Yes · Asked: 0 · 📍 Recording 81:30

## 12. Template settings — remote root, label expression, registry auth
- One-line: Template also has instance capacity, remote file system root, label-only usage and registry authentication if needed.
- Interview Q: What other settings are in a Docker agent template?
- Speak answer: We can give remote file system root like /home/jenkins, under which the job will be created. We select use only for jobs with label expression, so only jobs with that label use this container. Registry authentication is not required because we are using the image from Docker Hub. The Docker image must have Java installed, so the Jenkins remote agent can be copied into the container and run using that Java.
- Used for: Controlling where and for which jobs containers launch.
- Example (class): Sir set /home/jenkins root, label-expression usage, no registry authentication for Docker Hub image.
- Must know: No · Asked: 0 · 📍 Recording 83:14

## 13. Connect to container with SSH credentials
- One-line: Template connect method is SSH, so username/password credentials for the image must be added and selected.
- Interview Q: How does Jenkins connect to the Docker container agent?
- Speak answer: In the template we configure how to connect to the container, connect with SSH, using SSH configuration. For that we add a credential with the username and password of the image, given here only as placeholders, and select that credential in the template. Without it, login to the container fails.
- Used for: Jenkins logging in to the launched container to run the agent.
- Example (class): Sir first could not add the credential, saved without it, and the agent failed; later he added username/password credential and selected it.
- Must know: Yes · Asked: 0 · 📍 Recording 85:28

## 14. Restrict job to Docker label — build waits for executor
- One-line: In job configure, restrict where it can run to the Docker label; build then waits for that container executor.
- Interview Q: How do you run a job on the Docker container slave?
- Speak answer: Go to the job configure page, in restrict where this project can be run, give the label expression of the Docker template. That means we want to run this job on a node which has this label, so Jenkins will create a container and run it. Save and build; it shows pending, waiting for next available executor, because Jenkins does not yet have a node with that label until the container launches.
- Used for: Sending the job to a container instead of master or normal slave.
- Example (class): Sir restricted a git/build job to the java docker slave label and built it.
- Must know: Yes · Asked: 0 · 📍 Recording 87:32

## 15. Agent offline — selected credentials not found, containers retry
- One-line: Container got created but agent was offline because credentials were missing, and Jenkins kept creating more containers.
- Interview Q: Why did the Docker agent go offline in class?
- Speak answer: The container got created, but the agent was offline because it failed to launch the agent process. The log said selected credentials not found, so it was a problem of credentials. Because login was failing, Jenkins kept trying to create multiple containers again and again.
- Used for: Troubleshooting Docker agent launch failure from logs.
- Example (class): Many failed container nodes got created automatically while login kept failing.
- Follow-up: Where to check reason? Agent log shows the error details.
- Must know: Yes · Asked: 0 · 📍 Recording 88:50

## 16. Clean up failed container nodes — delete agent one by one
- One-line: Failed container agents are deleted from Manage Jenkins nodes; there is no select-all option.
- Interview Q: How do you clean up failed Docker agent nodes?
- Speak answer: Go to Manage Jenkins, nodes, and delete the agent nodes that got created. There is no option to select all and delete, so sir deleted them one by one from the dropdown. Cleaning old failed nodes helps to know exactly what the new error is.
- Used for: Removing retry-created failed nodes before trying again.
- Example (class): Sir cleaned all extra container hosts/nodes, then tried the build again.
- Must know: No · Asked: 0 · 📍 Recording 92:20

## 17. Java version mismatch in image — agent cannot launch
- One-line: Image had Java 1.8 but Jenkins expected Java 11, so agent process could not start.
- Interview Q: Why can a Docker agent fail even after credentials are fixed?
- Speak answer: The log showed Java could not be figured out correctly. The image was checking Java in an OpenJDK 1.8 path, but the requirement was Java 11. It was not a problem of what we configured; it was a version dependency problem, because the public image we used did not have the Java version Jenkins needed.
- Used for: Checking image Java version before using it as agent.
- Example (class): Container created, agent offline, log showed Java 1.8 path against Java 11 expectation.
- Must know: Yes · Asked: 0 · 📍 Recording 97:27

## 18. Organisation builds its own agent image in registry
- One-line: In a company, the slave image is built as per requirement and kept in a registry, avoiding public-image dependency issues.
- Interview Q: How do companies avoid Docker agent image problems?
- Speak answer: Usually in an organization, whatever image we use to run as Docker slave, we create it on our own as per our requirement, for example a Java project with specific dependencies. Those images are already built and put on some registry, and whenever we want to use it we just use that image, so we will not run into dependency issues. In class we did not have our own image, so we tried someone's open-source image and it did not match our requirement.
- Used for: Reliable container slave with correct tools and versions.
- Example (class): Public Jenkins slave image failed on Java version; sir explained own registry image is the normal way.
- Must know: Yes · Asked: 0 · 📍 Recording 100:11

## 19. Template auto-disabled after back-to-back failures
- One-line: After repeated launch failures, Jenkins automatically disables the Docker template for some minutes.
- Interview Q: Why did Jenkins stop launching the Docker container after failures?
- Speak answer: The template got disabled automatically because of back-to-back failures, so the template or job will not run into the same problem again and again. It showed it can be enabled again only after some minutes. That is why the label was not available and the build stayed pending.
- Used for: Understanding why no new container launches after repeated failures.
- Example (class): Sir saw template disabled with a re-enable waiting time of a few minutes.
- Follow-up: What else can a simple image lack? Sir's next simple image did not have SSH itself, so connection still failed.
- Must know: No · Asked: 0 · 📍 Recording 108:27

## 20. Why containers — VM static resources vs container dynamic resources
- One-line: Virtual machines need CPU/RAM fixed at start and downtime to change; containers use host resources dynamically.
- Interview Q: What is Docker/container in simple words?
- Speak answer: Earlier we bought hardware and installed applications on it. In production we cannot deploy many applications on a single system, because if one goes wrong others get impacted and restart gives downtime to end users, so resources get wasted. Virtualization created multiple virtual machines, isolated environments on a single machine, but VM was slow and CPU/RAM allocation is static: to change it we must stop the VM, which again gives downtime. Containerization is similar to VM, we create a container and run our application inside it, but resource allocation is dynamic, it keeps using resources available on the host machine without downtime.
- Used for: Understanding why Docker is used for build slaves and applications.
- Example (class): Sir gave this brief because Docker and Kubernetes training was still to come after AWS.
- Must know: Yes · Asked: 0 · 📍 Recording 113:11

## 21. Docker image and Docker Hub — mini OS plus dependencies
- One-line: Image contains mini operating system and all dependencies; Docker Hub is the remote place where images are stored.
- Interview Q: What is a Docker image and where is it stored?
- Speak answer: Docker Hub is a remote location where images are stored. To create a virtual machine we get an ISO or VMDK file; similarly, to create a Docker container we need an image. Someone already creates that image and keeps it there, or we can create our own. The image contains a mini operating system and all the dependencies required to run our application.
- Used for: Starting a container with ready environment.
- Example (class): Sir downloaded/searched a ready Jenkins slave image from Docker Hub instead of creating his own.
- Follow-up: In Jenkins slave case, what is the container? A small mini environment on the Jenkins server to run the specific job, cleared after the job.
- Must know: Yes · Asked: 0 · 📍 Recording 117:09

## 22. One pipeline per microservice — interview answer
- One-line: Number of pipelines depends on microservices; usually one pipeline for each microservice with build, test, deploy stages.
- Interview Q: How many pipelines do you manage?
- Speak answer: It depends on how many microservices we have. For each microservice we create one pipeline with build, test and deploy stages. There can also be test or integration testing pipelines depending on environments like dev, stage and production, so number is not fixed. In interview we can visualize an application, for example 10 microservices, each with one pipeline and a few jobs/stages: developer commits, repo is loaded, build runs, unit tests run, feedback is configured, integration testing is done, then deployment to production. Keep the number realistic, like 10 to 14 microservices, and explain confidently.
- Used for: Answering pipeline-count interview questions realistically.
- Example (class): Big application example with UI, business logic and database microservices, each with its own pipeline.
- Must know: Yes · Asked: 0 · 📍 Recording 121:36
