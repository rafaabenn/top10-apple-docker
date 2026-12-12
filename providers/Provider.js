// Classe abstraite : ce qui est COMMUN à toutes les sources de chansons
class Provider {
  constructor(name) {
    // interdit de faire "new Provider()" directement : seulement ses enfants
    if (new.target === Provider) {
      throw new Error('Provider est une classe abstraite');
    }
    this.name = name;
    this.cacheDuree = 10 * 60 * 1000;   // 10 minutes, en millisecondes
    this.cache = null;                  // les chansons gardées en mémoire
    this.cacheDate = 0;                 // quand on les a reçues
  }

  // Méthode appelée par le serveur : utilise le cache si possible
  async getTopSongs() {
    const age = Date.now() - this.cacheDate;

    // 1. si on a des chansons de moins de 10 minutes, on les renvoie directement
    if (this.cache && age < this.cacheDuree) {
      console.log(`[${this.name}] chansons depuis le cache`);
      return this.cache;
    }

    // 2. sinon, on demande à la source (Apple, Spotify…)
    try {
      const chansons = await this.fetchTopSongs();
      console.log(`[${this.name}] chansons reçues de la source`);
      this.cache = chansons;
      this.cacheDate = Date.now();
      return chansons;
    } catch (erreur) {
      console.error(`[${this.name}] erreur : ${erreur.message}`);
      // 3. si la source est en panne mais qu'on a une ancienne liste, on la renvoie
      if (this.cache) return this.cache;
      throw erreur;
    }
  }

  // À écrire dans chaque enfant (AppleProvider, SpotifyProvider…)
  async fetchTopSongs() {
    throw new Error('fetchTopSongs() doit être écrite dans le provider');
  }
}

module.exports = Provider;