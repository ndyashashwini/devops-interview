# Docker Discussion Day 3 — Monolithic and Microservices

Topic: Docker · Class day: Discussion Day 3
Class date: 23 December 2026
Source: `micro and mono.m4a` recording, 97:28  
Format: Quick-glance learning list with pictorial representation where the topic requires it.

## Whole class map

- **00:00–14:50** — Docker basics recap: `build.war`, Tomcat, Jenkins image, CMD vs ENTRYPOINT, Dockerfile layers, image and container.
- **15:01–21:00** — Practice guidance: practise daily, speak answers aloud and draw diagrams for clarity.
- **21:00–32:30** — Monolithic architecture: single codebase, single repository, one Jenkins pipeline and one `build.war`.
- **32:30–47:00** — Microservices: divide one project into components with separate repository, Jenkins job, image and container.
- **47:00–60:00** — Scaling: Payment component load, more containers, load balancer and Kubernetes.
- **60:00–78:10** — Doubts: component communication, dependency, why Docker, maintenance effort and adding a new component.
- **78:10–92:30** — AWS Auto Scaling vs Kubernetes Auto Scaling, CPU/memory limit and food-counter example.
- **92:30–97:28** — Class closing and diagram assignment confirmation.

> Note: A few parts in the first 15 minutes and around 85:00–92:00 are unclear in the recording. Those points are marked as recap/doubt points. The main monolithic and microservices explanation is clear.

## Pictorial representation — Dockerfile to container

```text
Dockerfile instructions
        ↓
      Layers
        ↓
   Docker Image
        ↓ run
     Container

Class example: Tomcat image + build.war → application container
CMD = default command, easy to overwrite
ENTRYPOINT = main starting command
```

## 1. Containerize the application — build.war in Tomcat
- One-line: Application build file like `build.war` is deployed in Tomcat, and Tomcat/application can run in a container.
- Interview Q: How do you containerize a Java web application?
- Speak answer: First we generate the application build file, for example `build.war`. Then we deploy this build file in Tomcat. Using a Dockerfile, we can create an image with Tomcat and `build.war`, and when we run that image, the application runs in a container.
- Used for: Running the application in a container instead of directly on a server.
- Example (class): New `build.war` file, Tomcat container, application image and then application will be up and running.
- Follow-up: Where do you deploy `build.war`? In Tomcat server/container.
- Must know: Yes · Asked: 0 · 📍 Recording 00:00, 21:00, 22:00

## 2. Jenkins installation vs Jenkins image/container
- One-line: Jenkins can be installed directly on a server, or Jenkins image can be run as a container.
- Interview Q: Can Jenkins run in a container?
- Speak answer: Yes. Jenkins can be installed directly on our server. Also, Jenkins image is available, so we can run Jenkins as a container using that image. The working purpose is the same; only the way of running Jenkins changes.
- Used for: Running Jenkins for CI/CD pipeline jobs.
- Example (class): Sir discussed Jenkins image and installing Jenkins on the server.
- Follow-up: Is Jenkins only installed on a server? No, it can also run in a container.
- Must know: Yes · Asked: 0 · 📍 Recording 03:01

## 3. CMD vs ENTRYPOINT
- One-line: CMD gives default command and is easy to overwrite; ENTRYPOINT gives the main starting command.
- Interview Q: What is the difference between CMD and ENTRYPOINT in Dockerfile?
- Speak answer: Both CMD and ENTRYPOINT are used to execute a command when the container starts. CMD is the default command and it is easy to overwrite while running the container. ENTRYPOINT is the main entry command of the container and is not easily overwritten like CMD.
- Used for: Deciding what command runs when a new container starts.
- Example (class): Sir asked CMD vs ENTRYPOINT and explained CMD is easy to overwrite.
- Follow-up: Which one is easy to overwrite? CMD.
- Must know: Yes · Asked: 0 · 📍 Recording 08:01

## 4. Dockerfile instruction creates a layer
- One-line: Instructions written in Dockerfile create layers while building the Docker image.
- Interview Q: What happens when we write instructions in a Dockerfile?
- Speak answer: Dockerfile contains instructions to create an image. When we build the image, instructions add layers to the image. For example, a CMD instruction becomes part of the image configuration/layer, and when the container starts, that command is used.
- Used for: Building Docker image step by step.
- Example (class): Sir discussed one Tomcat instruction, CMD instruction and a touch command example like `touch P1`.
- Follow-up: Does Dockerfile directly create a container? No, Dockerfile creates an image; image runs as container.
- Must know: Yes · Asked: 0 · 📍 Recording 09:31, 11:00

