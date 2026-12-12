# TP1 – Top 10 Apple Music dans un conteneur Docker

**Auteur :** BENNOUR RAFAA
**Module :** ILISI 2 – Virtualisation

## Description
Application web qui affiche le **Top 10 des chansons les plus écoutées sur Apple Music**
sous forme de tableau (rang, pochette, titre, artiste).

Le backend (Node.js / Express) récupère les données depuis le **flux JSON public d'Apple**,
les convertit dans un format commun (`Song`) et génère la page HTML.
Un **cache de 10 minutes** évite d'interroger Apple à chaque visite.

L'application s'exécute dans **un seul conteneur Docker**.

## Technologies
- Node.js et Express (backend)
- Docker
- Source des données : flux JSON d'Apple Music

## Structure du projet
```
top10-apple/
├── Dockerfile            Recette de construction de l'image Docker
├── .dockerignore         Fichiers à ne pas copier dans l'image
├── .gitignore            Fichiers à ne pas envoyer sur GitHub
├── package.json          Informations du projet et dépendances (Express)
├── server.js             Serveur Express : routes / et /api/songs
├── providers/
│   ├── Provider.js       Classe abstraite : cache et gestion des erreurs
│   ├── AppleProvider.js  Récupère le Top 10 depuis le flux JSON d'Apple
│   └── Song.js           Modèle d'une chanson (rang, titre, artiste, image)
└── docs/
    └── classes.puml      Diagramme de classes (PlantUML)
```
## Lancer le projet
### Prérequis
- Docker Desktop installé et démarré

### 1. Récupérer le projet
```bash
git clone https://github.com/VOTRE-PSEUDO/top10-apple-docker.git
cd top10-apple-docker
```

### 2. Construire l'image
```bash
docker build -t top10-apple .
```

### 3. Lancer le conteneur
```bash
docker run -d -p 3000:3000 --name top10 top10-apple
```

### 4. Ouvrir l'application
- Page web : http://localhost:3000
- Données JSON : http://localhost:3000/api/songs

### Voir les logs / arrêter
```bash
docker logs top10      # messages du serveur (cache, erreurs…)
docker rm -f top10     # arrêter et supprimer le conteneur
```
## Utilisation
- Page web : http://localhost:3000
- Données JSON : http://localhost:3000/api/songs