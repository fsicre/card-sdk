export class Deck {
  constructor(name = 'deck', cards = []) {
    this.name = name;
    this._cards = [...cards];
  }

  get cards() { return this._cards; }
  get size() { return this._cards.length; }
  get isEmpty() { return this._cards.length === 0; }
  get top() { return this._cards[0] ?? null; }
  get bottom() { return this._cards[this._cards.length - 1] ?? null; }

  // Fisher-Yates in-place
  shuffle() {
    for (let i = this._cards.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [this._cards[i], this._cards[j]] = [this._cards[j], this._cards[i]];
    }
    return this;
  }

  draw(n = 1) {
    return this._cards.splice(0, Math.min(n, this._cards.length));
  }

  drawOne() {
    return this.draw(1)[0] ?? null;
  }

  addTop(card) {
    this._cards.unshift(card);
    return this;
  }

  addBottom(card) {
    this._cards.push(card);
    return this;
  }

  // Déplace une carte depuis ce deck vers targetDeck (par défaut en haut)
  transfer(card, targetDeck, position = 'top') {
    const idx = this._cards.findIndex(c => c.id === card.id);
    if (idx === -1) return false;
    const [removed] = this._cards.splice(idx, 1);
    position === 'bottom' ? targetDeck.addBottom(removed) : targetDeck.addTop(removed);
    return true;
  }

  reset(cards) {
    this._cards = [...cards];
    return this;
  }
}