## 5. Docker image vs container flow
- One-line: Dockerfile creates image, and running the image creates a container.
- Interview Q: What is the difference between Docker image and container?
- Speak answer: Docker image is the ready package created from Dockerfile. Container is the running instance of that image. First we build the image, then we run the image to create a container, and the application runs inside that container.
- Used for: Packaging and running applications consistently.
- Example (class): Tomcat image plus `build.war` becomes application image; running it makes the application up.
- Follow-up: Can one image create multiple containers? Yes, same image can run many containers.
- Must know: Yes · Asked: 0 · 📍 Recording 11:00, 22:10

## 6. Docker basics are required before Kubernetes
- One-line: Without Docker basics, Kubernetes will be difficult to understand.
- Interview Q: Why should we learn Docker before Kubernetes?
- Speak answer: Kubernetes works with containers. So first we must understand image, container, Dockerfile, CMD, ENTRYPOINT and how applications are containerized. If these basics are clear, Kubernetes concepts like scaling containers will be easy to understand.
- Used for: Building strong foundation for Kubernetes.
- Example (class): Sir said these are very basic things and we need to practise them before Kubernetes.
- Follow-up: Is Kubernetes a replacement for Docker basics? No, Kubernetes manages containers, so container basics are needed.
- Must know: Yes · Asked: 0 · 📍 Recording 14:03

## 7. Practice speaking and drawing diagrams
- One-line: Read answers aloud like speaking in interview and draw diagrams to get clarity.
- Interview Q: How should we practise DevOps concepts?
- Speak answer: We should practise daily and speak the answers aloud. Reading should look like speaking, because interview needs clear explanation. Drawing diagrams also helps us understand engineering concepts clearly, like monolithic and microservices architecture.
- Used for: Interview confidence and concept clarity.
- Example (class): Sir asked everyone to write the monolithic and microservices diagram and send it on WhatsApp.
- Follow-up: Is only reading enough? No, speaking practice is also important.
- Must know: Yes · Asked: 0 · 📍 Recording 16:25, 17:09

## Pictorial representation — Monolithic vs Microservices

```text
MONOLITHIC
One GitHub repository
        ↓
One Jenkins pipeline
        ↓
One build.war
[Big2 | Factorial | Palindrome | Reverse]
        ↓
Deploy whole application

MICROSERVICES
Big2 repo       Factorial repo       Palindrome repo
    ↓                 ↓                      ↓
Jenkins job      Jenkins job           Jenkins job
    ↓                 ↓                      ↓
Big2 image       Factorial image       Palindrome image
    ↓                 ↓                      ↓
Container        Container             Container
        Components communicate using JSON
```

## 8. Monolithic architecture — single codebase
- One-line: In monolithic architecture, the whole application has a single codebase.
- Interview Q: What is monolithic architecture?
- Speak answer: In monolithic architecture, we have a single codebase for the whole application. All features and components are together in one project. We pull the code, compile it, generate one build file and deploy the whole application.
- Used for: Earlier/traditional way of building and deploying applications.
- Example (class): Single GitHub repository for the whole project; all components are pushed there.
- Follow-up: How many repositories in monolithic? One single repository.
- Must know: Yes · Asked: 0 · 📍 Recording 31:27, 56:34

## 9. One Jenkins pipeline and one build.war
- One-line: In monolithic, one Jenkins pipeline generates one build file containing all features.
- Interview Q: How is deployment done in monolithic architecture?
- Speak answer: Developers push code to a single GitHub repository. Jenkins pipeline gets triggered and generates one build file like `build.war`. This single file contains many features, for example Big2, Factorial, Palindrome and Reverse. Then we deploy this file to Tomcat/server or create an image and deploy it.
- Used for: Deploying the complete application as one unit.
- Example (class): `build.war` contains biggest of two numbers, reverse, palindrome and factorial features.
- Follow-up: If there are 100 features, where are they? All 100 features are in the single build file.
- Must know: Yes · Asked: 0 · 📍 Recording 22:43, 25:31

