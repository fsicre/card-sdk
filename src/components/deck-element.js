import { LitElement, html, css } from 'lit';

export class DeckElement extends LitElement {
  static properties = {
    deck:       { type: Object },
    label:      { type: String },
    _dragOver:  { state: true },
  };

  static styles = css`
    :host {
      display: inline-flex;
      flex-direction: column;
      align-items: center;
      gap: 8px;
      user-select: none;
    }
    .stack {
      position: relative;
      width: var(--card-width, 120px);
      height: var(--card-height, 180px);
      cursor: pointer;
    }
    .stack-layer {
      position: absolute;
      inset: 0;
      border-radius: var(--card-radius, 10px);
      background: var(--card-back-bg, #2c3e50);
      border: 2px solid var(--card-border-color, #999);
      box-shadow: 0 2px 8px rgba(0,0,0,.2);
      overflow: hidden;
    }
    .stack-layer img {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: var(--card-back-image-fit, contain);
      object-position: var(--card-back-image-position, center);
      display: block;
    }
    .stack-layer:nth-child(1) { transform: translate(4px,  4px); opacity: .5; }
    .stack-layer:nth-child(2) { transform: translate(2px,  2px); opacity: .7; }
    .stack-layer:nth-child(3) { transform: translate(0,    0);               }

    /* ── Animation mélange ── */
    :host(.shuffling) .stack-layer:nth-child(1) {
      animation: shuffle-1 var(--shuffle-duration, 600ms) ease infinite;
    }
    :host(.shuffling) .stack-layer:nth-child(2) {
      animation: shuffle-2 var(--shuffle-duration, 600ms) ease infinite;
      animation-delay: 60ms;
    }
    :host(.shuffling) .stack-layer:nth-child(3) {
      animation: shuffle-3 var(--shuffle-duration, 600ms) ease infinite;
      animation-delay: 120ms;
    }
    @keyframes shuffle-1 {
      0%,100% { transform: translate(4px,  4px) rotate(0deg);  }
      30%     { transform: translate(-14px, -8px) rotate(-12deg); }
      60%     { transform: translate(16px,  -4px) rotate(10deg);  }
    }
    @keyframes shuffle-2 {
      0%,100% { transform: translate(2px,  2px) rotate(0deg);  }
      30%     { transform: translate(-10px, -10px) rotate(-8deg);  }
      60%     { transform: translate(14px,  -2px) rotate(7deg);   }
    }
    @keyframes shuffle-3 {
      0%,100% { transform: translate(0, 0)   rotate(0deg);  }
      30%     { transform: translate(-6px,  -12px) rotate(-5deg);  }
      60%     { transform: translate(12px,  -6px)  rotate(5deg);   }
    }

    /* ── Drop target ── */
    .stack.drag-over,
    .empty.drag-over {
      outline: 3px solid var(--card-border-color, #999);
      outline-offset: 3px;
      filter: brightness(1.3);
    }

    .empty {
      display: flex;
      align-items: center;
      justify-content: center;
      width: var(--card-width, 120px);
      height: var(--card-height, 180px);
      border: 2px dashed var(--card-border-color, #999);
      border-radius: var(--card-radius, 10px);
      color: #aaa;
      font-size: .85rem;
    }
    .count {
      font-size: .8rem;
      color: var(--deck-label-color, #555);
    }
  `;

  constructor() {
    super();
    this.deck      = null;
    this.label     = '';
    this._dragOver = false;
  }

  playShuffleAnimation() {
    this.classList.add('shuffling');
  }

  stopShuffleAnimation() {
    this.classList.remove('shuffling');
  }

  _onDraw() {
    this.dispatchEvent(new CustomEvent('deck-draw', {
      detail: { deck: this.deck },
      bubbles: true, composed: true,
    }));
  }

  _onDragOver(e) {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    this._dragOver = true;
  }

  _onDragLeave(e) {
    // Ignorer les events provenant d'enfants
    if (this.shadowRoot.contains(e.relatedTarget)) return;
    this._dragOver = false;
  }

  _onDrop(e) {
    e.preventDefault();
    this._dragOver = false;
    const cardId = e.dataTransfer.getData('text/plain');
    if (!cardId) return;
    this.dispatchEvent(new CustomEvent('deck-drop', {
      detail: { cardId, deck: this.deck },
      bubbles: true, composed: true,
    }));
  }

  render() {
    const size = this.deck?.size ?? 0;
    const top  = this.deck?.top;
    const backStyle = top?.backColor ? `background:${top.backColor}` : '';
    const backImg   = top?.backImage
      ? html`<img src="${top.backImage}" alt="" />`
      : html``;

    return html`
      ${size > 0
        ? html`
          <div class="stack ${this._dragOver ? 'drag-over' : ''}"
            @click=${this._onDraw}
            @dragover=${this._onDragOver}
            @dragleave=${this._onDragLeave}
            @drop=${this._onDrop}
            title="Tirer une carte">
            <div class="stack-layer" style=${backStyle}>${backImg}</div>
            <div class="stack-layer" style=${backStyle}>${backImg}</div>
            <div class="stack-layer" style=${backStyle}>${backImg}</div>
          </div>`
        : html`<div class="empty ${this._dragOver ? 'drag-over' : ''}"
            @dragover=${this._onDragOver}
            @dragleave=${this._onDragLeave}
            @drop=${this._onDrop}>Vide</div>`
      }
      <span class="count">${this.label || this.deck?.name} · ${size} carte${size > 1 ? 's' : ''}</span>
    `;
  }
}

customElements.define('deck-element', DeckElement);
