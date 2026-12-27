# Jenkins Pipeline as Code Practical, Archive Artifacts and Parameters Day 10 — Learning List

Topic: Jenkins · Day 10
Source: Recording 12 class recording only (sir continues pipeline-as-code practical: create pipeline job, write stages, generate Git and shell steps with Pipeline Syntax, run address book project, archive artifacts in freestyle and pipeline, keep Jenkinsfile in GitHub, and add parameters). Examples below are as sir showed in class. Pre-class doubts about one job failing in a pipeline and Jenkins not found on mobile, slow Jenkins/AWS waiting, break time, and closing practice plan are not included as new points. No password, token, key, email, IP, repository URL or credential value is written here — only placeholders.

## 1. Create pipeline job — New Item, select Pipeline not Freestyle
- One-line: For pipeline code, create New Item and select Pipeline type instead of Freestyle project.
- Interview Q: How do you start creating a Jenkins pipeline job?
- Speak answer: Go to New Item, give pipeline name, and instead of freestyle project select Pipeline, then click OK. Inside, description and other options look similar to freestyle; main difference is pipeline script section where we write Groovy code.
- Used for: Starting pipeline-as-code job.
- Example (class): Sir created pipeline job for address book project stages.
- Follow-up: Where is code written first in class? Directly in UI pipeline script option.
- Must know: Yes · Asked: 0 · 📍 Recording 12:35

## 2. Pipeline script vs Pipeline script from SCM — two options
- One-line: Either write Groovy code directly in Jenkins UI, or keep code in GitHub/SCM and Jenkins fetches it from there.
- Interview Q: What are the two ways to give pipeline code to Jenkins job?
- Speak answer: In pipeline job we get two options: Pipeline script and Pipeline script from SCM. Pipeline script means write code here in UI. Pipeline script from SCM means code is defined in GitHub/source code management and Jenkins gets it from there. Sir used first option first, then showed SCM option later.
- Used for: Choosing where Jenkinsfile code lives.
- Example (class): Sir first wrote stages in UI, later showed same code can be kept in GitHub repo.
- Follow-up: Which is better for version control? Script from SCM, because code stays in Git.
- Must know: Yes · Asked: 0 · 📍 Recording 13:52

## 3. Try sample pipeline — Hello World gives ready block
- One-line: Jenkins sample Hello World pipeline gives ready pipeline, agent, stages and stage block to start from.
- Interview Q: Do we write pipeline code fully from scratch?
- Speak answer: No, we really do not need to write from scratch. In pipeline script section, try sample pipeline like Hello World. Jenkins gives sample block with pipeline, agent any, stages and Hello stage. Then we change stage names and steps as per our project.
- Used for: Starting pipeline code quickly without blank page fear.
- Example (class): Sir selected Hello World sample, then changed stages to cloning, building, testing and deploying.
- Follow-up: What does agent any mean here? Run on any available node.
- Must know: Yes · Asked: 0 · 📍 Recording 14:27

## 4. Four stages with echo first — cloning, building, testing, deploying
- One-line: First write stages with only echo messages, check structure, then replace echo with actual code.
- Interview Q: How did sir build address book pipeline structure first?
- Speak answer: Sir made four stages: cloning stage with echo cloning the code, build job stage with echo building, test job stage with echo testing, and deploy job stage with echo deploying. As many stages as we want can be added by repeating stage block. First only echo message, actual code added later.
- Used for: Checking pipeline flow before real commands.
- Example (class): Individual jobs from previous class became stages inside one pipeline.
- Follow-up: Can stage name be any name? Yes, stage name is our choice; work inside steps matters.
- Must know: Yes · Asked: 0 · 📍 Recording 15:08

## 5. Save and Build Now — console output shows stage echo logs
- One-line: After saving pipeline, Build Now runs stages and console output shows each stage message.
- Interview Q: How do you run and check pipeline job?
- Speak answer: Save pipeline job, then click Build Now. Build succeeds and console output shows logs like cloning, building, testing, deploying. Jenkins also gives pipeline view for recent jobs on home page where stage view and logs can be seen, though in class it loaded very slowly.
- Used for: Verifying pipeline structure runs in sequence.
- Example (class): Echo-only pipeline succeeded; logs showed testing, building, deploying messages.
- Follow-up: Where to check failure reason? Console output log of that build number.
- Must know: Yes · Asked: 0 · 📍 Recording 16:11

