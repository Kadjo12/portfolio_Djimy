# CLAUDE.md — Portfolio IT & Cybersécurité

## Vue d'ensemble du projet

Site portfolio personnel à thème **IT & Cybersécurité**, construit avec **Astro**.
Il centralise les projets d'études, les expériences professionnelles et les certifications.

---

## Stack technique

| Couche | Technologie |
|---|---|
| Framework | [Astro](https://astro.build) (SSG / SSR) |
| Styling | Tailwind CSS + CSS custom (variables de thème) |
| Interactivité | Vanilla JS ou composants Astro `.astro` |
| Icônes | `astro-icon` + Lucide / Heroicons |
| Animations | CSS keyframes + `framer-motion` si nécessaire |
| Déploiement | Vercel / Netlify (à confirmer) |
| Gestionnaire de paquets | `pnpm` (préféré) |

---

## Identité visuelle

### Thème : Terminal / Cybersécurité

- **Palette principale**
  - Fond : `#0a0e17` (noir deep space)
  - Primaire : `#00ff9f` (vert terminal / neon)
  - Accent : `#00b4d8` (cyan cyber)
  - Danger/Alert : `#ff003c` (rouge alerte)
  - Texte : `#e2e8f0` (gris clair)
  - Surface : `#111827` (cartes / blocs)

- **Typographie**
  - Monospace (code) : `JetBrains Mono` ou `Fira Code`
  - Titres : `Inter` ou `Space Grotesk` (semi-bold)
  - Corps : `Inter` (regular)

- **Effets visuels**
  - Effet "glitch" sur le nom/titre principal
  - Curseur clignotant style terminal sur les sous-titres
  - Scanlines légères en arrière-plan (overlay CSS)
  - Bordures avec `border-color: var(--color-primary)` + lueur (`box-shadow` neon vert)
  - Grille ou motif hexagonal subtil en fond

- **Logo**
  - Fourni ultérieurement par le propriétaire
  - Placer le fichier dans `src/assets/logo.svg` (ou `.png`)
  - Référencer via `import logo from '@/assets/logo.svg'`

---

## Architecture du projet

```
/
├── public/
│   └── favicon.ico
├── src/
│   ├── assets/
│   │   └── logo.svg              ← logo à ajouter
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.astro
│   │   │   ├── Footer.astro
│   │   │   └── Nav.astro
│   │   ├── ui/
│   │   │   ├── Badge.astro       ← tags technos / certifs
│   │   │   ├── Card.astro        ← carte projet / expérience
│   │   │   ├── TerminalText.astro ← effet typing terminal
│   │   │   └── GlitchTitle.astro
│   │   └── sections/
│   │       ├── Hero.astro
│   │       ├── About.astro
│   │       ├── Projects.astro
│   │       ├── Experience.astro
│   │       ├── Certifications.astro
│   │       └── Contact.astro
│   ├── content/
│   │   ├── projects/             ← fichiers .md ou .mdx
│   │   ├── experience/
│   │   └── certifications/
│   ├── layouts/
│   │   └── BaseLayout.astro
│   ├── pages/
│   │   ├── index.astro
│   │   ├── projects/
│   │   │   └── [slug].astro
│   │   ├── experience.astro
│   │   └── certifications.astro
│   ├── styles/
│   │   ├── global.css
│   │   └── theme.css             ← variables CSS du thème cyber
│   └── utils/
│       └── helpers.ts
├── astro.config.mjs
├── tailwind.config.mjs
├── tsconfig.json
└── CLAUDE.md
```

---

## Sections du site

### 1. Hero
- Nom complet avec effet **glitch**
- Sous-titre animé style terminal : `> Étudiant IT | Cybersécurité | [Spécialité]`
- CTA : "Voir mes projets" + "Télécharger CV"
- Fond animé : particules / matrice de caractères (canvas ou CSS pur)

### 2. À propos (About)
- Bloc texte court de présentation
- Stack technologies maîtrisées (grille de badges avec icônes)
- Statistiques (nombre de projets, certifs, années d'expérience)

### 3. Projets
- Grille de cards avec : titre, description courte, stack, tags, lien GitHub + démo
- Filtres par catégorie : `Cybersécurité | Dev | Réseau | CTF | Autre`
- Chaque projet = fichier `.md` dans `src/content/projects/`
- Frontmatter d'un projet :
  ```yaml
  ---
  title: "Nom du projet"
  description: "Description courte"
  date: 2024-06-01
  category: "cybersécurité"
  tags: ["Python", "Wireshark", "CTF"]
  github: "https://github.com/..."
  demo: ""
  image: "./cover.png"
  featured: true
  ---
  ```

### 4. Expériences
- Timeline verticale style terminal (lignes, connecteurs néon)
- Chaque entrée : poste, entreprise/école, dates, description, compétences
- Frontmatter d'une expérience :
  ```yaml
  ---
  title: "Titre du poste / formation"
  organization: "Entreprise ou École"
  type: "stage | emploi | formation | alternance"
  startDate: 2023-09-01
  endDate: 2024-06-30
  current: false
  skills: ["Linux", "Réseaux", "Scripting"]
  description: "..."
  ---
  ```

### 5. Certifications
- Grille de cards avec logo de l'organisme, nom, date d'obtention, badge de validation
- Organismes possibles : CompTIA, Cisco, CEH, Google, Microsoft, TryHackMe, HTB…
- Frontmatter d'une certification :
  ```yaml
  ---
  title: "CompTIA Security+"
  issuer: "CompTIA"
  issuerLogo: "./comptia.png"
  date: 2024-03-15
  credentialUrl: "https://..."
  tags: ["Sécurité", "Fondamentaux"]
  ---
  ```

### 6. Contact
- Formulaire simple (nom, email, message) — intégration Formspree ou Netlify Forms
- Liens sociaux : LinkedIn, GitHub, TryHackMe, HackTheBox
- Email affiché en mode "encodé" pour anti-spam visuel

---

## Conventions de code

- Langue du code : **anglais** (variables, fonctions, composants)
- Langue du contenu affiché : **français** (textes UI, commentaires)
- Composants Astro en PascalCase : `ProjectCard.astro`
- Utilitaires TS en camelCase : `formatDate.ts`
- Classes Tailwind en priorité, CSS custom uniquement pour les effets visuels complexes
- Pas de framework JS lourd (React/Vue) sauf besoin explicite d'interactivité avancée
- Utiliser les **Content Collections** d'Astro pour projets, expériences et certifications
- TypeScript activé (`strict: true`)

---

## Commandes

```bash
pnpm install          # Installation des dépendances
pnpm dev              # Serveur de développement (localhost:4321)
pnpm build            # Build de production
pnpm preview          # Prévisualisation du build
pnpm astro add        # Ajouter une intégration Astro
```

---

## Intégrations Astro à installer

```bash
pnpm astro add tailwind
pnpm astro add mdx
pnpm astro add sitemap
pnpm add astro-icon
pnpm add @astrojs/rss          # optionnel : flux RSS des projets
```

---

## SEO & Performance

- `<meta>` tags complets dans `BaseLayout.astro`
- `og:image` généré pour chaque page de projet
- Score Lighthouse cible : **> 95** sur toutes les métriques
- Images optimisées via `<Image />` d'Astro
- Lazy loading sur les cards hors viewport

---

## Accessibilité

- Contraste WCAG AA minimum respecté (vérifier le vert néon sur fond sombre)
- Focus visible sur tous les éléments interactifs
- `aria-label` sur les icônes seules
- Navigation clavier complète

---

## À faire (TODO)

- [ ] Intégrer le logo fourni par le propriétaire (`src/assets/logo.svg`)
- [ ] Remplir les fichiers de contenu (projets, expériences, certifications)
- [ ] Choisir la plateforme de déploiement (Vercel / Netlify)
- [ ] Configurer le formulaire de contact
- [ ] Ajouter une page 404 thématisée
- [ ] Ajouter un mode "scan" animé sur le Hero (optionnel)
- [ ] Internationalisation FR/EN (optionnel)

---

## Notes pour Claude Code

- Toujours conserver le thème sombre cybersécurité, ne jamais utiliser un fond blanc
- Les effets visuels (glitch, neon, scanlines) sont intentionnels et font partie de l'identité
- Prioriser la lisibilité du contenu malgré les effets visuels
- Le logo sera ajouté plus tard — laisser un emplacement `<!-- LOGO -->` commenté dans le Header si non disponible
- Chaque nouvelle section doit être responsive mobile-first
- Les animations doivent respecter `prefers-reduced-motion`
