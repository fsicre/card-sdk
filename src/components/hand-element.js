import { LitElement, html, css } from 'lit';
import './card-element.js';

export class HandElement extends LitElement {
  static properties = {
    hand:        { type: Object },
    label:       { type: String },
    faceUp:      {}, // null = card.faceUp individuel | true/false = override global
    interactive: { type: Boolean }, // false = cartes visibles mais non manipulables
    _dragOver:   { state: true },
  };

  static styles = css`
    :host { display: block; user-select: none; }
    .hand-label {
      font-size: .8rem;
      color: var(--hand-label-color, #555);
      margin-bottom: 4px;
    }
    .cards {
      display: flex;
      flex-wrap: wrap;
      gap: var(--hand-gap, 8px);
      min-height: calc(var(--card-height, 180px) + 8px);
      padding: 4px;
      border-radius: var(--card-radius, 10px);
      border: 2px solid transparent;
      transition: border-color 150ms, background 150ms;
    }
    .cards.drag-over {
      border-color: var(--card-border-color, #999);
      background: var(--hand-drag-over-bg, rgba(255,255,255,.05));
    }
    card-element {
      transition: translate 200ms ease;
    }
    card-element:hover {
      translate: 0 -8px;
    }
    /* Pas de survol si la carte n'est pas interactive (pointer-events:none l'empêche déjà,
       mais cette règle annule le translate si jamais la main entière est non-interactive) */
    card-element:not([interactive]):hover {
      translate: 0 0;
    }
  `;

  constructor() {
    super();
    this.hand        = null;
    this.label       = '';
    this.faceUp      = null;
    this.interactive = true;
    this._dragOver   = false;
  }

  /**
   * Retourne un DOMRect positionné à l'emplacement où la prochaine carte
   * apparaîtra dans la main (juste après la dernière carte existante).
   * Utile pour cibler précisément une animation de distribution.
   */
  nextSlotRect() {
    const cs    = getComputedStyle(this);
    const cardW = parseFloat(cs.getPropertyValue('--card-width'))  || 120;
    const cardH = parseFloat(cs.getPropertyValue('--card-height')) || 180;
    const gap   = parseFloat(cs.getPropertyValue('--hand-gap') || '8') || 8;

    const cards = this.shadowRoot?.querySelectorAll('card-element');
    if (cards?.length > 0) {
      const last = cards[cards.length - 1].getBoundingClientRect();
      return new DOMRect(last.right + gap, last.top, cardW, cardH);
    }

    const zone = this.shadowRoot?.querySelector('.cards');
    if (zone) {
      const r = zone.getBoundingClientRect();
      return new DOMRect(r.left + 4, r.top + (r.height - cardH) / 2, cardW, cardH);
    }

    const r = this.getBoundingClientRect();
    return new DOMRect(r.left + (r.width - cardW) / 2, r.top + (r.height - cardH) / 2, cardW, cardH);
  }

  _onCardClick(e, card) {
    this.dispatchEvent(new CustomEvent('hand-card-click', {
      detail: { card, hand: this.hand },
      bubbles: true, composed: true,
    }));
  }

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
    this.dispatchEvent(new CustomEvent('hand-drop', {
      detail: { cardId, hand: this.hand },
      bubbles: true, composed: true,
    }));
  }

  render() {
    const cards = this.hand?.cards ?? [];
    return html`
      <div class="hand-label">
        ${this.label || this.hand?.playerId} · ${cards.length} carte${cards.length > 1 ? 's' : ''}
      </div>
      <div class="cards ${this._dragOver ? 'drag-over' : ''}"
        @dragover=${this._onDragOver}
        @dragleave=${this._onDragLeave}
        @drop=${this._onDrop}>
        ${cards.map(card => html`
          <card-element
            .card=${card}
            ?faceUp=${this.faceUp ?? card.faceUp}
            .interactive=${this.interactive}
            @card-click=${(e) => this._onCardClick(e, card)}
          ></card-element>
        `)}
      </div>
    `;
  }
}

customElements.define('hand-element', HandElement);
