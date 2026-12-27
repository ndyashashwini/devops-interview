# Docker Day 5 — Learning List

Topic: Docker · Class day: Day 5
Source: Day 5 class recording (Jenkins CI/CD with Docker image push to ECR assignment), cross-checked with teacher Docker class notes. Examples below are as sir showed in class. When you upload your handwritten notes, Buddy will cross-check examples and add notes page numbers.

## 1. CI/CD flow — developer push to Jenkins build
- One-line: Developer pushes code to GitHub → Jenkins pipeline triggers → pulls code, compiles, generates build (.war).
- Interview Q: Explain your CI/CD pipeline flow.
- Speak answer: When the developer pushes code to GitHub, the Jenkins pipeline job gets triggered automatically. Jenkins pulls the code, compiles it, and generates the build, for example a .war file.
- Used for: Automatic build on every code change.
- Must know: Yes · Asked: 0 · 📍 Recording 00:11

## 2. Old way vs Docker way of deploying .war
- One-line: Earlier build.war was deployed directly to a server with Tomcat installed; now we deploy it inside a Docker container.
- Interview Q: How is deployment different with Docker?
- Speak answer: Earlier, the build.war was deployed to a server where Tomcat was installed. Now we do not deploy the .war directly to a server; we deploy it to a Docker container, so Tomcat comes inside the image itself.
- Used for: Why Docker image is created in pipeline.
- Must know: Yes · Asked: 0 · 📍 Recording 00:53

## 3. Dockerfile for Tomcat application
- One-line: FROM tomcat as base image, COPY build.war into webapps folder.
- Interview Q: Write a Dockerfile to containerize a Java .war application.
- Speak answer: In the Dockerfile, first line FROM tomcat — tomcat is the image name. Then COPY instruction copies build.war from the host machine into the container's webapps folder. COPY always copies from host machine to container/image.
- Used for: Packaging application + Tomcat together in one image.
- Example (class): `FROM tomcat` and `COPY build.war /webapps` (webapps folder of Tomcat).
- Must know: Yes · Asked: 0 · 📍 Recording 01:42

## 4. docker build creates new image
- One-line: docker build with new image name and dot creates a new image using the Dockerfile.
- Interview Q: What happens when you run docker build?
- Speak answer: The moment we run docker build, it uses the Dockerfile, pulls the Tomcat image, copies build.war into webapps, and creates a new image. Any image name can be given. The dot means Dockerfile is in the current directory.
- Used for: Creating deployable image from Dockerfile + build.
- Example (class): `docker build -t <new-image-name> .`
- Must know: Yes · Asked: 0 · 📍 Recording 03:44

## 5. Run new image anywhere — no Tomcat install on server
- One-line: Running the new image creates container with build.war inside Tomcat; application runs without installing Tomcat on server.
- Interview Q: Do we need to install Tomcat on the server when using Docker?
- Speak answer: No. The image already contains Tomcat and build.war inside it. When we run this new image anywhere, a container is created and the application is up and running inside the container. No need to install Tomcat on the server separately.
- Used for: Same image runs same way on any machine.
- Must know: Yes · Asked: 0 · 📍 Recording 05:10

## 6. Port 8080 to access application
- One-line: Add/open port 8080 for the container so application can be accessed from outside.
- Interview Q: How do you access the Tomcat application running in container?
- Speak answer: When the container starts, the application runs inside on Tomcat port 8080. To access it from outside, we need to add a port to the container at run time, like port binding 8080, then access using that port.
- Used for: User access to container application.
- Example (class): Container opens 8080; access application through 8080.
- Must know: Yes · Asked: 0 · 📍 Recording 05:28

## 7. Every push = new image with different version
- One-line: Every developer push triggers Jenkins, creates new build and new Docker image with new version tag.
- Interview Q: How are Docker image versions managed in CI/CD?
- Speak answer: Every time the developer makes changes in GitHub, Jenkins pipeline triggers, a new build is created, and a new Docker image is created with a different version — like build image 1.1, next time 1.2, then 1.3, 1.4. Every time a new image gets created.
- Used for: Tracking which image version is deployed; rollback to old version if needed.
- Example (class): Image versions 1.1 → 1.2 → 1.3 → 1.4.
- Must know: Yes · Asked: 0 · 📍 Recording 07:38

