import { Card } from '../src/core/Card.js';
import { Deck } from '../src/core/Deck.js';
import { Hand } from '../src/core/Hand.js';
import { evaluateHand, findWinners, aiDecideKeep } from '../src/core/pokerHands.js';
import '../src/components/card-element.js';
import '../src/components/hand-element.js';
import '../src/components/deck-element.js';

// ── Constants ────────────────────────────────────────────────────────────────

const SUITS       = ['s', 'h', 'd', 'c'];
const SUIT_NAME   = { s: 'spades', h: 'hearts', d: 'diamonds', c: 'clubs' };
const IMG_VALUE   = { 2:'2', 3:'3', 4:'4', 5:'5', 6:'6', 7:'7', 8:'8', 9:'9',
                      10:'10', 11:'J', 12:'Q', 13:'K', 14:'A' };
const BACK_IMG    = '/node_modules/playing-cards/back_dark.png';
const OPPONENTS    = [
  { id: 'p2', name: 'Joueur 2' },
  { id: 'p3', name: 'Joueur 3' },
  { id: 'p4', name: 'Joueur 4' },
];
const ALL_IDS      = ['p1', 'p2', 'p3', 'p4'];
const MAX_DISCARD  = 3;

// ── State ────────────────────────────────────────────────────────────────────

let gameState      = 'idle'; // 'idle' | 'dealt' | 'post-exchange' | 'revealed'
let drawDeck;
let hands          = {};
let selectedIds    = new Set();
let p1ExchangeCount = 0;
let aiExchanges    = []; // [{ name, count }]
let evaluations    = {};
let winners        = [];
let p1CardEls      = new Map(); // cardId → <card-element>

// ── Deck builder ─────────────────────────────────────────────────────────────

function buildStandardDeck() {
  const cards = [];
  for (const suit of SUITS) {
    for (let v = 2; v <= 14; v++) {
      cards.push(new Card({
        id: `${v}${suit}`,
        data: {
          value: v,
          suit,
          image: `/node_modules/playing-cards/${SUIT_NAME[suit]}_${IMG_VALUE[v]}.png`,
        },
        backImage: BACK_IMG,
      }));
    }
  }
  return new Deck('Pioche', cards);
}

// ── DOM refs ─────────────────────────────────────────────────────────────────

const oppRow       = document.getElementById('opponents-row');
const drawZone     = document.getElementById('draw-zone');
const statusMsg    = document.getElementById('status-msg');
const winnerBanner = document.getElementById('winner-banner');
const p1HandEl     = document.getElementById('p1-hand');
const p1EvalEl     = document.getElementById('p1-eval');
const selHint      = document.getElementById('selection-hint');
const exchChips    = document.getElementById('exchange-chips');
const actionBar    = document.getElementById('action-bar');
const playerZone   = document.getElementById('player-zone');

// Deck element
const deckEl = document.createElement('deck-element');
drawZone.appendChild(deckEl);

// Opponent sections
const oppUI = {};
for (const { id, name } of OPPONENTS) {
  const section = document.createElement('div');
  section.className = 'opp-section';
  section.id = `opp-${id}`;

  const nameEl = document.createElement('div');
  nameEl.className = 'opp-name';
  nameEl.textContent = name;

  const handEl = document.createElement('hand-element');
  handEl.label = name;

  const evalEl = document.createElement('div');
  evalEl.className = 'eval-badge';

  section.append(nameEl, handEl, evalEl);
  oppRow.appendChild(section);
  oppUI[id] = { section, handEl, evalEl };
}

// ── Game actions ─────────────────────────────────────────────────────────────

function dealGame() {
  drawDeck = buildStandardDeck();
  drawDeck.shuffle();

  hands = {};
  for (const id of ALL_IDS) hands[id] = new Hand(id);

  selectedIds     = new Set();
  p1HandEl.innerHTML = '';
  p1CardEls       = new Map();
  p1ExchangeCount = 0;
  aiExchanges     = [];
  evaluations     = {};
  winners         = [];

  // Deal interleaved: p1, p2, p3, p4 × 5 rounds
  for (let i = 0; i < 5; i++) {
    for (const id of ALL_IDS) {
      const card = drawDeck.drawOne();
      if (card) hands[id].addCard(card);
    }
  }

  gameState = 'dealt';
  render();
}

