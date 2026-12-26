# 🚀 Jenkins Complete Flow, Canary and Blue-Green Deployment and Build Reuse Day 11 — Detailed Notes 🌈

Topic: Jenkins · Day 11
Source: Recording 13 class recording only. Examples are as sir showed in class. Motivation talk, break time, and AWS cloud preview for Monday classes are not repeated as new topics. No password, token, key, email, IP, repository URL or credential value is written here — only placeholders.

**🌟 Today in one line:** New version safely to live users, then full company flow — GitHub PR merge → Jenkins build, deploy, test → same good build reused for UAT and production.

- 🔵 **Blue topics** = canary and blue-green deployment
- 🟢 **Green topics** = complete GitHub-to-Jenkins flow
- 🟠 **Orange topics** = access, fork and private repository
- 🟣 **Purple topics** = deployment-only job and JFrog build reuse

Read one topic at a time. Pictures are inside the topic, only where they help.
Your short Learning / practice points stay separate — your ✓ Learnt / Practised marks will not be erased.

---

## 🔵 Topic 1 — Canary deployment: new version, very less load 🐤

**🏠 Real life first:** New dish first given to only one table in restaurant. If that table is happy, serve it to everyone. *(Learning aid.)*

**💻 Technical meaning:**

- Sir started with blue-green and zero downtime recap, then new method: **canary deployment**.
- Example setup: **4 servers**, load balancer distributes load to different servers.
- All servers running current version, example **build 2.0**.
- New version, example **build 3.1.war**, deployed to **only one server** first.
- Why: new version is tested in lower environments, but in live environment it can work differently. Cannot directly put it to all production.
- **Restrict load** to canary server:
  - Normal sharing is equal, but canary server gets only **10% load**.
  - Example: 10 requests → only **1 request** goes to canary server, 90% load shared by rest.
- **Observe** canary server: check logs, check customer is facing no issues.
- If working fine → deploy new version to **rest of the servers**.
- At the end of class sir added: gradually increase servers/users on new version if stable; monitor performance, error rate, user feedback.
- **Rollback** = deploy previous version of software if issue is detected. In canary, only small subset is affected, so rollback is quick.

![Canary deployment flow](jenkins-day11-canary-deployment.png)

> 💡 **Remember:** Canary = one server + restricted load + observe + then rest.

> ⚠️ **Common mistake:** Giving equal load to new-version server. That is not canary; canary load is very, very less.

> ✅ **Result:** New version tested in live environment with small risk.

📍 Recording 00:31 – 08:19, and 88:20 – 90:57

---

## 🔵 Topic 2 — Blue-green deployment and choosing method 🔵🟢

**🏠 Real life first:** Two identical shops. Customers go to blue shop. Green shop is ready and tested, then customers are sent to green shop. *(Learning aid.)*

**💻 Technical meaning:**

- **Blue-green:** two **identical production environments**.
  - **Blue** = currently live, all production traffic.
  - **Green** = idle, used for staging new version.
- New version deployed to green, tested properly in green.
- After testing, **switch production traffic** from blue to green. Green becomes live.
- Blue remains unchanged → **easy rollback** if issues found in green.
- Sir's early explanation: current version and new version both there, load distributed to servers; zero downtime means application is not down even for a minute or second while updating.
- Cost point: two identical production environments are **very costly**, but needed to test build like this.
- **Blue-green vs canary:**
  - Blue-green: identical environments, switch traffic.
  - Canary: very less users/load first, then allow all users / deploy to rest.
- Which method to use: **completely based on requirement**.
- Tool point: sir said normally deployment is done in **Kubernetes** in current industry; concept is same there. Server method explained is **traditional method** for understanding history/concept. Kubernetes classes and Jenkins integration come later.

> 💡 **Remember:** Blue-green = switch traffic. Canary = restrict traffic.

> ⚠️ **Common mistake:** Thinking traditional server deployment is current industry method. Sir clearly said industry uses Kubernetes for these things.

> ✅ **Result:** You can explain both deployment strategies and difference in interview.

📍 Recording 06:54 – 11:40, and 90:57 – 92:47

---

## 🟢 Topic 3 — Complete flow: GitHub PR merge to Jenkins stages 🔄

**🏠 Real life first:** One official factory line. Raw material checked, product made, checked, then sent to testing room. *(Learning aid.)*

**💻 Technical meaning:**

1. **GitHub:** developers raise **PR**.
2. **Seniors or reviewers** review code and **merge** it to GitHub repository.
3. Merge → **Jenkins pipeline job gets triggered**.
4. Pipeline has multiple stages. Sir wrote basic stages: **build, deploy and test** in one job.
5. **Build stage:**
   - Pull source code.
   - **Compile and generate binary.**
   - Store binary in **Artifactory**.
   - May run **SonarQube** — depends on project; not all companies use it.
6. **Deploy stage:**
   - Deploy build to one **QA server**.
   - Run **BVT / sanity**. BVT/sanity script is given by **development team**.
7. **Test stage:**
   - Run test cases on QA environment.
   - Test cases given by **testing team**; example **Selenium** test scripts integrated through Selenium plugin in Jenkins.
   - Test failures are informed to development team; ticket is raised for work needed from another engineer.
8. **Small change also** triggers same flow, because developers need quick feedback.
   - Class example: requirement was **multiply**, developer code was **adding** numbers. Feedback goes back, developer changes, pushes again, deploy and test again.

![Complete Jenkins flow](jenkins-day11-complete-flow.png)

**Official build point:**

- Developers compile **locally** before pushing and raising PR, to make sure files work.
- Still, testing team will **not accept build directly from developers**.
- Build must come from **DevOps team setup** — sir called DevOps **official people** and build server **official build server**.

