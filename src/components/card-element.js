import { LitElement, html, css } from 'lit';
import { Sounds } from '../core/Sound.js';

export class CardElement extends LitElement {
  static properties = {
    card:        { type: Object },
    faceUp:      { type: Boolean, reflect: true },
    disabled:    { type: Boolean, reflect: true },
    interactive: { type: Boolean, reflect: true },
    showGhost:   { type: Boolean },
  };

  static styles = css`
    :host {
      display: inline-block;
      width: var(--card-width, 120px);
      height: var(--card-height, 180px);
      perspective: 600px;
      cursor: pointer;
      user-select: none;
    }
    :host([disabled]),
    :host(:not([interactive])) { cursor: default; pointer-events: none; }

    /* ── Drag ── */
    :host(.dragging-hidden) { visibility: hidden; }

    /* ── Animation distribution ── */
    :host(.dealing) {
      animation: card-deal var(--card-deal-duration, 320ms) cubic-bezier(.2,0,.3,1) both;
    }
    @keyframes card-deal {
      from { translate: 0 -20px; scale: .88; opacity: 0; }
      to   { translate: 0   0px; scale:   1; opacity: 1; }
    }

    /* ── Animation retournement ── */
    :host(.flipping) {
      animation: card-lift var(--card-flip-duration, 400ms) ease;
    }
    @keyframes card-lift {
      0%   { scale: 1;    }
      40%  { scale: 1.1;  }
      100% { scale: 1;    }
    }

    .card-inner {
      position: relative;
      width: 100%;
      height: 100%;
      transform-style: preserve-3d;
      transition: transform var(--card-flip-duration, 400ms) cubic-bezier(.4,0,.2,1);
      border-radius: var(--card-radius, 10px);
    }
    :host([faceUp]) .card-inner { transform: rotateY(180deg); }

    .card-face {
      position: absolute;
      inset: 0;
      backface-visibility: hidden;
      border-radius: inherit;
      overflow: hidden;
      border: 2px solid var(--card-border-color, #999);
      background: var(--card-bg, #fff);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      box-shadow: 0 2px 8px rgba(0,0,0,.2);
    }

    /* --- DOS --- */
    .card-back { background: var(--card-back-bg, #2c3e50); }
    .card-back img {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: var(--card-back-image-fit, contain);
      object-position: var(--card-back-image-position, center);
      border-radius: inherit;
      display: block;
    }

    /* --- FACE --- */
    .card-front { transform: rotateY(180deg); }

    .card-content {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: space-between;
      width: 100%;
      height: 100%;
      padding: var(--card-padding, 8px);
      box-sizing: border-box;
      gap: 4px;
    }
    .card-image {
      width: 100%;
      flex: 1 1 0;
      min-height: 0;
      object-fit: var(--card-image-fit, cover);
      border-radius: calc(var(--card-radius, 10px) - 4px);
    }
    .card-emoji {
      font-size: var(--card-emoji-size, 2rem);
      line-height: 1;
      flex-shrink: 0;
    }
    .card-title {
      font-size: var(--card-title-size, .75rem);
      font-weight: 700;
      color: var(--card-title-color, #222);
      text-align: center;
      flex-shrink: 0;
      line-height: 1.2;
    }
    .card-desc {
      font-size: var(--card-desc-size, .6rem);
      color: var(--card-desc-color, #666);
      text-align: center;
      flex-shrink: 0;
      line-height: 1.3;
      overflow: hidden;
      display: -webkit-box;
      -webkit-line-clamp: 3;
      -webkit-box-orient: vertical;
    }
  `;

  constructor() {
    super();
    this.card        = null;
    this.faceUp      = false;
    this.disabled    = false;
    this.interactive = true;
    this.showGhost   = false;
    this._initialized = false;
  }

  firstUpdated() {
    // Animation de distribution dès l'apparition de la carte
    const dealDuration = parseFloat(
      getComputedStyle(this).getPropertyValue('--card-deal-duration') || '320'
    );
    this.classList.add('dealing');
    setTimeout(() => this.classList.remove('dealing'), dealDuration);

    // Activation du son de flip après le premier frame (évite les faux positifs)
    requestAnimationFrame(() => { this._initialized = true; });
  }

  updated(changed) {
    if (changed.has('faceUp') && this._initialized) {
      Sounds.flip();
      const duration = parseFloat(
        getComputedStyle(this).getPropertyValue('--card-flip-duration') || '400'
      );
      this.classList.add('flipping');
      setTimeout(() => this.classList.remove('flipping'), duration);
    }
  }

  _onClick() {
    if (this.disabled) return;
    this.dispatchEvent(new CustomEvent('card-click', {
      detail: { card: this.card },
      bubbles: true, composed: true,
    }));
  }

