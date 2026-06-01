const express = require('express');
const app = express();
const PORT = 5000;

app.use(express.json());

app.use((req, res, next) => {
  const maintenant = new Date().toLocaleTimeString('fr-FR');
  console.log(`[${maintenant}] ${req.method} ${req.url}`);
  next(); // Passe au prochain middleware ou à la route
});

let articles = [
  {
    id: 1,
    titre: "Introduction à Node.js",
    contenu: "Node.js permet d'exécuter du JavaScript côté serveur.",
    auteur: "Yves Hermann",
    date: "2026-05-01"
  },
  {
    id: 2,
    titre: "Express.js pour les débutants",
    contenu: "Express est un framework minimaliste qui simplifie la création d'API REST.",
    auteur: "Jean Dupont",
    date: "2026-05-10"
  },
  {
    id: 3,
    titre: "Les middlewares expliqués",
    contenu: "Les middlewares sont des fonctions intermédiaires qui traitent la requête avant la réponse finale.",
    auteur: "Marie Curie",
    date: "2026-05-20"
  }
];

let prochainId = 4;


app.get('/', (req, res) => {
  res.json({
    message: "Bienvenue sur l'API de mon application !",
    version: "1.0.0",
    routes_disponibles: [
      "GET  /api/articles         → Liste tous les articles",
      "GET  /api/articles/:id     → Récupère un article par son ID",
      "POST /api/articles         → Crée un nouvel article",
      "PUT  /api/articles/:id     → Modifie un article existant",
      "DELETE /api/articles/:id   → Supprime un article"
    ]
  });
});

app.get('/api/articles', (req, res) => {
  res.status(200).json({
    succes: true,
    nombre: articles.length,
    donnees: articles
  });
});

app.get('/api/articles/:id', (req, res) => {
  
  const id = parseInt(req.params.id);

  const article = articles.find(a => a.id === id);

  if (!article) {
    return res.status(404).json({
      succes: false,
      message: `Aucun article trouvé avec l'ID ${id}`
    });
  }

  res.status(200).json({
    succes: true,
    donnees: article
  });
});

app.post('/api/articles', (req, res) => {
  
  const { titre, contenu, auteur } = req.body;

  if (!titre || !contenu || !auteur) {
    return res.status(400).json({
      succes: false,
      message: "Les champs 'titre', 'contenu' et 'auteur' sont obligatoires."
    });
  }

  const nouvelArticle = {
    id: prochainId++,
    titre: titre,
    contenu: contenu,
    auteur: auteur,
    date: new Date().toISOString().split('T')[0] // Date du jour au format YYYY-MM-DD
  };

  articles.push(nouvelArticle);

  console.log("Nouvel article reçu :", nouvelArticle);

  res.status(201).json({
    succes: true,
    message: "Article ajouté avec succès !",
    donnees: nouvelArticle
  });
});

app.put('/api/articles/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = articles.findIndex(a => a.id === id);

  if (index === -1) {
    return res.status(404).json({
      succes: false,
      message: `Aucun article trouvé avec l'ID ${id}`
    });
  }

  const { titre, contenu, auteur } = req.body;

  if (titre)   articles[index].titre   = titre;
  if (contenu) articles[index].contenu = contenu;
  if (auteur)  articles[index].auteur  = auteur;

  res.status(200).json({
    succes: true,
    message: "Article mis à jour avec succès !",
    donnees: articles[index]
  });
});

app.delete('/api/articles/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = articles.findIndex(a => a.id === id);

  if (index === -1) {
    return res.status(404).json({
      succes: false,
      message: `Aucun article trouvé avec l'ID ${id}`
    });
  }

  const articleSupprime = articles.splice(index, 1)[0];

  res.status(200).json({
    succes: true,
    message: `Article "${articleSupprime.titre}" supprimé avec succès !`
  });
});

app.listen(PORT, () => {
  console.log('=========================================');
  console.log(` Serveur démarré sur http://localhost:${PORT}`);
  console.log('=========================================');
  console.log(' Routes disponibles :');
  console.log(`  GET    http://localhost:${PORT}/api/articles`);
  console.log(`  GET    http://localhost:${PORT}/api/articles/:id`);
  console.log(`  POST   http://localhost:${PORT}/api/articles`);
  console.log(`  PUT    http://localhost:${PORT}/api/articles/:id`);
  console.log(`  DELETE http://localhost:${PORT}/api/articles/:id`);
  console.log('=========================================');
});
