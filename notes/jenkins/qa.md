# Jenkins Q/A Questions — Trainer Asked

Topic: Jenkins · Class day: Q/A questions
Source: Q/A class doc (previously asked questions). Only new questions not already in seeded points are here; repeated questions are in asked-count-updates.md for +1 Asked today. Asked count = times question appears in Q/A class doc.

## 1. Core elements of Jenkins pipeline
- One-line: Pipeline has agent, stages, stage, steps and post sections.
- Interview Q: What are the core elements of a Jenkins pipeline?
- Speak answer: A declarative pipeline mainly has pipeline, agent where it runs, stages, each stage with steps, and post for actions after build like success or failure.
- Used for: Structure of Jenkinsfile.
- Variations: environment, parameters, options are extra elements.
- Example (Q/A): Example: Build, Test, Deploy stages in one Jenkinsfile.
- Follow-up: Where is Jenkinsfile kept? In source code repo root.
- Must know: Yes · Asked: 3 · 📍 Q/A class doc (previously asked) · 📷 Old Q/A pics IMG_8891

## 2. when condition in Jenkins
- One-line: when decides whether a stage should run or skip.
- Interview Q: When do we use when condition in Jenkins?
- Speak answer: We use when to run a stage only if condition is true, example only on main branch or only in production environment. If condition false, stage is skipped.
- Used for: Conditional stage execution.
- Variations: branch, environment, expression conditions.
- Example (Q/A): Example: deploy stage only when branch is main.
- Follow-up: What happens if when is false? Stage shows skipped.
- Must know: Yes · Asked: 2 · 📍 Q/A class doc (previously asked)

## 3. Multibranch Pipeline
- One-line: One job automatically creates pipeline for every branch with Jenkinsfile.
- Interview Q: What is a Multibranch Pipeline?
- Speak answer: Multibranch pipeline scans repo branches and creates a sub-job for each branch containing Jenkinsfile. New branch automatically gets pipeline, deleted branch job is removed.
- Used for: Branch-wise CI without creating jobs manually.
- Variations: Organization folder does same for many repos.
- Example (Q/A): Example: main, develop, feature branches each get own build.
- Follow-up: What file must branch have? Jenkinsfile.
- Must know: Yes · Asked: 3 · 📍 Q/A class doc (previously asked) · 📷 Old Q/A pics IMG_8890

## 4. Trigger pipeline automatically
- One-line: Pipeline starts by webhook, polling, schedule or upstream job.
- Interview Q: What are common methods to trigger pipeline automatically?
- Speak answer: Main methods are Git webhook on push, Poll SCM checking repo at interval, cron schedule, and upstream job completion. Webhook is best because build starts immediately.
- Used for: Automatic build start.
- Variations: Manual Build Now also exists.
- Example (Q/A): Example: GitHub push sends webhook, Jenkins build starts.
- Follow-up: Webhook vs polling? Webhook instant, polling checks repeatedly.
- Must know: Yes · Asked: 3 · 📍 Q/A class doc (previously asked) · 📷 Old Q/A pics IMG_8889

## 5. Jenkins Shared Library
- One-line: Common pipeline code kept in separate repo and reused by many jobs.
- Interview Q: What is a Jenkins Shared Library?
- Speak answer: Shared library keeps reusable Groovy functions in a separate Git repo. Many Jenkinsfiles import it, so same build or deploy code is not copied everywhere. Change once, all jobs get it.
- Used for: Code reuse and standard pipeline.
- Variations: vars folder has global functions, src has classes.
- Example (Q/A): Example: shared dockerBuild() function used by 10 projects.
- Follow-up: How to load it? @Library annotation in Jenkinsfile.
- Must know: Yes · Asked: 4 · 📍 Q/A class doc (previously asked) · 📷 Old Q/A pics IMG_8890, IMG_8891

## 6. Stages in Jenkins pipeline
- One-line: Stages are steps of pipeline like build, test, deploy.
- Interview Q: What are the stages in a Jenkins pipeline?
- Speak answer: Common stages are Checkout, Build, Test, Code Quality, Package or Docker Build, Push, and Deploy. Each stage is one logical step and we can see where pipeline failed.
- Used for: Organising CI/CD flow.
- Variations: Stage names are our choice, not fixed by Jenkins.
- Example (Q/A): Example: Checkout → Build → Test → Docker Push → Deploy.
- Follow-up: Can stage have many steps? Yes, steps block inside stage.
- Must know: Yes · Asked: 3 · 📍 Q/A class doc (previously asked) · 📷 Old Q/A pics IMG_8891

