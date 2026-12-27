# Jira and Environments Day 2 — Learning List

Topic: Jira / Environments / Deployment approval · Day 2
Source: Recording 6 class recording only, first part (Jira, environments, CAB). Examples below are as sir showed in class. Opening GitHub pull/compile recap, redeployment steps recap already in Recording 5 part B, autoscaling mention for later, AWS credentials sharing wait and Kannada recap are not included as new points. CI/CD and Jenkins part of this same recording is in Recording 6 part B, separate file. No password, token, key, email or credential value is written here — only placeholders.

## 1. Three environments — QA, UAT and production
- One-line: Binary is deployed to QA, then UAT, then production environments.
- Interview Q: What environments do you support for deployment?
- Speak answer: Normally we have three environments: QA, UAT and production. Once the binary is generated, we deploy it to these environments in order.
- Used for: Knowing where a build goes after compilation.
- Example (class): Sir started from GitHub pull, compile, abc.war or abc.exe, then asked where we deploy.
- Follow-up: Is production first? No, QA and UAT come before production.
- Must know: Yes · Asked: 0 · 📍 Recording 00:49

## 2. QA environment — SIT, hand over to testing team
- One-line: QA is quality / SIT system integration testing; deploy there and hand over to testing team.
- Interview Q: What is QA environment?
- Speak answer: QA means quality, also called SIT, system integration testing. Once binary is generated we deploy to QA environment and hand over this environment to the testing team.
- Used for: First testing of the new build.
- Example (class): QA can have one or many servers; sir took 10 servers example, deploy to one server and hand over.
- Follow-up: Who tests in QA? Testing team.
- Must know: Yes · Asked: 0 · 📍 Recording 01:08

## 3. Deploy to one QA server, hand over that server
- One-line: QA may have many servers; deploy to one of them, or all depending on request, and hand over to testing.
- Interview Q: QA has 10 servers. Where do you deploy?
- Speak answer: In QA we can have one server or multiple servers. Normally take 10 servers in QA, we deploy to one of the servers and hand over that to testing team. Depending on request, maybe deploy to all servers.
- Used for: Giving testing team a ready environment.
- Example (class): Sir took 10 QA servers example at start and again later.
- Follow-up: Testing team feedback to whom? To developers, through ticket.
- Must know: Yes · Asked: 0 · 📍 Recording 01:38

## 4. Bug — error in product, tester raises ticket
- One-line: Bug means error or defect in product; testing team informs developers by raising a ticket, not by email or desk visit.
- Interview Q: How does testing team inform developers about a bug?
- Speak answer: If testing team identifies a bug, error in the product, they raise a ticket. They do not send email or go to developer desk. It is a process, there should be a track of how many bugs are raised.
- Used for: Tracking every defect properly.
- Example (class): Sir asked: will they send email or talk at desk? No, they create a ticket.
- Follow-up: After fix? Developer changes source, pushes to GitHub, DevOps pulls, compiles, deploys again, testing tests again.
- Must know: Yes · Asked: 0 · 📍 Recording 02:19

## 5. Jira — bug tracking tool and ticketing tool
- One-line: Jira is used both for bug tracking and for ticketing, informing other teams.
- Interview Q: Which tool do you use for bug tracking?
- Speak answer: We use Jira. It is a bug tracking tool and also a ticketing tool. Hundreds of people work in a project, so informing other teams is done through Jira ticket.
- Used for: Informing and tracking work between teams.
- Example (class): Sir said normally we use Jira only; other tools also work in similar way.
- Follow-up: Is Jira only for DevOps? No, it depends on project; most companies use Jira, so sir showed Jira.
- Must know: Yes · Asked: 0 · 📍 Recording 02:49

## 6. Ticket is not always a bug — just informing
- One-line: Ticketing means just informing somebody to do something; it need not be a bug.
- Interview Q: Is every ticket a bug?
- Speak answer: No. Developer pushed code to GitHub, I need to start build, pull code — this is just a ticket, not a bug. Development team needs one server, we create EC2 instance and give it — also just a ticket.
- Used for: Requesting work from another team.
- Example (class): Sir gave code-pushed build request and EC2 server request examples.
- Follow-up: Then what is bug ticket? Error in product found by testing.
- Must know: Yes · Asked: 0 · 📍 Recording 09:33

