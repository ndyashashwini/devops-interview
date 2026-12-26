# Git Branching Strategy Day 6 — Learning List

Topic: Git · Day 6
Source: Recording 15 class recording only (sir explains branching strategy: why branches, sprint duration, main/dev/release/maintenance branches, merging previous release fixes before next release, how to explain it in interview, bug-fix branch, fork alternative, and tagging releases). Examples below are as sir showed in class. Sir repeated the same branching-strategy explanation three times for practice; it is written once here, in taught order. No password, token, key, email or credential value is written here.

## 1. Branching strategy — branches for feature, major bug and release
- One-line: Branches are for parallel development, and also created for major bug fix and for release.
- Interview Q: Can you explain the branching strategy in your company?
- Speak answer: Branches are for parallel development. Two people or two teams can work on the same piece of code for developing different features. They take common code on both branches, add new feature, and later merge it. Branches can be created for multiple reasons — for major bug fix also we create branch, for release also we create branch.
- Used for: Managing source code when many features and releases are going together.
- Example (class): Sir said, "This is how we explain in the company" when they ask to explain branching strategy.
- Follow-up: In sir's organisation, branches are created majorly for releases.
- Must know: Yes · Asked: 0 · 📍 Recording 00:07

## 2. Sprint duration — how frequently we release
- One-line: Sprint duration means how frequently we give release to client or customer.
- Interview Q: What is your sprint duration?
- Speak answer: Sprint duration can be one week, two weeks, three weeks or four weeks. That means how frequently we release the product. Some projects release once in a month, some once in two weeks, some every week. It depends on the product. Normally release once in two months will not be there.
- Used for: Telling release frequency of the project in interview.
- Example (class): Sir took example of release every 15 days for explaining branching strategy.
- Follow-up: Is sprint duration same for all projects? No, it depends on the product and organisation.
- Must know: Yes · Asked: 0 · 📍 Recording 01:13

## 3. Client requirement grows — basic first, features added later
- One-line: Client first wants basic requirements to run business, then asks to add more features as business grows.
- Interview Q: Why do we need branching strategy for releases?
- Speak answer: Client goes to software company with requirement. They will not want all requirements at one shot. First basic requirements to run the business, then as business grows they ask to add few more features. We need to maintain source code inside the organisation for all these versions. That is why we go for branching strategy.
- Used for: Understanding why old and new versions both must be maintained.
- Example (class): Mobile phone first only incoming/outgoing call and messaging. Later camera added, then radio, Bluetooth and other features. Basic version less price, more-feature version costlier, and all versions are in market together.
- Follow-up: Basic code is same, extra features are added in next version.
- Must know: Yes · Asked: 0 · 📍 Recording 02:46

## 4. Main branch — no development directly on main
- One-line: Normally we do not do any kind of development on the main branch.
- Interview Q: Do developers work directly on main branch?
- Speak answer: We have a main branch. Normally we do not do any kind of development on the main branch. Developers are not allowed to push code on the main branch directly. They cannot modify anything on the main branch directly.
- Used for: Keeping main branch safe and clean.
- Example (class): Sir drew main branch first, then created separate branch from it.
- Follow-up: Then where do developers work? On development branch.
- Must know: Yes · Asked: 0 · 📍 Recording 05:49

## 5. Dev branch created from main — development happens there
- One-line: Separate development branch, called dev branch, is created from main branch.
- Interview Q: What is dev branch?
- Speak answer: We create a separate branch from the main branch. That is development branch, we call it dev branch. Developers can modify and do anything on this branch. Development for the release will be going on on the dev branch.
- Used for: Day-to-day development work without touching main.
- Example (class): Release every 15 days, so development for release one started on dev branch.
- Follow-up: Developers are allowed to commit code on dev branch, but they cannot merge it to main branch.
- Must know: Yes · Asked: 0 · 📍 Recording 05:57

## 6. Separate release branch — release made from that branch only
- One-line: Once development is completed, we do not release from dev branch; we create separate release branch.
- Interview Q: From which branch do you make a release?
- Speak answer: Once development is completed on dev branch, we do not release it from dev branch. We create a separate branch called release one branch, and we make a release from this branch only. We pull source code from this branch, compile it, generate the binary, and deploy it to test server or production server.
- Used for: Giving one fixed release to customer from its own branch.
- Example (class): Branch named like branch_rel1, release given as release 1.0 to customer.
- Follow-up: Why separate branch? So that release code stays separate while dev branch moves to next release.
- Must know: Yes · Asked: 0 · 📍 Recording 07:26

