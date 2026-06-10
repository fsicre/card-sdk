import { LitElement, html, css } from 'lit';
import './card-element.js';
import { readingOrder } from '../core/readingOrder.js';

export class TableElement extends LitElement {
  static properties = {
    cards:     { type: Array },
    label:     { type: String },
    faceUp:    {},              // null = card.faceUp | true/false = override global
    _dragOver: { state: true },
  };

  static styles = css`
    :host {
      display: block;
      user-select: none;
    }

    .table-label {
      font-size: .8rem;
      color: var(--table-label-color, #555);
      margin-bottom: 6px;
    }

    .table {
      position: relative;
      height: var(--table-free-height, 320px);
      padding: var(--table-padding, 16px);
      border-radius: var(--table-radius, 12px);
      border: 2px dashed var(--table-border-color, #444);
      background: var(--table-bg, transparent);
      transition: background 150ms, border-color 150ms;
      box-sizing: border-box;
    }
    .table.drag-over {
      border-color: var(--card-border-color, #999);
      background: var(--table-drag-over-bg, rgba(255,255,255,.05));
    }

    .table card-element {
      position: absolute;
      top: 0;
      left: 0;
      transition: transform var(--table-free-settle, 220ms) cubic-bezier(.2,.8,.3,1);
      will-change: transform;
      animation: none; /* neutralise card-deal hérité de card-element */
    }

    .empty-hint {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      color: var(--table-hint-color, #555);
      font-size: .8rem;
      pointer-events: none;
      white-space: nowrap;
    }
  `;

  constructor() {
    super();
    this.cards          = [];
    this.label          = '';
    this.faceUp         = null;
    this._dragOver      = false;
    this._cardPositions = new Map(); // cardId → { x, y, rotation }
    this._pendingSettle = null;      // animation de pose pour le prochain drop
  }

  connectedCallback() {
    super.connectedCallback();
    this.addEventListener('card-dragend', this._onChildDragEnd);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.removeEventListener('card-dragend', this._onChildDragEnd);
  }

  _onChildDragEnd(e) {
    const { card, clientX, clientY } = e.detail;
    if (!this.cards.some(c => c.id === card.id)) return;

    const tableDiv = this.shadowRoot?.querySelector('.table');
    if (!tableDiv) return;
    const rect = tableDiv.getBoundingClientRect();

    if (clientX < rect.left || clientX > rect.right ||
        clientY < rect.top  || clientY > rect.bottom) return;

    const { w: cw, h: ch } = this._cardSize();
    const pad = 16;
    const x = Math.min(Math.max(pad, clientX - rect.left - cw / 2), tableDiv.clientWidth  - cw - pad);
    const y = Math.min(Math.max(pad, clientY - rect.top  - ch / 2), tableDiv.clientHeight - ch - pad);
    const rotation = this._randomRotation();
    this._cardPositions.set(card.id, { x, y, rotation });

    const cardEl = Array.from(tableDiv.querySelectorAll('card-element'))
      .find(el => el.card?.id === card.id);
    if (cardEl) {
      cardEl.style.transition = 'none';
      cardEl.style.transform  = `translate(${x}px, ${y}px) rotate(${rotation}deg)`;
      cardEl.offsetWidth;
      cardEl.style.transition = '';
    }

    this.requestUpdate();
    this._dispatchOrderChange();
  }

  // ── Groupes spatiaux ────────────────────────────────────────────

  /**
   * Détecte les groupes de cartes proches ou superposées sur la table.
   * Deux cartes font partie du même groupe si leurs boîtes englobantes
   * se chevauchent (ou se trouvent à moins de `threshold` pixels l'une de l'autre).
   *
   * @param {number} threshold  Marge en px au-delà du chevauchement strict (défaut : 0)
   * @returns {Card[][]}        Liste de groupes, chaque groupe étant un tableau de cartes
   */
  detectGroups(threshold = 0) {
    const cards = this.cards;
    if (!cards.length) return [];

    const { w, h } = this._cardSize();

    // Union-Find avec path compression
    const parent = new Map(cards.map(c => [c.id, c.id]));
    const find = id => {
      if (parent.get(id) !== id) parent.set(id, find(parent.get(id)));
      return parent.get(id);
    };
    const union = (a, b) => parent.set(find(a), find(b));

    for (let i = 0; i < cards.length; i++) {
      for (let j = i + 1; j < cards.length; j++) {
        const pa = this._cardPositions.get(cards[i].id);
        const pb = this._cardPositions.get(cards[j].id);
        if (!pa || !pb) continue;

        const overlap =
          pa.x - threshold < pb.x + w &&
          pb.x - threshold < pa.x + w &&
          pa.y - threshold < pb.y + h &&
          pb.y - threshold < pa.y + h;

        if (overlap) union(cards[i].id, cards[j].id);
      }
    }

    const groups = new Map();
    for (const card of cards) {
      const root = find(card.id);
      if (!groups.has(root)) groups.set(root, []);
      groups.get(root).push(card);
    }

    return [...groups.values()];
  }

  // ── Ordre de lecture ────────────────────────────────────────────

  _readingOrder() {
    const { h: ch } = this._cardSize();
    return readingOrder(this.cards, this._cardPositions, ch);
  }

  get sortedCards() { return this._readingOrder(); }

  _dispatchOrderChange() {
    this.dispatchEvent(new CustomEvent('table-order-change', {
      detail: { cards: this._readingOrder() },
      bubbles: true, composed: true,
    }));
  }

