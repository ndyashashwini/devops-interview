# Jenkins Java Project, Pipeline View and Pipeline as Code Day 9 — Learning List

Topic: Jenkins · Day 9
Source: Recording 11 class recording only (new sir Rajendra: Jenkins setup on one node, address book Java project with Maven, individual Git/build/test jobs, Build Pipeline view, then pipeline-as-code/Jenkinsfile introduction). Examples below are as sir showed in class. Opening recap of already-covered triggers/webhook/master-slave/C project, Docker-image discussion, break time, playlist sharing and closing plan for tomorrow are not included as new points. No password, token, key, email, IP, repository URL or credential value is written here — only placeholders.

## 1. Jenkins package not found — add key and repository location for APT
- One-line: If APT cannot find Jenkins package, add the key for secure communication and add the Jenkins repository location in sources.list, then update APT.
- Interview Q: Jenkins package is not found while installing. What will you do?
- Speak answer: First install Java, then try Jenkins. If package is not found, we add a key for secure communication with the remote server and add the location from where Jenkins package is available, in sources.list. APT is the package manager; it will go to that location, like package.jenkins.io/debian-stable as sir showed, and download Jenkins. Then update APT and install Jenkins.
- Used for: Installing Jenkins on Ubuntu server when package is not available by default.
- Example (class): Sir installed OpenJDK 11, Jenkins package was not there, he added key and repository path, updated APT, then Jenkins installed.
- Follow-up: Is it like Windows searching an exe file? No, in Linux package manager pulls from remote repository location.
- Must know: Yes · Asked: 0 · 📍 Recording 07:07

## 2. Open only required 8080 port — check Jenkins service status
- One-line: Jenkins runs on 8080; on EC2 open that port, but in organisation open only required ports, not all traffic.
- Interview Q: Jenkins installed but page is not opening. What will you check?
- Speak answer: After install, Jenkins service starts and runs on port 8080. Take public IP colon 8080 in browser. On EC2 by default only port 22 is open, so open 8080 also. In organisation we cannot open all ports; open only what is required. Verify service with systemctl status jenkins as sir showed.
- Used for: Accessing Jenkins UI safely.
- Example (class): Sir had all traffic open in his security group for class, but said in organisation open only required port; service status showed up and running.
- Follow-up: What asks first on Jenkins page? Unlock password from server, then suggested plugins and admin user creation.
- Must know: Yes · Asked: 0 · 📍 Recording 09:41

## 3. Jenkins plug-and-play — basic features plus plugin for extra feature
- One-line: Jenkins comes with basic features; extra feature means install a plugin.
- Interview Q: Why did sir call Jenkins plug-and-play?
- Speak answer: Jenkins is a plug-and-play kind of application. By default it comes with some basic features. On top of that, if we need any extra feature, there is something called a plugin. That is why sir selected install suggested plugins first.
- Used for: Understanding why plugins are installed in Jenkins.
- Example (class): After unlock, sir selected install suggested plugins to get default plugins, then created admin user.
- Follow-up: Example of extra feature later in class? Build Pipeline view plugin.
- Must know: Yes · Asked: 0 · 📍 Recording 11:01

## 4. Address book Java project — first as individual clone, build, test jobs
- One-line: Sir first showed Java project as separate jobs to understand challenge, then pipeline benefit.
- Interview Q: How did sir start the Java project in Jenkins?
- Speak answer: Sir took one Java project, address book project. First he showed it as individual jobs: one job to clone project from GitHub, another job to build it, another job to run Maven test. Then we talk about challenges with this approach and benefit of pipeline.
- Used for: Comparing individual jobs approach with pipeline approach.
- Example (class): Address book project from sir's Git repository; Java project was not done before, only C project was done.
- Follow-up: What is next after individual jobs? Pipeline, and Groovy pipeline code.
- Must know: Yes · Asked: 0 · 📍 Recording 13:28