## 10. Issue in one feature — redeploy whole application
- One-line: In monolithic, if one feature has an issue, we must rebuild and redeploy the whole application.
- Interview Q: What is the main disadvantage of monolithic architecture?
- Speak answer: If there is an issue in one feature, for example Big2, we fix that feature and generate a new build file. But we need to deploy the whole application again, including Factorial and Palindrome which had no issue. During deployment, the application may not be available on that server.
- Used for: Understanding deployment problem in monolithic.
- Example (class): Facebook personal settings issue, but whole `facebook.war` must be deployed again.
- Follow-up: Can we deploy only the fixed feature in monolithic? No, whole application deployment is needed.
- Must know: Yes · Asked: 0 · 📍 Recording 26:00, 28:20

## 11. Banking application example — all components together
- One-line: Banking features like Account, Payment, Card, Loan, Investment and Insurance are different components, but in monolithic they are one application.
- Interview Q: Explain monolithic with a banking example.
- Speak answer: In a banking application, Account, Payment, Card, Loan, Investment and Insurance are different features/components. In monolithic architecture, all these are stored in a single repository and deployed as a single application. If Loan has a problem, we still deploy the whole application, even though Account and Payment are working fine.
- Used for: Real-life understanding of monolithic problem.
- Example (class): ICICI/HDFC type banking site; Loan issue but Account, Payment and Card also get deployed.
- Follow-up: Are components separate in monolithic? Features are different, but codebase and deployment are single.
- Must know: Yes · Asked: 0 · 📍 Recording 30:10, 37:37

## 12. Microservices architecture — divide into components
- One-line: In microservices, we divide a single project/application into multiple components.
- Interview Q: What is microservices architecture?
- Speak answer: In microservices architecture, we divide a single application into multiple components. Each component is separate and has a separate codebase. For example, Component 1, Component 2 and Component 3 are parts of the same project, but they are maintained and deployed separately.
- Used for: Independent deployment and scaling of each component.
- Example (class): Big2 separate, Factorial separate and Palindrome separate as components.
- Follow-up: Who decides how to divide components? Architects and development team decide based on the project.
- Must know: Yes · Asked: 0 · 📍 Recording 32:28, 46:31, 75:03

## 13. Separate repository and codebase for each component
- One-line: In microservices, each component has its own repository and codebase.
- Interview Q: How many repositories are there in microservices?
- Speak answer: In monolithic we have a single repository. In microservices, if there are three components, we have three repositories for the same project. Component 1 code is pushed to Repository 1, Component 2 code to Repository 2 and Component 3 code to Repository 3. Each component can be taken care of by a different development team or developer.
- Used for: Separate development and maintenance of components.
- Example (class): Repo 1, Component 2 repo and Component 3 repo.
- Follow-up: Can a project have 20 components? Yes, it depends on the project; some projects have 10 or 20 components.
- Must know: Yes · Asked: 0 · 📍 Recording 40:33, 45:25

## 14. Separate Jenkins job, image and container
- One-line: Each microservice component has separate Jenkins job, separate build/image and separate container.
- Interview Q: How is CI/CD different in microservices?
- Speak answer: In monolithic, we have one Jenkins job for the whole project. In microservices, we have separate Jenkins jobs for each component. Jenkins Job 1 builds Image 1, Jenkins Job 2 builds Image 2 and Jenkins Job 3 builds Image 3. Then each image runs as a separate container, like Component 1 container, Component 2 container and Component 3 container.
- Used for: Building and deploying components independently.
- Example (class): Separate CI for each repository and separate Docker image for each component.
- Follow-up: If there are 10 components, how many Jenkins pipeline jobs? Generally 10, one for each component.
- Must know: Yes · Asked: 0 · 📍 Recording 41:34, 54:50

## 15. Component communication using JSON
- One-line: Microservice components communicate with each other, and development team handles this communication, commonly using JSON format.
- Interview Q: How do microservice components communicate with each other?
- Speak answer: If one component needs to communicate with another component, it is taken care of by the development team while designing and writing the code. As a DevOps engineer, we do not need to worry about how they communicate. They communicate using JSON format/method.
- Used for: Connecting components like Order and Payment.
- Example (class): User places an order in Order component, then it redirects to Payment component.
- Follow-up: Who handles component communication? Development team/architects during design and coding.
- Must know: Yes · Asked: 0 · 📍 Recording 44:26, 45:00, 60:32

