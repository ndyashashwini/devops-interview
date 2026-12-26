# 🚀 Deployment Day 1 — Detailed Notes 🌈

Topic: Deployment · Day 1
Source: Recording 5 class recording only, second part. Examples are as sir showed in class. Makefile part of same recording is Recording 5 part A. Sir said Jenkins / CI-CD and environments will be explained later — not taught in this part.

**🌟 Today in one line:** Java war file needs web application server like Tomcat; redeploy safely — stop, backup logs and current build, copy new build, start.

- 🔵 **Blue topics** = C install vs Java deploy, web application servers
- 🟢 **Green topics** = deploy war in Tomcat, access in browser
- 🟠 **Orange topics** = redeployment steps and backups
- 🟣 **Purple topics** = handover, binaries not in Git, assignment

Read one topic at a time. Picture is inside the topic, only where it helps.
Your short Learning / practice points stay separate — your ✓ Learnt / Practised marks will not be erased.

---

## 🔵 Topic 1 — C install on hardware, Java deploy to server 💻

**🏠 Real life first:** Some things fit directly in machine. Some things need a special holder to work.

**💻 Technical meaning:**

- Developers push Java code to GitHub, we pull it, compile, generate binary — maybe **`abc.war`**. C project pull and generate `abc.exe`.
- **C projects:** directly **install on hardware**. Embedded C examples sir gave: lift press 5 go to fifth floor, car software, OS like Ubuntu / Red Hat interacting with hardware.
- **Java web projects:** web page like Facebook, banking site. Cannot directly install. Need to **deploy** — put it in **web application server** to make it work.
- Downloaded `.exe` in laptop installs to hardware machine; web application needs deployment.

**Web application servers sir named:** **Tomcat (Apache Tomcat), WebSphere, JBoss**. Sir took Tomcat as example.

📍 Recording 36:46 – 40:54

---

## 🟢 Topic 2 — abc.war alone will not work: SIM and phone 📱

**🏠 Real life first:** SIM card alone cannot make call. Phone alone without SIM cannot make call. Insert SIM into phone, then works.

**💻 Technical meaning:**

- All business logic and features are inside **`abc.war`**, same way `abc.exe` has features. Thousands of Java files compiled into it.
- Put `abc.war` alone on server — **will not work**.
- `abc.war` is like SIM card. It works only when put into **web application tool**, like Tomcat.

![WAR needs Tomcat](jenkins-day1-war-tomcat.png)

> 💡 **Remember:** War file + web application server = application works.

📍 Recording 40:54 – 42:27

---

## 🟢 Topic 3 — Deploy war in Tomcat, open in browser 🌐

**👣 Steps as sir showed / mentioned:**

1. **Install Tomcat** first on one server.
2. When Tomcat installed, **`webapps` folder** gets created.
3. **Copy war file** into `webapps` folder.
4. Tomcat installed on some port, sir example **8080**.
5. Open browser: **server name or server IP colon 8080** — build and all features visible.
6. If not visible, **probably restart Tomcat**, sir said.

- This is **deployment**: Java build deployed to web application tool running on a server, testing / QA server.
- Multiple applications can be in one server; sir gave one application example.
- Tomcat service should be running; service stopped means application cannot be accessed, like Facebook / banking server stopped.

> ✅ **Result:** War in `webapps` + Tomcat running = application visible in browser.

📍 Recording 42:27 – 44:37

---

## 🟠 Topic 4 — Redeployment steps: stop, backup, copy, start 🔁

**🏠 Real life first:** Change SIM: switch off phone, take out SIM carefully, keep old SIM safe, put new SIM, switch on. Break old SIM and new SIM not working means nothing works.

**New version example:** Built **`abc 1.1 war`**, need to redeploy. Steps sir listed:

1. **Stop Tomcat** — service always running, stop it first for deployment.
2. **Backup application logs.**
3. **Backup current build** — build already running.
4. **Copy new build** into `webapps` folder.
5. **Start Tomcat** services — Tomcat starts using new build.

![Deployment steps](jenkins-day1-deployment-steps.png)

> ⚠️ **Common mistake:** Deleting old build first, copying new build, new build not working — now no old build also, application not working at all.

📍 Recording 44:37 – 45:57, 52:20 – 53:26, 57:21 – 58:52

---

## 🟠 Topic 5 — Why backup logs and current build? 🗂️

**Application logs:**

- When application running, **logs collected**: button clicked, login time, user actions recorded. Separate log per user, sir mentioned.
- ATM example: insert card, enter PIN, ATM switched off, amount debited but cash not got. Bank checks logs to see what happened.
- Logs kept **few days / few months**, banking project **six months or one year** depending on project, then deleted. Ten years back incident, bank will not support.
- Redeploy new version may **overwrite log files**, so backup current logs first. Users may come back after few days, logs needed to check.

**Current build backup:**

- Car battery example: old battery not great but starts car. New battery exciting features. Stop car, keep old battery safe, put new battery. New not working → replace with old, at least move.
- Same build: new build fail → put back **current build backup**.

> 💡 **Remember:** Logs backup = proof of past. Current build backup = safety to go back.

📍 Recording 45:57 – 52:20, 54:16 – 55:10

---

## 🟣 Topic 6 — Handover, binaries not in Git, assignment 🎒

**Handover to testing:**

- After deployment, DevOps does not just give build. **Hand over environment** to testing team.
- Testing team starts **using application** — using product is testing — checks, tests, gives feedback to developers.
- Same deployment steps when deploying to any server, testing or production, sir mentioned. **Environments** sir said he will explain later.

**Binaries never in Git:**

- Never store **binaries in GitHub or Git**: `abc.exe`, `.o` files human beings cannot understand.
- Store only human-understandable files: **`.c` files, shell scripts**.
- Builds stored in **separate repository / separate tool** for builds only. Sir did not name that tool in this recording.

**Other project types:**

- Deployment procedure mainly for **Java**. C/C++ directly install on server.
- Sir mentioned `.NET` deployment rare, **Python bit different**, **database deployment different** — will see one by one later.

**Assignment sir gave:**

1. Download **Java project with `pom.xml`** (Google / GitHub), create separate GitHub repository, add Java code there.
2. Go to place where `pom.xml` present, run Maven command sir mentioned — war file may generate. Sir mentioned `mvn clean deploy` / `install` words; exact goal wording was not fully clear in recording.
3. **Install Tomcat** on one server, check port — sir said **80 or 8080**, check your server.
4. Copy war file to **`webapps`** folder, access **server IP colon port** in browser. Sir gave `calendar.war` type example.
5. Put downloaded **source code in GitHub** also.
6. Sir said do today, very important; rest explained tomorrow. Jenkins / CI-CD next after Git, sir mentioned only.

> ✅ **Result:** Practice build + deploy hands-on before next class.

📍 Recording 53:26 – 66:42
