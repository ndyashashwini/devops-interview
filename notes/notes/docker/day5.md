# 🐳 Docker Day 5 — Detailed Notes 🌈

Topic: Docker · Day 5 (Jenkins CI/CD + ECR assignment)
Source: Day 5 class recording learning list only. Groovy script itself is NOT copied here — only stages and placeholder names. Never paste real credentials or account details in notes.

**🌟 Today in one line:** Developer pushes code, Jenkins builds image, image pushes to ECR automatically.

- 🔵 **Blue topics** = why / concept
- 🟢 **Green topics** = steps / commands
- 🟠 **Orange topics** = careful points
- 🟣 **Purple topics** = sharing / next step

Read one topic at a time. Picture is inside the topic, only where it helps.
Your short Learning / practice points stay separate — your ✓ Learnt / Practised marks will not be erased.

---

## 🔵 Topic 1 — CI/CD flow: push to build 🔁

**🏠 Real life first:** You give a parcel at counter; automatic machine packs, labels, and sends it. You do not pack again and again manually.

**💻 Technical meaning:**

- Developer pushes code to **GitHub** → Jenkins pipeline job **triggers automatically**.
- Jenkins pulls code, compiles it, generates build, for example **`.war` file**.
- **Old way:** build.war deployed directly to a server where **Tomcat was installed**.
- **Docker way:** do not deploy .war directly to server; deploy it **inside a Docker container**, Tomcat comes inside image itself.

> 💡 **Remember:** Every push = pipeline runs itself. No manual build step.

📍 Recording 00:11 – 00:53

---

## 🟢 Topic 2 — Dockerfile for Tomcat application 📝

**👣 As sir showed:**

```dockerfile
FROM tomcat
COPY build.war /webapps
```

- `FROM tomcat` — tomcat is base image name.
- `COPY` copies `build.war` from host machine into container's **webapps** folder of Tomcat. COPY always copies from host machine to container/image.
- Build: `docker build -t <new-image-name> .` — pulls Tomcat image, copies build.war into webapps, creates **new image**. Any image name can be given. `.` = Dockerfile in current directory.
- Run new image **anywhere**: container created with build.war inside Tomcat, application up and running. **No need to install Tomcat on server separately** — image already contains Tomcat + build.war.
- Access: app runs inside on Tomcat port **8080**. Add/open port 8080 for container at run time (port binding), access using that port.

> ✅ **Class result:** Same image runs same way on any machine, without Tomcat setup there.

📍 Recording 01:42 – 05:28

---

## 🟢 Topic 3 — Every push, new image version 🏷️

- Every developer change in GitHub → Jenkins triggers → new build → **new Docker image with different version**: 1.1, next 1.2, then 1.3, 1.4. Every time new image created.
- This helps tracking which image version is deployed, and rollback to old version if needed.
- **Image tag:** in `docker build -t`, after image name colon + version is tag, example `docker build -t build-image:1.1 .`, or `latest`. Tag can be any version we want.
- **Image URI:** full image name with tag, combined with repository URI where it will be pushed.
- **Multiple Dockerfiles:** normally not written, but if dev/staging/prod Dockerfiles exist, build command must specify which file: `docker build -f Dockerfile.dev -t <image-name> .`. No name specified = file named `Dockerfile` considered by default. No hard rule name should be only Dockerfile. Sir's example: like Makefile — name Makefile, just run make; different name, give file name.

![Jenkins Docker ECR flow](docker-day5-cicd-ecr-flow.png)

📍 Recording 07:38 – 09:05, tag/URI 45:09 – 46:09

---

## 🟣 Topic 4 — Where to store images: ECR 📦

**🏠 Real life first:** .war file kept in one store room (JFrog), Docker images kept in image store room (registry).

- Like build.war stored in **JFrog Artifactory**, Docker images stored in **registry**: Docker Hub, or normally with AWS, **ECR — Elastic Container Registry**, which is like Docker Hub. In Azure it is **ACR — Azure Container Registry**.
- **Create repository first:** AWS → ECR service → create repository with our own name (class example name: test-project-1). Initially no images inside.
- Then Jenkins pipeline pushes Docker image to this repository **automatically**. We should **not push manually**; Groovy pipeline script does it.
- Verify: open ECR repository after push — images visible one by one with **image tag, size, push details**.

> 💡 **Remember:** First create ECR repository, then pipeline can push into it.

📍 Recording 12:57 – 14:32, verify 35:04

---

## 🔵 Topic 5 — Root, IAM user, IAM role 👤

