# QA Class — 📖 Theory

Topic: QA Class · Class day: Theory
Source: All trainer Q/A questions in one place (moved from topic qa.md files Dec 29). Asked count = times sir asked. Asked once also important.

## 1. Docker networking types — bridge, host, none
- One-line: Default types are bridge, host and none; custom bridge is used for our own isolated network.
- Interview Q: Explain Docker networking types.
- Speak answer: Bridge is the default network; container gets its own private IP and talks through the bridge. Host means container uses host machine network directly, no separate container IP, fast but less isolation. None means no network for the container, used for testing or isolated work. In projects we mostly create custom bridge network so our containers talk by name and stay separate from other containers.
- Used for: Container-to-container communication and isolation.
- Variations: Overlay network is used in Swarm or multi-host setup.
- Example (Q/A): Student answer: bridge default, none for testing, host takes host IP.
- Follow-up: Which network do you use in project? Custom bridge.
- Must know: Yes · Asked: 2 · Only Q/A · 📍 Dec 28 Q/A recording 22:39, 33:58

## 2. Git vs GitHub — tool vs hosting platform
- One-line: Git is the version control tool on our machine; GitHub is the online hosting platform for Git repositories.
- Interview Q: What is the difference between Git and GitHub?
- Speak answer: Git is a tool. It tracks every change in our local repository, branches and history. GitHub is a hosting platform where we keep the remote Git repository online. GitHub gives extra features like pull request, code review and issues. Git can work without GitHub, but GitHub needs Git.
- Used for: Basic theory question, asked with scenario style.
- Variations: GitLab and Bitbucket are also hosting platforms like GitHub.
- Example (Q/A): Sir explained Git is the tool and GitHub is the platform where the repository is hosted, with PR and code review.
- Follow-up: Can we use Git without GitHub? Yes, local repository works.
- Must know: Yes · Asked: 1 · Only Q/A · 📍 Dec 28 Q/A recording 04:14

## 3. PR vs MR — pull request vs merge request
- One-line: PR and MR are the same idea; GitHub calls it Pull Request, GitLab calls it Merge Request.
- Interview Q: Where does PR come and where does MR come?
- Speak answer: PR means Pull Request, this name is used in GitHub. MR means Merge Request, this name is used in GitLab. Both mean the same work: I request to merge my branch into another branch, reviewer checks the code, then merge happens.
- Used for: Code review before merging to main or dev branch.
- Variations: Bitbucket also uses Pull Request name.
- Example (Q/A): Sir told to study where PR will come and where MR will come.
- Follow-up: Who merges after review? Reviewer or approver.
- Must know: Yes · Asked: 1 · Only Q/A · 📍 Dec 28 Q/A recording 07:27

## 4. .gitignore — files Git should not track
- One-line: .gitignore lists files and folders Git should ignore and not commit.
- Interview Q: What is .gitignore?
- Speak answer: .gitignore is a file where we write file names and patterns that Git should not track. Example temporary files, log files, target folder, and credential or password files. Those files will not come in git status and will not be committed. It keeps repository clean and safe.
- Used for: Keeping unwanted and secret files out of repository.
- Variations: Already tracked file will not become ignored only by adding in .gitignore; first remove it from tracking with git rm --cached.
- Example (Q/A): Student answer: temporary files and credential files should not be built or committed.
- Follow-up: Password file already pushed, what to do? Remove it, rotate the password, then add in .gitignore.
- Must know: Yes · Asked: 1 · Only Q/A · 📍 Dec 28 Q/A recording 30:29

## 5. AWS · AWS cloud provider — IaaS PaaS SaaS pay as you go
- One-line: AWS is cloud provider giving IaaS, PaaS, SaaS services on pay-as-you-go model.
- Interview Q: What is AWS? What are IaaS, PaaS, SaaS?
- Speak answer: AWS is Amazon cloud provider. IaaS gives infrastructure like EC2, PaaS gives platform to deploy app, SaaS is ready software. We pay as we use, no need to buy servers.
- Used for: Cloud basics for interview.
- Variations: EC2 IaaS example, Elastic Beanstalk PaaS, Gmail SaaS.
- Example (Q/A): Example from old notes: AWS is a cloud provider which provides IaaS, PaaS, SaaS, pay as for use.
- Follow-up: Benefit of cloud? Scalable, no upfront hardware cost.
- Must know: Yes · Asked: 1 · 📷 Old Q/A pics IMG_8882