## 5. Java build stage converts source code to jar or war file
- One-line: Build converts Java source code into executable jar or war file.
- Interview Q: What is the use of build stage for Java project?
- Speak answer: As soon as developer commits code, we build code and run unit testing, then integration testing or deployment. Build stage converts source code into some executable. For Java, source code is converted into jar or war file.
- Used for: Creating deployable Java package.
- Example (class): Address book Java project build job using Maven compile.
- Follow-up: Which build tools for Java? Maven or Gradle.
- Must know: Yes · Asked: 0 · 📍 Recording 16:20

## 6. Third-party library removed from remote location breaks build
- One-line: Java project uses many open-source libraries; if library moves or is removed, manual build fails to find package.
- Interview Q: Why is manual dependency handling difficult in Java?
- Speak answer: In Java project we use lot of third-party dependencies, open-source libraries from remote servers managed by community. If someone removes that library or keeps it on another server, our build will fail saying not able to find package. Different packages are at different locations, so manually specifying every location is hectic and time-consuming.
- Used for: Understanding why build tool is needed.
- Example (class): Sir explained library removed from one location and kept on another; every time build procedure location must change.
- Follow-up: Who solves this location problem? Build tool like Maven or Gradle.
- Must know: Yes · Asked: 0 · 📍 Recording 17:27

## 7. Maven and pom.xml — define dependencies, Maven downloads them
- One-line: In pom.xml we only define which dependencies are required; from where to pull, Maven takes care.
- Interview Q: What does Maven do for dependencies?
- Speak answer: Maven and Gradle are Java build tools. If external dependency is needed, define it in pom.xml file. In pom.xml we specify dependency tags, what all we require. From where to download, Maven will take care; we do not have to worry. Maven helps in building source code.
- Used for: Downloading external libraries and building Java project.
- Example (class): Address book pom.xml had Vaadin compatibility, servlet API, common beanutils, log4j, slf4j type dependencies as sir showed.
- Follow-up: Without build tool possible? Yes, but download each library manually and put on predefined path, time-consuming.
- Must know: Yes · Asked: 0 · 📍 Recording 18:53

## 8. POM means Project Object Model — main, test, resources, target folders
- One-line: POM is Project Object Model; Java project has main and test folders, resources, and target folder for jar/war.
- Interview Q: What is POM and what is typical Java project structure?
- Speak answer: POM file is Project Object Model and has all dependencies defined. Typical Java project structure: project name, under source main and test folders. Main has Java actual source code and resources. Test has Java test cases and resources. Target folder is created when jar or war file is created. Pom.xml is dependency file.
- Used for: Recognising Java project folders in Jenkins workspace.
- Example (class): Sir showed Maven PDF structure and address book test folder under source.
- Follow-up: Where will built jar/war come? Target folder.
- Must know: Yes · Asked: 0 · 📍 Recording 22:06

## 9. groupId and artifactId decide Maven project structure type
- One-line: Depending on project type like normal Java, servlet, JSP or Spring Boot, give groupId and artifactId; Maven generates structure.
- Interview Q: How does Maven create standard Java project structure?
- Speak answer: We do not need to create Java project from scratch. Maven command can create standard structure. Java has frameworks like JSP, servlet, Spring Boot. Depending on what type of project we want, define group ID and artifact ID. Accordingly Maven generates project structure, because servlet and Spring Boot structures are different.
- Used for: Creating new Maven Java project correctly.
- Example (class): Sir mentioned normal Java, Spring Boot, JSP and servlet project types.
- Follow-up: Do DevOps create this structure daily? Mostly developers give ready-made project.
- Must know: Yes · Asked: 0 · 📍 Recording 23:57