## 16. Deploy only the needed component
- One-line: In microservices, if one component has an issue, deploy only that component; other components keep running.
- Interview Q: What is the main advantage of microservices deployment?
- Speak answer: If Component 1 has an issue, we rebuild Component 1 image and deploy only Component 1. There is no need to bring other components down. Other components will be up and running. Only if there is a dependency, dependent components also need to be handled; normally components are made independent.
- Used for: Faster and safer deployment without stopping whole application.
- Example (class): Loan component issue, bring only Loan container down; Account and Insurance keep running.
- Follow-up: What about dependency? If Component 3 depends on Component 1, that dependency must be taken care of during deployment.
- Must know: Yes · Asked: 0 · 📍 Recording 43:11, 76:53

## 17. Add a new component without bringing others down
- One-line: In microservices, a new component can be added by starting a new container without stopping existing components.
- Interview Q: Can we add a new feature/component in microservices without downtime for others?
- Speak answer: Yes. In microservices, we can add a new component without bringing the whole application or other components down. We create the new component, build its image and start a new container. Next day users can see the new component added in the application.
- Used for: Adding features independently.
- Example (class): Today few components are there; tomorrow new components are added by starting new containers.
- Follow-up: Do we redeploy all components for a new component? No, only new component container is started.
- Must know: Yes · Asked: 0 · 📍 Recording 77:13

## Pictorial representation — Scale only Payment

```text
Users → Load Balancer → Payment Container 1
                      → Payment Container 2
                      → Payment Container 3

Loan Container 1       (load less, one is enough)
Insurance Container 1  (load less, one is enough)
```

## 18. Scale only the busy component — Payment example
- One-line: If Payment component has more load, add more Payment containers and distribute load using load balancer/Kubernetes.
- Interview Q: How does scaling work in microservices?
- Speak answer: Customers use Payment component more than Loan or Insurance, because payment/money transfer is used day to day. So Payment component will have more load and one container may not manage all customers. We create one more container for Payment only and use a load balancer to distribute load between Payment containers. Kubernetes can automatically manage this scaling.
- Used for: Handling more users for a particular component.
- Example (class): Payment load high, create another Payment container; Loan and Insurance one container is enough because load is less.
- Follow-up: Do we scale Loan also? Only if Loan load increases; scaling is based on load.
- Must know: Yes · Asked: 0 · 📍 Recording 47:55, 49:43, 63:28

## 19. Monolithic scaling problem — add server, deploy whole app
- One-line: In monolithic, to support more Payment load, we add another server and deploy the whole application again.
- Interview Q: How is scaling different in monolithic architecture?
- Speak answer: In monolithic, if customers are accessing Payment more, we need to create another server and deploy the whole application again. Even if they are not accessing Loan or Insurance, those components also run on the new server. So scaling is not only for the busy component; whole application is scaled.
- Used for: Understanding resource waste in monolithic scaling.
- Example (class): Deploy application to 10 servers to support Payment, but other components also run in all 10 servers though nobody is using them.
- Follow-up: Can we increase containers only for Payment in monolithic? No, because it is a single application.
- Must know: Yes · Asked: 0 · 📍 Recording 52:00, 64:29, 71:00

## 20. Scaling setup is for all components, based on load
- One-line: Scaling is configured for all components; whichever component gets more load, more containers are added for that component.
- Interview Q: Do we set up scaling only for Payment component?
- Speak answer: No, we set up scaling for all components. But Payment is used more, so more Payment containers get created. If more people start accessing Loan, more Loan containers will also be added. Scaling depends on which component customers are accessing more.
- Used for: Automatic handling of load for any component.
- Example (class): Instagram users check reels/photos more, so more containers are needed for those components.
- Follow-up: What decides scaling? Load on that particular component.
- Must know: Yes · Asked: 0 · 📍 Recording 63:56, 67:54

## 21. Container means small server for one application/component
- One-line: Imagine container as a small server running only one application/component.
- Interview Q: What is a container in simple words?
- Speak answer: Container is like a small server only for one application or one component. Payment container has only Payment application, Loan container has only Loan application and Insurance container has only Insurance application. It does not contain other applications inside it.
- Used for: Understanding microservice containers clearly.
- Example (class): Click money transfer, it takes us to Payment container; click Loan, it takes us to Loan container.
- Follow-up: Does Payment container contain Loan also? No, only Payment component.
- Must know: Yes · Asked: 0 · 📍 Recording 50:29, 66:05

