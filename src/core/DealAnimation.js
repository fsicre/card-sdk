/**
 * DealAnimation.fly(fromEl, toEl, options)
 *
 * Anime un ghost de carte volant du centre de fromEl (deck-element) vers la position
 * exacte où la prochaine carte apparaîtra dans toEl.
 * Si toEl expose une méthode nextSlotRect(), elle est utilisée en priorité.
 * Retourne une Promise résolue quand l'animation est terminée.
 *
 * Usage :
 *   const card = draw.drawOne();
 *   deckEl.requestUpdate();
 *   await DealAnimation.fly(deckEl, handEl);
 *   hand.addCard(card);
 *   handEl.requestUpdate();
 */
export const DealAnimation = {
  fly(fromEl, toEl, { duration = 400 } = {}) {
    const fromRect = fromEl.getBoundingClientRect();

    const cs = getComputedStyle(fromEl);
    const w  = parseFloat(cs.getPropertyValue('--card-width'))  || 120;
    const h  = parseFloat(cs.getPropertyValue('--card-height')) || 180;

    const startX = fromRect.left + (fromRect.width  - w) / 2;
    const startY = fromRect.top  + (fromRect.height - h) / 2;

    // Cible : nextSlotRect() si disponible, sinon centre de l'élément
    const slot   = typeof toEl.nextSlotRect === 'function' ? toEl.nextSlotRect() : null;
    const target = slot ?? toEl.getBoundingClientRect();
    const endX   = Math.min(target.x, window.innerWidth  - w - 8);
    const endY   = Math.min(Math.max(8, target.y), window.innerHeight - h - 8);

    const top = fromEl.deck?.top;

    const ghost = document.createElement('div');
    ghost.style.cssText = [
      'position:fixed', 'left:0', 'top:0',
      `width:${w}px`, `height:${h}px`,
      `background:${top?.backColor || 'var(--card-back-bg,#2c3e50)'}`,
      `border-radius:var(--card-radius,8px)`,
      `border:2px solid var(--card-border-color,#999)`,
      'overflow:hidden', 'pointer-events:none', 'z-index:9999',
      'will-change:transform,opacity',
      `box-shadow:0 8px 24px rgba(0,0,0,.5)`,
      `transform:translate(${startX}px,${startY}px)`,
    ].join(';');

    if (top?.backImage) {
      const img = document.createElement('img');
      img.src = top.backImage;
      img.style.cssText = 'width:100%;height:100%;object-fit:contain;display:block;';
      ghost.appendChild(img);
    }

    document.body.appendChild(ghost);
    ghost.offsetWidth; // force reflow

    return new Promise(resolve => {
      const fadeDuration = Math.round(duration * 0.25);
      const fadeDelay    = duration - fadeDuration;

      ghost.style.transition = [
        `transform ${duration}ms cubic-bezier(.22,1,.36,1)`,
        `opacity ${fadeDuration}ms ${fadeDelay}ms ease-in`,
      ].join(',');

      requestAnimationFrame(() => {
        ghost.style.transform = `translate(${endX}px,${endY}px)`;
        ghost.style.opacity   = '0';

        let resolved = false;
        const done = () => { if (!resolved) { resolved = true; ghost.remove(); resolve(); } };
        ghost.addEventListener('transitionend', done, { once: true });
        setTimeout(done, duration + 150);
      });
    });
  },
};
