const Song = require('./Song');

// Le provider Apple : récupère le Top 10 depuis le flux JSON d'Apple
class AppleProvider {
  constructor() {
    this.url = 'https://rss.marketingtools.apple.com/api/v2/us/music/most-played/10/songs.json';
    this.cacheDuree = 10 * 60 * 1000;   // 10 minutes
    this.cache = null;                  // les chansons gardées en mémoire
    this.cacheDate = 0;                 // quand on les a reçues
  }

  // Méthode appelée par le serveur : utilise le cache si possible
  async getTopSongs() {
    // âge du cache = temps écoulé depuis la dernière réception
    const age = Date.now() - this.cacheDate;
    // cache rempli et encore récent (< 10 min) : pas besoin d'appeler Apple
    if (this.cache && age < this.cacheDuree) {
      console.log('[apple] chansons depuis le cache');
      return this.cache;
    }

    try {
      const chansons = await this.fetchTopSongs();
      console.log('[apple] chansons reçues de Apple');
      // on met à jour le cache avec la nouvelle liste et l'heure actuelle
      this.cache = chansons;
      this.cacheDate = Date.now();
      return chansons;
    } catch (erreur) {
      console.error('[apple] erreur :', erreur.message);
      if (this.cache) return this.cache;   // ancienne liste en secours
      throw erreur;                        // pas de cache : server.js renverra une erreur 502
    }
  }

  // Va chercher le JSON chez Apple et le convertit en liste de Song
  async fetchTopSongs() {
    // fetch est intégré à Node.js (version 18 et plus) : pas besoin de bibliothèque
    const response = await fetch(this.url);
    // code HTTP différent de 2xx (ex. 404, 500) : on le traite comme une erreur
    if (!response.ok) {
      throw new Error('Apple a répondu avec le code ' + response.status);
    }
    const donnees = await response.json();
    // les chansons sont dans donnees.feed.results, déjà triées par classement :
    // la position dans le tableau (index + 1) donne donc le rang
    return donnees.feed.results.map((c, index) =>
      new Song(index + 1, c.name, c.artistName, c.artworkUrl100)
    );
  }
}

module.exports = AppleProvider;