  // ── Helpers ─────────────────────────────────────────────────────

  _randomRotation() {
    return (Math.random() - 0.5) * 14;
  }

  _cardSize() {
    const style = getComputedStyle(this);
    const w = parseFloat(style.getPropertyValue('--card-width'))  || 120;
    const h = parseFloat(style.getPropertyValue('--card-height')) || 180;
    return { w, h };
  }

  updated(changedProps) {
    if (!changedProps.has('cards')) return;

    const table = this.shadowRoot?.querySelector('.table');
    const { w: cw, h: ch } = this._cardSize();
    const pad = 16;
    const tableW = table ? table.clientWidth  : 400;
    const tableH = table ? table.clientHeight : 320;

    for (const card of this.cards) {
      if (!this._cardPositions.has(card.id)) {
        const maxX = Math.max(pad, tableW - cw - pad);
        const maxY = Math.max(pad, tableH - ch - pad);
        this._cardPositions.set(card.id, {
          x: pad + Math.random() * maxX,
          y: pad + Math.random() * maxY,
          rotation: this._randomRotation(),
        });
      }
    }

    const current = new Set(this.cards.map(c => c.id));
    for (const id of this._cardPositions.keys()) {
      if (!current.has(id)) this._cardPositions.delete(id);
    }

    this._dispatchOrderChange();

    // Animation de pose pour une carte nouvellement droppée
    if (this._pendingSettle) {
      const { cardId, x, y, finalX, finalY, rotation } = this._pendingSettle;
      this._pendingSettle = null;

      const cardEl = table
        ? Array.from(table.querySelectorAll('card-element')).find(el => el.card?.id === cardId)
        : null;

      if (cardEl) {
        // Forcer la carte au point de drop exact, sans transition
        cardEl.style.transition = 'none';
        cardEl.style.transform  = `translate(${x}px, ${y}px) rotate(0deg)`;
        cardEl.offsetWidth; // force reflow pour valider l'état initial

        // Réactiver la transition CSS puis animer vers la position finale
        cardEl.style.transition = '';
        requestAnimationFrame(() => {
          this._cardPositions.set(cardId, { x: finalX, y: finalY, rotation });
          cardEl.style.transform = `translate(${finalX}px, ${finalY}px) rotate(${rotation}deg)`;
        });
      }
    }
  }

  // ── Drag handlers ───────────────────────────────────────────────

  _onDragOver(e) {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    this._dragOver = true;
  }

  _onDragLeave(e) {
    if (this.shadowRoot.contains(e.relatedTarget)) return;
    this._dragOver = false;
  }

  _onDrop(e) {
    e.preventDefault();
    this._dragOver = false;
    const cardId = e.dataTransfer.getData('text/plain');
    if (!cardId) return;
    if (this.cards.some(c => c.id === cardId)) return;

    const tableDiv = this.shadowRoot.querySelector('.table');
    const rect = tableDiv.getBoundingClientRect();
    const { w: cw, h: ch } = this._cardSize();
    const pad = 16;
    const clamp = (v, min, max) => Math.min(Math.max(v, min), max);
    const x = clamp(e.clientX - rect.left - cw / 2, pad, tableDiv.clientWidth  - cw - pad);
    const y = clamp(e.clientY - rect.top  - ch / 2, pad, tableDiv.clientHeight - ch - pad);

    // Position initiale : point exact du drop, sans rotation
    this._cardPositions.set(cardId, { x, y, rotation: 0 });

    // Position finale : petit glissement aléatoire + rotation
    const finalX = clamp(x + (Math.random() - 0.5) * 24, pad, tableDiv.clientWidth  - cw - pad);
    const finalY = clamp(y + (Math.random() - 0.5) * 16, pad, tableDiv.clientHeight - ch - pad);
    this._pendingSettle = { cardId, x, y, finalX, finalY, rotation: this._randomRotation() };

    this.dispatchEvent(new CustomEvent('table-drop', {
      detail: { cardId },
      bubbles: true, composed: true,
    }));
  }

  // ── Rendu ───────────────────────────────────────────────────────

  render() {
    const cards = this.cards;
    return html`
      ${this.label ? html`<div class="table-label">${this.label}</div>` : ''}
      <div
        class="table ${this._dragOver ? 'drag-over' : ''}"
        @dragover=${this._onDragOver}
        @dragleave=${this._onDragLeave}
        @drop=${this._onDrop}>
        ${cards.length === 0
          ? html`<span class="empty-hint">Déposez des cartes ici</span>`
          : cards.map((card, i) => {
              const pos = this._cardPositions.get(card.id);
              const transform = pos
                ? `translate(${pos.x}px, ${pos.y}px) rotate(${pos.rotation}deg)`
                : 'translate(0,0)';
              return html`
                <card-element
                  .card=${card}
                  ?faceUp=${this.faceUp ?? card.faceUp}
                  style="transform:${transform}"
                  @dragover=${this._onDragOver}
                  @card-click=${(e) => this._onCardClick(e, card, i)}>
                </card-element>
              `;
            })
        }
      </div>
    `;
  }

  _onCardClick(e, card, index) {
    this.dispatchEvent(new CustomEvent('table-card-click', {
      detail: { card, index },
      bubbles: true, composed: true,
    }));
  }
}

customElements.define('table-element', TableElement);
