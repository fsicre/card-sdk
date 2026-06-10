import { Card } from '../src/core/Card.js';
import { Deck } from '../src/core/Deck.js';
import { Hand } from '../src/core/Hand.js';
import { Sounds } from '../src/core/Sound.js';
import { DealAnimation } from '../src/core/DealAnimation.js';
import '../src/components/card-element.js';
import '../src/components/deck-element.js';
import '../src/components/hand-element.js';
import '../src/components/table-element.js';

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

// --- Cartes "nourriture/proie" associées à chaque animal ---
const foods = [
  { id: 'zebra',   data: { title: 'Zèbre',     emoji: '🦓', description: "Proie préférée du lion dans les savanes d'Afrique." }, backImage, backColor },
  { id: 'leaves',  data: { title: 'Feuilles',  emoji: '🌿', description: "L'éléphant consomme jusqu'à 150 kg de végétaux par jour." }, backImage, backColor },
  { id: 'boar',    data: { title: 'Sanglier',  emoji: '🐗', description: "Gibier apprécié du tigre en forêt d'Asie du Sud." }, backImage, backColor },
  { id: 'sheep',   data: { title: 'Mouton',    emoji: '🐑', description: "Proie classique du loup dans les campagnes d'Europe." }, backImage, backColor },
  { id: 'rabbit',  data: { title: 'Lapin',     emoji: '🐇', description: "Petit mammifère régulièrement chassé par les rapaces." }, backImage, backColor },
  { id: 'octopus', data: { title: 'Poulpe',    emoji: '🐙', description: "Céphalopode intelligent, parfois proie du grand requin." }, backImage, backColor },
  { id: 'honey',   data: { title: 'Miel',      emoji: '🍯', description: "L'ours brun adore les ruches et le miel sauvage." }, backImage, backColor },
  { id: 'frog',    data: { title: 'Grenouille',emoji: '🐸', description: "Amphibien régulièrement au menu des serpents." }, backImage, backColor },
];

const allCards = [...animals, ...foods];

const draw    = new Deck('Pioche', allCards.map(a => new Card(a)));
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
tableEl.cards          = tableCards;
tableEl.label          = 'Table';
dealBtn.className      = 'action';
dealBtn.textContent    = 'Distribuer une carte';
shuffleBtn.className   = 'action';
shuffleBtn.textContent = 'Mélanger la pioche';

// --- Ordre de lecture ---
const orderDisplay = document.createElement('p');
orderDisplay.style.cssText = 'font-size:.8rem;color:#888;margin:6px 0 0;min-height:1.2em;';
orderDisplay.textContent = 'Ordre : —';

// --- Affichage des groupes ---
const groupsDisplay = document.createElement('p');
groupsDisplay.style.cssText = 'font-size:.8rem;color:#888;margin:2px 0 0;min-height:1.2em;';
groupsDisplay.textContent = 'Groupes : —';

function updateGroupDisplay() {
  const groups = tableEl.detectGroups(30);
  groupsDisplay.innerHTML = '';
  if (!groups.length) {
    groupsDisplay.textContent = 'Groupes : —';
    return;
  }
  groupsDisplay.appendChild(document.createTextNode('Groupes : '));
  groups.forEach((group, i) => {
    if (i > 0) {
      const sep = document.createElement('span');
      sep.textContent = ' · ';
      groupsDisplay.appendChild(sep);
    }
    const span = document.createElement('span');
    const names = group.map(c => `${c.data.emoji} ${c.data.title}`).join(', ');
    if (group.length > 1) {
      span.textContent = `[${names}]`;
      span.style.cssText = 'color:#f5c518;font-weight:600;';
    } else {
      span.textContent = names;
    }
    groupsDisplay.appendChild(span);
  });
}

tableEl.addEventListener('table-order-change', (e) => {
  const names = e.detail.cards.map(c => c.data.title);
  orderDisplay.textContent = names.length ? 'Ordre : ' + names.join(' → ') : 'Ordre : —';
  updateGroupDisplay();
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

    audio.addEventListener('ended', stop, { once: true });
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
  section('Table (glisser pour repositionner)', [tableEl, orderDisplay, groupsDisplay]),
);