## 8. Multiple Dockerfiles in same location
- One-line: By default docker build considers file named Dockerfile; if file name is different, specify that file name in the command.
- Interview Q: What if there are multiple Dockerfiles, like for dev, staging and prod?
- Speak answer: Normally we do not write multiple Dockerfiles, but if we have them — for example Dockerfile for dev environment, staging, prod — then in the build command we must specify which Dockerfile to use. If we do not specify any name, by default the file named Dockerfile is considered. There is no hard and fast rule that the name should be only Dockerfile.
- Used for: Different environments with different Dockerfiles.
- Variations: `docker build -f Dockerfile.dev -t <image-name> .` — specify file name with -f.
- Example (class): Same like Makefile — if name is Makefile, just run make; if name is different, give the file name.
- Must know: Yes · Asked: 0 · 📍 Recording 09:05

## 9. Where to store Docker images
- One-line: .war stored in JFrog Artifactory; Docker images stored in Docker Hub, ECR or ACR registry.
- Interview Q: Where do you store Docker images created in pipeline?
- Speak answer: Like we store build.war in JFrog Artifactory, Docker images are stored in a registry. We can store in Docker Hub, or normally since we use AWS, we store in ECR — Elastic Container Registry, which is like Docker Hub. In Azure it is ACR — Azure Container Registry.
- Used for: Storing every versioned image safely for deployment.
- Must know: Yes · Asked: 0 · 📍 Recording 12:57

## 10. ECR — Elastic Container Registry + create repository
- One-line: ECR is AWS registry service; first create a repository in ECR, then push images to it.
- Interview Q: What is ECR? How do you push an image to ECR?
- Speak answer: ECR means Elastic Container Registry. In AWS, go to ECR service and create a repository with our own name, for example test-project-1. Then Jenkins pipeline pushes the Docker image to this repository automatically.
- Used for: Private image storage in AWS.
- Example (class): Repository created with name test-project-1; initially no images inside.
- Must know: Yes · Asked: 0 · 📍 Recording 14:12 / 23:23

## 11. Push to ECR automatically from pipeline
- One-line: Image push to ECR should happen from Jenkins pipeline automatically, not manually.
- Interview Q: How does the image reach ECR in your project?
- Speak answer: We create the ECR repository, and the Jenkins pipeline job automatically builds the Docker image and pushes it to the ECR repository. We should not push manually; the Groovy pipeline script does it.
- Used for: Full automation in CI/CD.
- Must know: Yes · Asked: 0 · 📍 Recording 14:32

## 12. Root user vs IAM user
- One-line: Root user is account owner, used rarely; normal human users login as IAM user with only given permissions.
- Interview Q: Difference between root user and IAM user?
- Speak answer: When we create an AWS account we login as root user, but in a company nobody gets root access except one or two people. Everyone logs in as IAM user. IAM user sees only the services for which permission is given — for example only EC2 — other services are not visible. Root is used only for root activities like adding users.
- Used for: Secure AWS access for human beings.
- Must know: Yes · Asked: 0 · 📍 Recording 16:57

## 13. IAM user vs IAM role
- One-line: IAM user is for human beings; IAM role is for software/services to access other AWS services.
- Interview Q: Difference between IAM user and IAM role?
- Speak answer: For human beings, IAM user — credentials are given to the person to login. For software, IAM role — if some software or service needs to access AWS services, or two services need to communicate with each other, they should have an IAM role. Jenkins needs to access AWS ECR, so Jenkins should have an IAM role.
- Used for: Giving AWS permission to Jenkins/service without username-password.
- Must know: Yes · Asked: 0 · 📍 Recording 19:50