function executeExchange() {
  // Player 1 exchange
  p1ExchangeCount = selectedIds.size;
  for (const id of selectedIds) hands.p1.removeCard(id);
  for (let i = 0; i < p1ExchangeCount; i++) {
    const c = drawDeck.drawOne();
    if (c) hands.p1.addCard(c);
  }

  // AI exchanges
  aiExchanges = [];
  for (const { id, name } of OPPONENTS) {
    const keep    = aiDecideKeep(hands[id].cards);
    const discard = hands[id].cards.filter(c => !keep.has(c.id));
    for (const c of discard) hands[id].removeCard(c.id);
    for (let i = 0; i < discard.length; i++) {
      const nc = drawDeck.drawOne();
      if (nc) hands[id].addCard(nc);
    }
    aiExchanges.push({ name, count: discard.length });
  }

  selectedIds = new Set();
  gameState   = 'post-exchange';
  render();
}

function revealHands() {
  evaluations = {};
  for (const id of ALL_IDS) {
    evaluations[id] = evaluateHand(hands[id].cards);
  }
  winners   = findWinners(ALL_IDS.map(id => ({ id, eval: evaluations[id] })));
  gameState = 'revealed';
  render();
}

// ── Render ───────────────────────────────────────────────────────────────────

function render() {
  renderDeck();
  renderOpponents();
  renderP1Hand();
  renderStatus();
  renderActions();
}

function renderDeck() {
  deckEl.deck = drawDeck ?? null;
  deckEl.requestUpdate?.();
}

function renderOpponents() {
  for (const { id } of OPPONENTS) {
    const { section, handEl, evalEl } = oppUI[id];

    handEl.hand   = hands[id] ?? null;
    handEl.faceUp = gameState === 'revealed';
    handEl.requestUpdate?.();

    const isWinner = gameState === 'revealed' && winners.includes(id);
    section.classList.toggle('is-winner', isWinner);

    if (gameState === 'revealed' && evaluations[id]) {
      evalEl.textContent = evaluations[id].name;
      evalEl.className   = 'eval-badge' + (isWinner ? ' winner' : '');
    } else {
      evalEl.textContent = '';
      evalEl.className   = 'eval-badge';
    }
  }
}

function renderP1Hand() {
  if (gameState === 'idle') {
    p1HandEl.innerHTML = '';
    p1CardEls          = new Map();
    p1EvalEl.textContent = '';
    selHint.textContent  = '';
    return;
  }

  const cards   = hands.p1?.cards ?? [];
  const current = new Set(cards.map(c => c.id));

  // Remove elements for cards that left the hand
  for (const [id, el] of p1CardEls) {
    if (!current.has(id)) { el.remove(); p1CardEls.delete(id); }
  }

  // Create new elements, update existing
  for (const card of cards) {
    if (!p1CardEls.has(card.id)) {
      const el = document.createElement('card-element');
      el.card   = card;
      el.faceUp = true;
      el.addEventListener('card-click', () => {
        if (gameState !== 'dealt') return;
        if (selectedIds.has(card.id)) {
          selectedIds.delete(card.id);
        } else {
          if (selectedIds.size < MAX_DISCARD) selectedIds.add(card.id);
        }
        renderP1Hand();
        renderActions();
      });
      p1HandEl.appendChild(el);
      p1CardEls.set(card.id, el);
    }

    const el  = p1CardEls.get(card.id);
    const sel = selectedIds.has(card.id);
    el.style.transform     = sel ? 'translateY(-18px)' : '';
    el.style.outline       = sel ? '3px solid #e94560' : '';
    el.style.outlineOffset = sel ? '4px' : '';
    el.style.borderRadius  = sel ? '7px' : '';
    el.classList.toggle('selectable', gameState === 'dealt');
    el.classList.toggle('selected',   sel);
  }

  // Selection hint
  if (gameState === 'dealt') {
    const n = selectedIds.size;
    selHint.textContent = n === 0
      ? `Cliquez sur les cartes à défausser (0 à ${MAX_DISCARD}).`
      : `${n} carte${n > 1 ? 's' : ''} sélectionnée${n > 1 ? 's' : ''} — cliquez sur "Défausser" pour confirmer.`;
  } else {
    selHint.textContent = '';
  }

  // P1 eval badge
  const isWinner = gameState === 'revealed' && winners.includes('p1');
  playerZone.classList.toggle('is-winner', isWinner);
  if (gameState === 'revealed' && evaluations.p1) {
    p1EvalEl.textContent = evaluations.p1.name;
    p1EvalEl.className   = 'eval-badge' + (isWinner ? ' winner' : '');
  } else {
    p1EvalEl.textContent = '';
    p1EvalEl.className   = 'eval-badge';
  }
}

