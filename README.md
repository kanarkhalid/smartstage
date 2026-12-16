# SmartStage — Gestion et consultation des offres de stage

Application web full-stack de consultation, recherche, filtrage et gestion (CRUD) des offres de stage, réalisée dans le cadre du **TP intégrateur M117 — Architecture Web pour IA** (Bachelor 2IADS, EST Béni Mellal).

[![React](https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)](https://vite.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![NestJS](https://img.shields.io/badge/NestJS-11-E0234E?logo=nestjs&logoColor=white)](https://nestjs.com)
[![Prisma](https://img.shields.io/badge/Prisma-6-2D3748?logo=prisma&logoColor=white)](https://www.prisma.io)
[![MySQL](https://img.shields.io/badge/MySQL-XAMPP-4479A1?logo=mysql&logoColor=white)](https://www.mysql.com)

## Auteur

- **KANAR Khalid** — Bachelor 2IADS, EST Béni Mellal

## Prérequis

- **Node.js 22 LTS**
- **npm** (inclus avec Node.js)
- **pnpm 10** (`npm install -g pnpm`)
- **MySQL / XAMPP** (avec Apache, MySQL et phpMyAdmin)

## Structure du dépôt

```text
smartstage/
├── frontend/                  # Application React + Vite + Tailwind CSS v4
│   ├── src/
│   │   ├── components/        # Header, StageCard et composants visuels
│   │   ├── data/              # Jeu de données simulées initiales (stages.js)
│   │   ├── services/          # Appels HTTP REST vers l'API (stageService.js)
│   │   └── App.jsx            # État, filtres, détails et formulaires CRUD
│   └── package.json
├── backend/                   # API REST NestJS 11 + Prisma 6
│   ├── prisma/
│   │   └── schema.prisma      # Modèle Stage mappé sur la table MySQL stages
│   ├── src/
│   │   ├── prisma/            # PrismaModule & PrismaService (injection DI)
│   │   ├── stages/            # StagesModule, StagesController, StagesService & DTOs
│   │   ├── app.module.ts
│   │   └── main.ts            # CORS activé pour http://localhost:5173
│   ├── .env.example           # Modèle de configuration DATABASE_URL
│   └── package.json
├── docs/                      # Schéma d'architecture Excalidraw & captures d'écran
├── .gitignore
└── README.md
```

## Architecture

Flux complet des données : **React → StagesController (NestJS) → StagesService → PrismaService → MySQL**, avec retour des réponses au format **JSON** vers l'interface React.

![Architecture SmartStage](docs/architecture-smartstage.svg)

## Base de données MySQL & Prisma

1. Démarrer **Apache** et **MySQL** dans **XAMPP**, puis ouvrir **phpMyAdmin** (`http://localhost/phpmyadmin`).
2. Créer une base de données **vide** nommée `smartstage` (interclassement `utf8mb4_unicode_ci`) sans créer de table manuellement.
3. Configurer la connexion dans `backend/.env` à partir du fichier modèle `backend/.env.example` :

```bash
cd backend
copy .env.example .env
```

Adapter `DATABASE_URL` dans `backend/.env` selon la configuration locale MySQL (port `3306` ou `3307` selon XAMPP) :

```env
DATABASE_URL="mysql://root:@localhost:3306/smartstage"
```

4. Installer les dépendances, synchroniser le modèle `Stage` défini dans `backend/prisma/schema.prisma` vers MySQL et générer le client Prisma :

```bash
pnpm install
pnpm exec prisma db push
pnpm exec prisma generate
```

*(Optionnel avec historique de migrations : `pnpm exec prisma migrate dev --name init`)*

5. Insérer les **5 offres de stage initiales** depuis l'onglet **Insérer** (ou **SQL**) de phpMyAdmin dans la table `stages` :

```sql
INSERT INTO stages (titre, entreprise, ville, domaine, duree, description) VALUES
  ('Développeur Full-Stack React / NestJS', 'TechMaroc Solutions', 'Casablanca', 'Développement Web', '3 mois', 'Participation au développement d''une plateforme web moderne avec React, Vite et NestJS, intégration d''API REST et gestion de base de données MySQL.'),
  ('Stagiaire Data Science & IA', 'Atlas Analytics', 'Rabat', 'Intelligence Artificielle', '4 mois', 'Analyse exploratoire de données, entraînement de modèles prédictifs et visualisation des résultats.'),
  ('Développeur Mobile Flutter', 'Mena Digital', 'Marrakech', 'Développement Mobile', '2 mois', 'Conception d''écrans mobiles responsives et consommation d''API REST sous Flutter.'),
  ('Ingénieur DevOps & Cloud Junior', 'CloudHorizon', 'Tanger', 'Cloud & DevOps', '3 mois', 'Conteneurisation d''applications, automatisation CI/CD et supervision des services.'),
  ('Développeur Backend Node.js / Prisma', 'BeniTech Innovation', 'Béni Mellal', 'Backend & API', '3 mois', 'Développement d''API REST sécurisées avec NestJS, Prisma ORM et MySQL.');
```

## Installation et lancement

### 1. Lancer le backend (NestJS)

```bash
cd backend
pnpm install
pnpm exec prisma generate
pnpm run start:dev
```

L'API REST est accessible sur [http://localhost:3000](http://localhost:3000).

### 2. Lancer le frontend (React + Vite)

Dans un second terminal :

```bash
cd frontend
npm install
npm run dev
```

L'interface web est accessible sur [http://localhost:5173](http://localhost:5173).

## Endpoints de l'API REST

| Méthode | Route | Description |
| --- | --- | --- |
| `GET` | `/stages` | Liste de toutes les offres de stage |
| `GET` | `/stages/:id` | Détails d'une offre par identifiant (404 si introuvable) |
| `GET` | `/stages/ville/:ville` | Filtrage des offres par ville |
| `POST` | `/stages` | Création d'une nouvelle offre de stage |
| `PATCH` | `/stages/:id` | Modification d'une offre existante (404 si introuvable) |
| `DELETE` | `/stages/:id` | Suppression d'une offre existante (404 si introuvable) |

## Captures d'écran

### Liste des offres de stage
![Liste des offres de stage dans SmartStage](docs/liste-offres.png)

### Recherche par titre et filtrage par ville
![Recherche par titre et filtrage par ville dans SmartStage](docs/recherche-filtre-ville.png)

### Consultation des détails d'une offre
![Vue détaillée d'une offre de stage sélectionnée](docs/details-offre.png)

### Formulaire d'ajout d'une offre
![Formulaire de création d'une nouvelle offre de stage](docs/formulaire-creation.png)

### Formulaire de modification d'une offre
![Formulaire de modification d'une offre de stage existante](docs/formulaire-modification.png)

### Confirmation avant suppression
![Boîte de dialogue de confirmation avant suppression d'une offre](docs/suppression-confirmation.png)

### Gestion d'erreur lorsque le serveur est indisponible
![Message d'erreur affiché lorsque l'API backend est inaccessible](docs/gestion-erreur-serveur.png)

### Synchronisation Prisma et démarrage des routes NestJS
![Modèle schema.prisma et synchronisation vers MySQL avec Prisma](docs/prisma-schema-push.png)

![Routes REST exposées par NestJS au démarrage du backend](docs/backend-routes-nestjs.png)