## 7. Parallel stages in Jenkins
- One-line: Independent stages run at same time to save time.
- Interview Q: How do you run stages in parallel?
- Speak answer: Using parallel block inside a stage, independent stages run together on agents. Example unit tests and code scan in parallel. Total time reduces.
- Used for: Faster pipeline.
- Variations: failFast stops other parallel stages on failure.
- Example (Q/A): Example: Test and Sonar scan together.
- Follow-up: Which stages should not be parallel? Dependent stages like build before test.
- Must know: Yes · Asked: 2 · 📍 Q/A class doc (previously asked)

## 8. Declarative vs Scripted Pipeline
- One-line: Declarative is structured and easy, scripted is full Groovy code.
- Interview Q: What are two ways to write Jenkinsfile?
- Speak answer: Declarative pipeline has fixed structure pipeline, agent, stages, steps, easy to read and recommended. Scripted pipeline is Groovy code with node block, more flexible but harder to maintain.
- Used for: Writing Jenkinsfile.
- Variations: Declarative covers most needs.
- Example (Q/A): Example: pipeline { agent any; stages { } } is declarative.
- Follow-up: Which is recommended? Declarative.
- Must know: Yes · Asked: 1 · 📍 Q/A class doc (previously asked)

## 9. Freestyle vs Pipeline job
- One-line: Freestyle is UI clicks, pipeline is code in Jenkinsfile.
- Interview Q: Freestyle vs Pipeline job difference?
- Speak answer: Freestyle job is configured in Jenkins UI, good for simple jobs, no version control. Pipeline job is defined as code in Jenkinsfile, stored in Git, supports stages, parallel, conditions and complex CI/CD.
- Used for: Choosing job type.
- Variations: Pipeline is industry standard now.
- Example (Q/A): Example: complex Docker + deploy flow needs pipeline job.
- Follow-up: Can freestyle do parallel stages? No proper stage view.
- Must know: Yes · Asked: 2 · 📍 Q/A class doc (previously asked) · 📷 Old Q/A pics IMG_8889

## 10. Integrate Jenkins job with tools
- One-line: Jenkins connects to Git, Maven, Docker, Sonar etc using plugins and credentials.
- Interview Q: How do you integrate a Jenkins job?
- Speak answer: We install required plugin, add tool configuration and credentials in Jenkins, then use it in pipeline steps. Example Git checkout, Maven build, Docker push using stored credentials, never hard-code passwords.
- Used for: Connecting Jenkins with DevOps tools.
- Variations: Credentials stored in Jenkins credentials store.
- Example (Q/A): Example: Docker Hub credential ID used in pipeline.
- Follow-up: Where store passwords? Jenkins credentials, not Jenkinsfile.
- Must know: Yes · Asked: 2 · 📍 Q/A class doc (previously asked) · 📷 Old Q/A pics IMG_8891

## 11. Handle different environments in Jenkins
- One-line: Use parameters, environment variables and separate credentials per environment.
- Interview Q: How do you handle different environments in Jenkins?
- Speak answer: We use pipeline parameters to choose dev, staging or prod, environment variables for URLs, and separate credentials per environment. Same Jenkinsfile deploys to selected environment, with approval before production.
- Used for: Dev, staging, prod deployment from one pipeline.
- Variations: when condition can restrict prod stage to main branch.
- Example (Q/A): Example: ENV parameter = dev or prod.
- Follow-up: How protect prod? Manual approval input step.
- Must know: Yes · Asked: 1 · 📍 Q/A class doc (previously asked)

## 12. Jenkins backup
- One-line: Backup JENKINS_HOME folder containing jobs, config and plugins.
- Interview Q: How do you take Jenkins backup?
- Speak answer: Main backup is JENKINS_HOME directory, it has jobs, configurations, plugins and credentials. We take regular backup of this folder, using plugin or copying to safe storage, and restore by placing it on new Jenkins.
- Used for: Disaster recovery of Jenkins.
- Variations: ThinBackup plugin also used.
- Example (Q/A): Example: daily backup of /var/lib/jenkins to S3.
- Follow-up: What is most important to backup? JENKINS_HOME.
- Must know: Yes · Asked: 1 · 📍 Q/A class doc (previously asked)

## 13. CI/CD — what is it
- One-line: CI builds and tests on every push, CD delivers or deploys automatically.
- Interview Q: What is CI/CD?
- Speak answer: CI is Continuous Integration, every code push automatically builds and tests. CD is Continuous Delivery or Deployment, tested code is automatically released to environment. It gives fast, reliable releases with less manual work.
- Used for: Automating software delivery.
- Variations: Jenkins is a CI/CD tool.
- Example (Q/A): Example: push code, Jenkins builds, tests, deploys.
- Follow-up: Name CI/CD tools? Jenkins, GitHub Actions, GitLab CI.
- Must know: Yes · Asked: 1 · 📍 Q/A class doc (previously asked)

