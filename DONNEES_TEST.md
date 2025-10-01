# Données de Test - Gestion de Notes

## Utilisateurs Créés

### Administrateur
- **Username**: `admin`
- **Password**: `admin123`
- **Email**: `admin@example.com`
- **Rôle**: ADMIN

### Enseignants
1. **Username**: `enseignant1`
   - **Password**: `ens123`
   - **Email**: `enseignant1@example.com`
   - **Teacher ID**: `T001`
   - **Rôle**: TEACHER

2. **Username**: `enseignant2`
   - **Password**: `ens123`
   - **Email**: `enseignant2@example.com`
   - **Teacher ID**: `T002`
   - **Rôle**: TEACHER

### Étudiants
1. **Username**: `etudiant1`
   - **Password**: `etud123`
   - **Email**: `etudiant1@example.com`
   - **Student ID**: `S001`
   - **Rôle**: STUDENT

2. **Username**: `etudiant2`
   - **Password**: `etud123`
   - **Email**: `etudiant2@example.com`
   - **Student ID**: `S002`
   - **Rôle**: STUDENT

3. **Username**: `etudiant3`
   - **Password**: `etud123`
   - **Email**: `etudiant3@example.com`
   - **Student ID**: `S003`
   - **Rôle**: STUDENT

## Instructions pour Créer les Utilisateurs

### Via l'Interface Admin (Recommandé)
1. Connectez-vous avec le compte admin
2. Allez dans "Utilisateurs"
3. Cliquez sur "Ajouter Utilisateur"
4. Remplissez les informations selon les données ci-dessus

### Via API (cURL)

#### Créer un Enseignant
```bash
curl -X POST http://localhost:8088/api/teachers \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_ADMIN_TOKEN" \
  -d '{
    "username": "enseignant1",
    "password": "ens123",
    "firstname": "Jean",
    "lastname": "Dupont",
    "email": "enseignant1@example.com",
    "teacherIdNum": "T001"
  }'
```

#### Créer un Étudiant
```bash
curl -X POST http://localhost:8088/api/students \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_ADMIN_TOKEN" \
  -d '{
    "username": "etudiant2",
    "password": "etud123",
    "firstname": "Marie",
    "lastname": "Martin",
    "email": "etudiant2@example.com",
    "studentIdNum": "S002"
  }'
```

## Classes et Matières Suggérées

### Classes
1. **Classe L1 Informatique**
   - Code: `L1-INFO`
   - Niveau: Licence 1

2. **Classe L2 Informatique**
   - Code: `L2-INFO`
   - Niveau: Licence 2

### Matières
1. **Programmation Java**
   - Code: `PROG-JAVA`
   - Coefficient: 3

2. **Base de Données**
   - Code: `BDD`
   - Coefficient: 3

3. **Algorithmique**
   - Code: `ALGO`
   - Coefficient: 2

4. **Mathématiques**
   - Code: `MATH`
   - Coefficient: 2

## Inscriptions Suggérées

### Étudiant 1 (S001)
- Classe: L1-INFO
- Matières: PROG-JAVA, BDD, ALGO, MATH

### Étudiant 2 (S002)
- Classe: L1-INFO
- Matières: PROG-JAVA, BDD, ALGO

### Étudiant 3 (S003)
- Classe: L2-INFO
- Matières: PROG-JAVA, BDD

## Notes Suggérées

### Pour Étudiant 1 (S001)
- PROG-JAVA: 15/20
- BDD: 16/20
- ALGO: 14/20
- MATH: 13/20

### Pour Étudiant 2 (S002)
- PROG-JAVA: 12/20
- BDD: 14/20
- ALGO: 11/20

### Pour Étudiant 3 (S003)
- PROG-JAVA: 17/20
- BDD: 18/20

## Vérification

Après avoir créé les données de test, vérifiez que :
1. ✅ Tous les utilisateurs peuvent se connecter
2. ✅ Les étudiants voient leurs notes
3. ✅ Les étudiants voient leurs matières
4. ✅ Les enseignants peuvent saisir des notes
5. ✅ L'admin peut générer des rapports
6. ✅ Le relevé PDF fonctionne pour les étudiants
