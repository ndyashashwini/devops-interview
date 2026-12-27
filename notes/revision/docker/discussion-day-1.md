# 🎨 Docker Discussion Day 1 — Revision Summary

Fast glance, 5 minutes. Full explanation is in Detailed Notes. Short practice points stay separate in Learning.

![Discussion Day 1 revision summary](docker-discussion-day1-revision-summary.png)

## 🔁 Same / Different
- Same as Docker Day 1: VM, container, image, Dockerfile
- Different: Ansible recap extra, new analogies and doubts

## 🤖 Ansible
- Many servers manual SSH hard; tools automate
- Ansible agentless: Python + SSH only; Puppet/Chef need agent
- Control node, managed nodes, YAML playbook, parallel run

## 🐳 Container
- Small server, one application, shares host CPU/RAM
- Ubuntu container on Red Hat host; plant + native soil pot
- Image read-only package; unsaved container change lost

## 📝 Dockerfile
- `FROM ubuntu` + `RUN touch file1` → `docker build -t image_1 .`
- ubuntu_2 adds files + Git; ubuntu_3 uses ubuntu_2 as base
- Dockerfile only to create/update image, not to run it
