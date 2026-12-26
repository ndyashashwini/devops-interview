# 🚀 Jenkins Pipeline as Code Practical, Archive Artifacts and Parameters Day 10 — Detailed Notes 🌈

Topic: Jenkins · Day 10
Source: Recording 12 class recording only. Examples are as sir showed in class. Pre-class doubts, slow Jenkins/AWS waiting, break time and closing practice plan are not repeated as new topics. No password, token, key, email, IP, repository URL or credential value is written here — only placeholders.

**🌟 Today in one line:** Yesterday theory of pipeline as code, today practical — create pipeline job, generate steps, run it, archive output, keep Jenkinsfile in GitHub, give input with parameters.

- 🔵 **Blue topics** = create pipeline job and stages
- 🟢 **Green topics** = generate git/sh steps and run real project
- 🟠 **Orange topics** = archive artifacts
- 🟣 **Purple topics** = Jenkinsfile in GitHub and parameters

Read one topic at a time. Pictures are inside the topic, only where they help.
Your short Learning / practice points stay separate — your ✓ Learnt / Practised marks will not be erased.

---

## 🔵 Topic 1 — Create pipeline job, sample block, echo stages first 📝

**🏠 Real life first:** First draw house plan on paper with rooms named, then start building rooms one by one. *(Learning aid.)*

**💻 Technical meaning:**

- Yesterday challenge: jobs created only through **UI** must be configured again if Jenkins goes down or configuration corrupts.
- Solution direction: same configuration as **code** — pipeline as code.
- Today sir showed **how exactly to create it and write code**.

**👣 Steps as sir showed:**

1. **New Item** → give pipeline name → select **Pipeline**, not Freestyle project → OK.
2. Description and other options look similar to freestyle.
3. Two options for code:
   - **Pipeline script** — write Groovy code directly here in UI.
   - **Pipeline script from SCM** — code defined in GitHub/source code management, Jenkins gets it from there.
4. Sir used first option first. No need to write from scratch — **try sample pipeline, Hello World**.
5. Sample gives ready block: `pipeline` → `agent any` → `stages` → `stage('Hello')`.
6. Sir changed stages to four stages, only **echo** messages first:
   - cloning stage — echo cloning the code
   - build job stage — echo building
   - test job stage — echo testing
   - deploy job stage — echo deploying
7. Repeat stage block to add **as many stages as we want**. Whatever individual jobs we created earlier, now putting in stage blocks.
8. **Save** → **Build Now** → build succeeded.
9. **Console output** showed echo logs: cloning, building, testing, deploying.
10. Jenkins also gives **pipeline view** for recent jobs on home page with logs — in class it loaded very slowly and did not show properly, sir restarted Jenkins service to check speed.

![Pipeline job stages flow](jenkins-day10-pipeline-stages.png)

**Sandbox doubt:**

- Under script, **Use Groovy sandbox** option.
- Pipeline code is **Groovy code**, needs environment to run.
- Sandbox means use that Groovy sandbox environment.
- Sir said: if not using sandbox, Groovy needs to be specifically installed on machine where it executes.

> 💡 **Remember:** Echo first, real code later. Structure correct first, then commands.

> ⚠️ **Common mistake:** Thinking code written in UI is final. Sir said code is still in UI; same code can go to **GitHub repo under project folder**.

> ✅ **Result:** One pipeline job with four stages running in sequence.

📍 Recording 09:41 – 21:30

---

## 🟢 Topic 2 — Pipeline Syntax generator: git step and sh step 🛠️

**🏠 Real life first:** No need to memorise full recipe language; machine gives ready sentence, we only fill ingredients. *(Learning aid.)*

**💻 Technical meaning:**

- To add real code, either understand Groovy writing, or use **code generator** in Jenkins.
- **Pipeline Syntax** link is on pipeline job page, **outside Configure**. Student was clicking Configure and could not see it; sir showed correct place. No extra plugin needed, comes with pipeline job.
- Two generators:
  - **Snippet Generator** — sample steps inside stages: `git`, `sh`, archive artifact.
  - **Declarative Directive Generator** — blocks: pipeline block, stages block, agent block, parameters, post-build type sections, triggers.

**👣 Git clone step:**

1. Pipeline Syntax → select **git** sample step.
2. Provide **repository URL** to clone — sir copied address book repo link from **Code** button, HTTPS link.
3. Provide **branch** — master in class.
4. **Credentials** — add only if needed; sir had none for open repo.
5. **Generate Pipeline Script** → copy generated code.
6. Go back to **Configure**, paste under cloning stage steps. That will clone code.

**👣 Shell / Maven steps:**

1. Snippet generator → search shell execution option → select **sh** step. PowerShell is for Windows.
2. Write shell command, example Maven compile command → generate script → copy → paste under build stage.
3. Same way test stage: **Maven test** command.
4. Deploy stage in class: **Maven install** command.
5. Save → **Build Now** → open log.