function renderStatus() {
  // Exchange chips (post-exchange state)
  exchChips.innerHTML = '';
  if (gameState === 'post-exchange') {
    const p1Chip = document.createElement('span');
    p1Chip.className   = 'exchange-chip';
    p1Chip.textContent = `Vous : ${p1ExchangeCount} carte${p1ExchangeCount > 1 ? 's' : ''} échangée${p1ExchangeCount > 1 ? 's' : ''}`;
    exchChips.appendChild(p1Chip);
    for (const { name, count } of aiExchanges) {
      const chip = document.createElement('span');
      chip.className   = 'exchange-chip';
      chip.textContent = `${name} : ${count}`;
      exchChips.appendChild(chip);
    }
  }

  // Status message
  switch (gameState) {
    case 'idle':
      statusMsg.textContent = 'Prêt à jouer. Cliquez sur "Nouvelle partie" pour commencer.';
      break;
    case 'dealt':
      statusMsg.textContent = `Sélectionnez jusqu'à ${MAX_DISCARD} carte(s) à défausser, puis confirmez.`;
      break;
    case 'post-exchange':
      statusMsg.textContent = 'Tous les échanges sont faits. Révélez les mains pour voir le gagnant.';
      break;
    case 'revealed':
      statusMsg.textContent = '';
      break;
  }

  // Winner banner
  if (gameState === 'revealed') {
    const getName = id => id === 'p1' ? 'Vous' : OPPONENTS.find(o => o.id === id)?.name ?? id;
    const handName = evaluations[winners[0]]?.name ?? '';
    if (winners.length === 1) {
      const id   = winners[0];
      const verb = id === 'p1' ? 'gagnez' : 'gagne';
      winnerBanner.textContent = `${getName(id)} ${verb} avec ${handName} !`;
    } else {
      const names = winners.map(getName).join(' et ');
      winnerBanner.textContent = `Égalité : ${names} — ${handName}`;
    }
    winnerBanner.classList.add('visible');
  } else {
    winnerBanner.classList.remove('visible');
    winnerBanner.textContent = '';
  }
}

function renderActions() {
  actionBar.innerHTML = '';

  const btn = (text, handler, primary = true, disabled = false) => {
    const b         = document.createElement('button');
    b.textContent   = text;
    b.className     = `btn btn-${primary ? 'primary' : 'secondary'}`;
    b.disabled      = disabled;
    b.addEventListener('click', handler);
    return b;
  };

  switch (gameState) {
    case 'idle':
      actionBar.appendChild(btn('Nouvelle partie', dealGame));
      break;

    case 'dealt': {
      const n     = selectedIds.size;
      const label = n > 0 ? `Défausser (${n} carte${n > 1 ? 's' : ''})` : 'Garder tout';
      actionBar.appendChild(btn(label, executeExchange));
      break;
    }

    case 'post-exchange':
      actionBar.appendChild(btn('Révéler les mains', revealHands));
      break;

    case 'revealed':
      actionBar.appendChild(btn('Nouvelle partie', dealGame));
      break;
  }
}

// ── Init ─────────────────────────────────────────────────────────────────────

render();
