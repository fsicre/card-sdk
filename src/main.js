import { Card } from './core/Card.js';
import { Deck } from './core/Deck.js';
import { Hand } from './core/Hand.js';
import { Sounds } from './core/Sound.js';
import { DealAnimation } from './core/DealAnimation.js';
import './components/card-element.js';
import './components/deck-element.js';
import './components/hand-element.js';
import './components/table-element.js';

const backImage = '/team-button.png';
const backColor = '#ffffff';

// --- Données de démo : animaux ---
const animals = [
  { id: 'lion',     data: { title: 'Lion',     emoji: '🦁', description: 'Roi de la savane, félin social vivant en troupe.' }, backImage, backColor },
  { id: 'elephant', data: { title: 'Éléphant', emoji: '🐘', description: 'Plus grand mammifère terrestre, mémoire exceptionnelle.' }, backImage, backColor },
  { id: 'tiger',    data: { title: 'Tigre',    emoji: '🐯', description: 'Félin solitaire, chasseur nocturne redoutable.' }, backImage, backColor },
  { id: 'wolf',     data: { title: 'Loup',     emoji: '🐺', description: 'Prédateur de meute, ancêtre du chien domestique.' }, backImage, backColor },
  { id: 'eagle',    data: { title: 'Aigle',    emoji: '🦅', description: "Rapace diurne, vue dix fois supérieure à l'humain." }, backImage, backColor },
  { id: 'shark',    data: { title: 'Requin',   emoji: '🦈', description: "Prédateur marin apparu il y a 450 millions d'années." }, backImage, backColor },
  { id: 'bear',     data: { title: 'Ours',     emoji: '🐻', description: "Omnivore puissant, hiberne durant l'hiver." }, backImage, backColor },
  { id: 'snake',    data: { title: 'Serpent',  emoji: '🐍', description: 'Reptile sans membres, détecte la chaleur par infrarouge.' }, backImage, backColor },
];

const draw    = new Deck('Pioche', animals.map(a => new Card(a)));
const discard = new Deck('Défausse');
const hand1   = new Hand('Joueur 1');
const hand2   = new Hand('Joueur 2');

draw.shuffle();
hand1.addCards(draw.draw(2));
hand2.addCards(draw.draw(2));

const tableCards = [];

// --- Éléments ---
const deckEl     = document.createElement('deck-element');
const discardEl  = document.createElement('deck-element');
const handEl1    = document.createElement('hand-element');
const handEl2    = document.createElement('hand-element');
const tableEl    = document.createElement('table-element');
const dealBtn    = document.createElement('button');
const shuffleBtn = document.createElement('button');

deckEl.deck            = draw;
discardEl.deck         = discard;
discardEl.label        = 'Défausse';
handEl1.hand           = hand1;
handEl2.hand           = hand2;
handEl2.interactive    = false; // main de l'adversaire : visible mais non manipulable
tableEl.cards       = tableCards;
tableEl.label       = 'Table';
dealBtn.className   = 'action';
dealBtn.textContent = 'Distribuer une carte';
shuffleBtn.className   = 'action';
shuffleBtn.textContent = 'Mélanger la pioche';

// --- Ordre de lecture ---
const orderDisplay = document.createElement('p');
orderDisplay.style.cssText = 'font-size:.8rem;color:#888;margin:6px 0 0;min-height:1.2em;';
orderDisplay.textContent = 'Ordre : —';

tableEl.addEventListener('table-order-change', (e) => {
  const names = e.detail.cards.map(c => c.data.title);
  orderDisplay.textContent = names.length ? 'Ordre : ' + names.join(' → ') : 'Ordre : —';
});

// Affiche brièvement le prochain emplacement disponible dans une main
function flashSlot(handEl) {
  const slot = handEl.nextSlotRect?.();
  if (!slot) return;
  const el = document.createElement('div');
  el.style.cssText = [
    'position:fixed', `left:${slot.x}px`, `top:${slot.y}px`,
    `width:${slot.width}px`, `height:${slot.height}px`,
    `border-radius:var(--card-radius,8px)`,
    `border:2px dashed rgba(255,255,255,.45)`,
    'pointer-events:none', 'z-index:9998',
    'transition:opacity 200ms ease',
  ].join(';');
  document.body.appendChild(el);
  // Fondu sortant juste après l'arrivée du ghost
  setTimeout(() => {
    el.style.opacity = '0';
    setTimeout(() => el.remove(), 200);
  }, 500);
}