  _onDragStart(e) {
    if (!this.card || this.disabled || !this.interactive) { e.preventDefault(); return; }
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', this.card.id);
    this.classList.add('dragging');
    if (!this.showGhost) requestAnimationFrame(() => this.classList.add('dragging-hidden'));

    // setDragImage avec un ghost plat pour éviter le miroir causé par rotateY(180deg)
    const ghost = this._makeDragGhost();
    document.body.appendChild(ghost);
    e.dataTransfer.setDragImage(ghost, ghost._w / 2, ghost._h / 2);
    requestAnimationFrame(() => ghost.remove());

    this.dispatchEvent(new CustomEvent('card-dragstart', {
      detail: { card: this.card },
      bubbles: true, composed: true,
    }));
  }

  _makeDragGhost() {
    const w = this.offsetWidth  || 120;
    const h = this.offsetHeight || 180;
    const d = this.card?.data ?? {};

    const el = document.createElement('div');
    el._w = w; el._h = h;
    el.style.cssText = `position:fixed;top:-${h * 3}px;left:0;width:${w}px;height:${h}px;`
      + `border-radius:var(--card-radius,8px);`
      + `border:2px solid var(--card-border-color,#999);`
      + `overflow:hidden;pointer-events:none;`
      + `box-shadow:0 4px 16px rgba(0,0,0,.5);`;

    if (!this.faceUp) {
      el.style.background = this.card?.backColor || 'var(--card-back-bg,#2c3e50)';
      if (this.card?.backImage) {
        const img = document.createElement('img');
        img.src = this.card.backImage;
        img.style.cssText = 'width:100%;height:100%;object-fit:contain;display:block;';
        el.appendChild(img);
      }
    } else if (d.image) {
      el.style.background = 'var(--card-bg,#fff)';
      const img = document.createElement('img');
      img.src = d.image;
      img.style.cssText = 'width:100%;height:100%;object-fit:cover;display:block;';
      el.appendChild(img);
    } else {
      // Reproduire fidèlement la face : fond thème + emoji + titre + description
      el.style.background = 'var(--card-bg,#fff)';
      const content = document.createElement('div');
      content.style.cssText = 'display:flex;flex-direction:column;align-items:center;'
        + 'justify-content:space-between;width:100%;height:100%;'
        + 'padding:var(--card-padding,8px);box-sizing:border-box;gap:4px;';
      if (d.emoji) {
        const em = document.createElement('span');
        em.textContent = d.emoji;
        em.style.cssText = `font-size:var(--card-emoji-size,2rem);line-height:1;flex-shrink:0;${d.emojiStyle ?? ''}`;
        content.appendChild(em);
      }
      if (d.title) {
        const t = document.createElement('span');
        t.textContent = d.title;
        t.style.cssText = `font-size:var(--card-title-size,.75rem);font-weight:700;`
          + `color:var(--card-title-color,#222);text-align:center;flex-shrink:0;${d.titleStyle ?? ''}`;
        content.appendChild(t);
      }
      if (d.description) {
        const desc = document.createElement('span');
        desc.textContent = d.description;
        desc.style.cssText = `font-size:var(--card-desc-size,.6rem);color:var(--card-desc-color,#666);`
          + 'text-align:center;flex-shrink:0;line-height:1.3;overflow:hidden;'
          + 'display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;';
        content.appendChild(desc);
      }
      el.appendChild(content);
    }

    return el;
  }

  _onDragEnd(e) {
    this.classList.remove('dragging', 'dragging-hidden');
    this.dispatchEvent(new CustomEvent('card-dragend', {
      detail: { card: this.card, clientX: e.clientX, clientY: e.clientY },
      bubbles: true, composed: true,
    }));
  }

  _defaultFront() {
    const d = this.card?.data ?? {};
    return html`
      <div class="card-content">
        ${d.image    ? html`<img class="card-image" src="${d.image}" alt="" />` : ''}
        ${d.emoji    ? html`<span class="card-emoji" style=${d.emojiStyle ?? ''}>${d.emoji}</span>` : ''}
        ${d.title    ? html`<span class="card-title" style=${d.titleStyle ?? ''}>${d.title}</span>` : ''}
        ${d.description ? html`<span class="card-desc">${d.description}</span>` : ''}
      </div>
    `;
  }

  render() {
    return html`
      <div class="card-inner"
        draggable="true"
        @click=${this._onClick}
        @dragstart=${this._onDragStart}
        @dragend=${this._onDragEnd}>
        <div class="card-face card-back"
          style=${this.card?.backColor ? `background:${this.card.backColor}` : ''}>
          ${this.card?.backImage
            ? html`<img src="${this.card.backImage}" alt="" />`
            : html`<slot name="back"><span style="color:#fff;font-size:2rem">🂠</span></slot>`
          }
        </div>
        <div class="card-face card-front">
          <slot name="front">${this._defaultFront()}</slot>
        </div>
      </div>
    `;
  }
}

customElements.define('card-element', CardElement);
