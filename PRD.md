# Product Requirement Document — Card SDK

## 1. Vision

Card SDK est une bibliothèque JavaScript légère permettant d'intégrer un jeu de cartes générique dans n'importe quelle application web. Les cartes ne sont pas liées au jeu de cartes traditionnel : elles peuvent représenter des animaux, des événements historiques, des personnages, des objets — n'importe quel domaine métier. Le SDK fournit la logique de jeu (core) et les composants visuels (web components Lit) séparément, afin que chaque couche soit utilisable indépendamment.

---

## 2. Objectifs

| # | Objectif | Indicateur de succès |
|---|----------|----------------------|
| O1 | Permettre à un développeur d'intégrer un jeu de cartes en moins d'une heure | Démo fonctionnelle en < 60 min à partir de zéro |
| O2 | Découpler la logique de jeu du rendu visuel | Core utilisable sans aucun import Lit |
| O3 | Supporter des jeux multi-joueurs et multi-decks | Nombre de mains et de decks illimité à l'instanciation |
| O4 | Zéro dépendance runtime hors `lit` | `peerDependencies` ne liste que `lit` ; les devDependencies (vite, vitest, playing-cards) ne font pas partie du bundle |
| O5 | Personnalisation visuelle sans modifier le SDK | 100 % des styles exposés via CSS custom properties |

---

## 3. Périmètre

### 3.1 Dans le périmètre (In Scope)

- Modèle de données `Card` générique (contenu libre)
- Gestion de N decks simultanés (pioche, défausse, deck secondaire…)
- Gestion de N mains de joueurs
- Opérations : mélanger, tirer, distribuer, remettre (dessus / dessous), transférer entre decks
- Web components : `<card-element>`, `<deck-element>`, `<hand-element>`
- Animation CSS3 de retournement de carte (flip 3D + lift)
- Animation de distribution (deal) et de mélange visuel
- Drag & drop natif HTML5 entre mains et decks
- Sons contextuels (flip, tirage, placement, mélange)
- Thèmes CSS prêts à l'emploi (5 thèmes)
- Événements DOM natifs (`CustomEvent`) pour chaque interaction
- Personnalisation visuelle complète via CSS custom properties
- Trois démos fonctionnelles incluses dans le repo (animaux, poker, présidents)

### 3.2 Hors périmètre (Out of Scope)

- Logique de règles de jeu générique — à implémenter par le jeu hôte (exception : `pokerHands.js` fournit l'évaluation des mains de poker en tant qu'utilitaire de la démo Poker, non exporté publiquement)
- Réseau / multijoueur en ligne
- Persistance d'état (localStorage, backend)
- Accessibilité ARIA avancée (phase ultérieure)
- Support IE / navigateurs legacy

---

## 4. Utilisateurs cibles

| Persona | Profil | Usage principal |
|---------|--------|-----------------|
| **Développeur intégrateur** | Développeur front ES6 qui construit un jeu pédagogique ou de plateau en web | Importe le SDK, fournit ses données, branche ses règles |
| **Designer** | Personnalise l'apparence des cartes via CSS custom properties et slots HTML | Aucune modification du JS SDK |

---

## 5. Architecture technique

### Stack

