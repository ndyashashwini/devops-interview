# 🎨 Kubernetes Day 1 — Revision Summary

Fast glance, 5 minutes. Full explanation is in Detailed Notes. Short practice points stay separate in Learning.

![Kubernetes Day 1 revision summary](kubernetes-day1-revision-summary.png)

## ⚠️ Why Kubernetes
- One machine down = application down for users
- Proxy + backup machines help, but manual work increases
- Needs: management, scheduling, scaling, upgrade no downtime
- Sale example: 200 → 1000 requests, containers 2 → 10

## 🖥️ Cluster
- Master = management, workers = actual containers
- Cluster = group of machines together
- Every node: kubelet + Docker + kube-proxy + CNI
- Master: API server, etcd, scheduler, controller

## 🚀 Deploy Flow
- YAML manifest: image, port, volume, env, resources
- kubectl → API server → etcd → queue → scheduler
- Scheduler picks best node, kubelet + Docker create container
- Controller: desired vs current, down container recreated

## 🛠️ Create Cluster
- kubeadm: install on all nodes, `kubeadm init`, join workers
- kind = testing, not persistent; kubeadm = production
- Minikube = single node, scheduling cannot test
- EKS/AKS/GKE = cloud manages cluster, paid
