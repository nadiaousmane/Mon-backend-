# TP N°3 — Mon Premier Back-End avec Node.js & Express

**Cours : INFOTEL IC3 — Frameworks Back-End**
**École Nationale Supérieure Polytechnique de Maroua**

---

## Structure du projet

```
mon-backend/
├── server.js         ← Fichier principal du serveur
├── package.json      ← Configuration npm
├── node_modules/     ← Dépendances (généré par npm)
└── README.md         ← Ce fichier
```

---

## Lancer le serveur

```bash
# 1. Installer les dépendances (une seule fois)
npm install

# 2. Démarrer le serveur
node server.js
```

Le serveur tourne sur **http://localhost:5000**

---

## Tester avec Thunder Client (VS Code)

Thunder Client est une extension VS Code qui remplace Postman.
Installez-la depuis l'onglet Extensions de VS Code (chercher "Thunder Client").

---

## Les routes disponibles (CRUD complet)

### 1. GET /api/articles — Lire tous les articles

| Champ      | Valeur                              |
|------------|-------------------------------------|
| Méthode    | `GET`                               |
| URL        | `http://localhost:5000/api/articles` |
| Body       | *(aucun)*                           |

**Réponse attendue (200 OK) :**
```json
{
  "succes": true,
  "nombre": 3,
  "donnees": [
    { "id": 1, "titre": "Introduction à Node.js", ... },
    ...
  ]
}
```

---

### 2. GET /api/articles/:id — Lire un article par ID

| Champ      | Valeur                                  |
|------------|-----------------------------------------|
| Méthode    | `GET`                                   |
| URL        | `http://localhost:5000/api/articles/1`  |
| Body       | *(aucun)*                               |

**Réponse si trouvé (200 OK) :**
```json
{
  "succes": true,
  "donnees": { "id": 1, "titre": "Introduction à Node.js", ... }
}
```

**Réponse si non trouvé (404 Not Found) :**
```json
{
  "succes": false,
  "message": "Aucun article trouvé avec l'ID 99"
}
```

---

### 3. POST /api/articles — Créer un nouvel article

| Champ        | Valeur                                |
|--------------|---------------------------------------|
| Méthode      | `POST`                                |
| URL          | `http://localhost:5000/api/articles`  |
| Content-Type | `application/json`                    |
| Body (JSON)  | voir ci-dessous                       |

**Body à envoyer :**
```json
{
  "titre": "Mon nouvel article",
  "contenu": "Voici le contenu de mon article créé via l'API.",
  "auteur": "Votre Nom"
}
```

**Réponse (201 Created) :**
```json
{
  "succes": true,
  "message": "Article ajouté avec succès !",
  "donnees": { "id": 4, "titre": "Mon nouvel article", ... }
}
```

---

### 4. PUT /api/articles/:id — Modifier un article

| Champ        | Valeur                                  |
|--------------|-----------------------------------------|
| Méthode      | `PUT`                                   |
| URL          | `http://localhost:5000/api/articles/1`  |
| Content-Type | `application/json`                      |

**Body à envoyer (seuls les champs à modifier) :**
```json
{
  "titre": "Titre modifié",
  "contenu": "Nouveau contenu mis à jour."
}
```

---

### 5. DELETE /api/articles/:id — Supprimer un article

| Champ      | Valeur                                  |
|------------|-----------------------------------------|
| Méthode    | `DELETE`                                |
| URL        | `http://localhost:5000/api/articles/2`  |
| Body       | *(aucun)*                               |

**Réponse (200 OK) :**
```json
{
  "succes": true,
  "message": "Article \"Express.js pour les débutants\" supprimé avec succès !"
}
```

---

## Rappel des notions du cours

| Concept       | Description |
|---------------|-------------|
| **Node.js**   | Environnement qui exécute JavaScript sur le serveur |
| **Express**   | Framework minimaliste pour créer des serveurs et router des API |
| **Middleware**| Fonction intermédiaire traitant la requête avant la réponse finale |
| **req.params**| Paramètres dans l'URL → `/articles/:id` |
| **req.body**  | Données JSON envoyées dans le corps de la requête (POST/PUT) |
| **res.status()**| Définit le code HTTP de la réponse (200, 201, 404…) |

### Codes HTTP importants

| Code | Signification  |
|------|---------------|
| 200  | OK             |
| 201  | Created        |
| 400  | Bad Request    |
| 404  | Not Found      |
| 500  | Server Error   |