## 7. Build broken — compilation error is a bug
- One-line: If compilation fails due to error in code, build is broken and that is a bug to inform development team.
- Interview Q: Build is broken. Is it a bug?
- Speak answer: Yes. I am compiling, build is broken due to one of the files, compilation is not done due to some error in the code. That is a bug. We need to inform development team.
- Used for: Sending broken build back to developers.
- Example (class): Sir asked this directly and answered: build broken is a bug.
- Follow-up: Do we deploy broken build? No, inform developers first.
- Must know: Yes · Asked: 0 · 📍 Recording 10:29

## 8. Create Jira ticket — open state, fill details
- One-line: New ticket starts in open state; fill details like application, subject, message and screenshots.
- Interview Q: How do you create a Jira ticket?
- Speak answer: When you create a ticket, first it will be in open state. Like filling an application, you fill details of that issue. You can write subject, write message, upload screenshots.
- Used for: Starting tracked work with full details.
- Example (class): Sir compared ticket creation to filling an application form.
- Follow-up: What after open? Assign it, or keep open for the team.
- Must know: Yes · Asked: 0 · 📍 Recording 12:05

## 9. Assigned state — assign to person or keep open for team
- One-line: Ticket can be assigned directly to a person, or kept open mentioning the team if owner is not known.
- Interview Q: What is assigned state in Jira?
- Speak answer: When you assign the ticket, it will be in assigned state. Owner can assign to a particular person. If you do not know whom to assign, keep it open and mention development team; concerned person will assign to himself.
- Used for: Giving work to the right person or team.
- Example (class): Sir took ABC owner assigning ticket to XYZ person.
- Follow-up: Can whole team be assigned? Yes, assign to whole development team.
- Must know: Yes · Asked: 0 · 📍 Recording 12:28

## 10. In progress, then fixed or resolved
- One-line: Assignee starts work and changes status to in progress; after fixing, status becomes fixed or resolved.
- Interview Q: What are in progress and resolved states?
- Speak answer: Once assigned person starts work, he changes ticket status to in progress, meaning started but not completed. Once he fixes it, he changes to fixed or resolved state.
- Used for: Showing work started and work finished by developer.
- Example (class): XYZ started working, changed to in progress, then said resolved.
- Follow-up: Can we close directly after resolved? No, owner must test first.
- Must know: Yes · Asked: 0 · 📍 Recording 13:27

## 11. Owner tests and closes — pass close, fail reassign
- One-line: Ticket owner tests the fix; if okay close ticket, if testing fails reassign it.
- Interview Q: Who closes the ticket?
- Speak answer: Owner has to test it. Developer says fixed, we cannot accept directly. If owner testing is passed, close the ticket. If testing failed, reassign it and same process repeats.
- Used for: Confirming fix really works before closing.
- Example (class): Sir gave Airtel customer care and vehicle service centre examples: you test, then close.
- Follow-up: Who is owner? Person who raised the ticket, like ABC in sir example.
- Must know: Yes · Asked: 0 · 📍 Recording 14:59

## 12. Ticket priority — critical, high, medium, low
- One-line: While creating ticket, mention priority: critical, high, medium or low, with fix time depending on project.
- Interview Q: What priorities are there in Jira ticket?
- Speak answer: Priorities are critical, high, medium and low. Critical means emergency, should be fixed within few hours depending on project and company. Sir gave one project example: critical 10 hours, high 48 hours, medium one week, low two weeks or so.
- Used for: Fixing urgent work first.
- Example (class): Everyone will try to make critical only, sir said discuss and change to high, medium or low as per project need.
- Follow-up: Are those times fixed for all companies? No, project and company define the time.
- Must know: Yes · Asked: 0 · 📍 Recording 16:55

## 13. Every work needs a ticket — track and proof
- One-line: Whatever work you do should have a Jira ticket, for track, performance check and proof.
- Interview Q: Why should every work have a ticket?
- Speak answer: Every work you do should have a track. How many tickets you solved in last 6 months or 1 year, they will check for performance and appraisal. If somebody asks at your desk and later denies, they will ask: do you have email or Jira ticket? So raise ticket, assign yourself, then do work.
- Used for: Remembering work and proving who asked for it.
- Example (class): Sir gave close friend asking work at desk, later saying I did not ask that way.
- Follow-up: Automation work also? Yes, raise ticket and assign yourself.
- Must know: Yes · Asked: 0 · 📍 Recording 18:58

