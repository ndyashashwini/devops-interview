# GitHub Fork, Pull Request and Complete CI/CD Day 5 — Learning List

Topic: GitHub and Jenkins CI/CD · Day 5
Source: Recording 9 class recording only (developers fork central repository and raise PR, JFrog Artifactory for binaries, SonarQube quality gate, complete CI/CD flow). Examples below are as sir showed in class. Opening pre-class doubts, Jenkins-plugin part (separate rec9a set), recap, break time and closing Java-build doubt are not included here. No password, token, key, email, IP, repository URL or credential value is written here — only placeholders.

## 1. Developers do not push directly to central repository
- One-line: In company, developers will not push code directly to the GitHub central repository.
- Interview Q: Do developers push code directly to the central repository?
- Speak answer: Developers will not push the code directly to the GitHub repository. Whatever we create in the GitHub account, that is a central repository. No developers are allowed to commit or push the code directly on this one.
- Used for: Protecting company central code.
- Example (class): Sir corrected the earlier simple flow: push directly to GitHub is not how it works in company.
- Follow-up: Then how do developers give code? Fork and raise PR, next points.
- Must know: Yes · Asked: 0 · 📍 Recording 33:57

## 2. Central repository — only admin can modify
- One-line: Central repository is company/project account repository; developers have no admin access and cannot modify its code directly.
- Interview Q: Why can't developers modify the central repository?
- Speak answer: This is a company's account, our project account. We create one repository there. Developers can't directly modify or push the code. Only admin can do it; they don't have admin access. They have their own account, and from their account they cannot edit code in my account.
- Used for: Access control on central code.
- Example (class): Sir showed his repository and said developers cannot log in and modify it.
- Follow-up: Who is admin for repository and Jenkins? DevOps team, sir said earlier.
- Must know: Yes · Asked: 0 · 📍 Recording 34:57

## 3. Fork repository — exact replica of central repository
- One-line: Fork means exact replica/copy of the central repository in the developer's own GitHub account.
- Interview Q: What is a fork repository?
- Speak answer: They need to create something called fork repository. They need to fork the repository. Fork means exact replica of the central repository. If there are 100 developers, 100 developers will create a fork repository in their own account.
- Used for: Giving each developer his own copy to work on.
- Example (class): Sir drew central repository and developer fork as exact replica.
- Follow-up: Fork is for one developer or whole team? Whole repository copy is for single developer, sir clarified after break.
- Must know: Yes · Asked: 0 · 📍 Recording 35:26

## 4. Push and pull only to fork, not to central
- One-line: Developer modifies code and can push/pull only to his fork repository; he cannot push to central repository.
- Interview Q: Where does a developer push his changes?
- Speak answer: Whatever they need to modify, they modify the code in the fork. They can push the code, they can pull the code, only to the fork repository. They can't push the code to the central repository.
- Used for: Safe development without touching central code.
- Example (class): Sir said all changes stay in fork repository first.
- Follow-up: How do changes reach central then? Raise PR, next point.
- Must know: Yes · Asked: 0 · 📍 Recording 36:27

## 5. Raise PR — request to merge fork changes to central
- One-line: To merge changes from fork to central, developer must raise PR (pull request).
- Interview Q: How do fork changes get merged to central repository?
- Speak answer: If they want the changes to be merged, they need to raise PR. PR means pull request. Everyone has to raise the PR to merge their changes from fork repository to central repository. Direct merge is not allowed.
- Used for: Requesting merge with review.
- Example (class): Sir said "raise PR" again and again for every developer.
- Follow-up: PR full form? Pull request.
- Must know: Yes · Asked: 0 · 📍 Recording 37:58

## 6. Approvers and reviewers approve before merge
- One-line: PR has to be approved by approvers/reviewers, like team lead or manager, only then it gets merged.
- Interview Q: Who merges a pull request?
- Speak answer: It has to be approved by approvers or reviewers. Developers have seniors, team lead, approvers, managers. Only after approval it will get merged. Team lead merges because they know the code.
- Used for: Code review before central code changes.
- Example (class): Sir named team leader, approvers and managers as merge approvers.
- Follow-up: Can developer merge his own PR to central? No, approver merges.
- Must know: Yes · Asked: 0 · 📍 Recording 38:28

## 7. Forked-from shown — fork change not reflected in central
- One-line: Fork clearly shows forked from which repository; file added in fork is not seen in central repository.
- Interview Q: If I change code in fork, will central repository change?
- Speak answer: It clearly says it is forked from this repository. If I make changes here in fork, it will not get reflected in the central one. Sir added a test file in fork and asked: can you see that file in your repository? Answer was no.
- Used for: Proving fork and central are separate copies.
- Example (class): Sir forked student's repository, added a test file in fork; student could not see it in his repository.
- Follow-up: When will central see it? Only after PR is raised and merged. Cannot fork your own repository — sir took a student's repository for demo (Recording 39:29).
- Must know: Yes · Asked: 0 · 📍 Recording 41:57

