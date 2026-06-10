/**
 * Calcule l'ordre de lecture (gauche→droite, haut→bas) d'un ensemble de cartes
 * positionnées librement sur une surface 2D.
 *
 * @param {Array}  cards      - tableau de Card
 * @param {Map}    positions  - Map<cardId, { x, y }>
 * @param {number} cardHeight - hauteur d'une carte en pixels (défaut 180)
 * @returns {Array} cartes triées selon l'ordre de lecture
 */
export function readingOrder(cards, positions, cardHeight = 180) {
  const rowTol = cardHeight * 0.7;

  const positioned = [...cards]
    .map(c => ({ card: c, pos: positions.get(c.id) ?? { x: 0, y: 0 } }))
    .sort((a, b) => a.pos.y - b.pos.y);

  const rows = [];
  for (const item of positioned) {
    const last = rows[rows.length - 1];
    if (last && item.pos.y - last.refY < rowTol) {
      last.items.push(item);
    } else {
      rows.push({ refY: item.pos.y, items: [item] });
    }
  }

  return rows.flatMap(r =>
    r.items.sort((a, b) => a.pos.x - b.pos.x).map(i => i.card)
  );
}