## 10. Maven lifecycle commands — compile, test, package, install, deploy
- One-line: Maven manages project lifecycle stages with commands for compile, test, package, install and deploy.
- Interview Q: Name Maven lifecycle commands and their use.
- Speak answer: Maven compile compiles project. Test-compile checks test compile. Maven test runs tests. Maven package generates jar or war. Integration-test runs integration tests if written. Maven install builds, packages and installs on same machine. Maven deploy builds, packages and replaces existing libraries, as sir explained.
- Used for: Running correct stage in Jenkins build/test job.
- Example (class): Sir used Maven compile in build job and Maven test in test job.
- Follow-up: If we run install, what stages run? Compile, test, package, integration test and install, as sir showed.
- Must know: Yes · Asked: 0 · 📍 Recording 24:27

## 11. Maven clean removes target folder and intermediate files
- One-line: Clean deletes old build output in target folder before fresh build.
- Interview Q: What does Maven clean do?
- Speak answer: Maven clean will clean target folder or intermediate files created. Clean with compile means clean old build and generate compile again. Clean with install means compile, test, integration, package and install after cleaning.
- Used for: Removing old build files so new build is fresh.
- Example (class): Sir showed commands like clean, clean compile, compile install and test clean in Maven description.
- Follow-up: Why clean before build? Old intermediate files should not remain.
- Must know: Yes · Asked: 0 · 📍 Recording 25:29

## 12. Ready-made Maven project from developers — DevOps knows command use
- One-line: Java developers create Maven project; DevOps should know what each Maven command does and read failure.
- Interview Q: As DevOps, how much Maven should we know?
- Speak answer: DevOps engineer need not worry much about creating Maven project, because Java developers create it and we get ready-made project. We need to know commands like Maven compile, test, clean, install, package — what happens if we run them. If compile fails, understand failure, fix if possible or report to developer.
- Used for: Working on Java pipeline without writing Java code.
- Example (class): Sir shared Maven description in his repo and said go through it once, it is simple.
- Follow-up: Who writes pom.xml? Developer, because developer knows project dependencies.
- Must know: Yes · Asked: 0 · 📍 Recording 26:33

## 13. Git job for address book — freestyle, Git URL, master, Poll SCM, ls
- One-line: First freestyle job pulls address book code from Git URL on master branch and lists files in workspace.
- Interview Q: How did sir create the first job for Java project?
- Speak answer: New Item, freestyle project. In Source Code Management, Git plugin is by default, provide Git URL. Open-source project needs no credentials; if needed, add credentials there. Keep master branch or give different branch. Sir used Poll SCM every minute for class, though webhook can trigger on commit. In Execute shell he used ls only, saved, Build Now pulled project into Jenkins workspace.
- Used for: Getting source code into Jenkins workspace.
- Example (class): Build Now showed project files/folders; project cloned under Jenkins workspace on server.
- Follow-up: Other SCM tool like Subversion or GitLab? Install that SCM plugin, then option appears.
- Must know: Yes · Asked: 0 · 📍 Recording 27:06

## 14. Build job — install Maven, go to cloned location, Maven compile
- One-line: Second freestyle job goes to cloned project location and runs Maven compile in Execute shell.
- Interview Q: How did sir create build job for address book?
- Speak answer: Create another freestyle job, build job. In Execute shell, go to location where project is cloned and run Maven compile. For that Maven should be installed on Jenkins server, so sir installed Maven package first. Save and Build Now; Maven downloads all dependencies while compiling.
- Used for: Compiling Java project in Jenkins.
- Example (class): Multiple steps can be combined in single job also, but sir separated jobs to show pipeline perspective.
- Follow-up: What if Maven not installed? Compile command will not work; install Maven on server.
- Must know: Yes · Asked: 0 · 📍 Recording 30:55

## 15. Dependency download failure — PKIX certificate path validation expired
- One-line: Build failed because dependency could not download; error showed PKIX path validation and certificate expired.
- Interview Q: Build job failed while downloading dependency. How will you read it?
- Speak answer: Maven compile was downloading dependencies and build failed. Console showed could not resolve dependencies, failed to collect dependency, PKIX path validation failed, Java security certificate path validation. Sir checked and certificate was expired. So read console error first; dependency download failure is not always code compile error.
- Used for: Troubleshooting Maven build failure from console output.
- Example (class): Vaadin compatibility dependency could not download; rerun also failed quickly with same certificate error.
- Follow-up: Exact certificate renewal steps? Sir did not complete that route; he changed dependency version instead.
- Must know: Yes · Asked: 0 · 📍 Recording 32:17

