# 🚀 Jenkins Java Project, Pipeline View and Pipeline as Code Day 9 — Detailed Notes 🌈

Topic: Jenkins · Day 9
Source: Recording 11 class recording only (new sir Rajendra). Examples are as sir showed in class. Opening recap of already-covered triggers/webhook/master-slave/C project, Docker-image discussion, break time, playlist sharing and closing plan for tomorrow are not repeated as new topics. No password, token, key, email, IP, repository URL or credential value is written here — only placeholders.

**🌟 Today in one line:** First make Java project as individual jobs, see the problem, then move towards pipeline view and pipeline as code.

- 🔵 **Blue topics** = Jenkins setup and why Maven is needed
- 🟢 **Green topics** = pom.xml, project structure and Maven commands
- 🟠 **Orange topics** = individual Git, build, test jobs and chain
- 🟣 **Purple topics** = pipeline view problem and pipeline as code

Read one topic at a time. Pictures are inside the topic, only where they help.
Your short Learning / practice points stay separate — your ✓ Learnt / Practised marks will not be erased.

---

## 🔵 Topic 1 — Jenkins setup on one node, package not found problem 🛠️

**🏠 Real life first:** New shop address is not in your phone contacts. First save address, then only delivery person can bring parcel. *(Learning aid.)*

**💻 Technical meaning:**

- Sir Rajendra took this class for **Jenkins and pipeline**. Plan: one **Java project**, then pipeline instead of individual jobs, then **Groovy** pipeline code.
- For class simplicity, sir created **one EC2 node** and used it as **master and slave both**, because master-slave concept was already covered.
- Students had earlier installed Java, then Jenkins on Ubuntu server, accessed on **port 8080** through browser.
- Sir tried different way first, Docker image, but Docker was not covered yet, so he skipped it to avoid confusion.

**👣 Steps as sir showed:**

1. Update APT package manager.
2. Install **OpenJDK 11** first.
3. Try installing Jenkins — error: **Jenkins package is not there / not found**.
4. Add **key** for secure communication between our machine and remote server where Jenkins package is kept.
5. Add Jenkins repository location in **sources.list**. Sir mentioned location like `package.jenkins.io/debian-stable`.
6. Update APT again, so package manager refreshes location.
7. Install Jenkins. Service starts and runs on **8080**.
8. Check service: `systemctl status jenkins` — up and running.
9. Open public IP colon **8080** in browser. First unlock password from server, paste it, continue.
10. Select **install suggested plugins**, create admin user with `<password>`, save and finish.

> 💡 **Remember:** Jenkins is **plug-and-play** — basic features by default, extra feature means plugin.

> ⚠️ **Common mistake:** Opening all ports/traffic like class security group. Sir clearly said in organisation, open **only required port**, like 8080.

> ✅ **Result:** Jenkins dashboard ready for Java project jobs.

📍 Recording 01:07 – 15:03

---

## 🔵 Topic 2 — Why Java project needs Maven build tool ☕

**🏠 Real life first:** Cooking one dish needs many ready ingredients from many shops. One helper who brings all ingredients from correct shop saves time. *(Learning aid.)*

**💻 Technical meaning:**

- DevOps lifecycle: developer commits code → **build** code → **unit testing** → integration testing / deployment.
- Build stage converts source code into executable. For Java, source code becomes **jar or war** file.
- Java build tools are **Maven** and **Gradle**.
- Java project uses many **third-party dependencies** — open-source libraries kept on remote servers by different communities/companies.
- Problem if done manually:
  - Different libraries are at different locations.
  - We must specify every location, pull library, keep it at specific place, then build.
  - If community removes library or moves it to another server, build fails: **not able to find package**.
  - Every location change means build procedure must change. Hectic and time-consuming.

**Maven solution:**

- Define dependencies in **`pom.xml`**.
- From where to pull/download, **Maven takes care**. We do not worry about location.
- Address book `pom.xml` dependency examples sir showed: Vaadin compatibility server/shared/client, servlet API, common beanutils, log4j, slf4j type dependencies.

> 💡 **Remember:** We write **what dependency is needed** in pom.xml. Maven decides **from where to download**.

> ⚠️ **Common mistake:** Thinking DevOps writes pom.xml. Developer writes pom.xml because developer knows project dependencies.

> ✅ **Result:** Build tool manages external libraries and builds Java project.

📍 Recording 15:28 – 21:19

---

## 🟢 Topic 3 — pom.xml, Java project structure and Maven commands 📁

**🏠 Real life first:** School bag has separate pockets — books pocket, tiffin pocket, and one pocket where finished homework file is kept. *(Learning aid.)*

**POM meaning:**