## 6. AWS · Load balancer
- One-line: Load balancer distributes traffic across multiple servers for availability.
- Interview Q: What is load balancer?
- Speak answer: Load balancer sits in front of servers and distributes incoming traffic across healthy instances. If one server down, traffic goes to others, so application stays available. AWS ALB works at HTTP layer.
- Used for: High availability and scaling.
- Variations: ALB application layer, NLB network layer.
- Example (Q/A): Example from old notes pic: load balancer listed with webhook/pipeline job.
- Follow-up: Health check why? To send traffic only to healthy servers.
- Must know: Yes · Asked: 1 · 📷 Old Q/A pics IMG_8889

## 7. Docker · docker run vs docker start
- One-line: run creates new container, start starts existing stopped container.
- Interview Q: Difference between docker run and docker start?
- Speak answer: docker run creates a new container from image and starts it, with options like name and port. docker start only starts an already created stopped container, options cannot change.
- Used for: Creating vs restarting container.
- Variations: docker restart is stop plus start.
- Example (Q/A): Example: docker run -d -p 8080:80 nginx first time, docker start mycontainer later.
- Follow-up: Can we change port in docker start? No, recreate container.
- Must know: Yes · Asked: 1 · 📍 Q/A class doc (previously asked)

## 8. Git · PR — Pull Request
- One-line: PR requests merging code from feature/fork branch into main after review.
- Interview Q: What is PR?
- Speak answer: PR means Pull Request. Developer pushes code to feature branch or fork repo and raises PR to merge into main. Team reviews, checks pipeline, then merges.
- Used for: Code review and safe merge.
- Variations: GitHub PR, GitLab Merge Request (MR).
- Example (Q/A): Example from old notes: Developer pushes code to fork repo.
- Follow-up: Who approves PR? Reviewer / team lead.
- Must know: Yes · Asked: 4 · 📷 Old Q/A pics IMG_8888 (twice), IMG_8890

## 9. Git · git webhook
- One-line: Webhook sends automatic HTTP event to Jenkins when code is pushed.
- Interview Q: What is git webhook?
- Speak answer: Webhook is automatic notification from GitHub to Jenkins on push or PR event. Jenkins receives it and triggers pipeline immediately, no manual build or polling wait.
- Used for: Automatic CI trigger.
- Variations: Poll SCM is Jenkins checking repo again and again.
- Example (Q/A): Example from old notes pic: git webhook listed.
- Follow-up: Webhook vs polling? Webhook instant push, polling periodic check.
- Must know: Yes · Asked: 1 · 📷 Old Q/A pics IMG_8888

## 10. Jenkins · Core elements of Jenkins pipeline
- One-line: Pipeline has agent, stages, stage, steps and post sections.
- Interview Q: What are the core elements of a Jenkins pipeline?
- Speak answer: A declarative pipeline mainly has pipeline, agent where it runs, stages, each stage with steps, and post for actions after build like success or failure.
- Used for: Structure of Jenkinsfile.
- Variations: environment, parameters, options are extra elements.
- Example (Q/A): Example: Build, Test, Deploy stages in one Jenkinsfile.
- Follow-up: Where is Jenkinsfile kept? In source code repo root.
- Must know: Yes · Asked: 3 · 📍 Q/A class doc (previously asked) · 📷 Old Q/A pics IMG_8891

## 11. Jenkins · when condition in Jenkins
- One-line: when decides whether a stage should run or skip.
- Interview Q: When do we use when condition in Jenkins?
- Speak answer: We use when to run a stage only if condition is true, example only on main branch or only in production environment. If condition false, stage is skipped.
- Used for: Conditional stage execution.
- Variations: branch, environment, expression conditions.
- Example (Q/A): Example: deploy stage only when branch is main.
- Follow-up: What happens if when is false? Stage shows skipped.
- Must know: Yes · Asked: 2 · 📍 Q/A class doc (previously asked)

## 12. Jenkins · Multibranch Pipeline
- One-line: One job automatically creates pipeline for every branch with Jenkinsfile.
- Interview Q: What is a Multibranch Pipeline?
- Speak answer: Multibranch pipeline scans repo branches and creates a sub-job for each branch containing Jenkinsfile. New branch automatically gets pipeline, deleted branch job is removed.
- Used for: Branch-wise CI without creating jobs manually.
- Variations: Organization folder does same for many repos.
- Example (Q/A): Example: main, develop, feature branches each get own build.
- Follow-up: What file must branch have? Jenkinsfile.
- Must know: Yes · Asked: 3 · 📍 Q/A class doc (previously asked) · 📷 Old Q/A pics IMG_8890