## 6. Code still in UI — same code can go to GitHub project folder
- One-line: Pipeline script written in UI is still UI code; same code can be copied to GitHub repo under project folder.
- Interview Q: After writing pipeline in UI, what is next improvement?
- Speak answer: Right now code is written in UI itself. Same code we can have on GitHub repo under project folder itself. Then use Pipeline script from SCM option, copy-paste code into GitHub file, and provide path of that file from GitHub in Jenkins job.
- Used for: Moving pipeline code under version control.
- Example (class): Sir said end goal is copy this code, put in GitHub, provide file path.
- Follow-up: File name for pipeline code in repo? Jenkinsfile, different name also allowed as sir showed later.
- Must know: Yes · Asked: 0 · 📍 Recording 19:31

## 7. Use Groovy sandbox — environment to run Groovy code
- One-line: Sandbox checkbox means use Groovy sandbox environment to run pipeline Groovy code.
- Interview Q: What is Use Groovy sandbox option under pipeline script?
- Speak answer: Pipeline code is Groovy code, so it needs some environment to run. Use Groovy sandbox means run code in that sandbox environment. Sir said if we do not use sandbox, then Groovy needs to be specifically installed on machine where it is getting executed.
- Used for: Running Groovy pipeline script safely in Jenkins.
- Example (class): Student asked about sandbox option seen under script.
- Follow-up: Is pipeline code shell script? No, pipeline code is Groovy; shell commands go inside steps.
- Must know: Yes · Asked: 0 · 📍 Recording 20:49

## 8. Snippet Generator vs Declarative Directive Generator
- One-line: Snippet generator makes step code like git and sh; declarative directive generator makes blocks like pipeline, stages, agent, parameters.
- Interview Q: What is difference between snippet generator and declarative directive generator?
- Speak answer: Declarative directive generator is for blocks — pipeline block, stages block, agent block, parameters section, post-build type sections. Snippet generator is for sample steps inside stages, like git clone step, shell step, archive artifact step. We choose option, fill details, generate script, copy and paste in pipeline.
- Used for: Writing pipeline code correctly as beginner.
- Example (class): Sir used snippet generator for git and sh, declarative generator later for agent and parameters.
- Follow-up: Why generator needed? Groovy syntax need not be memorised first.
- Must know: Yes · Asked: 0 · 📍 Recording 28:57

## 9. Pipeline Syntax — code generator link outside Configure
- One-line: Pipeline Syntax link is on pipeline job page, outside Configure; it opens snippet generator page.
- Interview Q: Where do you generate pipeline code snippets in Jenkins?
- Speak answer: Go to pipeline job and click Pipeline Syntax. It is outside Configure page, not inside Configure. Clicking it opens page with snippet generator and declarative directive generator. Sir showed this when student could not see code snippet option.
- Used for: Generating correct Groovy step code without memorising syntax.
- Example (class): Student was clicking Configure; sir showed Pipeline Syntax is outside.
- Follow-up: Is plugin needed for snippet generator? Sir said it comes directly with pipeline job.
- Must know: Yes · Asked: 0 · 📍 Recording 30:42

## 10. Generate git step — repository URL, branch, credentials if needed
- One-line: In snippet generator select git, give repository URL and branch, add credentials only if needed, generate pipeline script.
- Interview Q: How do you write git clone step in pipeline without knowing Groovy?
- Speak answer: Open Pipeline Syntax, select git sample step. Provide repository URL we want to clone, provide branch name, and if credential is needed add credential; open-source repo needs none. Click Generate Pipeline Script, copy generated code, go back to Configure and paste it inside cloning stage steps.
- Used for: Cloning source code in pipeline stage.
- Example (class): Sir copied address book repo HTTPS link from Code button, branch master, generated git step.
- Follow-up: Which URL to use? HTTPS link from Code button in GitHub repo, as sir told student.
- Must know: Yes · Asked: 0 · 📍 Recording 31:27

## 11. Generate sh step — shell command inside build stage
- One-line: Select shell/sh sample step, write Maven command, generate script and paste under build stage.
- Interview Q: How do you run Maven command in pipeline stage?
- Speak answer: In snippet generator search shell execution option, select sh step, write shell script command we want to run like Maven compile command, generate script, copy and paste under build stage. Same way test stage gets Maven test command. PowerShell option is for Windows, not for our Linux server.
- Used for: Running build/test commands from pipeline.
- Example (class): Sir generated sh for build, then similar sh for Maven test.
- Follow-up: Deploy stage command in class? Maven install command in sh step.
- Must know: Yes · Asked: 0 · 📍 Recording 33:07

