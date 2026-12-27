# Jenkins Complete Flow, Canary and Blue-Green Deployment and Build Reuse Day 11 — Learning List

Topic: Jenkins · Day 11
Source: Recording 13 class recording only (sir explains canary deployment, then complete GitHub-to-Jenkins flow diagram, deployment-only parameterized job, private repository fork access, JFrog Artifactory build reuse, and at the end scenario-question practice with canary and blue-green definitions). Examples below are as sir showed in class. Motivation talk, break time, and AWS cloud preview for Monday classes are not included as new points. No password, token, key, email, IP, repository URL or credential value is written here — only placeholders.

## 1. Canary deployment — new version on only one server first
- One-line: Deploy new build to only one server, keep current version on rest, and test it in live environment.
- Interview Q: What is canary deployment?
- Speak answer: In canary deployment, we deploy new version to only one server first. Rest servers keep running current version. We test new version in live environment with very less load, and if it is working fine, we deploy it to rest of the servers.
- Used for: Safe live testing of new build.
- Example (class): 4 servers running build 2.0; new build 3.1.war deployed to only one server.
- Follow-up: Why not directly to all production servers? Live behaviour can differ from lower environment, so risk is kept small.
- Must know: Yes · Asked: 0 · 📍 Recording 02:27

## 2. Restrict canary load to 10 percent — 1 of 10 requests
- One-line: Load balancer sends very less load to canary server, not equal load.
- Interview Q: How much load goes to canary server?
- Speak answer: We restrict load to canary server. If servers normally share load equally, for canary we give only 10 percent load. For example, out of 10 requests, only 1 request goes to new-version server and 90 percent load is shared by rest servers.
- Used for: Testing new version without affecting most customers.
- Example (class): 10 requests: 1 to build 3.1.war server, rest shared by build 2.0 servers.
- Follow-up: Who distributes load? Load balancer distributes load to different servers.
- Must know: Yes · Asked: 0 · 📍 Recording 04:35

## 3. Observe canary server — logs and customer issues first
- One-line: Check canary server working, logs and customer experience before full deployment.
- Interview Q: What do we check after canary deployment?
- Speak answer: After deploying to one server with restricted load, we observe that server. We check logs and whether customer is facing any issues. If it is working fine, then we deploy new version to rest of the servers.
- Used for: Deciding whether new build is safe for all servers.
- Example (class): Only one or two requests at a time to canary server while observing.
- Follow-up: What if issues are found? Do not deploy to rest; fix new version first.
- Must know: Yes · Asked: 0 · 📍 Recording 05:55

## 4. Blue-green vs canary — equal load or restricted load
- One-line: Blue-green keeps current and new version with load distributed; canary restricts very less load to new version.
- Interview Q: What is difference between blue-green and canary deployment?
- Speak answer: In blue-green deployment, current version and new version both are there and load gets distributed to servers. In canary deployment, current version and new version both are there, but we restrict load to new-version server — very, very less load, like 1 request out of 10.
- Used for: Choosing correct deployment strategy explanation in interview.
- Example (class): Build 2.0 on servers, build 3.1 on one server; canary restricts its load.
- Follow-up: Which one is used? Based on requirement, sir said.
- Must know: Yes · Asked: 0 · 📍 Recording 06:54

## 5. Deployment method by requirement — traditional server method, Kubernetes later
- One-line: Sir explained server deployment concept; in current industry same concept is done with Kubernetes.
- Interview Q: In which tool do we do blue-green and canary deployment?
- Speak answer: Sir said normally deployment is done in Kubernetes in current industry, and concept is same there. What he explained on servers is traditional method to understand history and concept. Which method we use is completely based on requirement.
- Used for: Understanding concept before Kubernetes classes.
- Example (class): Sir said Kubernetes will be discussed in detail later, including integrating Kubernetes with Jenkins.
- Follow-up: Is traditional server method used now? Sir said we are not doing it like this in industry; we use Kubernetes.
- Must know: Yes · Asked: 0 · 📍 Recording 08:19

## 6. PR merge triggers Jenkins pipeline job
- One-line: Developer raises PR, seniors or reviewers review and merge to GitHub repository, then Jenkins pipeline gets triggered.
- Interview Q: What happens when PR is merged to GitHub repository?
- Speak answer: Developers raise PR. Seniors or reviewers review code and merge it to GitHub repository. When they merge it, Jenkins pipeline job gets triggered and runs its stages on server.
- Used for: Connecting GitHub merge to automated Jenkins flow.
- Example (class): Sir drew GitHub account, PR, review, merge, then Jenkins pipeline triggered.
- Follow-up: Who reviews PR? Seniors or reviewers.
- Must know: Yes · Asked: 0 · 📍 Recording 16:52

