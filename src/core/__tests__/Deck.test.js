import { describe, it, expect } from 'vitest';
import { Card } from '../Card.js';
import { Deck } from '../Deck.js';

function makeCards(n) {
  return Array.from({ length: n }, (_, i) => new Card({ id: `c${i}` }));
}

describe('Deck — propriétés de base', () => {
  it('démarre vide par défaut', () => {
    const deck = new Deck();
    expect(deck.size).toBe(0);
    expect(deck.isEmpty).toBe(true);
    expect(deck.top).toBeNull();
    expect(deck.bottom).toBeNull();
  });

  it('expose name et cards', () => {
    const cards = makeCards(2);
    const deck = new Deck('pioche', cards);
    expect(deck.name).toBe('pioche');
    expect(deck.cards).toHaveLength(2);
    expect(deck.size).toBe(2);
  });

  it('top et bottom retournent les bonnes cartes sans les retirer', () => {
    const [a, b, c] = makeCards(3);
    const deck = new Deck('d', [a, b, c]);
    expect(deck.top).toBe(a);
    expect(deck.bottom).toBe(c);
    expect(deck.size).toBe(3);
  });

  it('top === bottom pour un deck d\'une seule carte', () => {
    const [a] = makeCards(1);
    const deck = new Deck('d', [a]);
    expect(deck.top).toBe(a);
    expect(deck.bottom).toBe(a);
  });

  it('muter le tableau passé au constructeur n\'affecte pas le deck', () => {
    const original = makeCards(3);
    const deck = new Deck('d', original);
    original.push(new Card({ id: 'intrus' }));
    expect(deck.size).toBe(3);
  });
});

describe('Deck — shuffle (A1)', () => {
  it('produit un ordre différent sur 100 appels consécutifs (prob > 99%)', () => {
    const original = makeCards(10);
    const originalOrder = original.map(c => c.id).join(',');
    let diffCount = 0;
    for (let i = 0; i < 100; i++) {
      const deck = new Deck('d', [...original]);
      deck.shuffle();
      if (deck.cards.map(c => c.id).join(',') !== originalOrder) diffCount++;
    }
    expect(diffCount).toBeGreaterThan(90);
  });

  it('conserve toutes les cartes après mélange', () => {
    const cards = makeCards(52);
    const deck = new Deck('d', cards);
    deck.shuffle();
    expect(deck.size).toBe(52);
    const ids = new Set(deck.cards.map(c => c.id));
    expect(ids.size).toBe(52);
  });

  it('est chaînable', () => {
    const deck = new Deck('d', makeCards(5));
    expect(deck.shuffle()).toBe(deck);
  });

  it('deck vide ne lève pas d\'erreur', () => {
    const deck = new Deck();
    expect(() => deck.shuffle()).not.toThrow();
    expect(deck.size).toBe(0);
  });

  it('deck à une carte conserve cette carte', () => {
    const [a] = makeCards(1);
    const deck = new Deck('d', [a]);
    deck.shuffle();
    expect(deck.top).toBe(a);
  });
});

describe('Deck — draw (A2)', () => {
  it('draw(n) ne retourne pas plus de cartes que size', () => {
    const deck = new Deck('d', makeCards(3));
    const drawn = deck.draw(10);
    expect(drawn).toHaveLength(3);
    expect(deck.isEmpty).toBe(true);
  });

  it('draw(n) retire exactement n cartes du dessus', () => {
    const cards = makeCards(5);
    const deck = new Deck('d', [...cards]);
    const drawn = deck.draw(2);
    expect(drawn).toEqual([cards[0], cards[1]]);
    expect(deck.size).toBe(3);
  });

  it('draw() sans argument retire 1 carte (défaut n=1)', () => {
    const cards = makeCards(3);
    const deck = new Deck('d', [...cards]);
    const drawn = deck.draw();
    expect(drawn).toHaveLength(1);
    expect(drawn[0]).toBe(cards[0]);
    expect(deck.size).toBe(2);
  });

  it('draw(0) retourne un tableau vide sans modifier le deck', () => {
    const deck = new Deck('d', makeCards(3));
    const drawn = deck.draw(0);
    expect(drawn).toHaveLength(0);
    expect(deck.size).toBe(3);
  });

  it('draw() sur deck vide retourne un tableau vide', () => {
    const deck = new Deck();
    expect(deck.draw(5)).toEqual([]);
  });

  it('drawOne() retire 1 carte ou retourne null si vide', () => {
    const deck = new Deck('d', makeCards(1));
    const card = deck.drawOne();
    expect(card).toBeInstanceOf(Card);
    expect(deck.drawOne()).toBeNull();
  });
});