- **POM = Project Object Model**.
- `pom.xml` defines all dependencies of Java project.
- Maven is open-source, developed by Apache, as sir showed in his Maven description PDF.

**Typical Java project structure sir showed:**

- Project name
  - Source folder
    - **main**
      - Java — actual source code
      - Resources — dependency/resource files
    - **test**
      - Java — actual test cases
      - Resources — test dependency/resource files
  - **target** folder — created when jar/war file is generated
  - **pom.xml** — dependency file

**Creating structure:**

- No need to create from scratch. Maven command can create standard structure.
- Java frameworks: normal Java, **JSP, servlet, Spring Boot** — structure differs by type.
- Give **groupId** and **artifactId** depending on project type; Maven generates structure accordingly.

**Maven lifecycle commands:**

| Command idea | Use as sir explained |
|---|---|
| compile | Compile project |
| test-compile | Check test compile working |
| test | Run test cases |
| package | Generate jar or war file |
| integration-test | Run integration tests if written |
| install | Build, package, install on same machine |
| deploy | Build, package, replace existing libraries |
| clean | Clean target folder / intermediate files |

- Clean + compile = clean old build, compile fresh.
- Install runs compile, test, package, integration test, install stages.
- DevOps gets **ready-made Maven project** from developers. DevOps must know use of each command and read failure.

> 💡 **Remember:** `target` = built jar/war output folder. `clean` = remove target/intermediate files.

> ⚠️ **Common mistake:** Running Maven command without knowing stage. Compile only compiles; package creates jar/war; test runs tests.

> ✅ **Result:** We can read Java project folders and choose correct Maven command in Jenkins job.

📍 Recording 21:51 – 27:06

---

## 🟠 Topic 4 — Address book as individual jobs: Git, build, test 🔗

**🏠 Real life first:** Three workers in line — first brings material, second makes product, third checks product. *(Learning aid.)*

**👣 Job 1 — Git job:**

1. New Item → freestyle project.
2. Source Code Management: Git plugin by default, provide Git URL.
3. Address book is open-source project, so **no credentials needed**. If private, add credentials there.
4. Branch: **master** kept; different branch can be given.
5. Trigger: sir used **Poll SCM every minute** for class. Webhook also can trigger on commit.
6. Build step Execute shell: only `ls` for this job.
7. Save → Build Now → project pulled into Jenkins **workspace**, files/folders visible.

**👣 Job 2 — Build job:**

1. New Item → freestyle build job.
2. Execute shell: go to cloned project location, run Maven compile.
3. Maven must be installed on Jenkins server first; sir installed Maven package.
4. Build Now → Maven downloads dependencies and compiles.

**Build failure and fix in class:**

- Build failed while downloading dependency.
- Console error: could not resolve dependencies, **PKIX path validation failed**, certificate expired.
- Sir searched Maven repository for Vaadin compatibility server versions. Project used very old version.
- He changed version in `pom.xml` to a newer version, not very latest, because other packages may not work with latest.
- Ran Git job to pull latest code, then build job. Maven downloaded that version and **build succeeded**.
- Learning: package is owned by Vaadin community; Maven collects it and gives it to us. We only change version.

**👣 Job 3 — Test job:**

1. Test folder already present in project with ready-made tests.
2. Create test job, go to project location, run Maven test.
3. Result: **23 tests run and success**.

![Individual jobs chain](jenkins-day9-individual-jobs-chain.png)

**Connecting jobs — upstream/downstream:**

- Go to job → Configure → **Post-build action** → build other project.
- Select when next job should run: stable, unstable or failed. Sir selected successful/stable.
- Git job post-build → build job. Build job post-build → test job.
- **Upstream** = job before. **Downstream** = job after.
- Running Git job automatically puts build job in queue, then test job in queue.
- Poll SCM demo: sir changed README, committed; next minute Git → build → test all triggered automatically. Build numbers increased.

**Responsibility doubt:**

- Dependency version issue in real work is **developer fix**, not DevOps.
- Feedback mechanism like Slack/communication channel informs developers, team lead, managers about build success/failure.
- Developer fixes and commits again; pipeline runs again.

**Open-source library risk doubt:**

- If community removes library, build can break.
- Companies keep copy in own artifact repository like **JFrog or Nexus**.
- Open-source projects are funded by many companies; sharing library saves effort. Security responsibility remains own.

> 💡 **Remember:** Post-build action connects jobs. Configure downstream only; upstream becomes automatic.

> ⚠️ **Common mistake:** Thinking separate jobs must always be run manually one by one. Post-build trigger makes chain automatic.

> ✅ **Result:** Address book code cloned, compiled and tested through three individual jobs.

📍 Recording 27:06 – 56:48

---