> 💡 **Remember:** PR merge → build → deploy to QA + BVT → test → feedback.

> ⚠️ **Common mistake:** Thinking developer local compile is final build. Official build is DevOps build-server build only.

> ✅ **Result:** Complete company flow in one diagram, ready to explain.

📍 Recording 16:52 – 27:29

---

## 🟠 Topic 4 — Access limits, fork and private repository 🔐

**🏠 Real life first:** Bank locker room. Everyone cannot enter every room; only responsible person gets key. *(Learning aid.)*

**💻 Technical meaning:**

**Environment access:**

- Developers: **no backend login** to build server, QA, UAT or production.
- Developers can see application in **browser** if visible, but cannot log in to backend server like DevOps logs in.
- DevOps team is **admin**: can log in to development, build and QA servers.
- Production: even in DevOps, only **senior members** responsible for production deployment have access.

**Repositories and fork:**

- Multiple GitHub repositories → **one pipeline job per repository**. Merge in one repository triggers that repository's pipeline.
- Developers **cannot push directly** to central repository.
- If repository is **private**, developers cannot pull also directly.
- Only way: **fork** central repository. Fork = duplication of central repository in developer's own GitHub account. Then make changes and raise PR.
- Central repositories are created by **admin DevOps engineers**. Developers do not create repository; when they join project, repositories are normally already there.
- Developer forks only repositories he is **responsible for**:
  - Example: dev 1 responsible for repository 1 and 3 → sees only those two.
  - Dev 2 responsible for repository 2 → sees only that one.
- **Managers and leads** have approval permissions: review PR, approve or reject PR. They cannot make changes in that role.

**Account and private repo:**

- Developer must create GitHub account with **company email ID**, not personal account for company work.
- Private repository: added email IDs only can fork it. Cloning and pushing private repo asks **credentials** (placeholder only here).
- Public repository can be cloned from anywhere without credentials — sir's class repo example.
- Reason for restriction: it is **company resource**.
- **Enterprise account:** big companies may have enterprise GitHub with integrated domain; other projects may use normal account. Fork, push, raise PR flow remains same.

> 💡 **Remember:** Private central repo → company-email account → fork → PR. No direct push.

> ⚠️ **Common mistake:** Using personal GitHub account for company private repository. Sir said company email ID account is needed.

> ✅ **Result:** Central code stays protected, contribution happens through fork and PR.

📍 Recording 21:49 – 43:23

---

## 🟣 Topic 5 — Deployment-only job and JFrog Artifactory build reuse 📦

**🏠 Real life first:** Cake baked once and kept safely. Same cake is served in different rooms; do not bake again for every room. *(Learning aid.)*

**💻 Technical meaning:**

**Deployment-only job:**

- Separate Jenkins job **only for deployment**, created as **freestyle job**, not pipeline — because it is not complete pipeline.
- Pipeline job is usually automated; deployment job asks parameters.
- On **Build Now**, parameterized plugin asks **two parameters**:
  1. **Environment** — QA, UAT or production dropdown. Selecting environment lists its servers.
  2. **Build version** — dropdown, example 1.1, 1.2, 1.3, 1.4. Only **one build** can be selected.
- Servers can be **checkboxes**: server 1, server 2, server 3, server 4. Multiple servers can be selected; selected build deploys to all selected servers.
- Jenkins is mainly used for pipeline, but can also be used only for deployment or just to run a script.

**JFrog Artifactory reuse:**

- Builds are stored in **JFrog Artifactory**.
- Build stage: pull code → compile → generate binary → store in Artifactory.
- Same build deployed to QA server 1 can go to **server 2, UAT and production**.
- **Do not build from scratch again and again.** Download/copy build from Artifactory and deploy.
- Class example: build **1.4** is good; builds 1.5 and 1.6 are not good. Good 1.4 build goes to production.
- **Testers certify** good build: after testing in one environment and multiple servers, testing team gives feedback that features look good and build is almost bug-free. Then it can go to production.
- Why build at all? Development made changes, so build is created once. After that, same working build is reused.

> 💡 **Remember:** Build once, store in Artifactory, deploy same build everywhere.

> ⚠️ **Common mistake:** Rebuilding for UAT or production. Rebuilt build is not the same tested build.

> ✅ **Result:** Exactly tested build reaches production.

📍 Recording 27:29 – 30:05, 44:46 – 55:11

---

## 🟢 Topic 6 — Interview practice: scenario questions 🧠

**🏠 Real life first:** Exam practice. First think answer yourself, then check answer key. *(Learning aid.)*

**💻 Technical meaning:**

- Sir said interviews and Q/A ask **scenario-based questions**, not only "what is Jenkins".
- Practice scenario or advanced questions for each tool, with answers as source.
- Do **not** read answer immediately. Wait at least **10 minutes**, try to answer, visualise flow in mind.
- Even wrong attempt helps: when correct answer comes, you remember it for long time.
- Remember **question and concept flow** first, not answer lines.
- **Groovy** point: Groovy script is used **only for Jenkins pipeline**, not anywhere else like shell script.
- **Declarative pipeline** is latest and normally used; **scripted pipeline** is old. Syntax written in class is declarative.
- Kubernetes integration questions: leave for now, sir said; Kubernetes with Jenkins will be shown later.

> 💡 **Remember:** Think 10 minutes first, then see answer.

> ⚠️ **Common mistake:** Reading answer immediately — sir said you will forget immediately.

> ✅ **Result:** Concepts stay in mind for scenario questions.

📍 Recording 83:30 – 95:19

---

**🌈 One-page memory:** Canary restricts load, blue-green switches traffic, PR merge triggers Jenkins, DevOps build is official, private repo works through fork, and same Artifactory build is deployed everywhere without rebuilding.