## 16. Change Vaadin version in pom.xml — Maven fetches that version
- One-line: Sir changed old Vaadin version in pom.xml to a newer version; Maven pulled it and build succeeded.
- Interview Q: How was address book build fixed in class?
- Speak answer: Sir searched Maven repository for Vaadin compatibility server versions. Project was using very old version. He edited version in pom.xml to a newer version, pulled latest code by running Git job, then ran build job. Maven downloaded that version files and build succeeded. We only change version; Maven gets package from its location, we need not go to Vaadin server.
- Used for: Fixing old dependency version issue.
- Example (class): Latest version shown was newer, but sir avoided very latest because other packages may not work; he tried a middle newer version and build passed.
- Follow-up: Who owns package? Vaadin community owns it; Maven collects and keeps it for us to pull.
- Must know: Yes · Asked: 0 · 📍 Recording 39:27

## 17. Test job — Maven test runs test cases from test folder
- One-line: Third job goes to project location and runs Maven test; 23 tests ran and succeeded.
- Interview Q: How did sir run Java test cases in Jenkins?
- Speak answer: Java project hierarchy already has test folder with ready-made tests. Create test job, go to project location in Execute shell and run Maven test. Save and Build Now. Console log showed 23 tests run and success.
- Used for: Running unit tests after build.
- Example (class): Address book project test folder under source; test job log showed 23 tests success.
- Follow-up: Do we write these tests? No, test cases come ready-made with project.
- Must know: Yes · Asked: 0 · 📍 Recording 41:34

## 18. Post-build action — trigger downstream job when job is stable
- One-line: Configure post-build action so after one job succeeds, next job runs automatically.
- Interview Q: How to connect Git job, build job and test job in sequence?
- Speak answer: Individual jobs can be connected with upstream and downstream configuration. Go to job Configure, post-build action, build other project. Select when to run — stable, unstable or failed. Sir selected successful/stable, so after Git job, build job runs; after build job, test job runs. Then running Git job automatically runs build and test.
- Used for: Making sequence without manually running every job.
- Example (class): Git job Build Now put build job in queue, then test job in queue; build numbers increased for all three.
- Follow-up: What is shown on dashboard? Downstream project for Git job, upstream job for build job.
- Must know: Yes · Asked: 0 · 📍 Recording 42:33

## 19. Upstream means before job, downstream means after job
- One-line: For any job, jobs before it are upstream and jobs after it are downstream.
- Interview Q: What is upstream and downstream in Jenkins?
- Speak answer: With respect to a particular job, jobs configured before that job are upstream and jobs after that are downstream, just like a sequence. For build job, Git job is upstream and test job is downstream.
- Used for: Understanding job sequence in pipeline view.
- Example (class): Student asked this doubt; sir confirmed sequence meaning and showed post-build action again.
- Follow-up: Do we configure upstream separately? No, configure downstream in post-build; upstream becomes automatic.
- Must know: Yes · Asked: 0 · 📍 Recording 43:27

## 20. README change plus Poll SCM triggers whole Git-build-test chain
- One-line: Small commit change is detected by Poll SCM every minute and all three jobs run one after another.
- Interview Q: How was automatic trigger shown for address book chain?
- Speak answer: Sir configured Poll SCM with every-minute schedule in Git job. He made small change in README of address book project and committed. At next minute, Git job triggered, then build job, then test job. Build numbers changed from previous count to new count, showing all three executed automatically.
- Used for: Automatic build on code change without manual Build Now.
- Example (class): Time was 8:26, change done, at 8:28 Git job started, build in queue, then test in queue.
- Follow-up: Better trigger than polling? Webhook triggers immediately on commit, as sir mentioned.
- Must know: Yes · Asked: 0 · 📍 Recording 45:28

