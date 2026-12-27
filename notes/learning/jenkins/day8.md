# Jenkins Security and Matrix-Based Security Day 8 — Learning List

Topic: Jenkins security · Day 8
Source: Recording 10 class recording only, second part (secure Jenkins, matrix-based security, LDAP mention, read-only developer example). Production scaling/deployment part is in rec10a; closing complete CI/CD recap and fork/PR doubt at end are not included as new points. Example user names are as sir used; no password, token, key, email or credential value is written here — only placeholders like <email> and <password>.

## 1. Secure Jenkins — give access only as needed
- One-line: When developers/testing team join project, give Jenkins access, but only required access.
- Interview Q: How do you secure Jenkins / give access to users?
- Speak answer: I want to secure Jenkins, give access to users. If somebody joins project, development team or testing team, we need to give access. But we should not give access to create Jenkins job to development or testing team.
- Used for: Protecting Jenkins from unwanted changes.
- Example (class): Sir showed existing user and said new team members need access.
- Follow-up: What access they need? Login and check logs only.
- Must know: Yes · Asked: 0 · 📍 Recording 51:52

## 2. Developer/testing access — login and check logs only
- One-line: Developer/testing should log into Jenkins and check logs/error, no other access.
- Interview Q: What access should developer have in Jenkins?
- Speak answer: They need to log into Jenkins and they should be able to check the logs, see the error if job failed. They should not have any other access.
- Used for: Least access for non-DevOps users.
- Example (class): Sir said tell them this is error, they check logs.
- Follow-up: Who has full access? DevOps engineers.
- Must know: Yes · Asked: 0 · 📍 Recording 52:20

## 3. Matrix-based security in Jenkins
- One-line: Matrix-based security is method sir used to add users and tick permission boxes for each user.
- Interview Q: What is matrix-based security?
- Speak answer: We use something called matrix-based security. In Jenkins matrix-based security you can add users and give permission by checking boxes for that user.
- Used for: Per-user permission control in Jenkins.
- Example (class): Sir added example users and ticked boxes.
- Follow-up: Other method? LDAP, next point.
- Must know: Yes · Asked: 0 · 📍 Recording 52:57

## 4. LDAP — another Jenkins security method
- One-line: Jenkins can be secured using matrix-based security or LDAP, sir said any method can be used.
- Interview Q: What methods can secure Jenkins?
- Speak answer: You need to secure Jenkins using multiple methods, whether matrix-based security or LDAP, you can use it. It depends which authentication method you use.
- Used for: Choosing authentication method for Jenkins.
- Example (class): Sir named matrix and LDAP together.
- Follow-up: LDAP details? Later point.
- Must know: Yes · Asked: 0 · 📍 Recording 52:57

## 5. Manage Jenkins — Security page
- One-line: Go to Manage Jenkins, then Security, to configure LDAP/matrix security and give access.
- Interview Q: Where do you configure Jenkins security?
- Speak answer: Go to Manage Jenkins. In Manage Jenkins you can configure anything, LDAP or matrix-based security. You can see Security here, click on Security.
- Used for: Finding security settings in Jenkins.
- Example (class): Sir clicked Manage Jenkins then Security live.
- Follow-up: Who can see Manage Jenkins? Only full-permission user.
- Must know: Yes · Asked: 0 · 📍 Recording 53:15

## 6. Jenkins own user database — allow users to sign up
- One-line: Sir selected Jenkins own user database, allow users to sign up, and matrix-based security.
- Interview Q: What security options did sir select?
- Speak answer: Here Jenkins own user database, allow users to sign up, I'll click on, and I'll use matrix-based security.
- Used for: Users register inside Jenkins itself.
- Example (class): Sir selected these options on Security page.
- Follow-up: Register example later with placeholder credentials.
- Must know: Yes · Asked: 0 · 📍 Recording 54:02

## 7. Add user in matrix — tick boxes to give permission
- One-line: Add username in matrix, user appears, tick/check boxes to give that user permissions.
- Interview Q: How do you give permission to a user in matrix security?
- Speak answer: Add user, for example username XYZ. XYZ will come here. You can give permission to XYZ user by checking these boxes. By checking boxes you can give permission to them.
- Used for: Granting selected permissions per user.
- Example (class): Sir added XYZ example user; ABC and Ajay examples also used.
- Follow-up: Example names only; no credential values written here.
- Must know: Yes · Asked: 0 · 📍 Recording 54:21

## 8. Authenticated users full permission — applies to all logged-in users
- One-line: Authenticated users means all users who log in; giving them full permission gives every logged-in user full access.
- Interview Q: Who are authenticated users in matrix security?
- Speak answer: Authenticated users permission is applicable for all authenticated users. All users you add, if they log in, whatever permission you define for authenticated users is applicable for all of them.
- Used for: Group permission for all logged-in users.
- Example (class): Sir first gave authenticated full, then removed it because Ajay also got full.
- Follow-up: Anonymous user? Do not give full, next point.
- Must know: Yes · Asked: 0 · 📍 Recording 54:57

## 9. Do not give full permission to anonymous user
- One-line: Give full to authenticated/specific users, not anonymous; otherwise anybody/everyone will have full access.
- Interview Q: Why not give full permission to anonymous?
- Speak answer: Not to anonymous user. If you give it, anybody, everyone will have full access. Give full permission only to users who should have it.
- Used for: Preventing open Jenkins access.
- Example (class): Sir warned while saving matrix settings.
- Follow-up: Specific full users in class? ABC/XYZ examples.
- Must know: Yes · Asked: 0 · 📍 Recording 55:51