## 8. New pull request — changed files and reason
- One-line: Click Pull requests, New pull request; it shows changed files with additions/deletions, create PR with reason for change.
- Interview Q: How do you raise a pull request in GitHub?
- Speak answer: Click on Pull request, click New pull request. You can see what changes: one changed file with addition, zero deletion. Create the pull request and give the reason, whatever issue it is, why you are pushing these changes.
- Used for: Sending fork changes for review.
- Example (class): Sir raised PR for the test file added in fork, with testing-fork reason.
- Follow-up: Who sees the PR? Central repository owner/approver sees it in Pull requests.
- Must know: Yes · Asked: 0 · 📍 Recording 44:25

## 9. Reviewer can merge, comment or close the PR
- One-line: Reviewer checks changes, can merge PR, or reject by closing it with a comment.
- Interview Q: What can a reviewer do with a pull request?
- Speak answer: Reviewer will check what changes are there, review it, and then merge it. If he rejects, he will put a comment and close the pull request. Close pull request option is there. I can reject also by giving a comment, or I can merge it, confirm the merge.
- Used for: Accepting good changes, rejecting unwanted changes.
- Example (class): Student merged sir's PR; later sir merged one student PR and closed another.
- Follow-up: After merge, file visible in central? Yes, sir showed merged test file in code and its history. Open PR = no action yet, closed = rejected, merged = accepted, closed can be reopened (Recording 54:02).
- Must know: Yes · Asked: 0 · 📍 Recording 45:59

## 10. Merge options in PR — squash, rebase and merge, merge
- One-line: While merging PR, options are squash (club multiple commits into one), rebase and merge (history retained), or normal merge.
- Interview Q: What merge options are there in a pull request?
- Speak answer: If you drop down merge option, you can squash it. Squash means club multiple commits as single commit and merge. Rebase and merge retains history. Merge means normal merge.
- Used for: Choosing how commit history should look in central repository.
- Example (class): Sir showed merge dropdown options on a student PR. Exact option labels were spoken in mixed language; names above are as sir named them.
- Follow-up: Squash result? Many commits become one commit in central.
- Must know: Yes · Asked: 0 · 📍 Recording 50:46

## 11. Merge to central triggers Jenkins pipeline
- One-line: Moment PR is merged to central repository, Jenkins pipeline job gets triggered with build, deploy and test stages.
- Interview Q: When does Jenkins job get triggered in company flow?
- Speak answer: All developers raise PR. The moment we merge the pull request to central repository, Jenkins pipeline job will get triggered. It has three stages: build, deploy and test.
- Used for: Starting CI/CD automatically after approved merge.
- Example (class): Sir repeated this flow after PR demo and again in complete CI/CD summary.
- Follow-up: Trigger options sir mentioned at end? Based on commit, push, merge, pull request options are available to configure in GitHub webhook.
- Must know: Yes · Asked: 0 · 📍 Recording 55:27

## 12. Clone fork to Linux, push back to fork, then PR
- One-line: Developer can clone his fork to Linux server, work, push back to fork, then raise PR — only then work is considered done.
- Interview Q: How does a developer work on fork repository day to day?
- Speak answer: This is the fork repository. I can clone it to Linux server, make changes, push it back to the clone's fork repository. It is still local/fork only. From fork repository, raise pull request — then they consider work is done.
- Used for: Connecting local Git work with GitHub fork flow.
- Example (class): Sir explained clone fork, push to fork, raise PR as actual company way.
- Follow-up: Other team merged to central? Update existing fork, do not fork again; exact update clicks were not clearly shown (Recording 62:46). Assignment sir gave? Fork his test repository, add actual C or Java source code, raise PR; he will review and merge if required.
- Must know: Yes · Asked: 0 · 📍 Recording 56:39

## 13. JFrog Artifactory — store binaries only
- One-line: Artifactory tool, famous one JFrog Artifactory, is used to store only binaries; GitHub stores source code and scripts.
- Interview Q: Where do we store binaries? Why not GitHub?
- Speak answer: Binary we generated, we do not directly deploy it. There is a tool called Artifactory. Artifact means binary only. Famous one is JFrog Artifactory. We store executable/binary there. GitHub is used to store source code, scripts, human-understandable things. Here only binary.
- Used for: Storing builds separately from source code.
- Example (class): Sir said build stage generates binary, then store it in Artifactory tool.
- Follow-up: Artifact means? Binary/build file, like war file sir named. Many builds stored; testing team says which build is good, bad build does not go to next environment (Recording 67:27; exact build naming unclear).
- Must know: Yes · Asked: 0 · 📍 Recording 65:56

## 14. SonarQube — check quality of source code, not build
- One-line: SonarQube checks quality of source code in GitHub repository, not quality of the build/binary.
- Interview Q: What is SonarQube used for?
- Speak answer: We run SonarQube to check the quality of the source code. Before we deploy, we do this. I am not talking about quality of the build; I am telling quality of the source code. If raw material is good, product will be good.
- Used for: Code quality check before deployment.
- Example (class): Sir gave cooking example: vegetables and ingredients good, taste can be expected good. Also slow application example for poor quality.
- Follow-up: When is it run? Once binary is generated and build is success, next points.
- Must know: Yes · Asked: 0 · 📍 Recording 66:43