## 12. Real pipeline run — clone, build, test, deploy stages succeed
- One-line: Build Now runs all stages with real code; console log shows clone done, building, Maven test success, deploy success.
- Interview Q: What happened when real address book pipeline ran in class?
- Speak answer: Sir clicked Build Now and opened log. Clone was done, then building phase, build successful, then testing with Maven test successful, then deploying with Maven install successful. Job succeeded. This shows individual Git, build, test jobs now run as stages in one pipeline.
- Used for: Proving pipeline replaces separate job chain.
- Example (class): Address book project pipeline with git step plus sh steps.
- Follow-up: If one stage fails? Check console output of that stage/build to find reason.
- Must know: Yes · Asked: 0 · 📍 Recording 34:48

## 13. Fork sir repo and use own URL — access remains with you
- One-line: Fork repository to own GitHub and use fork URL, so access remains even if original owner removes repo.
- Interview Q: Should we use sir's repo URL directly or fork it first?
- Speak answer: We can directly use original URL also, but better fork it to our GitHub and use fork URL. If going forward original owner removes it from his account, we will not be able to access. If we fork in our account, we can always access our copy.
- Used for: Keeping project copy safe for practice.
- Example (class): Student clone timed out; sir told fork address book repo, click Code, copy HTTPS link, use that in git step, branch master.
- Follow-up: Fork means what? Exact replica copy in our own GitHub account.
- Must know: Yes · Asked: 0 · 📍 Recording 44:25

## 14. Maven not found in pipeline — tool must be installed on server
- One-line: sh step only runs command; if Maven not installed on Jenkins server/node, stage fails with Maven not found.
- Interview Q: Pipeline clone succeeded but build failed saying Maven not found. Why?
- Speak answer: Pipeline code does not install tools by itself in this class setup. Shell step runs Maven command on server, so Maven must be installed on Jenkins server/node first. Student had not installed Maven; sir told install Maven on that Linux server, then re-execute pipeline.
- Used for: Troubleshooting tool-missing stage failure.
- Example (class): Student console showed cloning done, then Maven is not found.
- Follow-up: Alternative to manual install? Maven plugin/tool configuration, sir confirmed at end of class.
- Must know: Yes · Asked: 0 · 📍 Recording 50:17

## 15. mvn compile, not mvn build — correct Maven phase name
- One-line: Maven phase is compile, test, install — there is no mvn build phase; wrong command fails stage.
- Interview Q: Student wrote sh Maven build and stage failed. What is correct?
- Speak answer: Maven lifecycle phase name is compile, not build. So build stage should run Maven compile command. Maven test is fine for test stage, Maven install for last stage. Stage name can be build job, that is only name; command inside must be correct Maven phase.
- Used for: Writing correct Maven commands in pipeline stages.
- Example (class): Sir corrected student sh command from Maven build to Maven compile, then pipeline compiled.
- Follow-up: Does snippet generator check command? No, next point.
- Must know: Yes · Asked: 0 · 📍 Recording 51:47

## 16. Snippet generator does not validate shell command
- One-line: Generator only converts shell command into Groovy sh step; wrong command also gets generated and fails only when run.
- Interview Q: If we write wrong shell command in snippet generator, will it stop us?
- Speak answer: No. Snippet generator is not validating our code. Whatever shell script we put, even wrong one, it puts that in Groovy code and runs it. It only tells how to execute that command in Groovy. So command correctness is our responsibility.
- Used for: Understanding generator limit.
- Example (class): Maven build wrong command was generated happily, failed at run time.
- Follow-up: How to know correct command? Know Maven phases and read console error.
- Must know: Yes · Asked: 0 · 📍 Recording 52:20

## 17. First Maven run pulls external libraries from pom.xml
- One-line: First run downloads many external libraries mentioned in pom.xml; next runs use libraries already on server.
- Interview Q: Why first pipeline build takes long time pulling many libraries?
- Speak answer: First time Maven pulls external libraries mentioned in pom.xml file, so compiling takes time. Next time when we run, it will not pull all external libraries again; they will be there on that server. So first build slow is normal for Java Maven project.
- Used for: Explaining slow first build, not treating it as stuck.
- Example (class): Student first compile pulled lot of libraries; sir explained pom.xml dependencies.
- Follow-up: Where are dependencies defined? pom.xml file of project.
- Must know: Yes · Asked: 0 · 📍 Recording 54:30