| Outil | Rôle |
|-------|------|
| ES6 (modules natifs) | Logique core — aucune dépendance |
| [Lit 3](https://lit.dev) | Web components réactifs |
| [Vite](https://vite.dev) | Bundler et serveur de développement |
| Yarn | Gestionnaire de paquets |
| CSS3 | Animations et thématisation |

### Structure des fichiers

```
card-sdk/
├── index.html                ← hub de navigation vers les démos
├── PRD.md
├── package.json
├── vite.config.js            ← config Vite (dev + build démos)
├── vite.lib.config.js        ← config Vite build bibliothèque (v1.0)
├── demos/
│   ├── animals.html + animals.js     ← démo animaux (pioche, défausse, main, table, thèmes)
│   ├── poker.html + poker.js         ← démo poker (5-card draw, évaluation des mains)
│   └── presidents.html + presidents.js  ← démo présidents (ordre chronologique coopératif)
├── public/
│   ├── favicon.svg
│   ├── icons.svg
│   ├── team-button.png
│   ├── flip-card.mp3
│   ├── place-card.mp3
│   ├── shuffle-cards.mp3
│   └── take-card.mp3
└── src/
    ├── index.js              ← exports publics du SDK
    ├── themes.css            ← thèmes CSS prêts à l'emploi (dark, light, nature, fire, ocean)
    ├── core/
    │   ├── Card.js
    │   ├── Deck.js
    │   ├── Hand.js
    │   ├── Sound.js          ← utilitaire audio (préchargement + overlapping)
    │   ├── DealAnimation.js  ← orchestration des animations de distribution
    │   ├── readingOrder.js   ← tri des cartes en ordre de lecture (rangées × colonnes)
    │   ├── pokerHands.js     ← évaluation des mains de poker (usage interne démo)
    │   └── __tests__/
    │       ├── Card.test.js
    │       ├── Deck.test.js
    │       ├── Hand.test.js
    │       └── readingOrder.test.js
    └── components/
        ├── card-element.js
        ├── deck-element.js
        ├── hand-element.js
        └── table-element.js
```

---

## 6. Modèle de données

### Card

| Propriété | Type | Description |
|-----------|------|-------------|
| `id` | `string` | Identifiant unique |
| `data` | `object` | Contenu libre (titre, image, description…) |
| `faceUp` | `boolean` | Orientation visible / cachée |
| `backImage` | `string\|null` | URL de l'image au dos (dimensions libres — recadrée automatiquement) |
| `backColor` | `string\|null` | Couleur de fond au dos — complète l'image si `contain` laisse des espaces (ton sur ton) |

### Deck

| Propriété / Méthode | Type | Description |
|---------------------|------|-------------|
| `name` | `string` | Nom du deck (pioche, défausse…) |
| `cards` | `Card[]` | Liste ordonnée (index 0 = dessus) |
| `size` | `number` (get) | Nombre de cartes restantes |
| `isEmpty` | `boolean` (get) | — |
| `top` / `bottom` | `Card\|null` (get) | Lecture sans retrait |
| `shuffle()` | `Deck` | Mélange Fisher-Yates in-place, chainable |
| `draw(n)` | `Card[]` | Retire n cartes du dessus |
| `drawOne()` | `Card\|null` | Retire 1 carte du dessus |
| `addTop(card)` | `Deck` | Pose une carte sur le dessus |
| `addBottom(card)` | `Deck` | Pose une carte sous le dessous |
| `transfer(card, targetDeck, position)` | `boolean` | Déplace une carte vers un autre deck |
| `reset(cards)` | `Deck` | Réinitialise avec un nouveau jeu de cartes |

### Hand

| Propriété / Méthode | Type | Description |
|---------------------|------|-------------|
| `playerId` | `string` | Identifiant du joueur |
| `cards` | `Card[]` | Cartes en main |
| `size` | `number` (get) | — |
| `addCard(card)` | `Hand` | — |
| `addCards(cards)` | `Hand` | Distribution en lot |
| `removeCard(cardId)` | `Card\|null` | Retire et retourne la carte |
| `hasCard(cardId)` | `boolean` | — |
| `clear()` | `Card[]` | Vide la main, retourne les cartes |

---

## 7. Web components

### `<card-element>`

| Attribut / Propriété | Type | Description |
|----------------------|------|-------------|
| `card` | `Card` | Objet carte à afficher |
| `faceUp` | `boolean` | Déclenche l'animation flip |
| `disabled` | `boolean` | Désactive les interactions |

**Slots**
- `slot="front"` — contenu face visible
- `slot="back"` — contenu face cachée (ignoré si `card.backImage` est défini)

**Template de face par défaut** — si `slot="front"` n'est pas fourni, le composant affiche automatiquement les champs `card.data` reconnus :

| Champ `data` | Rendu |
|---|---|
| `image` | `<img>` pleine largeur (`object-fit` configurable via `--card-image-fit`) |
| `emoji` | Caractère centré (`--card-emoji-size`) |
| `title` | Texte gras (`--card-title-color`, `--card-title-size`) |
| `description` | Texte tronqué à 3 lignes (`--card-desc-color`, `--card-desc-size`) |

Tous les champs sont optionnels et s'empilent automatiquement.

**Comportement flip** : quand `faceUp` change (après le premier rendu), `card-element` joue automatiquement `flip-card.mp3` et déclenche l'animation de levée (`card-lift`). Aucune action supplémentaire n'est requise côté jeu hôte.

**Comportement deal** : à l'entrée dans le DOM (`firstUpdated`), chaque `card-element` joue automatiquement l'animation `card-deal` (glissement depuis le haut).

**Drag & drop** : chaque carte est draggable par défaut. Pendant le drag, la classe `.dragging` réduit l'opacité. L'id de la carte est transmis via `dataTransfer` (`text/plain`).

**Sélection de texte** : désactivée via `user-select: none` sur tous les composants.

**Événements**
- `card-click` → `{ card }` — émis au clic si non désactivé
- `card-dragstart` → `{ card }` — émis au début d'un drag

---

### `<deck-element>`

| Attribut / Propriété | Type | Description |
|----------------------|------|-------------|
| `deck` | `Deck` | Deck à représenter |
| `label` | `string` | Surcharge le nom affiché |

**Comportement** : affiche une pile de 3 couches ou l'état "Vide". Clic sur la pile = tirer une carte. La méthode `playShuffleAnimation()` déclenche l'animation visuelle de mélange.

**Drop target** : le deck accepte les drops de cartes (API HTML5 native). La classe `.drag-over` est appliquée pendant le survol — fonctionne même quand le deck est vide.

**Événements**
- `deck-draw` → `{ deck }` — émis au clic sur la pile
- `deck-drop` → `{ cardId, deck }` — émis quand une carte est déposée sur le deck

---

### `<hand-element>`

| Attribut / Propriété | Type | Description |
|----------------------|------|-------------|
| `hand` | `Hand` | Main du joueur |
| `label` | `string` | Surcharge l'identifiant affiché |
| `faceUp` | `boolean\|null` | `true`/`false` = override global · `null` (défaut) = utilise `card.faceUp` individuel |

**Drop target** : la zone de cartes accepte les drops (API HTML5 native). Feedback visuel identique à `deck-element`.

**Événements**
- `hand-card-click` → `{ card, hand }` — émis au clic sur une carte
- `hand-card-dragstart` → `{ card, hand }` — remonte depuis `card-dragstart` (bubbles + composed)
- `hand-drop` → `{ cardId, hand }` — carte déposée sur la main (depuis une table ou un autre deck)

---

### `<table-element>`

| Attribut / Propriété | Type | Description |
|----------------------|------|-------------|
| `cards` | `Card[]` | Cartes posées sur la table |
| `label` | `string` | Libellé affiché au-dessus |
| `faceUp` | `boolean\|null` | Même logique que `hand-element` |
| `sortedCards` | `Card[]` (get) | Cartes triées en ordre de lecture (haut→bas, gauche→droite) |

**Positionnement** : chaque carte est placée aux coordonnées exactes du drop, avec une rotation aléatoire (±7°) et une animation de glissement à l'atterrissage. Les cartes déjà sur la table peuvent être repositionnées par drag & drop sans animation. Hauteur configurable via `--table-free-height` (défaut `320px`), durée d'animation via `--table-free-settle` (défaut `220ms`).

**Ordre de lecture** : le getter `sortedCards` et l'événement `table-order-change → { cards }` retournent les cartes triées par rangées (tolérance verticale = 70% de `--card-height`) puis par x croissant. Dispatché à chaque repositionnement ou ajout.

**Événements**
- `table-drop` → `{ cardId }` — carte externe déposée
- `table-order-change` → `{ cards }` — ordre de lecture mis à jour
- `table-card-click` → `{ card, index }` — clic sur une carte de la table

---

## 8. CSS Custom Properties

| Propriété | Défaut | Effet |
|-----------|--------|-------|
| `--card-width` | `120px` | Largeur de toutes les cartes |
| `--card-height` | `180px` | Hauteur de toutes les cartes |
| `--card-radius` | `10px` | Arrondi des coins |
| `--card-bg` | `#fff` | Fond de la face visible |
| `--card-back-bg` | `#2c3e50` | Fond de la face cachée (visible si pas d'image dos) |
| `--card-back-image-fit` | `contain` | `object-fit` de l'image dos (`contain` = image entière, `cover` = remplissage avec recadrage) |
| `--card-image-fit` | `cover` | `object-fit` de l'image face avant (`card.data.image`) |
| `--card-emoji-size` | `2rem` | Taille de l'emoji face avant |
| `--card-title-color` | `#222` | Couleur du titre face avant |
| `--card-title-size` | `.75rem` | Taille du titre face avant |
| `--card-desc-color` | `#666` | Couleur de la description face avant |
| `--card-desc-size` | `.6rem` | Taille de la description face avant |
| `--card-padding` | `8px` | Padding interne de la face avant |
| `--card-back-image-position` | `center` | `object-position` de l'image dos |
| `--card-border-color` | `#999` | Couleur de la bordure |
| `--card-flip-duration` | `400ms` | Durée de l'animation flip |
| `--card-deal-duration` | `320ms` | Durée de l'animation de distribution |
| `--shuffle-duration` | `600ms` | Durée de l'animation de mélange visuel |
| `--hand-gap` | `8px` | Espacement entre les cartes en main |
| `--hand-drag-over-bg` | `rgba(255,255,255,.05)` | Fond de la main au survol drag |
| `--deck-label-color` | `#555` | Couleur du libellé sous le deck |
| `--hand-label-color` | `#555` | Couleur du libellé de la main |
| `--table-bg` | `transparent` | Fond de la table de jeu |
| `--table-border-color` | `#444` | Bordure de la table de jeu |
| `--table-drag-over-bg` | `rgba(255,255,255,.05)` | Fond au survol drag (mode free) |
| `--table-padding` | `16px` | Padding interne de la table |
| `--table-radius` | `12px` | Arrondi des coins de la table |
| `--table-label-color` | `#555` | Couleur du libellé de la table |
| `--table-hint-color` | `#555` | Couleur du texte "Déposez des cartes ici" |

---

## 9. Flux utilisateur principaux

### Initialisation d'une partie

```
1. Instancier N Card avec données métier
2. Instancier un Deck "pioche" avec ces cartes
3. deck.shuffle()
4. Instancier N Hand (un par joueur)
5. hand.addCards(deck.draw(nbCartes)) pour chaque joueur
6. Monter les composants Lit, lier les propriétés
```

### Tirer une carte

```
Clic sur <deck-element>
→ CustomEvent "deck-draw"
→ Jeu hôte : card = deck.drawOne()
→ Jeu hôte : hand.addCard(card)
→ Re-render (ou réactivité Lit si état géré dans un composant parent)
```

### Défausser une carte (clic)

```
Clic sur <card-element> dans une <hand-element>
→ CustomEvent "hand-card-click" { card, hand }
→ Jeu hôte : hand.removeCard(card.id)
→ Jeu hôte : discardDeck.addTop(card)   // ou addBottom
→ requestUpdate() sur hand-element et deck-element
```

### Défausser une carte (drag & drop)

```
Drag d'une <card-element> vers une <deck-element>
→ CustomEvent "card-dragstart" { card }  (sur card-element)
→ Survol de deck-element → classe .drag-over (feedback visuel)
→ Drop → CustomEvent "deck-drop" { cardId, deck }
→ Jeu hôte : hand.removeCard(cardId)
→ Jeu hôte : discardDeck.addTop(card)
→ requestUpdate() sur hand-element et deck-element
```

### Transférer entre decks

```
deck.transfer(card, targetDeck, 'bottom')
// La carte est retirée de deck et ajoutée en bas de targetDeck
```

---

## 10. Critères d'acceptance

| ID | Critère |
|----|---------|
| A1 | `deck.shuffle()` produit un ordre différent sur 100 appels consécutifs (probabilité > 99 %) |
| A2 | `deck.draw(n)` ne retourne pas plus de cartes que `deck.size` |
| A3 | `deck.transfer(card, target)` retire la carte du deck source et la place dans target |
| A4 | `<card-element faceUp>` déclenche l'animation CSS flip sans JS supplémentaire |
| A5 | Tous les styles sont surchargeables via CSS custom properties sans `!important` |
| A6 | Les `CustomEvent` remontent au document (bubbles + composed) |
| A7 | Le core (`Card`, `Deck`, `Hand`) est importable sans importer Lit |
| A8 | Les trois démos démarrent avec `yarn dev` sans erreur console |
| A9 | Un drag de carte vers un deck vide déclenche bien `deck-drop` |
| A10 | L'animation flip ne produit pas de saut visuel au retour en position hover |

---

## 11. Roadmap

| Phase | Contenu | Statut |
|-------|---------|--------|
| **v0.1** | Core (Card, Deck, Hand) + web components + démo animaux | ✅ Livré |
| **v0.1.1** | Image + couleur de fond au dos des cartes | ✅ Livré |
| **v0.1.2** | Animation de retournement (flip 3D + lift) + sons (`Sound.js`) | ✅ Livré |
| **v0.2** | Template de face enrichi (image/emoji/title/desc) + 5 thèmes CSS | ✅ Livré |
| **v0.3** | Animation de distribution (deal) et de mélange visuel (`DealAnimation.js`) | ✅ Livré |
| **v0.4** | Drag & drop natif entre hand et deck | ✅ Livré |
| **v0.4.1** | `<table-element>` — table de jeu à positionnement libre | ✅ Livré |
| **v0.5** | Tests unitaires core (Vitest) | ✅ Livré |
| **v0.5.1** | `table-element` mode free : positionnement libre avec rotation aléatoire et animation de glissement | ✅ Livré |
| **v0.5.2** | `table-element` mode free : déplacement des cartes déjà sur la table | ✅ Livré |
| **v0.5.3** | Package `hanhaechi/playing-cards` intégré (devDependency) | ✅ Livré |
| **v0.5.4** | `table-element` mode free : getter `sortedCards` + événement `table-order-change` (`readingOrder.js`) | ✅ Livré |
| **v0.5.5** | Démo Poker (5-card draw + `pokerHands.js`) + démo Présidents + hub `index.html` | ✅ Livré |
| **v1.0** | Package npm publiable (`/dist` + types JSDoc) — `vite.lib.config.js` prêt | À faire |

---

## 12. Hypothèses et contraintes

- Le jeu hôte est responsable de toute la logique métier (règles, scoring, tour de jeu).
- La gestion d'état est laissée au jeu hôte ; le SDK ne fournit pas de store.
- Le SDK cible les navigateurs modernes supportant les Web Components et les propriétés CSS individuelles de transform (`scale`, `translate`) : Chrome 104+, Firefox 72+, Safari 14.1+.
- ES6 modules natifs uniquement — pas de transpilation CommonJS.
- Le drag & drop repose sur l'API HTML5 native — pas de bibliothèque externe.