## 🟣 Topic 5 — Challenge with many jobs and Build Pipeline view 👀

**🏠 Real life first:** Fifty students standing mixed in one line — who belongs to which class and in what order is confusing. Separate class lines make it clear. *(Learning aid.)*

**Challenge:**

- Big application: **10 microservices**.
- Each microservice needs average **5 jobs**: get code, build, test, deployment, integration testing.
- Total **50 jobs**. Dashboard list makes it difficult to understand which job is for which microservice and execution sequence.

**👣 Build Pipeline view steps:**

1. Manage Jenkins → plugins → available plugins.
2. Search **build pipeline**, install plugin.
3. Dashboard plus symbol now shows **Build Pipeline view** with list view and my view.
4. Click plus, give name **address book pipeline**, select Build Pipeline view, create.
5. Give **initial job** = Git job.
6. Downstream jobs already configured, so view shows Git → build → test in sequence.
7. Click run: Git executes, then build, then test.
8. Create separate pipeline view per microservice to understand its flow.

**Extra doubts covered:**

- Adding one more job: create job separately, then add it in previous job post-build action. It appears in pipeline view.
- Moving job: remove from old post-build, add in new post-build. No need to delete/recreate job.
- Multiple downstream jobs separated by **comma** run **parallel** after previous job.
- **List view** shows jobs as list; sequence not clear. **Pipeline view** shows execution sequence.
- Sir said interview questions hardly come on pipeline view. Main questions: scripted/declarative pipeline, Groovy code, credentials, archive artifacts, slave architecture, job on specific node.
- **Groovy** is programming language similar to Java. Jenkins has **code generator**, so beginner can generate code and modify small parts.
- **Pipeline** means sequence of stages one after another. Groovy pipeline types: scripted and declarative.
- Jenkins is widely used because **open-source + plug-and-play**. GitLab automation, TeamCity, Concourse are paid; Azure/AWS/Google DevOps are cloud own paid tools.
- New Item types: freestyle, pipeline, multi-configuration, multibranch pipeline, folder, organization folder. Multibranch creates project from all branches.

> 💡 **Remember:** Pipeline view solves **seeing sequence**. It does not yet solve redoing UI configuration.

> ⚠️ **Common mistake:** Only installing Build Pipeline plugin and expecting view ready. Must create view and give initial job.

> ✅ **Result:** Address book jobs visible and runnable in clear sequence.

📍 Recording 69:08 – 95:35

---

## 🟣 Topic 6 — Pipeline as code: Jenkinsfile, declarative structure 📝

**🏠 Real life first:** Recipe written in notebook can be used again and again. Recipe only in one person's memory must be explained again if person is absent. *(Learning aid.)*

**UI configuration challenge:**

- Many jobs, each with different UI options: description, discard old builds, parameters, concurrent builds, triggers, build environment, Execute shell.
- If Jenkins goes down or configuration file corrupts, manual configuration must be done again.
- Backup/recovery exists, but redoing UI configuration is time-consuming and mistake can happen second time.

**Pipeline as code solution:**

- Whatever we do from UI, same can be achieved through **source code**.
- Write code in file called **Jenkinsfile**.
- Maintain Jenkinsfile in **GitHub or source code management tool**.
- Configure script location in Jenkins job; job gets populated automatically.
- SCM has **version control**: different versions and backup remain. Job can be created from code again and again.

**Declarative vs scripted, as sir introduced:**

- **Declarative:** even person without programming background can write simply. Example: writing agent name tells Jenkins to run job on that agent.
- **Scripted:** need to write script to execute job on specific node; needs more experience/skill.
- Nowadays nobody writes scripted, everyone goes for declarative, as sir said.

**Declarative structure:**

- Complete code inside **`pipeline { }`** curly braces. Consider it as whole address book pipeline.
- **`agent`** specifies where to run pipeline:
  - `agent any` — execute anywhere / any node.
  - Agent name — execute on specific node.
  - `agent none` — sir said execute on master only.
- **`stages`** section embeds all stages.
- One **stage** is like one earlier job:
  - Git clone stage — clone code command.
  - Build stage — Maven compile.
  - Test stage — Maven test.
- **`steps`** inside stage is where we write code earlier written in Execute shell of standalone job.

![Jenkinsfile structure](jenkins-day9-jenkinsfile-structure.png)

> 💡 **Remember:** Stage = one old job. Steps = Execute shell code inside that job.

> ⚠️ **Common mistake:** Thinking pipeline code is totally different work. Sir said manual work is exactly same, only put in form of code with standard structure.

> ✅ **Result:** We can visualise standalone jobs as pipeline code. Practical writing/generating Git clone code and archive artifacts was kept for tomorrow.

📍 Recording 95:35 – 106:29