## 18. Dependency error is not pipeline problem — read console, retry
- One-line: If dependency cannot download or plugin error comes, it is code/dependency issue, not pipeline structure problem.
- Interview Q: Deploy stage failed with Maven war plugin dependency error. Is pipeline wrong?
- Speak answer: Check console output first and see last status. Error showed dependency/plugin issue, some dependency not able to download. Sir said this code taken from somewhere else, problem is of code/dependency, not our pipeline. Try rerun once; if still fails, check missing dependency or modified pom.xml.
- Used for: Correctly separating pipeline failure from project dependency failure.
- Example (class): Student build success for test, deploy stage failed with Java/Maven war plugin exception.
- Follow-up: Previous build colour meaning? Green/blue if previous succeeded, red if previous failed, as sir explained.
- Must know: Yes · Asked: 0 · 📍 Recording 56:15

## 19. Deploy meaning in class — mvn install in workspace vs Tomcat copy
- One-line: Class deploy stage only installs binary in workspace; real deploy copies war/jar to Tomcat folder and restarts Tomcat service.
- Interview Q: When we say deploy stage with Maven install, are we deploying to server?
- Speak answer: Right now Maven install deploys/installs in workspace only. If we want deploy on other machine or Tomcat on same machine, install Tomcat, copy war or jar file to specific Tomcat directory using copy command under sh step, and write restart Tomcat service command. Tomcat not configured is not reason for Maven install dependency error.
- Used for: Understanding difference between install stage and real deployment.
- Example (class): Student asked deploy means workspace; sir explained Tomcat copy plus restart.
- Follow-up: Which file copied to Tomcat? War file of Java web project.
- Must know: Yes · Asked: 0 · 📍 Recording 57:53

## 20. Jenkins in office — same open-source dashboard, no enterprise edition
- One-line: Jenkins is completely open source; office Jenkins dashboard is same as class Jenkins.
- Interview Q: In real office, is there enterprise edition of Jenkins with different dashboard?
- Speak answer: No, Jenkins is completely open source. Same dashboard, everything will be same when we go to office and see it. Access control we configure ourselves with users and permissions.
- Used for: Removing fear that office Jenkins looks totally different.
- Example (class): Student asked enterprise edition doubt after pipeline run.
- Follow-up: How access controlled then? Matrix security and user permissions configured by admin.
- Must know: Yes · Asked: 0 · 📍 Recording 59:28

## 21. Archive artifacts in freestyle — post-build action option
- One-line: In normal freestyle job, Configure post-build action has Archive the artifacts option to save output file on job.
- Interview Q: How do you archive artifact in normal Jenkins job?
- Speak answer: Go to build job Configure, post-build action, select Archive the artifacts. Then give list/path of files we want to archive. Sir first showed in normal job, then showed same through pipeline script. Archived output becomes available on job itself.
- Used for: Keeping build output file visible/downloadable from Jenkins job.
- Example (class): Sir tried archiving file from target folder of address book build job.
- Follow-up: Which file normally archived? Generated jar/war or output file under target.
- Must know: Yes · Asked: 0 · 📍 Recording 75:20

## 22. Files to archive path — relative to job workspace
- One-line: Archive path is given relative to that job workspace; file must actually exist there, else does not match anything.
- Interview Q: Archive shows Dockerfile does not match anything. Why?
- Speak answer: We must provide path of file to archive relative to job workspace, like file under target folder. In class build job workspace folder was empty because build job was doing cd into Git job folder where actual files were. So archive path in build job matched nothing. Sir copied Dockerfile into build job workspace as temporary workaround, then archiving succeeded.
- Used for: Troubleshooting archive path mismatch.
- Example (class): target test-classes path and Dockerfile both showed does not match anything until file copied to build job workspace.
- Follow-up: How to know current directory files? Use ls in build step to see what is in current directory, as sir did.
- Must know: Yes · Asked: 0 · 📍 Recording 84:09

