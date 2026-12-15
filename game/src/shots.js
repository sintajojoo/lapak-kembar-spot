// Screenshot scenes staged through the real game state: cover climax on
// the last night market, the 12-scene map, a hint ring on the dusk port,
// and a won scene with its numeric score breakdown.
export function stageShot(name, api) {
  const G = api.state;
  if (name === 'scenes') {
    G.screen = 'select';
    G.progress = { unlocked: 9, stars: [3, 3, 2, 3, 2, 2, 1, 2, 0, 0, 0, 0], best: [1450, 1320, 1180, 1610, 1490, 1720, 1540, 1890, 0, 0, 0, 0] };
    return;
  }
  if (name === 'hint') {
    api.startScene(6); // Pelabuhan Senja, 8 changes
    api.findSilently([0, 1, 3]);
    G.secondsLeft = 64; G.hintsLeft = 1; G.hintsUsed = 2; G.combo = 3; G.score = 390;
    G.message = 'Hint melingkari satu perubahan yang belum ketemu…';
    api.forceHint(2);
    return;
  }
  if (name === 'win') {
    api.startScene(11);
    api.findSilently(G.diffs.map((_, i) => i));
    G.secondsLeft = 87; G.misses = 1; G.hintsUsed = 1; G.hintsLeft = 2;
    G.score = 3010; G.timeBonus = 870; G.stars = 2; G.combo = 12; G.screen = 'win';
    G.progress.stars[11] = 2; G.progress.best[11] = 3010; G.progress.unlocked = 12;
    return;
  }
  // cover: Pasar Malam Terakhir, 5 of 12 found (thief among them), 7 remain
  api.startScene(11);
  api.findSilently([0, 5, 6, 7, G.diffs.length - 1]); // tulisan, lampion, tenda, botol, pencuri
  G.secondsLeft = 107; G.hintsLeft = 2; G.hintsUsed = 1; G.combo = 5; G.score = 975; G.misses = 1;
  G.message = 'Pencuri ketemu! +250 poin, +10 detik — 7 perubahan lagi sebelum pasar tutup.';
}
