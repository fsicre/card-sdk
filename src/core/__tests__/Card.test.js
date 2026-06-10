import { describe, it, expect } from 'vitest';
import { Card } from '../Card.js';

describe('Card — initialisation', () => {
  it('initialise les propriétés par défaut', () => {
    const card = new Card({ id: 'c1' });
    expect(card.id).toBe('c1');
    expect(card.data).toEqual({});
    expect(card.faceUp).toBe(false);
    expect(card.backImage).toBeNull();
    expect(card.backColor).toBeNull();
  });

  it('initialise avec toutes les propriétés fournies', () => {
    const card = new Card({ id: 'c2', data: { title: 'As' }, faceUp: true, backImage: 'back.png', backColor: '#123' });
    expect(card.faceUp).toBe(true);
    expect(card.data.title).toBe('As');
    expect(card.backImage).toBe('back.png');
    expect(card.backColor).toBe('#123');
  });
});

describe('Card — flip()', () => {
  it('bascule faceUp de false → true et est chaînable', () => {
    const card = new Card({ id: 'c3' });
    expect(card.flip().faceUp).toBe(true);
  });

  it('bascule deux fois revient à faceUp=false', () => {
    const card = new Card({ id: 'c3b' });
    card.flip().flip();
    expect(card.faceUp).toBe(false);
  });

  it('retourne l\'instance (chaînable)', () => {
    const card = new Card({ id: 'c3c' });
    expect(card.flip()).toBe(card);
  });
});

describe('Card — clone()', () => {
  it('copie toutes les propriétés scalaires', () => {
    const card = new Card({ id: 'c4', data: { title: 'Roi' }, faceUp: true, backImage: 'b.png', backColor: '#fff' });
    const clone = card.clone();
    expect(clone.id).toBe('c4');
    expect(clone.faceUp).toBe(true);
    expect(clone.backImage).toBe('b.png');
    expect(clone.backColor).toBe('#fff');
  });

  it('la mutation de data du clone n\'affecte pas l\'original', () => {
    const card = new Card({ id: 'c5', data: { title: 'Roi' } });
    const clone = card.clone();
    clone.data.title = 'Dame';
    expect(card.data.title).toBe('Roi');
  });

  it('la mutation de faceUp du clone n\'affecte pas l\'original', () => {
    const card = new Card({ id: 'c6', faceUp: false });
    const clone = card.clone();
    clone.flip();
    expect(card.faceUp).toBe(false);
  });
});
