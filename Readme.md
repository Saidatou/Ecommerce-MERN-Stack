# 🛒 MERN eCommerce

Application e-commerce full-stack développée avec la stack **MERN** (MongoDB, Express, React, Node.js) et **Tailwind CSS**, avec un espace client et un back-office d'administration.

---

## 🚀 Fonctionnalités

### 👤 Côté client
- [x] Inscription et connexion (JWT, mots de passe hachés avec bcrypt)
- [x] Routes protégées (pages réservées aux utilisateurs connectés)
- [x] Page d'accueil : bannière, produits mis en avant, derniers produits
- [x] Boutique par catégorie avec filtres (sous-catégories, marques)
- [x] Fiche produit dynamique (galerie d'images, prix, prix remisé)
- [ ] Panier *(interface réalisée, logique à venir)*
- [ ] Commande / paiement *(interface réalisée, logique à venir)*
- [ ] Espace « Mon compte » : profil, commandes, adresse de facturation, mot de passe *(interfaces réalisées, connexion à l'API à venir)*

### 🛠️ Côté administrateur
- [x] Connexion administrateur séparée
- [x] Tableau de bord
- [x] Gestion des **catégories** (créer, lister, modifier, supprimer)
- [x] Gestion des **sous-catégories**
- [x] Gestion des **marques**
- [x] Gestion des **produits** : prix, remise, stock, SKU, description (éditeur riche), statut, produit mis en avant
- [x] Upload d'images produits sur **Cloudinary** (ajout, galerie, suppression)
- [ ] Gestion des commandes et des utilisateurs

---

## 🛠️ Technologies utilisées

**Frontend**
- React 19 + Vite
- Tailwind CSS 4
- React Router 7
- Axios
- React Hook Form
- React Hot Toast (notifications)
- Jodit (éditeur de texte riche)
- React Icons, Moment.js

**Backend**
- Node.js + Express 5
- MongoDB + Mongoose
- JSON Web Token (authentification)
- bcrypt (hachage des mots de passe)
- Multer + Cloudinary (gestion des images)

---

## 📁 Structure du projet

```
Ecommerce-MERN-Stack/
├── backend/
│   └── src/
│       ├── config/          # Connexion MongoDB
│       ├── controllers/     # Logique métier (client + admin)
│       ├── helpers/         # Upload Cloudinary
│       ├── middlewares/     # JWT, Multer
│       ├── models/          # User, Product, Category, SubCategory, Brand
│       └── routes/          # Routes API (client + admin)
├── frontend/
│   └── src/
│       ├── common/          # Instances Axios, routes protégées
│       ├── components/      # Header, Footer, Hero, listes de produits
│       ├── context/         # Contextes d'authentification (client / admin)
│       └── pages/           # Pages client, compte et back-office admin
└── README.md
```

---

## 🔌 API (aperçu)

| Préfixe | Rôle |
|---|---|
| `/api/v1/auth` | Inscription / connexion client |
| `/api/v1/home` | Produits, catégories, sous-catégories, marques (public) |
| `/api/v1/admin/auth` | Connexion administrateur |
| `/api/v1/admin/categories` | CRUD catégories |
| `/api/v1/admin/sub-categories` | CRUD sous-catégories |
| `/api/v1/admin/brands` | CRUD marques |
| `/api/v1/admin/products` | CRUD produits + images |

---

## ⚙️ Installation

### Prérequis
- [Node.js](https://nodejs.org/) 18 ou supérieur
- Une base [MongoDB](https://www.mongodb.com/) (locale ou Atlas)
- Un compte [Cloudinary](https://cloudinary.com/) (gratuit) pour les images

### 1. Cloner le dépôt
```bash
git clone https://github.com/Saidatou/Ecommerce-MERN-Stack.git
cd Ecommerce-MERN-Stack
```

### 2. Backend
```bash
cd backend
npm install
```

Créer un fichier `.env` dans `backend/` :
```env
PORT=8000
MONGODB_URI=votre_url_mongodb
ACCESS_TOKEN_SECRET=votre_cle_secrete
ACCESS_TOKEN_EXPIRY=1d
CLOUDINARY_CLOUD_NAME=votre_cloud_name
CLOUDINARY_API_KEY=votre_api_key
CLOUDINARY_API_SECRET=votre_api_secret
```

```bash
npm run dev
```

### 3. Frontend
```bash
cd ../frontend
npm install
npm run dev
```

L'application est accessible sur `http://localhost:5173`.

---



## 👩‍💻 Auteure

**Saïdatou BABA-TOHEROU**
- GitHub : [@Saidatou](https://github.com/Saidatou)
- LinkedIn : [Saïdatou BABA-TOHEROU](https://www.linkedin.com/in/sa%C3%AFdatou-baba-toherou-b99a81209/)