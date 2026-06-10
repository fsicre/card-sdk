// Hand ranks: 1 (high card) … 9 (straight flush)

export function evaluateHand(cards) {
  const vals  = cards.map(c => c.data.value).sort((a, b) => b - a);
  const suits = cards.map(c => c.data.suit);

  const isFlush   = new Set(suits).size === 1;
  const isWheel   = vals[0] === 14 && vals[1] === 5 && vals[2] === 4 && vals[3] === 3 && vals[4] === 2;
  const isStraight = new Set(vals).size === 5 && (vals[0] - vals[4] === 4 || isWheel);

  const cnt = {};
  vals.forEach(v => (cnt[v] = (cnt[v] || 0) + 1));
  const groups = Object.values(cnt).sort((a, b) => b - a);
  const byN = n => Object.entries(cnt).filter(([, c]) => c === n).map(([v]) => +v).sort((a, b) => b - a);

  if (isFlush && isStraight)              return { rank: 9, name: 'Quinte flush',  tiebreakers: [isWheel ? 5 : vals[0]] };
  if (groups[0] === 4)                    return { rank: 8, name: 'Carré',         tiebreakers: [...byN(4), ...byN(1)] };
  if (groups[0] === 3 && groups[1] === 2) return { rank: 7, name: 'Full house',    tiebreakers: [...byN(3), ...byN(2)] };
  if (isFlush)                            return { rank: 6, name: 'Couleur',       tiebreakers: vals };
  if (isStraight)                         return { rank: 5, name: 'Suite',         tiebreakers: [isWheel ? 5 : vals[0]] };
  if (groups[0] === 3)                    return { rank: 4, name: 'Brelan',        tiebreakers: [...byN(3), ...byN(1)] };
  if (groups[0] === 2 && groups[1] === 2) return { rank: 3, name: 'Double paire', tiebreakers: [...byN(2), ...byN(1)] };
  if (groups[0] === 2)                    return { rank: 2, name: 'Paire',         tiebreakers: [...byN(2), ...byN(1)] };
  return                                         { rank: 1, name: 'Carte haute',   tiebreakers: vals };
}

export function compareHands(h1, h2) {
  if (h1.rank !== h2.rank) return h1.rank > h2.rank ? 1 : -1;
  for (let i = 0; i < Math.max(h1.tiebreakers.length, h2.tiebreakers.length); i++) {
    const a = h1.tiebreakers[i] ?? 0, b = h2.tiebreakers[i] ?? 0;
    if (a !== b) return a > b ? 1 : -1;
  }
  return 0;
}

export function findWinners(players) {
  // players: [{ id, eval }]
  let best = players[0], winners = [players[0].id];
  for (let i = 1; i < players.length; i++) {
    const cmp = compareHands(players[i].eval, best.eval);
    if (cmp > 0)        { best = players[i]; winners = [players[i].id]; }
    else if (cmp === 0)   winners.push(players[i].id);
  }
  return winners;
}

// Returns a Set of card IDs the AI wants to keep
export function aiDecideKeep(cards) {
  const cnt = {};
  cards.forEach((c, i) => (cnt[c.data.value] ??= []).push(i));

  const keep = new Set();

  // Keep all cards that are part of a matched group (pair or better)
  for (const idxs of Object.values(cnt)) {
    if (idxs.length >= 2) idxs.forEach(i => keep.add(cards[i].id));
  }

  // Full house / quads: already 4-5 cards → keep everything
  if (keep.size >= 4) { cards.forEach(c => keep.add(c.id)); return keep; }

  // Flush draw: 4 cards of the same suit
  if (keep.size === 0) {
    const sc = {};
    cards.forEach((c, i) => (sc[c.data.suit] ??= []).push(i));
    for (const idxs of Object.values(sc)) {
      if (idxs.length === 4) { idxs.forEach(i => keep.add(cards[i].id)); return keep; }
    }
  }

  // Fallback: keep the 3 highest-value cards
  if (keep.size === 0) {
    [...cards].sort((a, b) => b.data.value - a.data.value).slice(0, 3).forEach(c => keep.add(c.id));
  }

  return keep;
}