## 14. Not a bug — update ticket comment, define what it is
- One-line: If developer finds it is not a bug, update ticket comment and define what the ticket is; sir said he will show Jira options later.
- Interview Q: Tester raised ticket, developer says it is not a bug. What happens?
- Speak answer: They can update the ticket comment: this is not the bug, test in this way. There is no separate option sir confirmed; you need to define in ticket whether it is bug or something else. Sir said we will open Jira and show options.
- Used for: Correcting wrong bug report without losing track.
- Example (class): Student asked about ServiceNow service request option; sir said in Jira I think we have, need to check and show.
- Follow-up: Can developer close it? Sir said if it is okay, they can close, after updating.
- Must know: Yes · Asked: 0 · 📍 Recording 21:30

## 15. Check my tickets every morning — pending work
- One-line: In office morning, check email and Jira tickets assigned to me, including pending low priority tickets.
- Interview Q: How do you start your day with Jira?
- Speak answer: When I go to office in morning, I check two things: email, and is there any ticket for me? I list all tickets for me, read and understand whether it is bug or simple request, and check pending tickets from this week.
- Used for: Not missing assigned and pending work.
- Example (class): Sir said low priority pending tickets also need to be solved.
- Follow-up: Can you know bug or request without reading? No, go through ticket first.
- Must know: Yes · Asked: 0 · 📍 Recording 23:40

## 16. UAT — user acceptance testing, pre-prod
- One-line: UAT is user acceptance testing, also called pre-prod; functionality and performance testing happen there.
- Interview Q: What is UAT environment?
- Speak answer: After QA is clear and working fine, build moves to UAT, user acceptance testing. UAT means pre-prod. Here also they test functionality, and other things like performance testing.
- Used for: Checking build like real users before production.
- Example (class): Sir said QA clear first, then deploy to UAT and test there.
- Follow-up: UAT before or after QA? After QA.
- Must know: Yes · Asked: 0 · 📍 Recording 28:57

## 17. Production — live, customers start using
- One-line: Production is live environment where customers use application; deploy only build tested in lower environments.
- Interview Q: What is production environment?
- Speak answer: Production is live. Customers will start using the application. We do not deploy every build to production. If it is tested in lower environment and working fine, then only we deploy to production.
- Used for: Releasing tested build to real customers.
- Example (class): Sir said production deployment is planned, once in a week or twice in a week, critical case separate.
- Follow-up: Tomcat needed on production servers also? Yes, all servers should have Tomcat running, otherwise build will not work.
- Must know: Yes · Asked: 0 · 📍 Recording 31:57

## 18. Manager approval for QA and UAT deployment
- One-line: To deploy to QA and UAT, manager approval is needed, and deployment time is informed so testing is not disturbed.
- Interview Q: What approval is needed for QA deployment?
- Speak answer: If I deploy while somebody is testing, testing will get affected. So we take manager approval, fix deployment time like 4pm every day example sir gave, send email, and testing team plans accordingly. For QA and UAT, manager approval.
- Used for: Avoiding disturbance to testing team.
- Example (class): Sir gave 4pm deployment email example.
- Follow-up: Production approval also manager only? No, production needs CAB approval.
- Must know: Yes · Asked: 0 · 📍 Recording 32:46

## 19. CAB approval — change advisory board for production
- One-line: Production deployment needs CAB, change advisory board, approval after discussion in CAB meeting.
- Interview Q: What is CAB approval?
- Speak answer: CAB means change advisory board. Before production deployment, we attend CAB meeting, developers, testers and DevOps engineers. We explain issue fixed, tested in lower environment, confirmation from both teams. They discuss each change and say which change should go to production.
- Used for: Deciding safely what goes live.
- Example (class): Sir example: Saturday deployment, CAB meeting on Wednesday, one or two days before. Saturday morning India is night in US, less load, so production planned then in many US projects.
- Follow-up: Who attends CAB? Developers, testers and DevOps engineers who deploy.
- Must know: Yes · Asked: 0 · 📍 Recording 33:29

## 20. Hotfix — critical bug directly to production
- One-line: Hotfix is critical bug needing delivery to customer within few hours; it goes directly to production, testing later, pre-approved.
- Interview Q: What is a hotfix?
- Speak answer: If it is a hotfix, it directly goes to production. Hotfix means critical bug which needs to be delivered to customer within few hours. Then they will test it later because it is pre-approved.
- Used for: Urgent customer fix without waiting for weekly plan.
- Example (class): Sir contrasted normal weekly production plan with hotfix direct production.
- Follow-up: Normal build also direct? No, normal needs CAB approval and lower environment testing.
- Must know: Yes · Asked: 0 · 📍 Recording 38:06
