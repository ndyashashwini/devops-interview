# Deployment Day 1 — Learning List

Topic: Deployment · Day 1
Source: Recording 5 class recording only, second part. Examples below are as sir showed in class. Opening recap and pre-class doubts are not included.

## 1. C install on hardware, Java web deploy to web application server
- One-line: C projects install directly on hardware; Java web page projects must be deployed to web application server.
- Interview Q: How is C project delivery different from Java web project?
- Speak answer: C code we directly install on hardware, like embedded C in lift, car, OS interacting with hardware. Web page like Facebook or banking site is Java. We cannot directly install it; we need to deploy it, put it in web application server to make it work.
- Used for: Knowing install vs deploy difference.
- Example (class): Sir gave lift fifth floor, car software, Ubuntu/Red Hat OS as C; banking/Facebook web page as Java.
- Follow-up: Downloaded exe in laptop? Installed to hardware machine, sir said.
- Must know: Yes · Asked: 0 · 📍 Recording 37:42

## 2. Web application servers — Tomcat, WebSphere, JBoss
- One-line: Tomcat, WebSphere and JBoss are web application servers sir named for Java deployment.
- Interview Q: Name some web application servers.
- Speak answer: Web application servers are Tomcat, Apache Tomcat, WebSphere, JBoss maybe. These are web application tools. For Java projects we need to put build there. Sir took Tomcat as example.
- Used for: Choosing server to deploy Java build.
- Example (class): Sir listed Tomcat, WebSphere, JBoss in class.
- Follow-up: Which one sir used as example? Tomcat.
- Must know: Yes · Asked: 0 · 📍 Recording 40:22

## 3. abc.war alone will not work — SIM and phone example
- One-line: War file works only when put in web application server, like SIM needs phone.
- Interview Q: Will abc.war work directly if I put it on server?
- Speak answer: No, it will not work. SIM card alone cannot make call, phone alone without SIM cannot make call. Insert SIM to phone, then it works. abc.war is like SIM card; it will work only when you put it to web application tool like Tomcat.
- Used for: Understanding why deployment server is needed.
- Example (class): Sir gave SIM card and phone example.
- Follow-up: All features are where? Inside abc.war, like abc.exe has features.
- Must know: Yes · Asked: 0 · 📍 Recording 41:24

## 4. Install Tomcat — webapps folder created, copy war there
- One-line: Install Tomcat first, webapps folder gets created, copy war file into webapps folder.
- Interview Q: How do you deploy war file in Tomcat?
- Speak answer: You need to install Tomcat first. When you install Tomcat, folder called webapps will get created. You need to copy this war file to webapps folder. Tomcat should be running on server.
- Used for: Deploying Java build step by step.
- Example (class): Sir showed Tomcat install, webapps folder, copy war file.
- Follow-up: Where exactly copy war? Inside webapps folder.
- Must know: Yes · Asked: 0 · 📍 Recording 42:27

## 5. Access deployed application — server IP colon 8080 in browser
- One-line: If Tomcat installed on 8080 port, open server name or IP colon 8080 in browser to see build.
- Interview Q: How do you access deployed application?
- Speak answer: If Tomcat is installed on 8080 port, go to browser, give server name or server IP colon 8080. You can see this build, all features present in build will be visible.
- Used for: Checking deployment is working.
- Example (class): Sir gave server colon 8080 browser example.
- Follow-up: What if not visible? Probably restart Tomcat, sir said.
- Must know: Yes · Asked: 0 · 📍 Recording 42:57

## 6. Redeploy new version — first stop Tomcat
- One-line: To redeploy new abc 1.1 war, first step is stop Tomcat service.
- Interview Q: What is first deployment step for new version?
- Speak answer: You built new version abc 1.1 war, you need to redeploy. First step, stop Tomcat. Tomcat is service always running; if service stopped, application cannot be accessed, like Facebook or banking server stopped. For deployment, stop Tomcat first.
- Used for: Safe redeployment starting step.
- Example (class): Sir gave abc 1.1 war new version example.
- Follow-up: Why stop first? Service running, need to replace build safely, like switch off phone before SIM change.
- Must know: Yes · Asked: 0 · 📍 Recording 44:37

## 7. Backup application logs — logs kept for some months
- One-line: Second step backup application logs; logs record user actions and are kept few months depending on project.
- Interview Q: Why take backup of application logs?
- Speak answer: Take backup of application logs. When application running, logs collected: button clicked, login time, recorded. ATM example: amount debited but money not got, bank checks logs. Banking project keeps logs six months or one year, then deleted; ten years back incident bank will not support. New version may overwrite logs, so backup current logs.
- Used for: Keeping proof of what happened in application.
- Example (class): Sir gave ATM debited but cash not received example.
- Follow-up: How long logs kept? Few days/months, banking six months or one year as sir said.
- Must know: Yes · Asked: 0 · 📍 Recording 45:57

