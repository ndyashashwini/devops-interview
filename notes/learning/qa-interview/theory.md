# Q/A Interview — 📖 Theory

Topic: Q/A Interview · Class day: Theory
Source: Trainer Q/A recordings from Dec 28 onwards (all topics, scenario/interview style). Asked count = times sir asked. Asked once also important.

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

