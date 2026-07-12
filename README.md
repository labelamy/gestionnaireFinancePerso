# 💰 Gestionnaire de Finances Personnelles

Application web de gestion de finances personnelles développée avec le stack **MERN** (MongoDB, Express.js, React, Node.js).

L'objectif est de permettre à un utilisateur de suivre ses revenus, ses dépenses et ses budgets mensuels à travers un tableau de bord clair et interactif.

---

# Fonctionnalités

## Authentification

- Inscription
- Connexion
- Déconnexion
- Authentification JWT
- Protection des routes

---

## Transactions

Gestion complète des transactions :

- Ajouter une transaction
- Modifier une transaction
- Supprimer une transaction
- Afficher toutes les transactions
- Transactions liées uniquement à l'utilisateur connecté

Chaque transaction possède :

- Type (Revenu ou Dépense)
- Montant
- Catégorie
- Description
- Date

---

## Budgets

Gestion des budgets mensuels.

Fonctionnalités :

- Ajouter un budget
- Modifier un budget
- Supprimer un budget
- Consulter les budgets du mois

Chaque budget contient :

- Catégorie
- Limite
- Mois
- Année

---

## Dashboard

Le tableau de bord affiche :

### Cartes de synthèse

- 💰 Solde
- 📈 Revenus
- 📉 Dépenses
- 📊 Budget du mois

Toutes les statistiques sont calculées pour le mois courant.

---

### Dernières transactions

Affichage des 5 transactions les plus récentes.

---

### Progression des budgets

Affichage de la consommation de chaque budget sous forme de barre de progression.

Exemple :

```
Alimentation

████████░░░░

240 € / 300 €
```

---

### Répartition des dépenses

Graphique circulaire réalisé avec **Recharts** représentant les dépenses par catégorie.

---

# Architecture

```
client/
│
├── components/
│   ├── BudgetProgress.jsx
│   ├── DashboardCard.jsx
│   ├── ExpenseChart.jsx
│   ├── Layout.jsx
│   ├── Sidebar.jsx
│   ├── Header.jsx
│   ├── TransactionForm.jsx
│   ├── TransactionRow.jsx
│   └── TransactionTable.jsx
│
├── context/
│   ├── AuthContext.jsx
│   ├── BudgetContext.jsx
│   └── TransactionContext.jsx
│
├── pages/
│   ├── Dashboard.jsx
│   ├── Login.jsx
│   ├── Register.jsx
│   ├── Budgets.jsx
│   ├── Transactions.jsx
│   └── Profile.jsx
│
└── services/
    ├── budgetService.js
    └── transactionService.js
```

---

# Backend

```
server/
│
├── controllers/
│
├── middleware/
│
├── models/
│
├── routes/
│
├── constants/
│
└── config/
```

---

# Technologies utilisées

## Frontend

- React 19
- React Router
- Axios
- Context API
- Recharts
- CSS

---

## Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcrypt

---

# API

## Auth

```
POST /api/auth/register
POST /api/auth/login
GET  /api/auth/profile
```

---

## Transactions

```
GET    /api/transactions
POST   /api/transactions
PUT    /api/transactions/:id
DELETE /api/transactions/:id
```

---

## Budgets

```
GET    /api/budget
POST   /api/budget
PUT    /api/budget/:id
DELETE /api/budget/:id
```

---

# Calculs du Dashboard

Le Dashboard calcule automatiquement :

- Solde
- Revenus du mois
- Dépenses du mois
- Budget du mois
- Dernières transactions
- Dépenses par catégorie
- Progression des budgets

---

# Sécurité

- Authentification JWT
- Middleware de protection
- Les utilisateurs ne peuvent accéder qu'à leurs propres données
- Budgets et transactions sont associés à l'utilisateur connecté

---

# Améliorations prévues

- Recherche de transactions
- Filtres par catégorie
- Filtres par période
- Comparaison avec le mois précédent
- Objectif d'épargne
- Notifications de dépassement de budget
- Export PDF
- Export Excel
- Mode sombre
- Responsive mobile
- Tableau de bord avancé
- Prévisions financières
- Statistiques annuelles

---

# Installation

## Backend

```bash
cd server
npm install
npm run dev
```

---

## Frontend

```bash
cd client
npm install
npm run dev
```

---

# Variables d'environnement

Créer un fichier `.env`

```
PORT=5000
MONGO_URI=Votre_URI_MongoDB
JWT_SECRET=Votre_Secret
```

---

# Auteur

Projet réalisé dans le cadre d'un apprentissage du développement Full Stack avec le stack MERN.

Développé avec :

- React
- Node.js
- Express
- MongoDB