## 14. Attach IAM role to EC2 instance where Jenkins runs
- One-line: Role cannot attach directly to Jenkins; attach it to the EC2 server where Jenkins is running.
- Interview Q: How does Jenkins get permission to push to ECR?
- Speak answer: Jenkins runs on an EC2 instance. We create an IAM role with ECR permission and attach that role to the EC2 instance where Jenkins is running. Then from that EC2 instance, Jenkins can communicate with ECR and push the image. We are giving permission to the EC2 instance.
- Used for: Jenkins → ECR push permission.
- Must know: Yes · Asked: 0 · 📍 Recording 25:57

## 15. Create IAM role with ECR full access
- One-line: IAM → Roles → Create role for EC2 service → attach Amazon EC2 Container Registry Full Access policy → give role name.
- Interview Q: How do you create an IAM role for ECR push?
- Speak answer: Go to IAM, Roles, Create role. It allows services like EC2 and Lambda to perform actions on this account. Select EC2 service, attach the policy Amazon EC2 Container Registry Full Access, give a role name like jenkins-image-push, and create the role. Later we can edit the role and add more permissions if needed.
- Used for: Giving ECR permission to EC2/Jenkins.
- Example (class): Role created with ECR full access permission only.
- Must know: Yes · Asked: 0 · 📍 Recording 30:34

## 16. Attach role to EC2 — Actions, Security, Modify IAM role
- One-line: EC2 instance → Actions → Security → Modify IAM role → select created role → Update.
- Interview Q: How do you attach an IAM role to an EC2 instance?
- Speak answer: Go to the EC2 instance where Jenkins master is running. Click Actions, then Security, then Modify IAM role. Select the custom role we created with ECR full access and click Update. Now anything run from this server can push to the ECR repository.
- Used for: Activating ECR permission on Jenkins server.
- Example (class): Sir asked to take a snapshot/picture of these steps for the assignment.
- Must know: Yes · Asked: 0 · 📍 Recording 33:28

## 17. Images inside ECR repository
- One-line: ECR repository shows pushed images with tag, size and push details.
- Interview Q: How do you verify image is pushed to ECR?
- Speak answer: Open the ECR repository, for example test-project-1. Before push there are no images. After Jenkins pushes, we can see images one by one with image tag, size, and how/when it was pushed — all details are visible there.
- Used for: Verifying pipeline push success.
- Must know: No · Asked: 0 · 📍 Recording 35:04

## 18. Jenkins pipeline job for Docker image push to ECR
- One-line: Create Jenkins pipeline job with Groovy script + Dockerfile; it creates image and pushes to ECR.
- Interview Q: What job did you create in Jenkins for Docker?
- Speak answer: We create a Jenkins pipeline job using a Groovy script. The pipeline pulls the code, builds the application, creates a Docker image from the Dockerfile, and pushes it to the ECR repository. Then we can pull that image and deploy directly on the server — running the image is enough, application will be up and running.
- Used for: Automating build → image → ECR push.
- Must know: Yes · Asked: 1 · 📍 Recording 35:57 · 🎙️ Q/A class doc

## 19. Pipeline stages in Groovy script
- One-line: Stages — install AWS CLI, AWS credentials, clone git repo, build application, login to ECR, build Docker image, push to ECR.
- Interview Q: Explain stages in your Jenkins pipeline.
- Speak answer: The Groovy script has stages: install AWS CLI, configure AWS credentials to login to AWS, clone the git repository, build the Java application to generate war/jar, login to ECR repository, build the Docker image from the war file, and push the image to ECR repository.
- Used for: Complete CI flow in one pipeline.
- Must know: Yes · Asked: 0 · 📍 Recording 39:05

## 20. Remove EKS stage for now
- One-line: EKS deploy stage in script should be removed now; it will be done after learning Kubernetes.
- Interview Q: What happens after pushing image to ECR?
- Speak answer: In the script there is an EKS section to deploy on EKS cluster. For now remove that section; only push image to ECR. After we learn Kubernetes, we will add deployment to EKS along with this pipeline.
- Used for: Current assignment scope — only till ECR push.
- Must know: No · Asked: 0 · 📍 Recording 40:18

