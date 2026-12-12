class Song {
    constructor(rank, title, artist, image){
        this.rank = rank;
        this.title = title;
        this.artist = artist;
        this.image = image;
    }
}

//rendre la classe utilisable dans les autres fichiers
module.exports = Song; 