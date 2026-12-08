# SmartStage

Consultation d'offres de stage : interface React, API NestJS et base MySQL.

[![React](https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white)](https://react.dev)
[![NestJS](https://img.shields.io/badge/NestJS-11-E0234E?logo=nestjs&logoColor=white)](https://nestjs.com)
[![MySQL](https://img.shields.io/badge/MySQL-8-4479A1?logo=mysql&logoColor=white)](https://www.mysql.com)
[![Prisma](https://img.shields.io/badge/Prisma-6-2D3748?logo=prisma&logoColor=white)](https://www.prisma.io)

## Auteurs

| Nom | Prénom |
| --- | --- |
| KANAR | Khalid |
| MARNOUN | Saad |
| YAOUNI | Basma |

## Structure

```text
SmartStage
├── smartstage/        Interface React (Vite)
├── smartstage-api/    API NestJS (Prisma)
├── mysql2-demo/       Exemple de lecture MySQL avec mysql2
└── database/          Script de création de la base
```

L'interface appelle `http://localhost:3000/stages`. L'API lit la table `stages`.

## Prérequis

- Node.js
- npm et pnpm
- MySQL

## 1. Base de données

```bash
mysql -u root -p < database/smartstage.sql
```

Le script crée la base `smartstage`, la table `stages` et des offres d'exemple.

## 2. API

Dans `smartstage-api` :

```bash
copy .env.example .env
pnpm install
pnpm exec prisma generate
pnpm run start:dev
```

Renseigner dans `.env` l'utilisateur, le mot de passe et le port MySQL. Ce fichier reste local.

L'API écoute sur [http://localhost:3000](http://localhost:3000).

## 3. Interface

Dans `smartstage` :

```bash
npm install
npm run dev
```

Ouvrir [http://localhost:5173](http://localhost:5173).

## 4. Démo mysql2

Dans `mysql2-demo`, aligner `host`, `port`, `user`, `password` et `database` dans `test-sql.js` avec la base locale, puis :

```bash
npm install
node test-sql.js
```

Le script affiche les lignes de la table `stages`.
