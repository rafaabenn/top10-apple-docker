const Provider = require('./Provider');
const Song = require('./song');

// AppleProvider EST UN Provider : il hérite du cache et de la gestion d'erreur
class AppleProvider extends Provider {
  constructor() {
    super('apple');   // appelle le constructeur de Provider avec le nom "apple"
    this.url = 'https://rss.marketingtools.apple.com/api/v2/us/music/most-played/10/songs.json';
  }

  // La seule chose propre à Apple : comment aller chercher et lire ses données
  async fetchTopSongs() {
    const response = await fetch(this.url);
    if (!response.ok) {
      throw new Error('Apple a répondu avec le code ' + response.status);
    }
    const donnees = await response.json();

    return donnees.feed.results.map((c, index) =>
      new Song(index + 1, c.name, c.artistName, c.artworkUrl100)
    );
  }
}

module.exports = AppleProvider;