## 13. Jenkins · Trigger pipeline automatically
- One-line: Pipeline starts by webhook, polling, schedule or upstream job.
- Interview Q: What are common methods to trigger pipeline automatically?
- Speak answer: Main methods are Git webhook on push, Poll SCM checking repo at interval, cron schedule, and upstream job completion. Webhook is best because build starts immediately.
- Used for: Automatic build start.
- Variations: Manual Build Now also exists.
- Example (Q/A): Example: GitHub push sends webhook, Jenkins build starts.
- Follow-up: Webhook vs polling? Webhook instant, polling checks repeatedly.
- Must know: Yes · Asked: 3 · 📍 Q/A class doc (previously asked) · 📷 Old Q/A pics IMG_8889

## 14. Jenkins · Jenkins Shared Library
- One-line: Common pipeline code kept in separate repo and reused by many jobs.
- Interview Q: What is a Jenkins Shared Library?
- Speak answer: Shared library keeps reusable Groovy functions in a separate Git repo. Many Jenkinsfiles import it, so same build or deploy code is not copied everywhere. Change once, all jobs get it.
- Used for: Code reuse and standard pipeline.
- Variations: vars folder has global functions, src has classes.
- Example (Q/A): Example: shared dockerBuild() function used by 10 projects.
- Follow-up: How to load it? @Library annotation in Jenkinsfile.
- Must know: Yes · Asked: 4 · 📍 Q/A class doc (previously asked) · 📷 Old Q/A pics IMG_8890, IMG_8891

## 15. Jenkins · Stages in Jenkins pipeline
- One-line: Stages are steps of pipeline like build, test, deploy.
- Interview Q: What are the stages in a Jenkins pipeline?
- Speak answer: Common stages are Checkout, Build, Test, Code Quality, Package or Docker Build, Push, and Deploy. Each stage is one logical step and we can see where pipeline failed.
- Used for: Organising CI/CD flow.
- Variations: Stage names are our choice, not fixed by Jenkins.
- Example (Q/A): Example: Checkout → Build → Test → Docker Push → Deploy.
- Follow-up: Can stage have many steps? Yes, steps block inside stage.
- Must know: Yes · Asked: 3 · 📍 Q/A class doc (previously asked) · 📷 Old Q/A pics IMG_8891

## 16. Jenkins · Parallel stages in Jenkins
- One-line: Independent stages run at same time to save time.
- Interview Q: How do you run stages in parallel?
- Speak answer: Using parallel block inside a stage, independent stages run together on agents. Example unit tests and code scan in parallel. Total time reduces.
- Used for: Faster pipeline.
- Variations: failFast stops other parallel stages on failure.
- Example (Q/A): Example: Test and Sonar scan together.
- Follow-up: Which stages should not be parallel? Dependent stages like build before test.
- Must know: Yes · Asked: 2 · 📍 Q/A class doc (previously asked)

## 17. Jenkins · Declarative vs Scripted Pipeline
- One-line: Declarative is structured and easy, scripted is full Groovy code.
- Interview Q: What are two ways to write Jenkinsfile?
- Speak answer: Declarative pipeline has fixed structure pipeline, agent, stages, steps, easy to read and recommended. Scripted pipeline is Groovy code with node block, more flexible but harder to maintain.
- Used for: Writing Jenkinsfile.
- Variations: Declarative covers most needs.
- Example (Q/A): Example: pipeline { agent any; stages { } } is declarative.
- Follow-up: Which is recommended? Declarative.
- Must know: Yes · Asked: 1 · 📍 Q/A class doc (previously asked)

## 18. Jenkins · Freestyle vs Pipeline job
- One-line: Freestyle is UI clicks, pipeline is code in Jenkinsfile.
- Interview Q: Freestyle vs Pipeline job difference?
- Speak answer: Freestyle job is configured in Jenkins UI, good for simple jobs, no version control. Pipeline job is defined as code in Jenkinsfile, stored in Git, supports stages, parallel, conditions and complex CI/CD.
- Used for: Choosing job type.
- Variations: Pipeline is industry standard now.
- Example (Q/A): Example: complex Docker + deploy flow needs pipeline job.
- Follow-up: Can freestyle do parallel stages? No proper stage view.
- Must know: Yes · Asked: 2 · 📍 Q/A class doc (previously asked) · 📷 Old Q/A pics IMG_8889