## 15. Quality gate — set of rules for source code
- One-line: In SonarQube we create quality gate with a set of rules, like comment lines and duplicate/repetitive lines limits.
- Interview Q: What is a quality gate in SonarQube?
- Speak answer: Here we create something called quality gate. You can give any name, for example quality gate 1. In quality gate we define set of rules: number of comment lines should be less than the limit, number of repetitive or duplicate lines should be less than the limit, depending on project quality.
- Used for: Validating each file against defined rules.
- Example (class): Sir took comment-lines and duplicate-lines rules with small limits as examples; exact limits change per project/company.
- Follow-up: Who defines rules? Development team defines rules; DevOps integrates it with Jenkins.
- Must know: Yes · Asked: 0 · 📍 Recording 72:57

## 16. Quality percentage — 65 to 70 percent is good
- One-line: Normally 100% quality does not come; 65–70% quality means product/build quality is good, below 70% tell developer.
- Interview Q: What quality percentage is acceptable in SonarQube?
- Speak answer: If all files validate, quality is 100%, but normally we don't get 100% quality. If I get 65 to 70% quality, quality of the product is good. If quality of source code is less than 70 percent, we tell the developer quality is less.
- Used for: Deciding whether code quality is acceptable.
- Example (class): Sir explained rule-fail percentage dropping, like one rule fail, quality percentage reduces.
- Follow-up: 80–90% possible? Yes, but developers have to work a lot and modify code a lot, sir said.
- Must know: Yes · Asked: 0 · 📍 Recording 74:53

## 17. Check quality only if build is success
- One-line: If build is broken/failed, do not run SonarQube quality check; check quality only when build is success.
- Interview Q: When do you run SonarQube in pipeline?
- Speak answer: When do we check quality? If build is success only we check quality. If build is broken, we don't run quality of source code. If product itself is not working, what is the point of checking its quality?
- Used for: Correct order in build stage.
- Example (class): Sir gave washing machine example: shop says it is not working, you don't check material quality then.
- Follow-up: Build success, quality less? Tell developer, as previous point.
- Must know: Yes · Asked: 0 · 📍 Recording 76:20

## 18. Multiple quality gates — different rules per repository
- One-line: Create multiple quality gates with different rules and give each repository URL to its quality gate for checking.
- Interview Q: Can we have multiple quality gates?
- Speak answer: You can create multiple quality gates. Quality gate 1 with its rules for one repository, quality gate 2 with different rules for another repository. Give the Git repository URL there, rules will be checked against that repository.
- Used for: Different projects need different quality rules.
- Example (class): Sir took quality gate 1 and quality gate 2 for different repositories.
- Follow-up: All companies use quality gate? Depends on company; some don't check quality at all, sir said.
- Must know: Yes · Asked: 0 · 📍 Recording 78:27

## 19. Quality gate plugin in Jenkins — name and Sonar credentials
- One-line: Install quality gate plugin in Jenkins; in job configure give quality gate name and SonarQube credentials (placeholder), save — Jenkins triggers quality gate.
- Interview Q: How do you integrate SonarQube quality gate with Jenkins?
- Speak answer: Install quality gate plugin in Jenkins. In job configure page you can see quality gate option. Mention quality gate name and give credentials to log into SonarQube — username and password placeholders only. Save it. When you run Jenkins job, it will run this quality gate.
- Used for: Running Sonar check automatically from Jenkins job.
- Example (class): Sir repeated: quality gate name plus SonarQube credentials in plugin option. Artifactory plugin similarly needs its project URL to store binaries, sir mentioned.
- Follow-up: Not configured in Jenkins? Manually log in to SonarQube and click run quality gate. Result shows percentage in Sonar dashboard only; script needed to display in Jenkins (Recording 81:29).
- Must know: Yes · Asked: 0 · 📍 Recording 88:40

## 20. Complete CI/CD flow — fork, PR, merge, build, deploy, test
- One-line: Developers fork, raise PR, merge triggers Jenkins: build stores binary in Artifactory and runs SonarQube, deploy to QA with BVT, then testing stage.
- Interview Q: Explain complete CI/CD process in your project.
- Speak answer: All developers fork central repository, make changes, push to fork and raise PR. Moment it gets merged, Jenkins job gets triggered. It has three stages: build, deploy, test. In build stage it pulls source code, compiles, generates binary, stores binary in Artifactory and runs SonarQube to check source code quality. Next deploy build to QA environment and run BVT. Once success, testing stage runs test cases given by testing team. Test failures are taken care by testing team; build environment issues we DevOps engineers fix.
- Used for: Main CI/CD interview explanation from this class.
- Example (class): Sir wrote complete CI/CD from scratch and repeated it as final summary; BVT is build verification test, basic functionality check.
- Follow-up: Pipeline job creation shown? Not yet — sir said first finish Jenkins basics, then show pipeline job in next classes.
- Must know: Yes · Asked: 0 · 📍 Recording 86:09
