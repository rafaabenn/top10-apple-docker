// Point d'entrée de l'application : un petit serveur web Express
// qui affiche le Top 10 Apple Music (page HTML et API JSON).

const express = require('express');   // 1. on charge Express
const AppleProvider = require('./providers/AppleProvider');   // la classe qui parle à Apple

const app = express();                // 2. on crée l'application (le serveur)
const provider = new AppleProvider(); // un seul provider pour tout le serveur : son cache est partagé

// Route / : la page avec le tableau
app.get('/', async(req, res) => {
    let chansons;
    try {
        // on demande les chansons au provider (cache ou appel à Apple)
        chansons = await provider.getTopSongs();
    } catch (erreur){
        // Apple ne répond pas et pas de cache : on renvoie une erreur 502 (Bad Gateway)
        console.error('Erreur :', erreur.message);
        return res.status(502).send('<h1>Chansons indisponibles</h1><p>' + erreur.message + '</p>');
    }

    // on transforme chaque Song en une ligne <tr> du tableau HTML, puis on les colle ensemble
    const lignes = chansons.map((s) => `
    <tr>
      <td>${s.rank}</td>
      <td><img src="${s.image}" width="50"></td>
      <td>${s.title}</td>
      <td>${s.artist}</td>
    </tr>
    `).join('');

    // on envoie la page HTML complète au navigateur, avec les lignes insérées dans le tableau
    res.send(`
        <!DOCTYPE html>
        <html lang="fr">
        <head>
        <meta charset="UTF-8">
        <title>Top 10 Apple Music</title>
        <style>
            body { font-family: sans-serif; max-width: 700px; margin: 40px auto; }
            table { width: 100%; border-collapse: collapse; }
            th, td { padding: 8px; border-bottom: 1px solid #ddd; text-align: left; }
        </style>
        </head>
        <body>
        <h1>Top 10 Apple Music</h1>
        <table>
            <tr><th>#</th><th></th><th>Titre</th><th>Artiste</th></tr>
            ${lignes}
        </table>
        </body>
        </html>
    `)
});

// route /api/songs : les chansons en json
app.get('/api/songs', async(req, res) => {
    try{
        // res.json() convertit la liste de Song en JSON
        res.json(await provider.getTopSongs());
    } catch(erreur){
        // en cas d'échec : code 502 et message d'erreur en JSON
        res.status(502).json({ erreur: erreur.message });
    }
});


// le serveur écoute sur le port 3000 (le même que EXPOSE dans le Dockerfile)
app.listen(3000, () => {
  console.log('Serveur démarré sur http://localhost:3000');
});