## 19. Jenkins · Integrate Jenkins job with tools
- One-line: Jenkins connects to Git, Maven, Docker, Sonar etc using plugins and credentials.
- Interview Q: How do you integrate a Jenkins job?
- Speak answer: We install required plugin, add tool configuration and credentials in Jenkins, then use it in pipeline steps. Example Git checkout, Maven build, Docker push using stored credentials, never hard-code passwords.
- Used for: Connecting Jenkins with DevOps tools.
- Variations: Credentials stored in Jenkins credentials store.
- Example (Q/A): Example: Docker Hub credential ID used in pipeline.
- Follow-up: Where store passwords? Jenkins credentials, not Jenkinsfile.
- Must know: Yes · Asked: 2 · 📍 Q/A class doc (previously asked) · 📷 Old Q/A pics IMG_8891

## 20. Jenkins · Handle different environments in Jenkins
- One-line: Use parameters, environment variables and separate credentials per environment.
- Interview Q: How do you handle different environments in Jenkins?
- Speak answer: We use pipeline parameters to choose dev, staging or prod, environment variables for URLs, and separate credentials per environment. Same Jenkinsfile deploys to selected environment, with approval before production.
- Used for: Dev, staging, prod deployment from one pipeline.
- Variations: when condition can restrict prod stage to main branch.
- Example (Q/A): Example: ENV parameter = dev or prod.
- Follow-up: How protect prod? Manual approval input step.
- Must know: Yes · Asked: 1 · 📍 Q/A class doc (previously asked)

## 21. Jenkins · Jenkins backup
- One-line: Backup JENKINS_HOME folder containing jobs, config and plugins.
- Interview Q: How do you take Jenkins backup?
- Speak answer: Main backup is JENKINS_HOME directory, it has jobs, configurations, plugins and credentials. We take regular backup of this folder, using plugin or copying to safe storage, and restore by placing it on new Jenkins.
- Used for: Disaster recovery of Jenkins.
- Variations: ThinBackup plugin also used.
- Example (Q/A): Example: daily backup of /var/lib/jenkins to S3.
- Follow-up: What is most important to backup? JENKINS_HOME.
- Must know: Yes · Asked: 1 · 📍 Q/A class doc (previously asked)

## 22. Jenkins · CI/CD — what is it
- One-line: CI builds and tests on every push, CD delivers or deploys automatically.
- Interview Q: What is CI/CD?
- Speak answer: CI is Continuous Integration, every code push automatically builds and tests. CD is Continuous Delivery or Deployment, tested code is automatically released to environment. It gives fast, reliable releases with less manual work.
- Used for: Automating software delivery.
- Variations: Jenkins is a CI/CD tool.
- Example (Q/A): Example: push code, Jenkins builds, tests, deploys.
- Follow-up: Name CI/CD tools? Jenkins, GitHub Actions, GitLab CI.
- Must know: Yes · Asked: 1 · 📍 Q/A class doc (previously asked)

## 23. Jenkins · Continuous Delivery vs Continuous Deployment
- One-line: Delivery needs manual approval, deployment is fully automatic to production.
- Interview Q: Difference between Continuous Delivery and Continuous Deployment?
- Speak answer: In Continuous Delivery, code is ready to deploy anytime but human approval is needed for production. In Continuous Deployment, every passed change automatically goes to production without manual approval.
- Used for: Release process choice.
- Variations: Both come after CI.
- Example (Q/A): Example: approval button before prod is delivery.
- Follow-up: Which is more risky? Deployment, needs strong tests.
- Must know: Yes · Asked: 1 · 📍 Q/A class doc (previously asked)

## 24. Jenkins · Jenkins default port
- One-line: Jenkins runs on port 8080 by default.
- Interview Q: What is default port for Jenkins?
- Speak answer: Jenkins default port is 8080, we access http://server-ip:8080. It can be changed in Jenkins configuration if needed.
- Used for: Accessing Jenkins UI.
- Variations: Initial admin password is in initialAdminPassword file.
- Example (Q/A): Example: EC2 security group must open 8080.
- Follow-up: Where is initial password? /var/lib/jenkins/secrets/initialAdminPassword.
- Must know: Yes · Asked: 1 · 📍 Q/A class doc (previously asked)

## 25. Jenkins · Plugins in Jenkins — why
- One-line: Plugins add features to integrate tools and extend Jenkins.
- Interview Q: Why do we use plugins in Jenkins?
- Speak answer: Jenkins core is basic, plugins add features like Git, Docker, Kubernetes, SonarQube, credentials and pipeline. Using plugins we integrate Jenkins with almost any DevOps tool.
- Used for: Extending Jenkins functionality.
- Variations: Manage plugins from Manage Jenkins.
- Example (Q/A): Example: Docker plugin to build images from pipeline.
- Follow-up: Risk of plugins? Too many or outdated plugins cause security issues.
- Must know: Yes · Asked: 3 · 📍 Q/A class doc (previously asked) · 📷 Old Q/A pics IMG_8890, IMG_8891