## 22. Why we use Docker — clear picture from microservices
- One-line: Docker is used because each component can be packaged as image and run as separate container.
- Interview Q: Why do we use Docker in microservices?
- Speak answer: Earlier we pulled code from single repository, compiled it and deployed the whole application. Now for each component we have separate repository, separate image and separate container. If one image is there for Payment, we can run another container from the same image and distribute load to different containers. This is why Docker is important.
- Used for: Packaging components and scaling containers.
- Example (class): One Payment image is enough; run more containers from same image when load increases.
- Follow-up: Do we build image again for every container? No, same image can create multiple containers.
- Must know: Yes · Asked: 0 · 📍 Recording 65:16

## 23. Microservices maintenance effort
- One-line: Microservices need initial setup effort because multiple repositories, Dockerfiles, pipelines and containers must be maintained.
- Interview Q: What is a disadvantage or effort in microservices?
- Speak answer: Microservices setup is done one time, but initially effort is required. We need separate Dockerfile, repository, Jenkins pipeline and container for each component. Maintenance effort is more compared to single application. But after setup, deployment and scaling become easier and performance issues are less.
- Used for: Understanding trade-off of microservices.
- Example (class): Student asked about maintenance effort for multiple components and Dockerfiles.
- Follow-up: Is initial effort only in microservices? No, monolithic also needs initial effort, but microservices have more components to manage.
- Must know: Yes · Asked: 0 · 📍 Recording 72:01

## 24. Architects and development team decide components
- One-line: Architects and development team decide how many components are needed and how to divide the project.
- Interview Q: Who decides microservice components in a project?
- Speak answer: Dividing the application into components is left to the development team and architects. They understand the business/project and design how many components are needed. A project can have 3 components, 10 components, 20 components or 50 components depending on the project.
- Used for: Designing microservices architecture correctly.
- Example (class): Payment component, Customer Care component and other components in a project.
- Follow-up: Is component count fixed? No, it depends on project requirement.
- Must know: Yes · Asked: 0 · 📍 Recording 39:44, 41:00, 75:08

## Pictorial representation — AWS vs Kubernetes Auto Scaling

```text
AWS Auto Scaling
CPU load increases → Add a Server → Whole application runs again

Kubernetes Auto Scaling
CPU load increases → Add a Container → Only busy component scales
```

## 25. AWS Auto Scaling vs Kubernetes Auto Scaling
- One-line: AWS Auto Scaling adds a server; Kubernetes Auto Scaling adds a container.
- Interview Q: What is the difference between AWS Auto Scaling and Kubernetes Auto Scaling?
- Speak answer: In AWS Auto Scaling, when load increases, we add another server. In Kubernetes Auto Scaling, when load increases, we add another container. Both check CPU/load, but the unit added is different: AWS adds server, Kubernetes adds container for the busy component.
- Used for: Handling increased load automatically.
- Example (class): CPU reaches 70%, then another server/container is added based on setup.
- Follow-up: In Kubernetes, do we add full server for Payment load? No, we add Payment container.
- Must know: Yes · Asked: 0 · 📍 Recording 78:15, 79:00

## 26. CPU and memory limit for a container
- One-line: A container is restricted to use only limited CPU/memory; if more load comes, create another container and distribute load.
- Interview Q: Why do we create another container when CPU load increases?
- Speak answer: One container should use only the CPU/memory limit given to it. It should not use more than that. If customers increase and CPU load reaches the limit, for example 70%, we create one more container and distribute the load to it. This keeps the application fast.
- Used for: Preventing one container from becoming overloaded and slow.
- Example (class): Container CPU limit is fixed; if load is more, add another container.
- Follow-up: What happens if we keep only one container? Application becomes slow when many customers log in.
- Must know: Yes · Asked: 0 · 📍 Recording 79:20, 80:08, 91:08

## Pictorial representation — Food counter example

```text
One counter:       Guests → Counter 1 → Long queue, slow service

Multiple counters: Guests → Counter 1
                   Guests → Counter 2
                   Guests → Counter 3
                   Load shared, faster service

Counter = container serving customers
```

