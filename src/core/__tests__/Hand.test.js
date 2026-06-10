import { describe, it, expect } from 'vitest';
import { Card } from '../Card.js';
import { Hand } from '../Hand.js';

function makeCard(id) {
  return new Card({ id });
}

describe('Hand — propriétés de base', () => {
  it('démarre vide', () => {
    const hand = new Hand('player1');
    expect(hand.playerId).toBe('player1');
    expect(hand.size).toBe(0);
    expect(hand.isEmpty).toBe(true);
    expect(hand.cards).toHaveLength(0);
  });
});

describe('Hand — addCard / addCards', () => {
  it('addCard() ajoute une carte et est chaînable', () => {
    const hand = new Hand('p1');
    const card = makeCard('c1');
    expect(hand.addCard(card)).toBe(hand);
    expect(hand.size).toBe(1);
    expect(hand.cards[0]).toBe(card);
  });

  it('addCards() ajoute plusieurs cartes en lot', () => {
    const hand = new Hand('p1');
    const cards = [makeCard('c1'), makeCard('c2'), makeCard('c3')];
    expect(hand.addCards(cards)).toBe(hand);
    expect(hand.size).toBe(3);
  });

  it('addCards([]) ne lance pas d\'erreur et retourne la main', () => {
    const hand = new Hand('p1');
    expect(hand.addCards([])).toBe(hand);
    expect(hand.isEmpty).toBe(true);
  });

  it('les cartes sont conservées dans l\'ordre d\'insertion', () => {
    const hand = new Hand('p1');
    const [a, b, c] = [makeCard('a'), makeCard('b'), makeCard('c')];
    hand.addCards([a, b, c]);
    expect(hand.cards).toEqual([a, b, c]);
  });

  it('chaînage multiple addCard()', () => {
    const hand = new Hand('p1');
    hand.addCard(makeCard('x')).addCard(makeCard('y')).addCard(makeCard('z'));
    expect(hand.size).toBe(3);
  });
});

describe('Hand — removeCard', () => {
  it('retire et retourne la carte correspondante', () => {
    const hand = new Hand('p1');
    const card = makeCard('c1');
    hand.addCard(card);
    const removed = hand.removeCard('c1');
    expect(removed).toBe(card);
    expect(hand.isEmpty).toBe(true);
  });

  it('retourne null si la carte est absente', () => {
    const hand = new Hand('p1');
    expect(hand.removeCard('ghost')).toBeNull();
  });

  it('ne retire que la carte ciblée', () => {
    const hand = new Hand('p1');
    hand.addCards([makeCard('a'), makeCard('b'), makeCard('c')]);
    hand.removeCard('b');
    expect(hand.size).toBe(2);
    expect(hand.hasCard('a')).toBe(true);
    expect(hand.hasCard('c')).toBe(true);
    expect(hand.hasCard('b')).toBe(false);
  });

  it('retente de retirer une carte déjà retirée → null', () => {
    const hand = new Hand('p1');
    hand.addCard(makeCard('c1'));
    hand.removeCard('c1');
    expect(hand.removeCard('c1')).toBeNull();
  });

  it('l\'ordre des cartes restantes est préservé après retrait du milieu', () => {
    const [a, b, c] = [makeCard('a'), makeCard('b'), makeCard('c')];
    const hand = new Hand('p1');
    hand.addCards([a, b, c]);
    hand.removeCard('b');
    expect(hand.cards).toEqual([a, c]);
  });
});

describe('Hand — hasCard', () => {
  it('retourne true si la carte est en main', () => {
    const hand = new Hand('p1');
    hand.addCard(makeCard('x'));
    expect(hand.hasCard('x')).toBe(true);
  });

  it('retourne false si la carte est absente', () => {
    const hand = new Hand('p1');
    expect(hand.hasCard('x')).toBe(false);
  });

  it('retourne false après suppression de la carte', () => {
    const hand = new Hand('p1');
    hand.addCard(makeCard('z'));
    hand.removeCard('z');
    expect(hand.hasCard('z')).toBe(false);
  });
});

describe('Hand — clear', () => {
  it('vide la main et retourne les cartes', () => {
    const hand = new Hand('p1');
    const cards = [makeCard('a'), makeCard('b')];
    hand.addCards(cards);
    const returned = hand.clear();
    expect(hand.isEmpty).toBe(true);
    expect(returned).toHaveLength(2);
    expect(returned).toEqual(cards);
  });

  it('retourne un tableau vide si la main est déjà vide', () => {
    const hand = new Hand('p1');
    expect(hand.clear()).toEqual([]);
  });

  it('les cartes retournées ne sont pas liées à l\'état interne (copie)', () => {
    const hand = new Hand('p1');
    const card = makeCard('x');
    hand.addCard(card);
    const returned = hand.clear();
    hand.addCard(makeCard('y'));
    expect(returned).toHaveLength(1);
  });
});
