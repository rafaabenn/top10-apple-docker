// Classe Song : représente UNE chanson du Top 10.
// C'est un simple objet de données (pas de méthodes) : AppleProvider
// en crée une par chanson reçue d'Apple, puis server.js les affiche.
class Song {
    constructor(rank, title, artist, image){
        this.rank = rank;       // position dans le classement (1 à 10)
        this.title = title;     // titre de la chanson
        this.artist = artist;   // nom de l'artiste
        this.image = image;     // URL de la pochette (image 100x100)
    }
}

//rendre la classe utilisable dans les autres fichiers
module.exports = Song;