**Real run result in class:**

- Clone done → building phase → build successful → testing, Maven test successful → deploying, Maven install successful → **job success**.

> 💡 **Remember:** Generate, copy, paste inside correct stage. Groovy syntax memorising not needed first.

> ⚠️ **Common mistake:** Searching Pipeline Syntax inside Configure page. It is outside Configure, on job page.

> ✅ **Result:** Address book individual Git/build/test jobs now run as stages in one pipeline.

📍 Recording 28:17 – 36:11

---

## 🟢 Topic 3 — Student practice problems and sir corrections 🔍

**🏠 Real life first:** Practice time doubts are also learning — same mistakes can come in office. *(Learning aid.)*

**Fork and URL:**

- Student clone timed out using sir repo URL directly.
- Sir: direct use also possible, but **fork repo to own GitHub and use fork URL**.
- Reason: if original owner removes repo from his account later, access will be lost. Fork copy always remains with us.
- Steps sir guided: open repo → **Fork** → Create fork → **Code** → copy HTTPS link → Pipeline Syntax git step → branch master check.

**Maven not found:**

- Student clone done, then console: **Maven is not found**.
- Reason: Maven not installed on that server. Pipeline sh step only runs command; tool must be present on Jenkins server/node.
- Sir told install Maven on that Linux/Amazon Linux server, then re-execute.

**Wrong Maven command:**

- Student wrote **Maven build** in sh step, stage failed.
- Sir correction: phase is **Maven compile**, not build. Test stage Maven test fine, last stage Maven install.
- Stage name build job is only a name, any name can be given. Command inside must be correct phase.

**Generator does not validate:**

- Student doubt: generator gave wrong command happily.
- Sir: snippet generator is **not validating** code. Even wrong shell script, it puts in Groovy code and runs it. It only tells how to execute command in Groovy.

**First run slow:**

- First compile pulling lot of libraries.
- Sir: external libraries mentioned in **pom.xml** are pulled first time. Next run, libraries already on server, will not pull all again.
- Console **BUILD SUCCESS**, zero failures/errors means test success.

**Dependency error, not pipeline:**

- One student deploy stage failed: Maven war plugin / Java exception, dependency not able to download.
- Sir: check console, last status failed, check missing dependency / modified pom.xml, try rerun once.
- This code taken from somewhere else; **problem of code/dependency, not our pipeline**.
- Previous build colour: green/blue if previous succeeded, red if previous failed.

**Deploy meaning:**

- Student: deploy means deploy in workspace?
- Sir: right now **Maven install in workspace** only.
- Real deploy example: Tomcat installed on machine → copy war/jar file to specific Tomcat directory using copy command under **sh** → restart Tomcat service command.
- Tomcat not configured was **not** reason for Maven install dependency error.

**Enterprise Jenkins doubt:**

- Student: office Jenkins enterprise edition, different dashboard?
- Sir: Jenkins completely **open source**, same dashboard in office. Access control we configure.

> 💡 **Remember:** Read console output first. Separate tool missing, wrong command, dependency error — pipeline structure may still be correct.

> ⚠️ **Common mistake:** `mvn build` — no such phase. Compile, test, install are phases.

> ✅ **Result:** Students could run pipeline after fork URL, Maven install and correct compile command.

📍 Recording 44:25 – 60:23

---

## 🟠 Topic 4 — Archive artifacts: freestyle first, then pipeline 📦

**🏠 Real life first:** Exam answer sheet submitted to office counter, so anyone can collect copy from counter, no need to go to classroom desk. *(Learning aid.)*

**💻 Technical meaning:**

- **Archive artifacts** = make output file generated by project available on Jenkins job itself, downloadable from build page.
- Sir first showed in **normal freestyle job**, then through **pipeline script**. Students had said yesterday archive not seen, so sir covered it after break. Jenkins was very slow in this part.

**👣 Freestyle way:**

1. Build job → **Configure** → post-build action → **Archive the artifacts**.
2. Give **list/path of files to archive**.
3. Normal example: generated jar file under **target** folder. In class jar was not present under target/classes as expected.
4. Sir tried path like target test-classes file, then **Dockerfile** — both showed **does not match anything**.

**Why path did not match — important learning:**

- Build job was doing **cd into Git job folder**, where actual files were.
- But archive path is checked relative to **that job's own workspace** — `/var/lib/jenkins/workspace/build-job` type folder — and inside that folder there was **nothing**.
- That is reason archive showed nothing to match.
- Sir used **ls** in build step to see what is in current directory.
- Temporary workaround: copy Dockerfile from Git job folder into build job workspace, save, run.
- Result: job succeeded, **archiving artifact done** in console.
- Specific build page showed archived **Dockerfile**; job page showed **last successful artifact**, click to download.

**👣 Pipeline way:**