## 7. Build, deploy and test stages — stages in one pipeline job
- One-line: One pipeline job has multiple stages; sir wrote build, deploy and test stages in complete-flow diagram.
- Interview Q: What stages are there in complete pipeline flow?
- Speak answer: Jenkins pipeline job has multiple stages. In sir's complete-flow diagram, build stage, deploy stage and test stage are there in one job. Each stage may run on a server, and stages run in flow.
- Used for: Explaining complete Jenkins flow in interview.
- Example (class): Build, deploy and test written as basic pipeline stages.
- Follow-up: What does build stage do? Pull source code, compile and generate binary.
- Must know: Yes · Asked: 0 · 📍 Recording 18:25

## 8. Build stage output to Artifactory — SonarQube depends on project
- One-line: Build stage compiles, generates binary and stores it in Artifactory; SonarQube may run depending on project.
- Interview Q: What happens in build stage?
- Speak answer: Build stage pulls source code, compiles it and generates binary, and stores binary in Artifactory. It may run SonarQube for code quality, but sir said that depends on project — some companies use it, some may not.
- Used for: Storing build output and checking quality if project uses it.
- Example (class): Compile and generate binary repeated by sir as build-stage work.
- Follow-up: Do all companies use SonarQube? No, depends on project.
- Must know: Yes · Asked: 0 · 📍 Recording 18:44

## 9. Developers compile locally before raising PR
- One-line: Developers have complete source code, compile locally and make sure files work, then push and raise PR.
- Interview Q: Do developers check code before pushing to GitHub?
- Speak answer: Yes. Developers also have complete source code with them. Before pushing to GitHub and raising PR, they compile locally and make sure their files are working fine. Then only they push and raise PR.
- Used for: Catching basic errors before PR.
- Example (class): Sir said developers will also compile locally from their side.
- Follow-up: Does local compile replace Jenkins build? No, official build still happens on DevOps build server.
- Must know: Yes · Asked: 0 · 📍 Recording 20:17

## 10. Official build from DevOps — testing team accepts only that
- One-line: Testing team will not accept build directly from developers; build must come from DevOps official setup.
- Interview Q: Why can developers not directly give build to testing team?
- Speak answer: Testing team will not accept build directly from developers. It has to come from DevOps team setup. Sir called DevOps team official people and build server official build server, so build is valid only when it comes from DevOps.
- Used for: Keeping one trusted, official build for testing.
- Example (class): Developer direct handover to testing team is not accepted in sir's flow.
- Follow-up: Where is compilation done officially? On build server.
- Must know: Yes · Asked: 0 · 📍 Recording 20:52

## 11. Environment access limits — developers browser only, production seniors only
- One-line: Developers have no backend login to build, QA, UAT or production; DevOps admin has access, production only senior responsible members.
- Interview Q: Who has access to build, QA, UAT and production servers?
- Speak answer: Developers do not have access to build server, QA, UAT or production backend login. They can access application in browser if visible, but cannot log in to backend server. DevOps team is admin and can log in to development, build and QA servers. Even in DevOps, production access is only for senior members responsible for production deployment.
- Used for: Protecting environments and production.
- Example (class): Sir compared backend login with EC2 instance login developers do not have.
- Follow-up: Can developers see QA application? Yes in browser, not backend login.
- Must know: Yes · Asked: 0 · 📍 Recording 21:49

## 12. Deploy stage to QA server — then BVT or sanity run
- One-line: After build success, deploy stage deploys build to QA server and runs BVT or sanity.
- Interview Q: What happens in deploy stage?
- Speak answer: Once build stage is success, deployment stage gets triggered. It deploys build to one of the QA servers and runs BVT or sanity test. Once deploy stage is success, test stage runs test cases on QA environment.
- Used for: Checking deployed build basically works in QA.
- Example (class): Sir wrote deploy stage deploying to QA server and running BVT.
- Follow-up: Who gives BVT or sanity? Development team, sir said later in flow.
- Must know: Yes · Asked: 0 · 📍 Recording 23:05

