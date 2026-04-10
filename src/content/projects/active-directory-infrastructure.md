---
title: "Infrastructure Active Directory Virtualisée"
description: "Déploiement d'un domaine Windows Server sous VMware : AD, GPO, DNS, DHCP, gestion des utilisateurs et groupes. Simulation d'un SI complet avec 50 postes de travail."
date: "2024-06-01"
category: "Infrastructure"
tags: ["Windows Server", "Active Directory", "VMware", "GPO", "DNS", "DHCP", "PowerShell"]
github: ""
demo: ""
featured: true
---

## Objectif

Concevoir et déployer une infrastructure Windows Server complète en environnement virtualisé, simulant un système d'information d'entreprise.

## Architecture

- **Hyperviseur** : VMware Workstation Pro
- **Contrôleur de domaine** : Windows Server 2022
- **50 postes de travail** Windows 10/11 joints au domaine

## Réalisations

### Active Directory
- Création de la forêt et du domaine AD
- Organisation en OUs (Unités Organisationnelles) par département
- Gestion des utilisateurs, groupes et permissions RBAC

### Stratégies de Groupe (GPO)
- Policies de sécurité (mot de passe, verrouillage)
- Déploiement de logiciels via GPO
- Restrictions et configurations des postes

### Services réseau
- Configuration DNS (zones primaires, redirecteurs)
- DHCP avec scopes et réservations
- Configuration du routage inter-VLAN

## Compétences acquises

Infrastructure Windows Server, administration AD, scripting PowerShell pour l'automatisation des tâches, sécurisation des accès via IAM.