1. **Pipeline Syntax** → snippet generator → select **archive artifact** option. Page loaded very slowly in class.
2. **Files to archive:** Dockerfile → **Generate script**.
3. Copy generated step → go to **pipeline job** Configure → paste after deploy stage.
4. Save → run → build succeeded, file archived.
5. Pipeline job root/build page showed archived file.

![Archive artifacts and parameters flow](jenkins-day10-archive-parameters.png)

> 💡 **Remember:** Archive path must exist inside **that job workspace**. File in another job folder will not match.

> ⚠️ **Common mistake:** Giving target/Dockerfile path without checking workspace with `ls` first.

> ✅ **Result:** Output file available and downloadable from Jenkins job, both freestyle and pipeline way.

📍 Recording 75:20 – 96:03

---

## 🟣 Topic 5 — Jenkinsfile in GitHub and Pipeline script from SCM 📁

**🏠 Real life first:** Recipe kept in family notebook at home, not only in cook's memory; any cook can open notebook and cook same dish. *(Learning aid.)*

**💻 Technical meaning:**

- Sir wanted to show more declarative options practically, but Jenkins slowness took lot of time.
- **Jenkinsfile:** file where same pipeline code is written, kept in **project repo / GitHub**. Different name also can be given.
- Same code written in UI, write in that file instead.

**👣 Configure Pipeline script from SCM:**

1. Pipeline job → **Configure**.
2. Instead of Pipeline script, select **Pipeline script from source code management**.
3. Select SCM: **Git**.
4. Provide **repository URL** — copy repo URL and paste.
5. **Credentials:** add if needed, else leave.
6. Provide **branch** from which file to take.
7. Finally **script file name/path** — Jenkinsfile or given name.
8. **Save** and run — this time Jenkins gets file from GitHub and runs it.

**Agent block:**

- Declarative directive generator can create **agent block**.
- Run on **specific agent** or **any** — accordingly create agent block.
- Input step also mentioned: enter branch name type input message from declarative generator.

> 💡 **Remember:** UI script = code in Jenkins. Script from SCM = code in Git, Jenkins fetches Jenkinsfile every run.

> ⚠️ **Common mistake:** Giving wrong script path/file name in SCM configure; Jenkins will not find Jenkinsfile.

> ✅ **Result:** Pipeline code lives with project code in GitHub, version controlled.

📍 Recording 112:45 – 115:30

---

## 🟣 Topic 6 — Parameters: give input while running job 🎛️

**🏠 Real life first:** Tea order form: sugar amount filled at order time, same shop makes tea as per filled value, not fixed for everyone. *(Learning aid.)*

**💻 Technical meaning:**

- **Parameter = input we want to give to project while running job.**
- Example need: branch fixed as master in git step. What if branch name wanted **dynamically**? Add parameter.
- Sir first showed in pipeline code, then explained again with freestyle UI because student asked explain parameter once again and page was slow.

**👣 Parameter in pipeline code:**

1. Declarative directive generator → add parameter → **string parameter**.
2. Variable name example: **build_number**, default value **10**.
3. Generate declarative script; **parameters section outside stages**.
4. Use value inside stage: echo **dollar build_number**.
5. First build may run normally; after that Jenkins understands job needs parameter.

**👣 Parameter in freestyle UI — branch_name example:**

1. Job **Configure** → select **This project is parameterized**.
2. **Add Parameter** → string parameter → name **branch_name** → default **master** → save.
3. Earlier **Build Now**, now option becomes **Build with Parameters**.
4. Click it → text box for branch name, default master filled.
5. Give other branch like **ABC** branch if needed → Build.

**Using parameter value:**

- Execute shell example: echo **dollar branch_name** to verify input.
- In clone branch place, instead of master put **dollar curly bracket branch_name** — `${branch_name}`.
- Whatever input given, clone happens for that specific branch, not master always. Job becomes dynamic.

**Parameter types sir listed:**

| Type | Use |
|---|---|
| String | Text input, branch_name example |
| File | Upload file as parameter |
| Choice / radio | Multiple options, select one |
| Password | Typed value hidden, will not be seen |
| Boolean | True or false selection |

**Closing doubt — Maven plugin:**

- Student: instead of installing Maven on Jenkins server, can we use Maven plugin and define tool in pipeline?
- Sir: yes, Maven plugin also, Gradle plugin also, Docker plugin also — lot of plugins. Either use plugin/tool, or manually install and use it.
- Sir closing: practice whatever seen, speed issue will be discussed, more declarative options may be shown tomorrow if time gets.

> 💡 **Remember:** Parameter name defined and name used must match exactly — `branch_name` defined, `${branch_name}` used.

> ⚠️ **Common mistake:** Fixing master everywhere, then creating separate job for every branch. Parameter makes one job dynamic.

> ✅ **Result:** Same job/pipeline runs with different branch/input given at run time.

📍 Recording 115:30 – 124:48