## 10. Ajay example — only read permission overall, job and view
- One-line: Sir gave Ajay only restricted read permissions: overall read, job read, view read.
- Interview Q: What restricted permission did sir give Ajay?
- Speak answer: I'll give only restricted permission to Ajay: only read permission overall, in job read permission, in view read. Only these permissions I have given for Ajay.
- Used for: Read-only Jenkins access example.
- Example (class): Ajay is class example developer user.
- Follow-up: Can Ajay create job? No.
- Must know: Yes · Asked: 0 · 📍 Recording 55:30

## 11. Register user in Jenkins — name, email and password placeholders
- One-line: After adding user in matrix, register that user with full name, email ID and password; values are placeholders here.
- Interview Q: How does added user log in first time?
- Speak answer: You can see Register here. Register the user already added in matrix: give credentials, full name, email ID <email> and password <password>, create it. Then user can log in.
- Used for: Creating Jenkins login for added user.
- Example (class): Sir registered Ajay example; no email/password value written here.
- Follow-up: Matrix add alone enough? Register also shown.
- Must know: Yes · Asked: 0 · 📍 Recording 56:30

## 12. Remove authenticated full — otherwise restricted user also gets full
- One-line: Ajay also is authenticated user, so authenticated full permission made him get more access; sir removed it.
- Interview Q: Why did Ajay get Manage Jenkins permission first?
- Speak answer: Authenticated users also I have given full permission, Ajay also authenticated user. I'll remove full permission for authenticated user, add ABC and give him full. ABC/XYZ full permission, Ajay only read/view permissions.
- Used for: Correcting group permission overriding restriction.
- Example (class): Sir unchecked authenticated full and saved again.
- Follow-up: Lesson: check group permission effect.
- Must know: Yes · Asked: 0 · 📍 Recording 58:22

## 13. Missing overall read — access denied, dashboard not visible
- One-line: If overall permission missing, user gets access denied and cannot see dashboard properly.
- Interview Q: Why Ajay got access denied?
- Speak answer: Access denied, dashboard also doesn't have permission. Overall permission is missing for Ajay, I should have given overall permission. I missed overall permission so he can't see anything.
- Used for: Overall read needed to enter Jenkins.
- Example (class): Sir realised missing overall permission live.
- Follow-up: Which read permissions needed? Overall, job, view.
- Must know: Yes · Asked: 0 · 📍 Recording 59:57

## 14. Read-only user — no Manage Jenkins, no New Item
- One-line: Ajay cannot see Manage Jenkins, cannot create job (no New Item), cannot install plugin or add slave.
- Interview Q: What can read-only Ajay not do?
- Speak answer: Can Ajay install plugin or add slave machine? No. Can you see Manage Jenkins in his dashboard? He can't see because not given permission. Can he create Jenkins job? No, New Item button is not for him.
- Used for: Restricting admin and job creation.
- Example (class): Sir logged in as Ajay and showed dashboard.
- Follow-up: Full user sees? Manage Jenkins and New Item.
- Must know: Yes · Asked: 0 · 📍 Recording 60:25

## 15. Read-only user — can check job log, cannot trigger/configure/delete
- One-line: Ajay can go inside Jenkins job and check log; Build Now, configure, delete options are not given to him.
- Interview Q: What can Ajay do inside Jenkins job?
- Speak answer: He can go to Jenkins job, check the log, do only these things. Can he trigger job? No. Configure anything? No. Configure, Build Now, delete job were there for full user, we have not given all this permission to him. He has only read permission.
- Used for: Developer checking failure without changing job.
- Example (class): Sir compared full-user job page vs Ajay job page.
- Follow-up: Why restrict? Developer only needs log.
- Must know: Yes · Asked: 0 · 📍 Recording 61:15

## 16. DevOps full permission, developer restricted permission
- One-line: DevOps engineers have full permission; developer like Ajay has only restricted read permissions.
- Interview Q: Who has full permission in Jenkins?
- Speak answer: We DevOps engineers have full permission. Developer Ajay doesn't have permission to manage; he can log in, see, check Jenkins job log. If ABC/XYZ log in, they see everything, Manage Jenkins, New Item.
- Used for: Role-based Jenkins access in project.
- Example (class): Sir logged in as ABC to show full dashboard.
- Follow-up: Interview answer: matrix security with roles.
- Must know: Yes · Asked: 0 · 📍 Recording 61:49

## 17. LDAP server — company usernames defined there
- One-line: In LDAP, usernames are defined in company LDAP server; configure LDAP in Jenkins, some companies use LDAP only.
- Interview Q: What is LDAP in Jenkins security as sir explained?
- Speak answer: We will configure LDAP. LDAP server will be there, usernames are all defined in the company. Someone will use LDAP only, it depends which authentication method you use, maybe LDAP.
- Used for: Company login system for Jenkins users.
- Example (class): Sir mentioned LDAP at end; full LDAP configuration not shown.
- Follow-up: Matrix vs LDAP? Matrix tick boxes in Jenkins; LDAP company server.
- Must know: Yes · Asked: 0 · 📍 Recording 65:30

## 18. How do you secure Jenkins — interview answer
- One-line: Secure Jenkins using matrix-based security or LDAP; give full to DevOps, read-only to developer/testing.
- Interview Q: How do you secure Jenkins?
- Speak answer: We secure Jenkins using matrix-based security or LDAP. In matrix, add users and tick permission boxes. DevOps gets full permission, developer/testing gets only read permission to login and check logs, no Manage Jenkins, no job creation.
- Used for: Speakable final answer for interview.
- Example (class): Sir asked this question directly in class.
- Follow-up: Anonymous full? Never.
- Must know: Yes · Asked: 0 · 📍 Recording 62:44
