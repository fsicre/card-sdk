import { describe, it, expect } from 'vitest';
import { Card } from '../Card.js';
import { readingOrder } from '../readingOrder.js';

function card(id) { return new Card({ id }); }

function pos(entries) {
  // entries : [[id, x, y], ...]
  return new Map(entries.map(([id, x, y]) => [id, { x, y }]));
}

describe('readingOrder — cas limites', () => {
  it('tableau vide → tableau vide', () => {
    expect(readingOrder([], new Map())).toEqual([]);
  });

  it('carte unique → retourne cette carte', () => {
    const c = card('a');
    const result = readingOrder([c], pos([['a', 50, 50]]));
    expect(result).toEqual([c]);
  });

  it('carte sans position enregistrée → traitée en (0,0)', () => {
    const c = card('a');
    expect(readingOrder([c], new Map())).toEqual([c]);
  });
});

describe('readingOrder — tri sur une seule ligne', () => {
  it('deux cartes même y → triées gauche→droite', () => {
    const [a, b] = [card('a'), card('b')];
    const result = readingOrder([b, a], pos([['a', 100, 50], ['b', 200, 50]]));
    expect(result).toEqual([a, b]);
  });

  it('trois cartes même y → triées gauche→droite', () => {
    const [a, b, c] = [card('a'), card('b'), card('c')];
    const result = readingOrder([c, a, b], pos([['a', 10, 0], ['b', 50, 0], ['c', 30, 0]]));
    expect(result).toEqual([a, c, b]);
  });
});

describe('readingOrder — plusieurs lignes', () => {
  it('deux cartes y différents → triées haut→bas', () => {
    const [a, b] = [card('a'), card('b')];
    const result = readingOrder([b, a], pos([['a', 50, 10], ['b', 50, 200]]));
    expect(result).toEqual([a, b]);
  });

  it("deux cartes dans des lignes distinctes, carte du bas à gauche → haut d'abord", () => {
    const [a, b] = [card('a'), card('b')];
    // a est en bas à gauche (x=10, y=200), b est en haut à droite (x=300, y=10)
    // ordre attendu : b (haut) puis a (bas)
    const result = readingOrder([a, b], pos([['a', 10, 200], ['b', 300, 10]]));
    expect(result).toEqual([b, a]);
  });

  it('2 lignes, 2 cartes chacune → ordre de lecture correct', () => {
    const [a, b, c, d] = [card('a'), card('b'), card('c'), card('d')];
    // ligne 1 : a(x=10), b(x=80) — ligne 2 : c(x=20), d(x=90)
    const result = readingOrder(
      [d, c, b, a],
      pos([['a', 10, 0], ['b', 80, 0], ['c', 20, 200], ['d', 90, 200]])
    );
    expect(result).toEqual([a, b, c, d]);
  });
});

describe('readingOrder — tolérance de ligne (cardHeight=180, tol=126px)', () => {
  it('cartes décalées de moins de 70% de cardHeight → même ligne', () => {
    const [a, b] = [card('a'), card('b')];
    // décalage y = 100px < 126px → même ligne, a à droite → [b, a]
    const result = readingOrder(
      [a, b],
      pos([['a', 200, 100], ['b', 50, 0]]),
      180
    );
    expect(result).toEqual([b, a]);
  });

  it('cartes décalées de plus de 70% de cardHeight → lignes séparées', () => {
    const [a, b] = [card('a'), card('b')];
    // décalage y = 130px > 126px → lignes différentes
    const result = readingOrder(
      [a, b],
      pos([['a', 200, 130], ['b', 50, 0]]),
      180
    );
    // b (y=0) avant a (y=130)
    expect(result).toEqual([b, a]);
  });

  it('tolérances différentes selon cardHeight fourni', () => {
    const [a, b] = [card('a'), card('b')];
    // décalage y = 50px
    // cardHeight=50 → tol=35px → lignes séparées
    // cardHeight=100 → tol=70px → même ligne
    const positions = pos([['a', 200, 50], ['b', 10, 0]]);
    expect(readingOrder([a, b], positions, 50)).toEqual([b, a]);   // séparées → b(y=0) avant a(y=50)
    expect(readingOrder([a, b], positions, 100)).toEqual([b, a]);  // même ligne → b(x=10) avant a(x=200)
  });
});

describe('readingOrder — scénario complet 3 lignes', () => {
  it('six cartes sur 3 lignes, ordre de lecture correct', () => {
    const cards = ['a','b','c','d','e','f'].map(card);
    const [a,b,c,d,e,f] = cards;
    const positions = pos([
      ['a',  10,   0], ['b', 100,  20],          // ligne 1
      ['c',  30, 200], ['d', 120, 210],           // ligne 2
      ['e',  60, 400], ['f',  20, 420],           // ligne 3
    ]);
    const result = readingOrder(cards, positions, 180);
    expect(result).toEqual([a, b, c, d, f, e]);
  });
});
