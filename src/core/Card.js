export class Card {
  constructor({ id, data = {}, faceUp = false, backImage = null, backColor = null }) {
    this.id = id;
    this.data = data;  // contenu libre : { title, image, description, ... }
    this.faceUp = faceUp;
    this.backImage = backImage; // URL de l'image au dos (dimensions libres)
    this.backColor = backColor; // couleur de fond au dos (complète l'image si contain)
  }

  flip() {
    this.faceUp = !this.faceUp;
    return this;
  }

  clone() {
    return new Card({ id: this.id, data: structuredClone(this.data), faceUp: this.faceUp, backImage: this.backImage, backColor: this.backColor });
  }
}