## 13. Test stage Selenium scripts — testing team cases integrated in Jenkins
- One-line: Automated test cases given by testing team, like Selenium scripts, are integrated with Jenkins and run in test stage.
- Interview Q: Who gives test cases run in test stage?
- Speak answer: Test stage runs test cases given by testing team on QA environment. Selenium test scripts may be given by testing team; we integrate Selenium plugin in Jenkins to run those scripts on server. If test failures come, testing team takes care and informs development team.
- Used for: Automated testing after deployment.
- Example (class): Selenium plugin search and integrate example given by sir.
- Follow-up: Who writes BVT scripts? Development team; actual test cases are from testing team.
- Must know: Yes · Asked: 0 · 📍 Recording 23:41

## 14. Small change feedback loop — multiply requirement, adding code example
- One-line: Every small merged change triggers Jenkins, deploy and test, so developers get quick feedback.
- Interview Q: Why trigger pipeline for every small change?
- Speak answer: For each small change also we need to give feedback to developers. As soon as code is merged, Jenkins triggers, deploys and tests small change. If feedback is delayed, developers keep waiting and think work is done.
- Used for: Fast correction of wrong changes.
- Example (class): Requirement was multiply, developer code was adding numbers; testing feedback sends it back for change, push, deploy and test again.
- Follow-up: What happens after fix? Developer changes again, pushes again, we deploy and test again.
- Must know: Yes · Asked: 0 · 📍 Recording 24:10

## 15. Deployment-only freestyle job — environment and build version parameters
- One-line: Separate Jenkins job only for deployment asks environment and build version parameters on Build Now.
- Interview Q: How do we deploy same build to UAT or another environment?
- Speak answer: We can create another Jenkins job only for deployment. It is freestyle job, not pipeline, because job is only for deployment, not complete pipeline. On Build Now it asks two parameters using parameterized plugin: which environment or server to deploy to, and which build version to deploy.
- Used for: Deploying already-built version to chosen environment.
- Example (class): Environment UAT selected, build version dropdown like 1.1, 1.2, 1.3, 1.4.
- Follow-up: Why not pipeline job here? Only deployment work, so freestyle job is used.
- Must know: Yes · Asked: 0 · 📍 Recording 27:29

## 16. Environment dropdown lists its servers — QA, UAT, production
- One-line: Selecting environment in parameter lists servers of that environment to choose deployment target.
- Interview Q: How does environment parameter work in deployment job?
- Speak answer: Environment parameter is dropdown with QA, UAT and production. Whichever environment we select, it lists all servers in that environment. We select servers, select build version, and that build gets deployed to selected servers. Parameterized plugin must be configured in such a way.
- Used for: Choosing correct servers for deployment.
- Example (class): Select UAT, UAT servers are listed; check servers to deploy.
- Follow-up: What is second parameter? Build version dropdown.
- Must know: Yes · Asked: 0 · 📍 Recording 28:21

## 17. Jenkins beyond pipeline — deployment job or running a script
- One-line: Jenkins is mainly used for pipeline in project, but can be used for any other purpose like deployment or running script.
- Interview Q: Is Jenkins used only for pipeline?
- Speak answer: Majorly Jenkins is used for pipeline in project, but we can use Jenkins job for any other purpose also — only for deployment, or just to run a script. Deployment-only freestyle job is one such use.
- Used for: Using Jenkins flexibly for automation tasks.
- Example (class): Sir said you can use Jenkins job like this also, only for deployment.
- Follow-up: Pipeline job parameters? Sir later clarified pipeline job is usually automated and we do not enter parameters there.
- Must know: Yes · Asked: 0 · 📍 Recording 29:50

## 18. One pipeline job per GitHub repository
- One-line: Multiple GitHub repositories exist; each repository has its own Jenkins pipeline job triggered by its merge.
- Interview Q: If there are multiple repositories, how many pipeline jobs?
- Speak answer: We have multiple GitHub repositories. For each repository, we have a pipeline job. When commit or merge happens on one repository, that repository's Jenkins pipeline job gets triggered; second repository triggers its own pipeline job.
- Used for: Mapping repository change to correct pipeline.
- Example (class): Repository 1, repository 2, repository 3 each with pipeline job in sir's diagram.
- Follow-up: Who raises ticket for work or failures? Sir mentioned Jira ticket is raised for work needed from another engineer.
- Must know: Yes · Asked: 0 · 📍 Recording 31:13