## 14. Continuous Delivery vs Continuous Deployment
- One-line: Delivery needs manual approval, deployment is fully automatic to production.
- Interview Q: Difference between Continuous Delivery and Continuous Deployment?
- Speak answer: In Continuous Delivery, code is ready to deploy anytime but human approval is needed for production. In Continuous Deployment, every passed change automatically goes to production without manual approval.
- Used for: Release process choice.
- Variations: Both come after CI.
- Example (Q/A): Example: approval button before prod is delivery.
- Follow-up: Which is more risky? Deployment, needs strong tests.
- Must know: Yes · Asked: 1 · 📍 Q/A class doc (previously asked)

## 15. Jenkins default port
- One-line: Jenkins runs on port 8080 by default.
- Interview Q: What is default port for Jenkins?
- Speak answer: Jenkins default port is 8080, we access http://server-ip:8080. It can be changed in Jenkins configuration if needed.
- Used for: Accessing Jenkins UI.
- Variations: Initial admin password is in initialAdminPassword file.
- Example (Q/A): Example: EC2 security group must open 8080.
- Follow-up: Where is initial password? /var/lib/jenkins/secrets/initialAdminPassword.
- Must know: Yes · Asked: 1 · 📍 Q/A class doc (previously asked)

## 16. Plugins in Jenkins — why
- One-line: Plugins add features to integrate tools and extend Jenkins.
- Interview Q: Why do we use plugins in Jenkins?
- Speak answer: Jenkins core is basic, plugins add features like Git, Docker, Kubernetes, SonarQube, credentials and pipeline. Using plugins we integrate Jenkins with almost any DevOps tool.
- Used for: Extending Jenkins functionality.
- Variations: Manage plugins from Manage Jenkins.
- Example (Q/A): Example: Docker plugin to build images from pipeline.
- Follow-up: Risk of plugins? Too many or outdated plugins cause security issues.
- Must know: Yes · Asked: 3 · 📍 Q/A class doc (previously asked) · 📷 Old Q/A pics IMG_8890, IMG_8891

## 17. Integrate SonarQube with Jenkins
- One-line: SonarQube plugin plus scanner stage sends code for quality analysis.
- Interview Q: How do you integrate SonarQube with Jenkins?
- Speak answer: Install SonarQube Scanner plugin, configure Sonar server URL and token in Jenkins, then add stage running sonar-scanner or mvn sonar:sonar inside withSonarQubeEnv. Report shows bugs, vulnerabilities and code smells, quality gate can fail pipeline.
- Used for: Code quality check in pipeline.
- Variations: Quality gate stops bad code going forward.
- Example (Q/A): Example: Sonar stage after build and test.
- Follow-up: What is quality gate? Pass/fail rules for code quality.
- Must know: Yes · Asked: 2 · 📍 Q/A class doc (previously asked) · 📷 Old Q/A pics IMG_8890

## 18. Jenkins Controller vs Agent
- One-line: Controller manages jobs, agents run the actual builds.
- Interview Q: Difference between Jenkins Controller and Agent?
- Speak answer: Controller, earlier called master, manages Jenkins UI, scheduling and configuration. Agents are machines that execute build jobs. Using agents, load is distributed and controller stays free.
- Used for: Distributed builds.
- Variations: Agent connects via SSH or JNLP.
- Example (Q/A): Example: builds run on agent labelled docker.
- Follow-up: Why not build on controller? Security and performance.
- Must know: Yes · Asked: 3 · 📍 Q/A class doc (previously asked) · 📷 Old Q/A pics IMG_8890, IMG_8891

## 19. Troubleshoot Jenkins pipeline failures
- One-line: Check console output, find failed stage, fix root cause, rerun.
- Interview Q: How do you troubleshoot Jenkins pipeline failures?
- Speak answer: First open console output and find exact stage and error line. Then check common causes: code compile error, test failure, credentials, agent offline, disk full, network or tool missing. Fix root cause and rerun, not just retry blindly.
- Used for: Debugging failed builds.
- Variations: Blue Ocean stage view shows failed stage quickly.
- Example (Q/A): Example: docker push fails, check credentials and registry login.
- Follow-up: First thing you check? Console output of failed stage.
- Must know: Yes · Asked: 2 · 📍 Q/A class doc (previously asked) · 📷 Old Q/A pics IMG_8890

## 20. Jenkins job stuck in queue
- One-line: Job waits because no free executor or matching agent label.
- Interview Q: How do you troubleshoot Jenkins job stuck in queue?
- Speak answer: Job stuck in queue usually means no executor free, agent offline, or label in Jenkinsfile does not match any agent. I check agent status, executor count and label, bring agent online or fix label.
- Used for: Debugging waiting jobs.
- Variations: Queue reason is shown on hovering build queue.
- Example (Q/A): Example: pipeline asks label docker but no agent has it.
- Follow-up: How check reason? Build queue shows why waiting.
- Must know: Yes · Asked: 1 · 📍 Q/A class doc (previously asked)
