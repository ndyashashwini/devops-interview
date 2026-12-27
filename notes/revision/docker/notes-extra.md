# 🎨 Docker Notes Extra — Revision Summary

Fast glance, 5 minutes. Full explanation is in Detailed Notes. Short practice points stay separate in Learning.
📝 Teacher notes only — extra, not in Day 1–5 recording.

![Docker notes extra revision summary](docker-notes-extra-revision-summary.png)

## 🎯 Dockerfile Extra
- ENTRYPOINT fixed, CMD overwrite; both: CMD = ENTRYPOINT argument
- RUN build time + layer, CMD container start time
- ADD tar auto-extract + URL; COPY simple, best practice
- ENV inside container, ARG build-time `--build-arg`
- WORKDIR, USER non-root, HEALTHCHECK healthy test

## ⚙️ Inside + Commands
- Namespaces isolate, cgroups limit CPU/RAM
- Daemon + socket `/var/run/docker.sock`; Linux kernel needed
- commit, save/load, inspect, top; exec safer than attach
- `--restart`, prune/system df, `-P` publish all EXPOSE

## 🔐 Safety
- Multi-stage + slim/alpine = small secure image
- Scan Trivy, non-root, no secrets in Dockerfile/image
- Best: specific tag, cache order, COPY, .dockerignore

## 🩺 Scenarios
- Crash: `ps -a`, logs, run bash debug
- Not accessible: `-p`, 0.0.0.0, security group
- Deleted container logs lost without central logging
