# 🎫 Jira and Environments Day 2 — Detailed Notes 🌈

Topic: Jira / Environments / Deployment approval · Day 2
Source: Recording 6 class recording only, first part. Examples are as sir showed in class. Opening pull/compile recap, redeployment steps recap already in Recording 5 part B, autoscaling mention for later, AWS credentials sharing wait and Kannada recap are not included. CI/CD and Jenkins part of same recording is Recording 6 part B.

**🌟 Today in one line:** Every bug and every request goes through a Jira ticket, and build moves QA → UAT → production only with the right approval.

- 🔵 **Blue topics** = environments and where build goes
- 🟢 **Green topics** = Jira ticket, bug vs request, ticket states
- 🟠 **Orange topics** = priority, track, proof, not-a-bug case
- 🟣 **Purple topics** = UAT, production, manager and CAB approval, hotfix

Read one topic at a time. Picture is inside the topic, only where it helps.
Your short Learning / practice points stay separate — your ✓ Learnt / Practised marks will not be erased.

---

## 🔵 Topic 1 — Three environments: QA, UAT, production 🌍

**🏠 Real life first:** Food is tasted in kitchen, then served to family to taste, then only sold in hotel to customers. Same build, three places.

**💻 Technical meaning:**

- From GitHub account we pull source code, compile it, generate binary — **`abc.war`** or **`abc.exe`** if C project.
- Normally **three environments**: **QA**, **UAT**, **production**. Binary is deployed to these environments in order.
- **QA** means quality, also called **SIT — system integration testing**.
- Once binary generated, deploy to **QA environment** and **hand over environment to testing team**.
- QA can have **one server or multiple servers**. Sir example: **10 servers** in QA, deploy to **one server** and hand over that to testing team. Depending on request, maybe deploy to all servers.

> 💡 **Remember:** QA first, UAT next, production last. Never production first.

📍 Recording 00:11 – 02:10

---

## 🟢 Topic 2 — Bug, ticket and Jira tool 🎫

**🏠 Real life first:** In a big office you do not shout across floors. You fill a form, it reaches the right person, and record stays.

**Bug:**

- Testing team tests application. **Bug means error / defect in the product.**
- If they identify bug, they inform developers by **raising a ticket**. Not email, not going to developer desk.
- There should be a **track**: these many bugs I have raised.
- Developer fixes error, changes source code, **pushes to GitHub**. DevOps again pulls, compiles, generates binary, deploys to test environment. Testing tests again.

**Jira:**

- **Jira is a bug tracking tool and also a ticketing tool.**
- Hundreds of people work in a project; informing other teams is done through Jira ticket.
- Normally we use Jira only, sir said. It depends on project, not only DevOps; most companies use Jira, so sir showed Jira. If you know one tool, other tools are similar and easy.

**Ticket is not always bug:**

- **Ticketing means just informing.** Developer pushed code, DevOps need to start build — just a ticket, not bug.
- Development team needs one server, create **EC2 instance** and give it — just a ticket.
- **Build broken is a bug:** compiling, compilation not done due to error in code — inform development team.

> ⚠️ **Common mistake:** Thinking every ticket is a bug. Request ticket and bug ticket both come in Jira; read ticket to know which one it is.

📍 Recording 02:10 – 11:10, 25:27 – 26:00

---

## 🟢 Topic 3 — Ticket states: open to close 🔄

**👣 Steps as sir showed:**

1. **Open state** — create new ticket, fill details like application form. Subject, message, screenshots can be added.
2. **Assigned state** — assign directly to a person. If owner not known, keep **open** and mention team, like development team; concerned person assigns to himself.
3. **In progress** — assignee started work, not completed.
4. **Fixed / resolved** — developer fixed it and says resolved.
5. **Owner tests** — person who raised ticket tests it. Developer saying fixed is not enough.
6. **Close or reassign** — testing passed, **close** ticket. Testing failed, **reassign**, same process repeats.

**Class examples:**