## 19. Private central repository — fork is only way for developers
- One-line: Developers cannot push directly to central repository, and cannot pull also if private; they fork it.
- Interview Q: Can developers push directly to central repository?
- Speak answer: No, developers cannot push directly to central repository. If it is private repository, they cannot pull also. Only way is to fork central repository into their own GitHub account, make changes there and raise PR.
- Used for: Protecting central repository while allowing contribution.
- Example (class): Central repository forked by each developer in sir's diagram.
- Follow-up: What is fork? Duplication of central repository in developer's GitHub account.
- Must know: Yes · Asked: 0 · 📍 Recording 31:57

## 20. Fork only repositories you are responsible for
- One-line: Developer sees and forks only repositories given to him; other repositories are not visible to him.
- Interview Q: Does every developer fork all repositories?
- Speak answer: No. Developer forks only repository he is responsible for. Sir gave example: one developer responsible for repository 1 and 3 sees only those two, not repository 2 because he does not have its URL and is not responsible. Another developer responsible for repository 2 sees only that one.
- Used for: Limiting repository access by responsibility.
- Example (class): Dev 1: repo 1 and 3; dev 2: repo 2 only.
- Follow-up: Who creates central repositories? Admin DevOps engineers create central repositories; developers do not create repository.
- Must know: Yes · Asked: 0 · 📍 Recording 35:22

## 21. Managers and leads approve PR — review, approve or reject permission
- One-line: Managers and leads have separate permissions to review PR and approve or reject it; they cannot make changes.
- Interview Q: Who approves PR in company flow?
- Speak answer: Managers and leads do approvals. Permissions are added for them in GitHub account. They can review PR, approve PR or reject PR, but they cannot make changes in that role.
- Used for: Controlling merge quality and permission.
- Example (class): Student asked about managers and leads approvals; sir confirmed separate permissions.
- Follow-up: Who merges after review in flow? Seniors or reviewers merge to GitHub repository.
- Must know: Yes · Asked: 0 · 📍 Recording 38:06

## 22. Company email GitHub account — private repo added emails only
- One-line: Developer must use company email ID GitHub account; private repo fork, clone and push work only for added email IDs with credentials.
- Interview Q: Can developer use personal GitHub account for company private repo?
- Speak answer: No. Normally developer needs to use company email ID and create GitHub account. For private repository, email IDs are added, and only from those email IDs developer can fork it. Cloning and pushing private repo asks credentials. Public repo can be cloned from anywhere without credentials.
- Used for: Restricting company resource access.
- Example (class): Sir's public repo clone asks no credentials; private repo asks credentials.
- Follow-up: Why restrict? It is company resource, so everything is restricted.
- Must know: Yes · Asked: 0 · 📍 Recording 39:22

## 23. Enterprise GitHub account depends on company — fork PR flow same
- One-line: Big companies may have enterprise account with integrated domain; normal account also works, fork push PR flow does not change.
- Interview Q: Does company GitHub URL look different?
- Speak answer: It depends on company. If company has taken enterprise account, domain is also integrated. If only some projects, they may have normal account. For us, fork, push and raise PR flow will not be different in either case.
- Used for: Not getting confused by company GitHub setup.
- Example (class): Student asked about company-specific GitHub URL example; sir said it depends on enterprise or normal account.
- Follow-up: What decides enterprise vs normal? Whether that account is enough for company to manage.
- Must know: Yes · Asked: 0 · 📍 Recording 41:43

## 24. JFrog Artifactory reuse — same build to server 2, UAT, production without rebuilding
- One-line: Build stored in JFrog Artifactory is downloaded or copied and deployed again; do not build from scratch each time.
- Interview Q: Why store builds in JFrog Artifactory?
- Speak answer: Build stage pulls code, compiles, generates binary and stores it in JFrog Artifactory. Same build deployed to QA server 1 can be deployed to server 2, UAT and production from Artifactory. We do not need to build from scratch again and again; just take build and deploy.
- Used for: Deploying exactly same tested build everywhere.
- Example (class): Build 1.4 good build goes to production; builds 1.5 and 1.6 are not good.
- Follow-up: How is deployment triggered? Freestyle Jenkins job with parameterized plugin selecting build and server.
- Must know: Yes · Asked: 0 · 📍 Recording 44:46