## 7. Parallel development for next release while customer uses previous
- One-line: Customer uses release one, and parallely development goes on for second release on dev branch.
- Interview Q: What happens after first release is given?
- Speak answer: Once we release to customer, customer will start using the product. Parallely development will be going on for the second release on dev branch. Same way, after release two, development for release three goes on parallely, and release one also continues in market.
- Used for: New features and old release support going together without stopping each other.
- Example (class): Phone basic version, camera version and Bluetooth version all in market at same time.
- Follow-up: Are all releases separate products in market? Yes, basic code same, extra features in higher version.
- Must know: Yes · Asked: 0 · 📍 Recording 08:27

## 8. Release branch acts as maintenance branch — minor releases
- One-line: After release, if that release has some issue, we fix it on that release branch only.
- Interview Q: What is a maintenance branch?
- Speak answer: After release, release branch acts as a maintenance branch. If release one has some issue, they will fix it here only and release again. Like release 1.1, release 1.2, release 1.4 — minor releases, that means some issues are fixed. Same for release two and release three: bugs fixed on their own branch only.
- Used for: Fixing bugs of one release without disturbing other releases.
- Example (class): Release 1.0, then fixes given as 1.1, 1.2, 1.4.
- Follow-up: Why not fix on dev branch? Because that release is separate product in market; its fix must go from its own branch.
- Must know: Yes · Asked: 0 · 📍 Recording 09:27

## 9. Merge previous release fixes into dev before creating next release branch
- One-line: Before creating release two branch, merge release one branch into dev branch.
- Interview Q: Why do you merge previous release branch before next release?
- Speak answer: Release one branch code is bug-free after fixes, but dev branch still has those issues. If I create new branch and release it, that will have bugs. New release should not have bugs. So before creating release two branch, we merge release one branch to dev branch, then create release two branch. Whatever issues we have seen in first release should not be visible in second release.
- Used for: Making sure old fixed bugs do not come again in new release.
- Example (class): Merge release one to dev, create branch_rel2, make release 2.0 from it.
- Follow-up: Student doubt — why merge release one again for release three if already merged in release two? Because in those 15 days, one or two more bugs may be fixed on release one branch. So we merge previous branches again before creating next release branch.
- Must know: Yes · Asked: 0 · 📍 Recording 09:57

## 10. Same pattern repeats — release three, release four and onwards
- One-line: Merge all previous release branches to dev, create new release branch, fix its bugs there only.
- Interview Q: How does branching strategy continue for later releases?
- Speak answer: Once code is ready on dev branch for third release, before creating separate branch we merge release two and release one to dev branch, then create release three branch and make release 3.0. Issues of release three fixed on that branch only; it acts as maintenance branch for release three. Parallely development for release four goes on. It will go on like this.
- Used for: Explaining complete strategy without stopping at release one.
- Example (class): Release branches one, two, three and four, all products in market together.
- Follow-up: Latest version is more advanced and has more features, and previous issues are fixed in it.
- Must know: Yes · Asked: 0 · 📍 Recording 11:29

## 11. Stop a release — delete that branch
- One-line: If we stop any release, like older mobile version stopped, we delete that branch.
- Interview Q: What if a release is stopped?
- Speak answer: Suppose I am stopping any of the releases, like some mobiles older version we stop. If I stop it, I will delete this branch. I do not want that thing, I will stop it.
- Used for: Removing maintenance branch when that version is no more supported.
- Example (class): Older phone version stopped in market.
- Follow-up: Sir said, "You know how to delete the branches" — delete command was taught in earlier class, not shown again here.
- Must know: Yes · Asked: 0 · 📍 Recording 14:11

## 12. Main branch always clean working code — merge at time of release
- One-line: Release branches are merged to main branch at time of release, so main always has good code.
- Interview Q: What code does main branch contain?
- Speak answer: We merge all these things to the main branch at the time of release. Main branch always will have clean working code, good code only. Latest we will keep merging to main branch. Developers are allowed to commit code on dev branch, but they cannot merge it to main branch.
- Used for: Keeping one branch with only clean, working, latest code.
- Example (class): Sir summarised: development branch, release branch, after release it acts as maintenance branch.
- Follow-up: Who merges to main? Not developers directly, sir said they cannot merge to main.
- Must know: Yes · Asked: 0 · 📍 Recording 14:30