- **ABC** is owner, raised ticket, assigned to **XYZ**. XYZ started, in progress, said resolved. ABC has to test.
- **Airtel customer care:** they say resolved in 48 hours, call back and ask whether issue resolved; you say okay, then close.
- **Vehicle service centre:** they say fixed, you test whether really fixed, then accept.

![Jira ticket flow](jenkins-day2-jira-ticket-flow.png)

> ✅ **Result:** Resolved is developer word. Closed is owner word, after testing.

📍 Recording 12:05 – 16:55

---

## 🟠 Topic 4 — Priority, track and proof 🔥

**Priority while creating ticket:**

- Mention **priority**: **critical, high, medium, low**.
- **Critical** means emergency, fixed within few hours, depending on project and company.
- Sir gave **one project example**: critical **10 hours**, high **48 hours / 2 days**, medium **one week**, low **two weeks** or so. These times are not fixed for every company.
- Everyone will try to make critical only. Discuss with them, change to high, medium or low based on how critical it is for project.

**Every work needs ticket:**

- Whatever work you do should have a **track**. Automation work also: raise ticket, assign yourself.
- Performance check: how many tickets solved in **last 6 months / 1 year** — they check during appraisal / hike time, sir said.
- Somebody comes to your desk, asks to do work, later says "I did not ask that". They will ask: **do you have email or Jira ticket?** Without ticket, proof is not there.
- Morning in office sir checks two things: **email** and **tickets for me**. List my tickets, pending tickets, even low priority pending from this week.

**Not a bug case:**

- Tester raised ticket, developer verifies and finds **not a bug**, testing mistake. Developer **updates ticket comment**: this is not bug, test in this way.
- Student asked ServiceNow **service request** option. Sir said in Jira, I think we have, need to check; **we will open Jira and show options**. So that option is not confirmed in this recording.
- Sir said: define in ticket what it is, bug or something else; read ticket first to understand.

> 💡 **Remember:** No ticket, no track. No track, no proof.

📍 Recording 16:55 – 25:55

---

## 🟣 Topic 5 — UAT and production environments 🚀

**UAT:**

- QA clear, working fine, then move to **UAT — user acceptance testing**.
- UAT is also called **pre-prod**.
- Here also they test functionality, and other things also: **performance testing** sir named.

**Production:**

- **Production is live.** Customers start using application.
- We do not deploy every build to production. Tested in **lower environment**, working fine, then only deploy to production.
- Production deployment is planned: **once in a week or twice in a week** sir said. Critical case is separate.
- All production servers should have **Tomcat running**, otherwise deploy / build will not work. Sir SIM and phone example: many SIMs to test in parallel need many phones.

> ⚠️ **Common mistake:** Thinking UAT and QA are same. QA is testing team checking; UAT is user acceptance, pre-prod, with performance testing also.

📍 Recording 28:57 – 35:10

---

## 🟣 Topic 6 — Manager approval, CAB approval and hotfix ✅

**QA / UAT approval:**

- Deploying while somebody is testing will affect testing; they cannot access application.
- Take **manager approval**, fix deployment time — sir example **4pm every day**, send email, testing team plans testing accordingly.
- **QA and UAT: manager approval.**

**Production CAB approval:**

- **CAB — change advisory board.** Production deployment needs **CAB approval**.
- Before deployment, attend **CAB meeting**: **developers, testers and DevOps engineers** attend, because DevOps deploys to production.
- Explain: issue, bug fixed, tested in lower environment, confirmation from development and testing teams. They discuss **each change** and tell which change should go to production.
- Sir example: **Saturday** production deployment, CAB meeting on **Wednesday**, one or two days before.
- Why Saturday morning India: most projects are US projects; Saturday morning here is **night in US**, very less load. Deploy then, customers start using after that.

**Hotfix:**

- **Hotfix** means critical bug needing delivery to customer **within few hours**.
- Hotfix **directly goes to production**, testing later, because it is **pre-approved**.

![QA UAT production and CAB](jenkins-day2-environments-cab.png)

> ✅ **Result:** QA/UAT = manager approval. Production = CAB approval. Hotfix = direct production.

📍 Recording 32:46 – 39:43
