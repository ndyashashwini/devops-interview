# 🐳 Docker Discussion Day 3 — Detailed Notes 🌈

Topic: Docker · Discussion Day 3 · Class date 23 December 2026
Source: Discussion Day 3 recording learning list (micro and mono, 97:28). A few parts in first 15 minutes and around 85:00–92:00 are unclear in recording; those are recap/doubt points. Main monolithic and microservices explanation is clear.

**🌟 Today in one line:** Monolithic = one codebase. Microservices = separate component, separate everything.

- 🔵 **Blue topics** = why / concept
- 🟢 **Green topics** = steps / commands
- 🟠 **Orange topics** = careful points
- 🟣 **Purple topics** = sharing / next step

Read one topic at a time. Picture is inside the topic, only where it helps.
Your short Learning / practice points stay separate — your ✓ Learnt / Practised marks will not be erased.

---

> 🔁 **Same or different?** First ~15 minutes is **same recap** as earlier Docker days (build.war, Tomcat, CMD vs ENTRYPOINT, layers, image vs container). **Different and main part:** monolithic vs microservices, scaling only busy component, food-counter example, AWS vs Kubernetes scaling. This day explains **why Docker is needed** in real projects.

## 🔵 Topic 1 — Docker basics recap before Kubernetes 🐳

- **Containerize application:** generate build file like `build.war`, deploy in Tomcat. Using Dockerfile, create image with Tomcat + `build.war`; run image, application runs in container, up and running.
- **Jenkins:** can be installed directly on server, or Jenkins image run as container. Working purpose same; only way of running changes.
- **CMD vs ENTRYPOINT:** both execute command when container starts. **CMD** is default command, easy to overwrite while running container. **ENTRYPOINT** is main entry command, not easily overwritten like CMD.
- **Layers:** Dockerfile contains instructions to create image. Building image, instructions add layers. Example CMD instruction becomes part of image configuration/layer; container starts, that command used. Sir discussed Tomcat instruction, CMD instruction, touch example like `touch P1`.
  - Note honestly: Day 2 class said EXPOSE and CMD do not create layer. Discussion Day 3 recap wording says instructions add layers / CMD becomes part of configuration. Keep Day 2 rule for layer question: FROM, RUN, COPY create layers.
- **Image vs container flow:** Dockerfile creates image (ready package); running image creates container (running instance); application runs inside container. Same image can run many containers. Tomcat image + `build.war` becomes application image; running it makes application up.
- **Docker before Kubernetes:** Kubernetes works with containers. First understand image, container, Dockerfile, CMD, ENTRYPOINT, how applications are containerized. Basics clear → Kubernetes scaling concepts easy. Kubernetes is not replacement for Docker basics; it manages containers.
- **Practice guidance:** practise daily, speak answers aloud like interview, draw diagrams for clarity. Sir asked everyone to write monolithic and microservices diagram and send on WhatsApp.

📍 Recording 00:00–21:00 (recap 00:00–14:50, practice 15:01–21:00)

---

## 🔵 Topic 2 — Monolithic: single codebase, one build.war 🏢

**🏠 Real life first:** One big joint-family house, all rooms connected. Repair in one room, whole house work stops.

**💻 Technical meaning:**

- **Monolithic architecture:** single codebase for whole application. All features/components together in one project, single GitHub repository, all components pushed there.
- Developers push code to single repository → one Jenkins pipeline triggered → generates **one build file** like `build.war`, containing many features: Big2, Factorial, Palindrome, Reverse. If 100 features, all 100 in single build file.
- Deploy this file to Tomcat/server, or create image and deploy it. Whole application deployed as one unit.
- **Banking example:** Account, Payment, Card, Loan, Investment, Insurance are different features/components, but in monolithic all stored in single repository, deployed as single application (ICICI/HDFC type banking site example). Features are different, but codebase and deployment are single.

📍 Recording 21:00–32:30, banking 30:10, 37:37

---

## 🟠 Topic 3 — Monolithic problem: redeploy whole application ⚠️

- Issue in one feature, example Big2 → fix that feature, generate new build file, but **deploy whole application again**, including Factorial and Palindrome which had no issue.
- During deployment, application may not be available on that server.
- Class example: Facebook personal settings issue, but whole `facebook.war` must be deployed again.
- Banking: Loan has problem → still deploy whole application, even though Account and Payment working fine.
- **Scaling problem also:** customers accessing Payment more → create another server, deploy **whole application again**. Even if nobody accessing Loan or Insurance, those also run on new server. Deploy to 10 servers to support Payment, other components also run in all 10 though nobody using them. Scaling is not only for busy component; whole application scaled, resources wasted.

> ⚠️ **Common mistake:** Saying monolithic can deploy/scale only fixed feature. It cannot — whole application every time.

📍 Recording 26:00–28:20, scaling 52:00, 64:29, 71:00

---

## 🟢 Topic 4 — Microservices: divide into components 🧩

**🏠 Real life first:** Separate shops in a mall: payment shop, loan shop, insurance shop. One shop closed for repair, other shops open normally.

**💻 Technical meaning:**