## 21. Dependency version fix is developer work — feedback channel informs team
- One-line: DevOps configures pipeline; developer fixes dependency/pom.xml issue after feedback.
- Interview Q: Library version changed and build failed. DevOps fixes or developer?
- Speak answer: We write pipeline procedure and configure feedback mechanism like Slack or communication channel to developers, team lead and managers. They get update whether committed code build succeeded or failed. Developer has to fix dependency version issue and commit again; pipeline runs again. Pom.xml also developer writes because developer knows dependencies.
- Used for: Correct responsibility in Java pipeline failure.
- Example (class): Student asked about Vaadin version change done in class; sir said in real work developer fixes it.
- Follow-up: DevOps work here? Build job, configure job and build it.
- Must know: Yes · Asked: 0 · 📍 Recording 47:23

## 22. Own artifact repository copy — JFrog or Nexus for external libraries
- One-line: Companies keep copy of external libraries in own JFrog/Nexus repository so community removal does not stop build.
- Interview Q: What if open-source community closes or removes library?
- Speak answer: That risk is there with open-source library. So companies set up own artifact repository like JFrog or Nexus at organisation level and keep copy of external libraries on local servers. Even if someone removes it from remote location, library is found at own location. If community support stops, organisation decides continue, alternative, or manage library themselves.
- Used for: Protecting build from external library removal.
- Example (class): Log4j is widely used logging library; widely used library risk is less, still companies keep copy in own environment.
- Follow-up: Open-source benefit for companies? Many companies fund developers, share library with less effort; security responsibility is own.
- Must know: Yes · Asked: 0 · 📍 Recording 50:27

## 23. Fifty jobs for ten microservices — dashboard sequence is difficult
- One-line: Five jobs per microservice into ten microservices makes fifty jobs; sequence understanding becomes difficult.
- Interview Q: What is challenge with many individual Jenkins jobs?
- Speak answer: Big application may have ten microservices. For each microservice we need jobs to get code, build, test, deployment, integration testing — average five jobs. Five into ten is fifty jobs. In dashboard list it is difficult to understand which job is for which microservice and what is sequence of execution.
- Used for: Understanding why pipeline view is needed.
- Example (class): Address book had only three jobs, but real application can have hundreds of jobs on dashboard.
- Follow-up: Solution shown first? Pipeline view from UI; later pipeline by code.
- Must know: Yes · Asked: 0 · 📍 Recording 69:08

## 24. Build Pipeline plugin — install from Manage Jenkins available plugins
- One-line: To get pipeline view option, first install Build Pipeline plugin.
- Interview Q: How to get Build Pipeline view option in Jenkins?
- Speak answer: Pipeline view can be created from UI, but first install plugin. Go to Manage Jenkins, plugins, available plugins, search build pipeline, select plugin and install. After installation, dashboard plus symbol shows Build Pipeline view option along with list view and my view.
- Used for: Adding pipeline view feature to Jenkins.
- Example (class): Sir searched pipeline, then build pipeline, installed it, then plus option showed Build Pipeline view.
- Follow-up: Only installing plugin creates view? No, create new view and configure initial job.
- Must know: Yes · Asked: 0 · 📍 Recording 71:10

## 25. Build Pipeline view — give name and initial Git job, sequence shows
- One-line: Create view with pipeline name and initial job; downstream jobs show in execution sequence.
- Interview Q: How did sir create address book pipeline view?
- Speak answer: Click plus, give name address book pipeline, select Build Pipeline view, create. Important option is initial job to execute — Git job. Subsequent jobs are already configured as downstream/upstream, so view shows Git job, build job, test job in sequence. Click run and jobs execute one after another.
- Used for: Seeing and running job sequence clearly.
- Example (class): Even five or ten jobs for address book pipeline will be seen in sequence in this view.
- Follow-up: What details show per job? When executed, how much time, who executed, individual log.
- Must know: Yes · Asked: 0 · 📍 Recording 72:19

