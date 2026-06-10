import { Card } from '../src/core/Card.js';
import { Deck } from '../src/core/Deck.js';
import { Hand } from '../src/core/Hand.js';
import '../src/components/card-element.js';
import '../src/components/deck-element.js';
import '../src/components/hand-element.js';
import '../src/components/table-element.js';

// ── Data ─────────────────────────────────────────────────────────────────────

const PRESIDENTS = [
  { id: 'degaulle',   short: 'De Gaulle',  year: 1959, emoji: '🎖️',  mandate: '1959–1969' },
  { id: 'pompidou',   short: 'Pompidou',   year: 1969, emoji: '🏛️',  mandate: '1969–1974' },
  { id: 'giscard',    short: 'Giscard',    year: 1974, emoji: '🇪🇺',  mandate: '1974–1981' },
  { id: 'mitterrand', short: 'Mitterrand', year: 1981, emoji: '🌹',   mandate: '1981–1995' },
  { id: 'chirac',     short: 'Chirac',     year: 1995, emoji: '🗼',   mandate: '1995–2007' },
  { id: 'sarkozy',    short: 'Sarkozy',    year: 2007, emoji: '⚡',   mandate: '2007–2012' },
  { id: 'hollande',   short: 'Hollande',   year: 2012, emoji: '🌸',   mandate: '2012–2017' },
  { id: 'macron',     short: 'Macron',     year: 2017, emoji: '🚀',   mandate: '2017– …'  },
];
const TOTAL = PRESIDENTS.length; // 8

// ── State ─────────────────────────────────────────────────────────────────────

let gameState     = 'idle';   // 'idle' | 'playing' | 'won'
let drawDeck      = new Deck('Pioche');
let tableCards    = [];
let hands         = [new Hand('p1'), new Hand('p2')];
let currentPlayer = 0;

// ── DOM ───────────────────────────────────────────────────────────────────────

const tableZone    = document.getElementById('table-zone');
const orderDisplay = document.getElementById('order-display');
const statusPlayer = document.getElementById('status-player');
const statusMsg    = document.getElementById('status-msg');
const actionBarEl  = document.getElementById('action-bar');
const resultBanner = document.getElementById('result-banner');
const panelEls     = [document.getElementById('panel-0'), document.getElementById('panel-1')];
const deckInline   = document.getElementById('deck-inline');

// Table element
const tableEl = document.createElement('table-element');
tableEl.label = 'Table — glissez vos cartes ici et disposez-les de gauche à droite';
tableEl.faceUp = true;
tableZone.appendChild(tableEl);

// Deck element (in player 1 panel)
const deckEl = document.createElement('deck-element');
deckInline.appendChild(deckEl);
const deckCountEl = document.createElement('span');
deckCountEl.className = 'deck-count';
deckInline.appendChild(deckCountEl);

// Hand elements
const handEls = [0, 1].map(p => {
  const el = document.createElement('hand-element');
  el.label  = `Joueur ${p + 1}`;
  el.faceUp = true;
  document.getElementById(`hand-container-${p}`).appendChild(el);
  return el;
});

// ── Events ────────────────────────────────────────────────────────────────────

tableEl.addEventListener('table-drop', (e) => {
  if (gameState !== 'playing') return;
  const { cardId } = e.detail;

  for (let p = 0; p < 2; p++) {
    const card = hands[p].removeCard(cardId);
    if (!card) continue;

    tableCards.push(card);
    tableEl.cards = [...tableCards];
    handEls[p].requestUpdate();

    // Draw replacement for this player
    const drawn = drawDeck.drawOne();
    if (drawn) {
      hands[p].addCard(drawn);
      handEls[p].requestUpdate();
      currentPlayer = p; // the player who just moved keeps the initiative
    } else {
      // Deck empty: advance turn only if the other player still has a card
      const other = 1 - p;
      if (hands[other].size > 0) currentPlayer = other;
    }

    syncDeck();
    renderStatus();
    renderActions();
    break;
  }
});

