// Visible scoring formula: every find pays base + combo, the thief pays
// extra and returns closing time, hints and misses cost the player.
export const SCORE_RULES = { base: 100, comboStep: 25, thiefBonus: 250, thiefSeconds: 10, hintCost: 50, missSeconds: 5, timeBonusPerSecond: 10 };

export function pointsForFind(combo, isThief) {
  return SCORE_RULES.base + SCORE_RULES.comboStep * Math.max(0, combo - 1) + (isThief ? SCORE_RULES.thiefBonus : 0);
}
export function starsForWin(misses, secondsLeft, hintsUsed) {
  if (misses === 0 && hintsUsed === 0) return 3;
  if (misses <= 3 && secondsLeft > 20) return 2;
  return 1;
}
export function formulaLine() {
  return 'SKOR: temuan 100 + combo 25×beruntun · pencuri +250 & +10 dtk · hint −50 · salah −5 dtk · sisa waktu ×10';
}