describe('Deck — addTop / addBottom', () => {
  it('addTop() place la carte en haut et est chaînable', () => {
    const deck = new Deck('d', makeCards(2));
    const card = new Card({ id: 'new' });
    expect(deck.addTop(card)).toBe(deck);
    expect(deck.top).toBe(card);
  });

  it('addTop() sur deck vide donne top === bottom', () => {
    const deck = new Deck();
    const card = new Card({ id: 'x' });
    deck.addTop(card);
    expect(deck.top).toBe(card);
    expect(deck.bottom).toBe(card);
    expect(deck.size).toBe(1);
  });

  it('addBottom() place la carte en bas', () => {
    const deck = new Deck('d', makeCards(2));
    const card = new Card({ id: 'new' });
    deck.addBottom(card);
    expect(deck.bottom).toBe(card);
  });

  it('addBottom() est chaînable', () => {
    const deck = new Deck();
    const card = new Card({ id: 'x' });
    expect(deck.addBottom(card)).toBe(deck);
  });

  it('addBottom() sur deck vide donne top === bottom', () => {
    const deck = new Deck();
    const card = new Card({ id: 'x' });
    deck.addBottom(card);
    expect(deck.top).toBe(card);
    expect(deck.bottom).toBe(card);
  });
});

describe('Deck — transfer (A3)', () => {
  it('retire la carte du deck source et la place en haut du deck cible', () => {
    const [a, b] = makeCards(2);
    const src = new Deck('src', [a, b]);
    const tgt = new Deck('tgt', []);
    const result = src.transfer(a, tgt);
    expect(result).toBe(true);
    expect(src.size).toBe(1);
    expect(tgt.top).toBe(a);
  });

  it('transfer avec position bottom place en bas', () => {
    const [a, b, c] = makeCards(3);
    const src = new Deck('src', [a, b]);
    const tgt = new Deck('tgt', [c]);
    src.transfer(a, tgt, 'bottom');
    expect(tgt.bottom).toBe(a);
    expect(tgt.size).toBe(2);
  });

  it('retourne false si la carte est absente du deck source', () => {
    const src = new Deck('src', makeCards(2));
    const tgt = new Deck('tgt', []);
    const absent = new Card({ id: 'ghost' });
    expect(src.transfer(absent, tgt)).toBe(false);
    expect(src.size).toBe(2);
  });

  it('transfère une carte du milieu en conservant les autres', () => {
    const [a, b, c] = makeCards(3);
    const src = new Deck('src', [a, b, c]);
    const tgt = new Deck('tgt', []);
    src.transfer(b, tgt);
    expect(src.size).toBe(2);
    expect(src.top).toBe(a);
    expect(src.bottom).toBe(c);
    expect(tgt.top).toBe(b);
  });
});

describe('Deck — reset', () => {
  it('remplace les cartes et retourne le deck', () => {
    const deck = new Deck('d', makeCards(5));
    const newCards = makeCards(2).map((c, i) => new Card({ id: `n${i}` }));
    expect(deck.reset(newCards)).toBe(deck);
    expect(deck.size).toBe(2);
  });

  it('reset([]) vide le deck', () => {
    const deck = new Deck('d', makeCards(5));
    deck.reset([]);
    expect(deck.isEmpty).toBe(true);
    expect(deck.top).toBeNull();
  });
});
