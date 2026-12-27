# 🎨 Docker Discussion Day 3 — Revision Summary

Fast glance, 5 minutes. Full explanation is in Detailed Notes. Short practice points stay separate in Learning.

![Discussion Day 3 revision summary](docker-discussion-day3-revision-summary.png)

## 🔁 Same / Different
- Same recap: build.war, Tomcat, CMD/ENTRYPOINT, image/container
- Different main: monolithic vs microservices + scaling

## 🏢 Monolithic
- Single codebase, single repo, one pipeline, one `build.war`
- Big2, Factorial, Palindrome, Reverse all together
- One issue/load = redeploy/scale whole application

## 🧩 Microservices
- Divide into components; separate repo, job, image, container
- Communicate using JSON; dev team handles communication
- Deploy/add only needed component, others keep running

## 📈 Scaling
- Payment busy: add Payment containers + load balancer
- Food counter: more counters, less queue; scale down at night
- AWS adds server, Kubernetes adds container