## 25. Testers certify good build — almost bug-free build goes to production
- One-line: Testing team tells which build is good and stable after testing in environments and multiple servers.
- Interview Q: Who decides which build goes to production?
- Speak answer: Testers only can tell which build is good. Once build works in one environment, they test it in multiple servers and give feedback that features look good and build is almost bug-free with no defects. Then same build can go to production without rebuilding.
- Used for: Avoiding untested build reaching production.
- Example (class): Build 1.4 tested fine on one server, tested on another server or UAT, then production.
- Follow-up: Why build at all? Development made changes, so build is created once; after that same working build is reused.
- Must know: Yes · Asked: 0 · 📍 Recording 50:13

## 26. Server checkboxes many, build dropdown one — parameterized deployment page
- One-line: Deployment parameter page allows selecting multiple servers by checkbox, but only one build version from dropdown.
- Interview Q: Can we deploy one build to multiple servers in one job run?
- Speak answer: Yes. In parameterized plugin, servers can be checkboxes — server 1, server 2, server 3, server 4 — and we can select multiple servers. Build version is dropdown, so only one build can be selected. Selected build gets deployed to all selected servers when we click Build Now.
- Used for: Deploying same build to many servers together.
- Example (class): Select QA, UAT or prod dropdown, different server set is listed; select three servers, build deploys to all three.
- Follow-up: What page comes on Build Now? Parameter selection page with environment, servers and build version.
- Must know: Yes · Asked: 0 · 📍 Recording 52:04

## 27. Scenario-based interview questions — think 10 minutes before seeing answer
- One-line: Interviews and Q/A ask scenario-based questions; practice by thinking first, not reading answer immediately.
- Interview Q: How should we prepare Jenkins for interview?
- Speak answer: Sir said interview and Q/A will ask scenario-based questions, not only what is Jenkins. Practice scenario questions for tool, but do not go through answer immediately. Wait at least 10 minutes, try to answer and visualise flow; even wrong attempt helps remember correct answer for long time.
- Used for: Remembering concepts, not memorising answers.
- Example (class): Sir showed searching scenario-based Jenkins CI/CD questions with answers as practice source.
- Follow-up: What to remember first? Question and concept flow, not answer line by line.
- Must know: Yes · Asked: 0 · 📍 Recording 83:30

## 28. Groovy only for Jenkins pipeline — declarative is latest, scripted is old
- One-line: Groovy script is used only for Jenkins pipeline, not like shell script elsewhere; declarative pipeline is latest and normally used.
- Interview Q: Where is Groovy used, and which pipeline type do we use?
- Speak answer: Groovy script is used only for Jenkins pipeline; we do not use it anywhere else like shell script. Declarative pipeline is latest one and scripted is old one. We always use declarative pipeline, and syntax we are writing now is declarative pipeline.
- Used for: Avoiding confusion about learning Groovy separately.
- Example (class): Sir warned students not to think Groovy is another general scripting language to learn.
- Follow-up: Kubernetes integration scenarios? Sir said leave Kubernetes-related questions for now; it will be shown with Jenkins later.
- Must know: Yes · Asked: 0 · 📍 Recording 85:24

## 29. Canary gradual increase and rollback — previous version deployment
- One-line: Canary gradually increases servers or users on new version if stable; rollback means deploying previous version if issue is detected.
- Interview Q: What happens after canary looks stable, and what is rollback?
- Speak answer: In canary deployment, new version is gradually rolled out to small subset of servers or users first. We monitor performance, error rate and user feedback. If stable, we incrementally increase servers or users receiving new version until fully deployed. Rollback means deploy previous version of software if issue is detected.
- Used for: Safe gradual release with quick return path.
- Example (class): Sir read and explained canary points at end: small subset, monitor, increase, rollback if issue.
- Follow-up: Why rollback is easy in canary? Only small subset was affected by new version.
- Must know: Yes · Asked: 0 · 📍 Recording 88:20

## 30. Blue-green two identical environments — switch traffic, costly but easy rollback
- One-line: Blue environment live, green idle for staging new version; after testing switch production traffic to green, blue remains for rollback.
- Interview Q: How does blue-green deployment work in detail?
- Speak answer: Blue-green deployment has two identical production environments. Blue is currently live with production traffic, green is idle and used for staging new version. New version is deployed and tested in green. After testing, production traffic is switched from blue to green, making green live. Blue remains unchanged, so rollback is easy if issues are found. Two identical production environments are costly.
- Used for: Zero-downtime style switch with safe rollback.
- Example (class): Sir explained UAT-like identical environment becoming production after switch example.
- Follow-up: Difference from canary? Canary gives very less users traffic first; blue-green switches traffic between identical environments.
- Must know: Yes · Asked: 0 · 📍 Recording 90:57