## 23. Archived artifact visible on build page — download last successful
- One-line: After success, archived file shows on specific build page and as last successful artifact; click to download.
- Interview Q: Where do we see archived artifact after job success?
- Speak answer: Console output shows archiving artifact done. Go to specific build number page, archived artifact Dockerfile is visible there. On job page last successful artifact also shows; click it and file downloads. Usage is if output generated by project, make it available on job itself.
- Used for: Sharing build output without going to server workspace.
- Example (class): Dockerfile archived and shown as last successful artifact.
- Follow-up: Archive source code or output? Output/generated file we want available.
- Must know: Yes · Asked: 0 · 📍 Recording 86:16

## 24. Archive artifacts in pipeline — generate step, paste in stage
- One-line: In Pipeline Syntax select archive artifact option, give files to archive, generate script, paste in pipeline stage.
- Interview Q: How do you archive artifacts through pipeline code?
- Speak answer: Open Pipeline Syntax snippet generator, select archive artifact option, specify files to archive like Dockerfile, generate script, copy generated step and paste in pipeline job, sir added after deploy stage. Save and run; build succeeded and file got archived, visible at pipeline job root/build page.
- Used for: Same archive work through code instead of UI post-build.
- Example (class): Sir generated archive step for Dockerfile and added to pipeline job.
- Follow-up: Exact generated syntax name? Sir showed option on screen; remember generate, do not memorise.
- Must know: Yes · Asked: 0 · 📍 Recording 88:55

## 25. Jenkinsfile in GitHub repo — same code, name can differ
- One-line: Pipeline code file kept in project repo is called Jenkinsfile; different name also can be given.
- Interview Q: What is Jenkinsfile and where is it kept?
- Speak answer: We have some file, we call it Jenkinsfile; we can give different name as well. Same code what we wrote in Jenkins UI, we write in that file in project repo or whatever repo we have. Once file is there in GitHub, Jenkins job can fetch and run it.
- Used for: Keeping pipeline code with project code in Git.
- Example (class): Sir showed writing same pipeline code in GitHub repo file instead of UI.
- Follow-up: Benefit? Version control, backup, recreate job from SCM.
- Must know: Yes · Asked: 0 · 📍 Recording 112:45

## 26. Pipeline script from SCM configure — URL, branch, script path
- One-line: Select Pipeline script from SCM, select Git, give repo URL, credentials if needed, branch and script file name/path, save and run.
- Interview Q: How do you configure Jenkins to take Jenkinsfile from GitHub?
- Speak answer: Go to pipeline job Configure. Instead of Pipeline script, select Pipeline script from source code management. Select Git, provide repository URL, add credential if needed else leave, provide branch from which to take file, finally give script file name/path. Save and run; this time Jenkins gets file from GitHub and runs it.
- Used for: Running pipeline code directly from Git repo.
- Example (class): Sir copied repo URL, branch, Jenkinsfile name, saved job.
- Follow-up: What if file name different? Give that exact file name/path in script path.
- Must know: Yes · Asked: 0 · 📍 Recording 113:44

## 27. Agent block from declarative generator — any or specific node
- One-line: Declarative directive generator can create agent block; agent any runs anywhere, specific agent runs on that node.
- Interview Q: How do you generate agent block for specific node?
- Speak answer: If we want run on specific agent or run on any, accordingly create agent block using declarative directive generator. Agent any means okay to run on any node. For specific machine, give that agent/label in agent block as generated.
- Used for: Controlling where pipeline executes.
- Example (class): Sir mentioned agent block generation after Jenkinsfile from SCM.
- Follow-up: Input message block also? Declarative generator can also make input step, sir mentioned enter branch name example.
- Must know: Yes · Asked: 0 · 📍 Recording 114:34

## 28. String parameter in pipeline code — build number default 10
- One-line: Add parameters section outside stages; string parameter build_number with default 10 can be used as dollar variable in steps.
- Interview Q: How do you add parameter in declarative pipeline code?
- Speak answer: Using declarative directive generator add parameter, select string parameter, give variable name like build_number and default value 10, generate script. Parameters section is written outside stages. Inside stage we can echo dollar build_number to use value. First build may run normally; after that Jenkins understands job needs parameter.
- Used for: Giving input value to pipeline at run time.
- Example (class): Sir added build_number default 10 and echo dollar build_number in hello stage.
- Follow-up: Where parameters section sits? Outside stages, inside pipeline block.
- Must know: Yes · Asked: 0 · 📍 Recording 115:38