**🏠 Real life first:** House owner key (root), family member key with limited rooms (IAM user), and delivery machine permission card (IAM role).

- **Root user:** account owner, login when AWS account created. In company nobody gets root access except one or two people. Root used only for root activities like adding users.
- **IAM user:** for **human beings**. Everyone logs in as IAM user, sees only services for which permission is given — example only EC2 visible, other services not visible.
- **IAM role:** for **software/services**. If software/service needs to access AWS services, or two services communicate, they should have IAM role. Jenkins needs to access AWS ECR, so Jenkins should have IAM role — permission without username-password.

![IAM user vs role](docker-day5-iam-user-vs-role.png)

> ⚠️ **Common mistake:** Giving Jenkins a human IAM user login. In class: software gets **role**, human gets **user**.

📍 Recording 16:57 – 19:50

---

## 🟢 Topic 6 — Give Jenkins ECR permission through EC2 role 🔐

**👣 Steps as sir showed:**

1. Role **cannot attach directly to Jenkins**. Jenkins runs on an **EC2 instance**; attach role to that EC2 server. Then from that EC2, Jenkins can communicate with ECR and push image. Permission is given to EC2 instance.
2. **Create role:** IAM → Roles → Create role. It allows services like EC2 and Lambda to perform actions on this account. Select **EC2** service, attach policy **Amazon EC2 Container Registry Full Access**, give role name (class example: jenkins-image-push), create role. Later role can be edited, more permissions added if needed.
3. **Attach role:** go to EC2 instance where Jenkins master is running → **Actions → Security → Modify IAM role** → select created role → **Update**.
4. Now anything run from this server can push to ECR repository. Sir asked to take snapshot/picture of these steps for assignment.

> ✅ **Class result:** Jenkins EC2 server now has ECR push permission through role.

📍 Recording 25:57 – 33:28

---

## 🟢 Topic 7 — Jenkins pipeline job and its stages 🎼

**💻 Technical meaning (script not copied here, only stages):**

- Create **Jenkins pipeline job** using Groovy script + Dockerfile. Pipeline pulls code, builds application, creates Docker image from Dockerfile, pushes to ECR repository. Then pull that image and deploy directly on server — running image is enough, application up and running.
- **Stages in script:** install AWS CLI → configure AWS credentials to login to AWS → clone git repository → build Java application to generate war/jar → login to ECR repository → build Docker image from war file → push image to ECR repository.
- **Remove EKS stage for now:** script has EKS section to deploy on EKS cluster. For now remove that section; only push image to ECR. After learning Kubernetes, add deployment to EKS with this pipeline.
- **Configure script:** do not write script from zero; take given Groovy script and configure it. Fork git repository to our account and give that repo, give region, give ECR repository name, copy complete public repo URI from ECR and give it, give AWS account ID. Replace these details and run Jenkins job; if it fails, debug and fix.
  - In your own notes, write these only as placeholders: `<your-repo>`, `<region>`, `<ecr-repository-name>`, `<ecr-repository-uri>`, `<aws-account-id>`. **Never paste real credentials or secret values in notes or repo.**
- **Environment variables:** image tag, repo URI etc. defined once in **environment section** of script, used as variables below in stages. Change values in one place, whole pipeline uses them. Class example: image tag variable = latest; public repo URI variable used as image name.

> ⚠️ **Common mistake:** Hard-coding values in every stage, or pasting real secret into script/notes. Use environment section + placeholders in notes.

📍 Recording 35:57 – 47:57

---

## 🟣 Topic 8 — Dockerfile with source code + assignment summary ✅

- **Dockerfile stored with source code** in GitHub. When Jenkins pulls code, Dockerfile also comes. After building code, docker build uses that Dockerfile, builds image, pushes to ECR. No new Dockerfile every time.
- **Who writes Dockerfile in company:** in real project Dockerfile already there as standard file with source code. DevOps engineer fixes it if any issue. For new project, create Dockerfile based on application requirements.
- **Assignment steps (mandatory, sir said complete before proceeding further):**
  1. Create repository in ECR.
  2. Create IAM role with container registry full access.
  3. Attach role to EC2 instance where Jenkins is running.
  4. Create Jenkins pipeline job with Groovy script, configure repo details (placeholders in notes).
  5. Run job — Jenkins pulls code, builds application, builds Docker image, pushes to ECR automatically.

> 💡 **Remember:** EKS deployment part will come after Kubernetes. Today scope is only till ECR push.

📍 Recording 37:50 – 49:26