## 26. Jenkins · Integrate SonarQube with Jenkins
- One-line: SonarQube plugin plus scanner stage sends code for quality analysis.
- Interview Q: How do you integrate SonarQube with Jenkins?
- Speak answer: Install SonarQube Scanner plugin, configure Sonar server URL and token in Jenkins, then add stage running sonar-scanner or mvn sonar:sonar inside withSonarQubeEnv. Report shows bugs, vulnerabilities and code smells, quality gate can fail pipeline.
- Used for: Code quality check in pipeline.
- Variations: Quality gate stops bad code going forward.
- Example (Q/A): Example: Sonar stage after build and test.
- Follow-up: What is quality gate? Pass/fail rules for code quality.
- Must know: Yes · Asked: 2 · 📍 Q/A class doc (previously asked) · 📷 Old Q/A pics IMG_8890

## 27. Jenkins · Jenkins Controller vs Agent
- One-line: Controller manages jobs, agents run the actual builds.
- Interview Q: Difference between Jenkins Controller and Agent?
- Speak answer: Controller, earlier called master, manages Jenkins UI, scheduling and configuration. Agents are machines that execute build jobs. Using agents, load is distributed and controller stays free.
- Used for: Distributed builds.
- Variations: Agent connects via SSH or JNLP.
- Example (Q/A): Example: builds run on agent labelled docker.
- Follow-up: Why not build on controller? Security and performance.
- Must know: Yes · Asked: 3 · 📍 Q/A class doc (previously asked) · 📷 Old Q/A pics IMG_8890, IMG_8891

## 28. Linux · Linux vs Unix
- One-line: Linux is open-source Unix-like OS; Unix is older, mostly proprietary OS family.
- Interview Q: What is difference between Linux and Unix?
- Speak answer: Unix is the older operating system family, many versions are proprietary and paid. Linux is open source, free, Unix-like, and runs on many hardware. Commands are similar because Linux follows Unix design.
- Used for: Theory interview question.
- Variations: Examples: Ubuntu, RHEL are Linux; AIX, HP-UX, Solaris are Unix.
- Example (Q/A): Example from old notes pic: Linux vs Unix listed as Q/A topic.
- Follow-up: Which Linux flavour have you used? Ubuntu / Amazon Linux.
- Must know: Yes · Asked: 1 · 📷 Old Q/A pics IMG_8883

## 29. Linux · Private key read-only permission — why
- One-line: PEM private key must be 400, only owner read, SSH rejects open keys for security.
- Interview Q: Why private key file needs only read permission? Why not public key for login?
- Speak answer: Private key is secret identity, so permission 400 means only owner can read. If others can read, SSH gives bad permissions error and refuses. Public key stays on server in authorized_keys; we login proving we have matching private key.
- Used for: EC2 SSH login security.
- Variations: chmod 400 key.pem; PuTTY uses .ppk private key.
- Example (Q/A): Example from old notes pic: we are not allowed to use public key? Why only read permission?
- Follow-up: What error if key permission 777? Permissions too open / bad permissions.
- Must know: Yes · Asked: 1 · 📷 Old Q/A pics IMG_8886

## 30. Shell Script · Special variables $# $* $@ $0
- One-line:  $# count of arguments, $* and $@ all arguments, $0 script name.
- Interview Q: What are $#, $*, $@ and $0 in shell script?
- Speak answer: $# is total number of arguments passed. $* and $@ give all arguments, $@ keeps each argument separate in quotes. $0 is name of script. $1, $2 are first, second argument.
- Used for: Reading command line arguments in script.
- Variations: "$@" is preferred in loops.
- Example (Q/A): Example from old notes: $# total no of args passed, $* all args, $@ array, $0 name of script.
- Follow-up: Difference $* vs $@? $@ preserves separate arguments.
- Must know: Yes · Asked: 1 · 📷 Old Q/A pics IMG_8881

## 31. Shell Script · Special variables $? $$ $!
- One-line:  $? last command status, $$ current script PID, $! last background process PID.
- Interview Q: What are $?, $$ and $! ?
- Speak answer: $? gives exit status of last command, 0 means success. $$ gives PID of current shell/script. $! gives PID of last background process started.
- Used for: Checking success and process IDs in script.
- Variations: echo $? after command.
- Example (Q/A): Example from old notes: $? status, $$ PID of current, $! PID of last background process.
- Follow-up: Status non-zero means? Command failed.
- Must know: Yes · Asked: 2 · 📷 Old Q/A pics IMG_8881, IMG_8883