## 26. Separate pipeline view per microservice — list view hides sequence
- One-line: One pipeline view per microservice shows its jobs and flow; list view only lists jobs.
- Interview Q: List view vs pipeline view — which is better for sequence?
- Speak answer: If we create pipeline view for each microservice, we easily understand execution flow and which jobs are part of that pipeline. Dashboard list of hundreds of jobs makes sequence difficult. List view shows jobs as list, but sequence of execution is not understood; pipeline view is better for sequence.
- Used for: Organising many microservice jobs.
- Example (class): Sir created separate address book pipeline view instead of searching jobs in dashboard list.
- Follow-up: Interview question on pipeline view? Sir said hardly asked; main questions are on scripted/declarative pipeline code.
- Must know: Yes · Asked: 0 · 📍 Recording 73:27

## 27. Multiple downstream jobs comma-separated run parallel — configure downstream only
- One-line: Give multiple job names separated by comma in post-build; they run parallel after previous job.
- Interview Q: Can one job trigger two jobs after it?
- Speak answer: Yes. In post-build action, provide multiple jobs separated by comma. Sir added build job and another testing job after Git job; both started parallel. We do not configure upstream job separately; we configure only downstream. If testing job is downstream of Git job, Git job automatically becomes upstream for testing job.
- Used for: Running parallel jobs after one job.
- Example (class): Sir created sample testing job with echo hello world, moved it from after test job to after Git job without deleting/recreating job.
- Follow-up: To move job position? Remove from old job post-build, add in new job post-build, save.
- Must know: Yes · Asked: 0 · 📍 Recording 83:24

## 28. Groovy is similar to Java — Jenkins code generator helps write pipeline code
- One-line: Groovy itself is programming language similar to Java, but beginners can generate pipeline code in Jenkins.
- Interview Q: What programming language is needed for Jenkins pipeline script?
- Speak answer: Groovy itself is a programming language, very similar to Java. Initially we really do not need to know Groovy to write code because Jenkins itself has code generator for Groovy. Generate code, do small changes here and there, use it. As we progress, writing code is not much difficult.
- Used for: Writing scripted/declarative pipeline without deep Groovy first.
- Example (class): Sir said tomorrow practical will show how to write or generate code for Git clone and archive artifacts.
- Follow-up: Interview focus? Scripted vs declarative, credentials adding, archive artifacts, slave architecture, job on specific node.
- Must know: Yes · Asked: 0 · 📍 Recording 87:07

## 29. Pipeline means sequence of stages one after another
- One-line: Pipeline is general concept of stages executing in sequence, not only a Jenkins view type.
- Interview Q: What is pipeline in DevOps?
- Speak answer: Pipeline is a general concept. Pipeline means sequence of execution, what we execute one after another. When we say DevOps pipeline, different stages happen one after another. In Groovy part, types are scripted and declarative pipeline.
- Used for: Understanding pipeline word correctly in interview.
- Example (class): Git, build and test jobs in sequence formed address book pipeline.
- Follow-up: Is pipeline view the final pipeline? No, next is pipeline through code.
- Must know: Yes · Asked: 0 · 📍 Recording 88:29

## 30. Jenkins open-source plug-and-play — other automation tools are mostly paid
- One-line: Jenkins is widely used because open-source and extendable; GitLab automation, TeamCity, Concourse and cloud DevOps tools need payment.
- Interview Q: Why is Jenkins heavily used compared to other tools?
- Speak answer: Jenkins is automation server and widely used because it is open source and has plug-and-play architecture, we can easily extend it. Same automation can be done with GitLab, TeamCity, Concourse, but those are paid for automation functionality. Azure DevOps, AWS DevOps, Google DevOps are cloud's own tools, paid and work with their cloud services.
- Used for: Comparing Jenkins with other CI/automation tools.
- Example (class): Azure DevOps has own source, build, test and deploy services easily integrable with Azure, but works only in Azure environment.
- Follow-up: Learning difference? Way may differ, but build/test/deploy concept remains same.
- Must know: Yes · Asked: 0 · 📍 Recording 89:39

