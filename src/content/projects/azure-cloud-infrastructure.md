---
title: "Infrastructure Cloud Azure Haute Disponibilité"
description: "Déploiement d'une infrastructure cloud sécurisée sur Azure avec Kubernetes (AKS), intégration Active Directory, haute disponibilité et sécurisation des ressources cloud."
date: "2025-03-01"
category: "Cloud"
tags: ["Azure", "Kubernetes", "AKS", "Active Directory", "IaC", "Terraform", "Sécurité Cloud"]
github: ""
demo: ""
featured: true
---

## Objectif

Déployer une infrastructure cloud Azure production-ready avec haute disponibilité, sécurité renforcée et intégration IAM.

## Architecture

### Azure Kubernetes Service (AKS)
- Cluster AKS multi-nœuds avec autoscaling
- Déploiement de microservices conteneurisés
- Ingress Controller avec certificats TLS

### Réseau Azure
- Virtual Networks (VNet) avec subnets segmentés
- Network Security Groups (NSG)
- Azure Firewall + WAF
- VPN Gateway pour connectivité hybride

### Identité & Accès
- Intégration Azure Active Directory
- Managed Identities (MSI)
- RBAC Azure & Kubernetes
- Conditional Access Policies

### Haute Disponibilité
- Load Balancer Azure
- Availability Zones
- Backup et Disaster Recovery

## Infrastructure as Code

Utilisation de **Terraform** pour l'automatisation du provisionnement de l'ensemble de l'infrastructure, garantissant la reproductibilité et la gestion des états.

## Certification associée

Ce projet a été réalisé dans le cadre de la préparation à la certification **AZ-900 Microsoft Azure Fundamentals** (obtenue).
