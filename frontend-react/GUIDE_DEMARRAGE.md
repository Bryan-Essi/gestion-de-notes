# 🚀 GUIDE DE DÉMARRAGE - Frontend React

## Installation

```bash
cd "c:\Users\vladimir\Documents\gestion de notes\frontend-react"
npm install
```

## Lancement

```bash
npm run dev
```

➡️ **http://localhost:4300**

## Connexion

**Admin** : `admin` / `adminpass`

## Vérifications Backend

Assurez-vous que le backend est lancé :
- ✅ Backend sur **http://localhost:8088**
- ✅ Base PostgreSQL active (port 5433)
- ✅ Compte admin créé automatiquement

## Test Rapide

1. Ouvrir http://localhost:4300
2. Cliquer "Admin" (bouton test)
3. Se connecter
4. Explorer le menu latéral

## Fonctionnalités Disponibles

### Admin
- ✅ Gestion utilisateurs (créer/modifier/supprimer)
- ✅ Export Excel (notes, utilisateurs)
- ✅ Rapports

### Enseignant
- ✅ Saisie notes
- ✅ Consultation étudiants

### Étudiant
- ✅ Consultation notes
- ✅ Dashboard avec graphiques
- ✅ Téléchargement relevé PDF
- ✅ Moyennes automatiques

## Problèmes Courants

**Erreur connexion backend** :
```bash
# Vérifier backend
cd "c:\Users\vladimir\Documents\gestion de notes\gestion_des_notes"
mvn spring-boot:run
```

**Port 4300 occupé** :
Modifier `vite.config.js` ligne 10

**Styles non appliqués** :
```bash
npm install -D tailwindcss postcss autoprefixer
npm run dev
```

## Structure

```
src/
├── api/          # 8 services API
├── components/   # 10 composants
├── pages/        # 10 pages
├── contexts/     # AuthContext
└── routes/       # Navigation
```

## Commandes

```bash
npm run dev      # Développement
npm run build    # Production
npm test         # Tests
```

Bon développement ! 🎉