- **Microservices architecture:** divide single application/project into **multiple components**. Each component separate, separate codebase. Component 1, 2, 3 are parts of same project, maintained and deployed separately. Example Big2 separate, Factorial separate, Palindrome separate.
- **Separate repository:** monolithic single repository; microservices three components = three repositories for same project. Component 1 code to Repository 1, Component 2 to Repository 2, Component 3 to Repository 3. Each component can be taken care of by different development team/developer. Project can have 10 or 20 components, depends on project.
- **Separate Jenkins job, image, container:** monolithic one Jenkins job for whole project; microservices separate Jenkins jobs per component. Job 1 builds Image 1, Job 2 builds Image 2, Job 3 builds Image 3. Each image runs as separate container. Generally 10 components = 10 Jenkins pipeline jobs, one per component.
- **Who decides components:** architects and development team, based on business/project. They design how many components needed: 3, 10, 20, 50, depends on requirement.

![Monolithic vs microservices class diagram](docker-discussion-day3-monolithic-vs-microservices.png)

📍 Recording 32:30–47:00

---

## 🟢 Topic 5 — Communication, deploy only needed, add new component 🔗

- **Communication using JSON:** components communicate with each other; development team handles this while designing and writing code, commonly using JSON format/method. As DevOps engineer, we do not need to worry how they communicate. Example user places order in Order component, redirects to Payment component.
- **Deploy only needed component:** Component 1 issue → rebuild Component 1 image, deploy only Component 1. No need to bring other components down; others up and running. Loan issue → bring only Loan container down; Account and Insurance keep running.
  - Dependency care: if Component 3 depends on Component 1, dependency must be handled during deployment. Normally components are made independent.
- **Add new component:** create new component, build its image, start new container, without bringing whole application or other components down. Next day users see new component added. Do not redeploy all components; only new component container started.

> ✅ **Result:** Faster, safer deployment without stopping whole application.

📍 Recording 43:11–45:00, 60:32, 76:53–77:13

---

## 🟢 Topic 6 — Scale only busy component: Payment + food counter 🍽️

**🏠 Real life first (food counter):** Lunch for 2000 guests, enough place and enough food, but all food at **only one counter** → long queue, slow service. Multiple counters → load distributed, guests served faster. Counter = container serving customers.

**💻 Technical meaning:**

- Customers use **Payment** more than Loan or Insurance, payment/money transfer is day-to-day. Payment load high, one container may not manage all customers.
- Create one more container for **Payment only**, use **load balancer** to distribute load between Payment containers. Kubernetes can automatically manage scaling.
- Loan and Insurance load less, one container enough. Scale Loan also only if Loan load increases; scaling based on load.
- **Scaling setup for all components:** setup done for all, whichever component gets more load, more containers added for that component. Example Instagram reels/photos accessed more, more containers needed for those components.
- **Scale down also:** load high, more containers added; load less, extra containers removed. Midnight very few users, keep only one container. Saves resources and cost.

![Scale only Payment](docker-discussion-day3-scale-payment.png)

📍 Recording 47:00–60:00, food counter 81:05, 90:00, scale down 51:37

---

## 🔵 Topic 7 — Container meaning and why Docker here 📦

- **Container = small server for one application/component.** Payment container only Payment application, Loan container only Loan, Insurance container only Insurance. Click money transfer → Payment container; click Loan → Loan container. Payment container does not contain Loan also.
- **Why Docker:** earlier single repository, compile, deploy whole application. Now each component separate repository, separate image, separate container. One Payment image is enough; run another container from same image when load increases, distribute load. Do not build image again for every container; same image creates multiple containers. This is why Docker is important.
- **Maintenance effort trade-off:** microservices setup one time, but initial effort required: separate Dockerfile, repository, Jenkins pipeline, container for each component. Maintenance effort more than single application. After setup, deployment and scaling easier, performance issues less. Monolithic also needs initial effort, microservices have more components to manage.

📍 Recording 50:29, 65:16–66:05, maintenance 72:01

---

## 🟣 Topic 8 — AWS scaling vs Kubernetes scaling, CPU limit 📈

- **AWS Auto Scaling:** load increases → add another **server**. Whole application runs again on new server.
- **Kubernetes Auto Scaling:** load increases → add another **container** for busy component only. Do not add full server for Payment load.
- Both check CPU/load, unit added is different. Example CPU reaches 70%, another server/container added based on setup.
- **CPU/memory limit:** container restricted to only limited CPU/memory given to it, should not use more. Customers increase, CPU load reaches limit (example 70%) → create one more container, distribute load. Keeps application fast. Keep only one container → application becomes slow when many customers log in.

> 💡 **Remember:** AWS adds server. Kubernetes adds container.

📍 Recording 78:10–92:30 (some parts unclear in recording, marked recap/doubt in source)

---

## ✅ Topic 9 — Final difference + diagram assignment ✍️

**Speak this final answer:**

Monolithic = single codebase, single repository, one Jenkins pipeline, one build file. One feature issue or load increase → redeploy or scale whole application.

Microservices = divide single project into multiple components, each separate codebase, repository, Jenkins job, image, container. Components communicate using JSON. One component issue → deploy only that component. Payment load high → add more Payment containers, distribute load using load balancer/Kubernetes. Other components keep running.

- Most applications are microservices now, as sir explained.
- **Assignment:** draw monolithic and microservices diagram and send in WhatsApp group. Drawing helps understand clearly: monolithic single codebase, microservices separate codebase for each component. At end student confirmed only monolithic and microservices topics explained today for diagram.

📍 Recording 56:29, 75:00, assignment 17:23, 96:13