## 31. New Item types — freestyle, pipeline, multi-configuration, multibranch, folder
- One-line: Freestyle is individual job, pipeline is for scripted/declarative code, multibranch creates project for all branches.
- Interview Q: What are options seen while creating New Item in Jenkins?
- Speak answer: Freestyle project is individual job we created. Pipeline option is for scripted or declarative pipeline. Multi-configuration project is when input is to be provided, as sir mentioned. Multibranch pipeline means project is created from all branches in Git repo, not single branch. Folder and organization folder are for grouping projects, organization folder mainly for enterprise GitHub; hardly used.
- Used for: Selecting correct Jenkins job type.
- Example (class): Student asked about options below name in New Item; sir explained each briefly.
- Follow-up: Mostly used types? Freestyle, pipeline, multi-configuration and multibranch pipeline.
- Must know: Yes · Asked: 0 · 📍 Recording 93:14

## 32. UI configuration challenge — Jenkins down or corrupt means redo manually
- One-line: Jobs configured only through UI must be configured again if Jenkins goes down or configuration corrupts; time-consuming and mistake-prone.
- Interview Q: What is problem with creating many jobs only through UI?
- Speak answer: We create ten jobs and define different options in each through UI. Suddenly Jenkins goes down or configuration gets corrupted. Backup and recovery option is there, but if something goes wrong, we need to do configuration again manually — create job, parameters, triggers, environment, all again. It is time-consuming and second time we may make mistake also.
- Used for: Understanding why pipeline as code is needed.
- Example (class): Sir showed freestyle configure options like description, discard old builds, parameters, concurrent builds, triggers, build environment — many options per job.
- Follow-up: Jobs are saved, why redo? If Jenkins itself is down or file corrupted, job configuration must be done again.
- Must know: Yes · Asked: 0 · 📍 Recording 95:35

## 33. Pipeline code in GitHub/SCM with versions — recreate job again and again
- One-line: Write same UI configuration as code in Jenkinsfile, keep in Git/SCM; configure location and job populates automatically.
- Interview Q: What benefit do we get by pipeline as code?
- Speak answer: Whatever we do from UI, same we can achieve through source code. We write code in a file called Jenkinsfile and maintain it in GitHub or source code management tool. Even if Jenkins is down, configure location of script in Jenkins job and job gets populated automatically. SCM has version control and backup versions, so we can create Jenkins job from source code again and again.
- Used for: Recovering pipeline without manual UI configuration.
- Example (class): Address book pipeline created manually can be written as code; tomorrow practical for Git clone and archive artifacts code.
- Follow-up: Corruption in SCM also? Version control keeps different versions, another version will be there.
- Must know: Yes · Asked: 0 · 📍 Recording 97:57

## 34. Declarative Jenkinsfile structure — pipeline, agent, stages, steps
- One-line: Declarative is easier than scripted; code structure is pipeline containing agent, stages, and steps inside each stage.
- Interview Q: Explain declarative pipeline structure with address book example.
- Speak answer: Declarative syntax can be written even without programming background; scripted needs more skill to write script for specific node execution, so nowadays everyone goes for declarative. Complete code is embedded in pipeline curly braces. Agent specifies where to run — agent any means any node, agent name means specific node, agent none sir said master only. Stages section embeds all stages; one stage is like one earlier job, like Git clone stage, build stage with Maven compile, test stage with Maven test. Steps is where we write code we earlier wrote in Execute shell.
- Used for: Reading and writing basic declarative Jenkinsfile.
- Example (class): Sir mapped address book pipeline view to code: pipeline, agent any, stages, each stage steps.
- Follow-up: Practical writing/generating Git clone and archive artifact code? Sir said tomorrow practical.
- Must know: Yes · Asked: 0 · 📍 Recording 100:50