## 29. Parameter meaning — dynamic branch name instead of fixed master
- One-line: Parameter is input given while running job, like branch name dynamically instead of always master.
- Interview Q: Why do we need parameters in Jenkins job?
- Speak answer: Parameter is kind of input we want to give for project while running job. Example right now branch is fixed master in git step. If we want branch name dynamically, add branch_name parameter with default master. While running, give other branch name and clone happens for that specific branch, not master always. This makes job dynamic.
- Used for: Reusing same job for different branch/input.
- Example (class): Sir explained branch name parameter for Git job/build job.
- Follow-up: Default value use? If user gives nothing, default master is used.
- Must know: Yes · Asked: 0 · 📍 Recording 117:55

## 30. Freestyle parameterized job — This project is parameterized
- One-line: In freestyle Configure select This project is parameterized, add string parameter branch_name default master.
- Interview Q: How do you add parameter in freestyle job UI?
- Speak answer: Go to job Configure, select This project is parameterized, click Add Parameter, select string parameter, give name branch_name and default value master, save. Sir showed this UI way to explain parameter clearly because pipeline page was slow.
- Used for: Taking run-time input in normal job.
- Example (class): Branch name string parameter with default master.
- Follow-up: Same in pipeline code? Yes, parameters section generated by declarative generator.
- Must know: Yes · Asked: 0 · 📍 Recording 119:11

## 31. Build with Parameters — text box to enter branch name
- One-line: After adding parameter, Build Now changes to Build with Parameters; text box shows default master, change to ABC branch if needed.
- Interview Q: What changes after parameter is added to job?
- Speak answer: Earlier option was Build Now. After saving parameter, we get Build with Parameters option. Click it, text box appears to input branch name, default master already filled. If we want some other ABC branch, provide it and click Build.
- Used for: Giving input at run time.
- Example (class): Sir showed branch_name text box with master default.
- Follow-up: First build after adding parameter in code? It may run normally once, then parameter option appears.
- Must know: Yes · Asked: 0 · 📍 Recording 119:38

## 32. Use parameter value — echo $branch_name and ${branch_name} in clone
- One-line: Use dollar parameter name in shell echo, and dollar curly bracket parameter in git branch place for dynamic clone.
- Interview Q: How do you use parameter value inside job/pipeline?
- Speak answer: Whatever input entered, use it inside job with dollar sign. In execute shell sir wrote echo dollar branch_name. In git clone branch place, instead of putting master, put dollar curly bracket branch_name. Then whatever branch input given, clone happens for that specific branch.
- Used for: Making clone/build dynamic based on user input.
- Example (class): Echo branch name first to verify, then use in branch field.
- Follow-up: Parameter name must match? Yes, use exact name defined, like branch_name.
- Must know: Yes · Asked: 0 · 📍 Recording 121:05

## 33. Parameter types — string, file, choice, password, boolean
- One-line: Jenkins parameters can be string text, file upload, radio/choice options, password hidden, or boolean true/false.
- Interview Q: What types of parameters are available in Jenkins?
- Speak answer: We used string parameter for branch name. Other types: file parameter to upload file, choice/radio button where multiple options are there and we select one, password parameter where typed value will not be seen, hidden, and boolean parameter for true or false selection. Use type as per input needed.
- Used for: Selecting correct input type for job.
- Example (class): Sir listed file, radio, password and boolean types after string example.
- Follow-up: Password parameter value visible in UI? No, hidden while typing.
- Must know: Yes · Asked: 0 · 📍 Recording 121:30

## 34. Maven plugin vs manual install — plugin or install tool on server
- One-line: Instead of manually installing Maven on Jenkins server, Maven plugin/tool can be used in pipeline; Gradle and Docker plugins also exist.
- Interview Q: Is it necessary to install Maven manually on Jenkins server?
- Speak answer: No, we can use Maven plugin as well and define tool in pipeline itself. Maven, Gradle plugin is there, Docker plugin also there; lot of plugins available. So either use plugin/tool configuration or manually install Maven on server and use it in sh step. Both ways work.
- Used for: Providing build tool to pipeline.
- Example (class): Student asked Maven plugin doubt at end; sir confirmed yes.
- Follow-up: Class way used? Manual Maven install on server, then sh Maven commands.
- Must know: Yes · Asked: 0 · 📍 Recording 123:45
