const _cache = new Map();

function _get(src) {
  if (!_cache.has(src)) _cache.set(src, new Audio(src));
  return _cache.get(src);
}

// cloneNode permet les lectures en overlapping (rapid clicks)
export function playSound(src) {
  _get(src).cloneNode().play().catch(() => {});
}

export const Sounds = {
  flip:    () => playSound('/flip-card.mp3'),
  place:   () => playSound('/place-card.mp3'),
  take:    () => playSound('/take-card.mp3'),
  // Retourne le clone audio pour que l'appelant puisse syncer une animation sur "ended"
  shuffle: () => {
    const clone = _get('/shuffle-cards.mp3').cloneNode();
    clone.play().catch(() => {});
    return clone;
  },
};