tableEl.addEventListener('table-order-change', (e) => {
  const ordered = e.detail.cards;
  renderOrderDisplay(ordered);
  if (gameState === 'playing' && isChronological(ordered)) {
    gameState = 'won';
    renderWin();
    renderActions();
  }
});

// ── Game logic ────────────────────────────────────────────────────────────────

function buildCards() {
  return PRESIDENTS.map(p => new Card({
    id: p.id,
    data: { year: p.year, title: p.short, emoji: p.emoji, description: p.mandate },
    backColor: '#1a237e',
  }));
}

function dealGame() {
  drawDeck   = new Deck('Pioche', buildCards());
  drawDeck.shuffle();
  tableCards = [];
  hands      = [new Hand('p1'), new Hand('p2')];
  currentPlayer = 0;

  tableEl.cards = [];
  handEls[0].hand = hands[0];
  handEls[1].hand = hands[1];

  // 1 card on table to start
  const first = drawDeck.drawOne();
  tableCards.push(first);
  tableEl.cards = [...tableCards];

  // 1 card per player
  hands[0].addCard(drawDeck.drawOne());
  hands[1].addCard(drawDeck.drawOne());
  handEls[0].requestUpdate();
  handEls[1].requestUpdate();

  gameState = 'playing';
  syncDeck();
  renderOrderDisplay([first]);
  renderStatus();
  renderActions();
  resultBanner.className = '';
  resultBanner.textContent = '';
}

function isChronological(cards) {
  if (cards.length !== TOTAL) return false;
  for (let i = 1; i < cards.length; i++) {
    if (cards[i].data.year < cards[i - 1].data.year) return false;
  }
  return true;
}

// ── Render helpers ────────────────────────────────────────────────────────────

function syncDeck() {
  deckEl.deck = drawDeck;
  deckEl.requestUpdate?.();
  deckCountEl.textContent = drawDeck.size > 0
    ? `${drawDeck.size} carte${drawDeck.size > 1 ? 's' : ''}`
    : 'Vide';
}

function renderOrderDisplay(ordered) {
  if (!ordered.length) { orderDisplay.textContent = 'Ordre : —'; return; }
  const names = ordered.map(c => c.data.title).join(' → ');
  orderDisplay.textContent = `Ordre actuel : ${names}`;
  orderDisplay.classList.toggle('all-placed', ordered.length === TOTAL);
}

function renderStatus() {
  if (gameState === 'idle') {
    statusPlayer.textContent = '';
    statusMsg.textContent    = 'Prêt à jouer.';
    panelEls.forEach(p => p.classList.remove('active'));
    return;
  }
  if (gameState === 'won') {
    statusPlayer.textContent = '🏆 Victoire !';
    statusMsg.textContent    = 'L\'ordre chronologique est parfait.';
    panelEls.forEach(p => p.classList.remove('active'));
    return;
  }

  const placed   = tableCards.length;
  const remaining = TOTAL - placed;
  statusPlayer.textContent = `Joueur ${currentPlayer + 1}`;
  statusMsg.textContent    = remaining > 0
    ? `${placed}/${TOTAL} cartes placées — glissez votre carte sur la table puis arrangez-les.`
    : `Toutes les cartes sont posées — réarrangez-les jusqu'à l'ordre parfait !`;

  panelEls.forEach((p, i) => p.classList.toggle('active', i === currentPlayer));
}

function renderActions() {
  actionBarEl.innerHTML = '';
  const btn = (text, fn) => {
    const b = document.createElement('button');
    b.textContent = text; b.className = 'btn btn-primary';
    b.addEventListener('click', fn);
    return b;
  };
  if (gameState === 'idle' || gameState === 'won') {
    actionBarEl.appendChild(btn('Nouvelle partie', dealGame));
  }
}

function renderWin() {
  resultBanner.className   = 'win';
  resultBanner.textContent = '🏆 Bravo ! Vous avez trouvé l\'ordre chronologique parfait !';
}

// ── Init ──────────────────────────────────────────────────────────────────────

syncDeck();
renderStatus();
renderActions();
