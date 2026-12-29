# 🎨 Kubernetes Day 2 — Revision Summary

Fast glance, 5 minutes. Full explanation is in Detailed Notes. Short practice points stay separate in Learning.

![Kubernetes Day 2 revision summary](kubernetes-day2-revision-summary.png)

## 🔵 kind Cluster
- kind = dev/test cluster on one machine, create → use → delete
- Config: 1 control-plane + 2 workers, name can be anything
- `kind create cluster --config config.yaml`
- Inside: node image → 3 containers → kubeadm init + join automatic
- Host needs only Docker + kind + kubectl
- Requirements: 2 CPU, 2 GB RAM, 20 GB disk

## ⚠️ Setup Errors
- Permission denied → `sudo -i`
- No space left → volume 8 GB to 20 GB, reboot, delete cluster, recreate
- Docker missing → install Docker first

## 🟢 kubectl + Namespace
- `kubectl get nodes` — status, role, age, version
- `alias k=kubectl`
- `kubectl api-resources` — short names, API version, namespaced, kind
- Namespace = logical grouping, QA/Dev isolation, same pod name allowed
- default = no `-n`; kube-system = cluster components
- `-o wide` = pod IP + node name

## 🟠 Pod
- Pod = logical name, container inside
- `kubectl run firstpod --image=rajendrait99/first:1.0 --port=8080`
- ContainerCreating = image pulling
- `kubectl describe po firstpod` — details + events
- `kubectl logs firstpod` — application logs
- `kubectl exec -it firstpod -- bash` — exit only comes out
- Standalone pod = no high availability, delete means gone
- ImagePullBackOff = wrong image; CrashLoopBackOff = app crashing

## 🟣 Cleanup
- kind not persistent, no volume, data lost on stop
- `kind delete cluster`, recreate fresh next day
- Tomorrow: Deployment — HA, scaling, zero-downtime upgrade