## 27. Food counter example — multiple counters, multiple containers
- One-line: Enough food and enough place are not enough if there is only one serving counter; similarly one container can become slow.
- Interview Q: Explain container scaling with a real-life example.
- Speak answer: Imagine lunch is arranged for 2000 guests. There is enough place and enough food, but all food is kept at only one counter. Guests will stand in a long queue and service will be slow. If we create multiple counters, load is distributed and guests are served faster. Similarly, if many customers access one container, it becomes slow; adding more containers distributes the load.
- Used for: Understanding why multiple containers are needed.
- Example (class): One counter vs Counter 1, Counter 2, Counter 3 in a function.
- Follow-up: What is counter in this example? Container serving customers.
- Must know: Yes · Asked: 0 · 📍 Recording 81:05, 90:00

## 28. Scale down when load is less
- One-line: When load is less, containers can be reduced; at night keep only one container if very few users are accessing.
- Interview Q: What happens when load decreases in Kubernetes scaling?
- Speak answer: Scaling is not only increasing containers. When load is high, more containers are added. When load is less, extra containers can be removed. For example, at midnight many people are not accessing the application, so we can keep only one container.
- Used for: Saving resources and cost when traffic is low.
- Example (class): Night time less customers, keep one container; day time more customers, add containers.
- Follow-up: Is scaling only scale up? No, scale down also happens based on load.
- Must know: Yes · Asked: 0 · 📍 Recording 51:37

## 29. Final difference — monolithic vs microservices
- One-line: Monolithic has single codebase for whole application; microservices divide application into components with separate codebase for each component.
- Interview Q: What is the difference between monolithic and microservices?
- Speak answer: In monolithic application, we have a single codebase for the whole application, single repository, one Jenkins pipeline and one build file. If one feature has an issue or load increases, we redeploy or scale the whole application. In microservices, we divide a single application into multiple components. Each component has separate codebase, repository, Jenkins job, image and container. So it is easy to deploy and easy to scale only the particular component which has load or issue.
- Used for: Final interview answer for this topic.
- Example (class): Payment component load high, scale only Payment containers; Loan and Insurance remain as they are.
- Follow-up: Which architecture is used now? Most applications are microservices, as sir explained.
- Must know: Yes · Asked: 0 · 📍 Recording 56:29, 75:00

## 30. Class assignment — draw diagram and send
- One-line: Sir asked students to draw monolithic and microservices diagram and send it in WhatsApp group.
- Interview Q: What diagram practice did sir give in class?
- Speak answer: Sir explained monolithic and microservices and asked us to write/draw the diagram and send it. Drawing diagram helps to understand the concept clearly: monolithic is single codebase, microservices is separate codebase for each component.
- Used for: Concept clarity and practice.
- Example (class): At the end, student confirmed only monolithic and microservices topics were explained today for diagram.
- Follow-up: Why draw diagram? To understand engineering concepts clearly.
- Must know: Yes · Asked: 0 · 📍 Recording 17:23, 96:13

## Rapid revision — speak these 10 answers

1. **Monolithic:** Single codebase, single repository, one Jenkins pipeline, one `build.war`.
2. **Monolithic problem:** One feature issue means redeploy whole application.
3. **Microservices:** Divide single project into multiple components.
4. **Microservice component:** Separate codebase, repository, Jenkins job, image and container.
5. **Communication:** Components communicate through JSON; development team handles it.
6. **Deployment:** Deploy only the component which has issue; others keep running.
7. **Scaling:** Payment load high means add Payment containers only.
8. **Container:** Small server for one application/component.
9. **AWS vs Kubernetes scaling:** AWS adds server; Kubernetes adds container.
10. **Food counter:** One counter is slow; multiple counters/containers share load.

## One-minute final answer

Monolithic architecture means single codebase for the whole application. All features are in one repository, one Jenkins pipeline creates one build file like `build.war`, and we deploy the whole application. If one feature has an issue or load increases, we redeploy or scale the whole application.

Microservices architecture means we divide a single project into multiple components. Each component has separate codebase, repository, Jenkins job, image and container. Components communicate using JSON. If one component has an issue, we deploy only that component. If Payment component has more load, we add more Payment containers and distribute load using load balancer/Kubernetes. Other components keep running as they are.
