const express = require('express');   // 1. on charge Express
const AppleProvider = require('./providers/AppleProvider');

const app = express();                // 2. on crée l'application (le serveur)
const provider = new AppleProvider();

// Route / : la page avec le tableau
app.get('/', async(req, res) => {
    let chansons;
    try {
        chansons = await provider.getTopSongs();
    } catch (erreur){
        console.error('Erreur :', erreur.message);
        return res.status(502).send('<h1>Chansons indisponibles</h1><p>' + erreur.message + '</p>');
    }

    const lignes = chansons.map((s) => `
    <tr>
      <td>${s.rank}</td>
      <td><img src="${s.image}" width="50"></td>
      <td>${s.title}</td>
      <td>${s.artist}</td>
    </tr>
    `).join('');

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
        res.json(await provider.getTopSongs());
    } catch(erreur){
        res.status(502).json({ erreur: erreur.message });
    }
});


// le serveur écoute sur le port 3000
app.listen(3000, () => {
  console.log('Serveur démarré sur http://localhost:3000');
});