## 21. Configure script — fork repo, replace your details
- One-line: Fork the git repo, give your repo, region, ECR repo name, complete repo URI and account ID in the script.
- Interview Q: What do you configure in the pipeline script?
- Speak answer: We do not write the script from zero; we take the given Groovy script and configure it. Fork the git repository to our account and give that repo, give region, give ECR repository name like test-project-1, copy the complete public repo URI from ECR and give it, and give our AWS account ID. Replace these details and run the Jenkins job; if it fails, debug and fix it.
- Used for: Making the shared script work for our account/repo.
- Must know: Yes · Asked: 0 · 📍 Recording 41:10

## 22. Image tag and image URI
- One-line: Image URI = repository URI + image name + tag/version, like build-image:1.1 or latest.
- Interview Q: What is image tag? What is image URI?
- Speak answer: In docker build -t, after image name we give colon and version — that version is the image tag, for example build-image:1.1, or latest if we give latest. Image URI means the full image name with tag, combined with the repository URI where it will be pushed. Tag can be any version we want.
- Used for: Identifying exact image version in ECR.
- Example (class): `docker build -t build-image:1.1 .`
- Must know: Yes · Asked: 0 · 📍 Recording 45:09 / 46:09

## 23. Environment variables in pipeline
- One-line: Image tag, repo URI etc. are defined once in environment section and used as variables below in stages.
- Interview Q: How are image name and tag passed in pipeline?
- Speak answer: Everything is defined in the environment section of the Groovy script — image tag, public repo URI, account ID — and below in stages we use those variables only. So we change values in one place, in environment, and the whole pipeline uses them.
- Used for: Easy configuration, no hard-coding in every stage.
- Example (class): Image tag variable = latest; public repo URI variable used as image name.
- Must know: Yes · Asked: 0 · 📍 Recording 46:12

## 24. Dockerfile stored with source code
- One-line: Dockerfile is kept along with source code in GitHub; when Jenkins pulls code, Dockerfile also comes.
- Interview Q: Where is Dockerfile stored in a project?
- Speak answer: We create the Dockerfile and store it along with the source code in the git repository. When Jenkins pulls the code from GitHub, the Dockerfile will be there already. After building the code, docker build uses that Dockerfile to build the image and push to ECR. We do not have to write a new Dockerfile every time.
- Used for: Image build inside pipeline without manual steps.
- Must know: Yes · Asked: 0 · 📍 Recording 47:57

## 25. Who writes Dockerfile in company
- One-line: In any project Dockerfile is already there as a standard file; DevOps engineer fixes it if there is any issue.
- Interview Q: Who writes the Dockerfile in your project?
- Speak answer: In a real project, the Dockerfile is already there with the source code as a standard file. As a DevOps engineer, if there is any issue in it, we need to fix it. For a new project, we create the Dockerfile based on application requirements.
- Used for: Real project working style.
- Must know: No · Asked: 0 · 📍 Recording 48:48

## 26. Assignment steps summary — mandatory
- One-line: Create ECR repo → create IAM role with ECR full access → attach role to Jenkins EC2 → create Jenkins pipeline job → build image → push to ECR.
- Interview Q: Explain the complete assignment / flow to push Docker image to ECR using Jenkins.
- Speak answer: First create a repository in ECR. Then create an IAM role with container registry full access permission and attach that role to the EC2 instance where Jenkins is running. Then create a Jenkins pipeline job with the Groovy script, configure repo details, and run it — Jenkins pulls code, builds the application, builds Docker image and pushes it to ECR automatically. Sir said this assignment is mandatory to complete before proceeding further.
- Used for: End-to-end Docker + Jenkins + ECR practice.
- Must know: Yes · Asked: 0 · 📍 Recording 37:50 / 49:26

---
Docker Day 5 was the assignment class: Jenkins CI/CD pipeline building Docker image and pushing to ECR, with IAM role setup. EKS deployment part will come after Kubernetes, as sir said. Upload handwritten notes + Q/A questions; Buddy will add notes page numbers and mark Asked count / Only Q/A points.