## 8. Backup current build — car battery example
- One-line: Third step backup current running build, so if new build fails old build can be put back.
- Interview Q: Why backup current build before copying new build?
- Speak answer: Backup current build which is already running. If you delete it, copy new build, start application and it is not working, you have no old build also. Car battery example: keep old battery safe, put new battery; if new not working, replace with old and move. Same for build.
- Used for: Safety rollback if new build fails.
- Example (class): Sir gave car battery replacement example.
- Follow-up: What if new build fails? Put back old build backup.
- Must know: Yes · Asked: 0 · 📍 Recording 50:12

## 9. Copy new build and start Tomcat
- One-line: Fourth copy new build, fifth start Tomcat service; Tomcat starts using new build.
- Interview Q: What are last deployment steps?
- Speak answer: Fourth one copy new build. Fifth one start Tomcat, start Tomcat services. Once we start Tomcat, it will start using new build because you copied new build in webapps folder.
- Used for: Completing redeployment.
- Example (class): Sir listed copy new build, start Tomcat as steps 4 and 5.
- Follow-up: Full steps order? Stop, backup logs, backup current build, copy new, start.
- Must know: Yes · Asked: 0 · 📍 Recording 52:20

## 10. Hand over environment to testing team, not only build
- One-line: After deployment DevOps hands over server environment to testing team to start using application.
- Interview Q: After deployment, what do you give testing team?
- Speak answer: We do not just give build to testing team. We hand over environment only to testing team. Testing team will start using it, using product is testing. They check, test, give feedback to developers.
- Used for: Correct handover after deployment.
- Example (class): Sir explained tester starts using application on server.
- Follow-up: Testing means what? Using product/application and checking.
- Must know: Yes · Asked: 0 · 📍 Recording 53:26

## 11. Never store binaries in Git or GitHub — separate build repository
- One-line: Binaries like abc.exe and .o not stored in Git; builds stored in separate repository tool.
- Interview Q: Do we put new build copy in Git to track?
- Speak answer: No, never store binaries in GitHub or Git. Store only files human beings understand, .c files, shell scripts. abc.exe, .o files we do not understand, do not store in version control. Builds we store in separate repository, separate tool to store builds only. Sir did not name that tool in this recording.
- Used for: Keeping Git only for source code.
- Example (class): Student asked copy of new build in Git; sir said no.
- Follow-up: What store in Git? Source files and scripts human can understand.
- Must know: Yes · Asked: 0 · 📍 Recording 55:10

## 12. Deployment procedure mainly for Java, other types different
- One-line: This deployment procedure is for Java projects; C direct install, .NET/Python/database deployment different as sir mentioned.
- Interview Q: Is deployment same for all project types?
- Speak answer: Deployment normally for Java. We do not have this deployment for C/C++; directly install on server. .NET also has deployment but rare, Python bit different, database deployment also different. Sir said we will see one by one, environments also he will explain later. Same steps follow when deploying to any server, production or testing, as sir mentioned.
- Used for: Not applying Java steps to every project blindly.
- Example (class): Sir mentioned .NET, Python, database differences, to be explained later.
- Follow-up: Environments explained today? No, sir said he will talk about environments later.
- Must know: Yes · Asked: 0 · 📍 Recording 59:59

## 13. Assignment — Java project with pom.xml, build war, deploy Tomcat, push source
- One-line: Download Java project with pom.xml, build war, install Tomcat, copy war, access browser, put source in GitHub.
- Interview Q: What assignment did sir give after this class?
- Speak answer: Download Java project with pom.xml from Google/GitHub, create separate GitHub repository, add Java code there. Go to place where pom.xml present, run Maven command sir mentioned, war file may generate. Install Tomcat on one server, check port 80 or 8080 as sir said, copy war to webapps folder, access server IP colon port in browser. Source code also put in GitHub. Sir said do today, very important, rest tomorrow.
- Used for: Practising build and deployment hands-on.
- Example (class): Sir gave calendar.war type example: download war, copy to webapps, access browser.
- Follow-up: Exact Maven command? Sir mentioned mvn clean deploy / install words; check class assignment carefully before running.
- Must know: Yes · Asked: 0 · 📍 Recording 62:25

