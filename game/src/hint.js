// Hint rings: point at one unfound change, never at a found one.
export function pickHintTarget(diffs, foundSet) {
  const open = diffs.map((d, i) => i).filter(i => !foundSet.has(i));
  if (!open.length) return -1;
  // prefer a non-thief change so the thief stays the player's own catch
  const plain = open.filter(i => diffs[i].kind !== 'pencuri');
  const pool = plain.length ? plain : open;
  return pool[Math.floor(Math.random() * pool.length)];
}