## 13. How to explain branching strategy in interview — full answer
- One-line: Explain dev branch, release branch, maintenance branch, merge previous, then next release branch.
- Interview Q: Can you explain the branching strategy you use in your organisation?
- Speak answer: Branches can be created for multiple reasons, but in our organisation we create branches for releases majorly. We have a development branch created from main branch, development will be going on on dev branch. Once code is ready for first release, we create separate release branch and make release from that branch. After release, it acts as maintenance branch for first release. Parallely development goes on for second release. Before creating second release branch, we merge first release branch to dev branch, because issues fixed in first release should not be visible in second release. Then we create second release branch and make second release. Same way it continues for third and fourth release. This is the branching strategy we use in our organisation.
- Used for: Direct interview answer, exactly as sir practised in class.
- Example (class): Sir repeated this explanation three times and asked students to present it back.
- Follow-up: If interviewer is not understanding, take pen and paper and start explaining with diagram, sir said.
- Must know: Yes · Asked: 0 · 📍 Recording 15:43

## 14. Bug-fix branch — separate branch for major bug
- One-line: For fixing some major bug, create bug-fix branch and fix bug on that branch.
- Interview Q: When do you create a bug-fix branch?
- Speak answer: In some organisations, branches can be created for major bug fix. There is a main branch, I want to fix some major bug, so we can create a bug-fix branch and fix the bug on this branch. It depends on the organisation what branching strategy they use. We can use both strategies also if required.
- Used for: Fixing major bug separately without disturbing main work.
- Example (class): Sir drew main branch and separate bug-fix branch from it.
- Follow-up: Is bug-fix branch same as maintenance branch? Maintenance branch is release branch after release; bug-fix branch is created specially for major bug.
- Must know: Yes · Asked: 0 · 📍 Recording 19:05

## 15. Branching strategy not mandatory — fork with microservices
- One-line: It depends on project; nowadays with fork and microservices, this strategy is normally not required.
- Interview Q: Is it mandatory to use branching strategy in all organisations?
- Speak answer: No, it all depends on your project. If it is easy to manage source code using branching strategy, go for it. Nowadays we normally go with fork. If you are using fork, this kind of branching strategy normally is not required, because nowadays it is microservices. Fork in GitHub avoids creating multiple branches, we can manage with fork easily.
- Used for: Choosing strategy based on project type.
- Example (class): Sir said fork strategy was already covered in GitHub class.
- Follow-up: When is release-branch strategy useful? When multiple release versions are in market and must be maintained, like phone versions.
- Must know: Yes · Asked: 0 · 📍 Recording 19:44

## 16. Tag every release — minor version keeps incrementing
- One-line: Whatever releases we see, that is a tag; every change, minor version increments.
- Interview Q: Why do we tag the source code at release?
- Speak answer: Whatever releases you are seeing here, it is a tag. When we make changes, we tag it. Every time tag minor version will increment, because whenever you make changes to the release it will increase. We tag the source code, same name normally we give to the product and to the binaries also.
- Used for: Identifying exactly which source code version was released.
- Example (class): Android releases, Linux version and Java version like 17.something — those are tags, version 17, 18 and so on.
- Follow-up: Tag name and product name same? Yes, normally same name for source code, product and binaries, sir said.
- Must know: Yes · Asked: 0 · 📍 Recording 20:43

## 17. Latest version has previous issues fixed — reason for merging
- One-line: When we buy latest version of any product, previous issues will not be visible in latest product.
- Interview Q: Why do we go for latest version of the product?
- Speak answer: Latest version of the product will be good, it will not have any issues. Whatever issues we have seen in previous product, that will not be visible in latest product, because they fix the issues. That is the reason we merge previous release fixes before creating next release. Each release is a different product, and higher version is more advanced with more features.
- Used for: Giving real-life reason behind merge-before-release step.
- Example (class): Branded product latest version vs previous version.
- Follow-up: Maintenance branches keep going — bugs keep getting fixed on those branches parallely.
- Must know: Yes · Asked: 0 · 📍 Recording 27:13
