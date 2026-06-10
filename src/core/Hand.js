export class Hand {
  constructor(playerId) {
    this.playerId = playerId;
    this._cards = [];
  }

  get cards() { return this._cards; }
  get size() { return this._cards.length; }
  get isEmpty() { return this._cards.length === 0; }

  addCard(card) {
    this._cards.push(card);
    return this;
  }

  addCards(cards) {
    cards.forEach(c => this.addCard(c));
    return this;
  }

  removeCard(cardId) {
    const idx = this._cards.findIndex(c => c.id === cardId);
    if (idx === -1) return null;
    return this._cards.splice(idx, 1)[0];
  }

  hasCard(cardId) {
    return this._cards.some(c => c.id === cardId);
  }

  clear() {
    const cards = [...this._cards];
    this._cards = [];
    return cards;
  }
}