// --- Événements ---
deckEl.addEventListener('deck-draw', async () => {
  if (draw.isEmpty) return;
  Sounds.take();
  flashSlot(handEl1);
  await DealAnimation.fly(deckEl, handEl1);
  const card = draw.drawOne();
  if (card) {
    hand1.addCard(card);
    deckEl.requestUpdate();
    handEl1.requestUpdate();
    syncButtons();
  }
});

handEl1.addEventListener('hand-card-click', (e) => {
  e.detail.card.faceUp = !e.detail.card.faceUp;
  handEl1.requestUpdate();
});

handEl1.addEventListener('hand-drop', (e) => {
  const idx = tableCards.findIndex(c => c.id === e.detail.cardId);
  if (idx !== -1) {
    const [card] = tableCards.splice(idx, 1);
    tableEl.cards = [...tableCards];
    hand1.addCard(card);
    handEl1.requestUpdate();
  }
});

discardEl.addEventListener('deck-drop', (e) => {
  const card = hand1.removeCard(e.detail.cardId);
  if (card) {
    Sounds.place();
    discard.addTop(card);
    discardEl.requestUpdate();
    handEl1.requestUpdate();
    syncButtons();
  }
});

tableEl.addEventListener('table-drop', (e) => {
  const card = hand1.removeCard(e.detail.cardId);
  if (card) {
    Sounds.place();
    tableCards.push(card);
    tableEl.cards = [...tableCards];
    handEl1.requestUpdate();
  }
});

tableEl.addEventListener('table-card-click', (e) => {
  e.detail.card.faceUp = !e.detail.card.faceUp;
  tableEl.cards = [...tableCards];
});

dealBtn.addEventListener('click', async () => {
  if (draw.isEmpty) return;
  Sounds.take();
  flashSlot(handEl1);
  await DealAnimation.fly(deckEl, handEl1);
  const card = draw.drawOne();
  if (card) {
    hand1.addCard(card);
    deckEl.requestUpdate();
    handEl1.requestUpdate();
    syncButtons();
  }
});

shuffleBtn.addEventListener('click', () => {
  draw.shuffle();
  deckEl.requestUpdate();
  deckEl.updateComplete.then(() => {
    const audio = Sounds.shuffle();
    deckEl.playShuffleAnimation();

    let stopped = false;
    const stop = () => { if (!stopped) { stopped = true; deckEl.stopShuffleAnimation(); } };

    // Arrêt précis à la fin du son
    audio.addEventListener('ended', stop, { once: true });
    // Fallback 3s si le son ne démarre pas (autoplay bloqué, fichier absent…)
    setTimeout(() => { if (audio.paused && !audio.ended) stop(); }, 3000);
  });
});

function syncButtons() {
  dealBtn.disabled    = draw.isEmpty;
  shuffleBtn.disabled = draw.isEmpty;
}
deckEl.addEventListener('deck-draw', syncButtons);
syncButtons();

// --- Montage DOM ---
function section(title, children) {
  const s = document.createElement('section');
  const h = document.createElement('h3');
  h.textContent = title;
  s.append(h, ...children);
  return s;
}

const actionsEl = document.createElement('div');
actionsEl.className = 'actions';
actionsEl.append(dealBtn, shuffleBtn);

function row(...children) {
  const d = document.createElement('div');
  d.className = 'row';
  d.append(...children);
  return d;
}

document.getElementById('app').append(
  section('Pioche & Défausse', [row(deckEl, discardEl, actionsEl)]),
  section('Main du Joueur 1 (clic = retourner · glisser vers table ou défausse)', [handEl1]),
  section('Main du Joueur 2', [handEl2]),
  section('Table (glisser pour repositionner)', [tableEl, orderDisplay]),
);
