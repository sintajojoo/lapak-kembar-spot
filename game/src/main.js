// LAPAK KEMBAR — Pasar Malam Terakhir.
// Two near-identical stalls side by side; the right one is after the
// mischievous hand passed. Find every change before closing time — and
// remember: the thief is still inside the frame.
import { SCENES, KIND_LABEL, differencesForScene } from './scenes.js';
import { drawPanel, text, rr, circle } from './render.js';
import { hitDifference, panelAt } from './input.js';
import { pickHintTarget } from './hint.js';
import { formatClock, clockUrgency } from './timer.js';
import { SCORE_RULES, pointsForFind, starsForWin, formulaLine } from './score.js';
import { sfx } from './audio.js';
import { stageShot } from './shots.js';

const W = 1280, H = 800;
const canvas = document.getElementById('game');
canvas.width = W; canvas.height = H;
const c = canvas.getContext('2d');
const status = document.getElementById('status');
const LAYOUT = { left: { x: 16, y: 64, w: 616, h: 612 }, right: { x: 648, y: 64, w: 616, h: 612 } };
const HINT_BTN = { x: 1052, y: 724, w: 212, h: 52 };
const MENU_BTN = { x: 16, y: 724, w: 150, h: 52 };

const G = {
  screen: 'select', sceneIndex: 11, diffs: [], found: new Set(), foundOrder: [],
  secondsLeft: 0, hintsLeft: 3, hintsUsed: 0, score: 0, combo: 0, misses: 0,
  message: '', hintDiff: -1, hintUntil: 0, missMark: null, now: 0, lastTick: 0,
  cursor: { fx: 0.5, fy: 0.5, side: 'right', show: false },
  progress: loadProgress(),
};
function loadProgress() {
  try { const p = JSON.parse(localStorage.getItem('lapak-kembar') || 'null'); if (p) return p; } catch { /* fresh */ }
  return { unlocked: 1, stars: Array(12).fill(0), best: Array(12).fill(0) };
}
function saveProgress() { try { localStorage.setItem('lapak-kembar', JSON.stringify(G.progress)); } catch { /* offline ok */ } }

function startScene(i) {
  G.sceneIndex = i; G.diffs = differencesForScene(i);
  G.found = new Set(); G.foundOrder = [];
  G.secondsLeft = SCENES[i].time; G.hintsLeft = 3; G.hintsUsed = 0;
  G.score = 0; G.combo = 0; G.misses = 0; G.hintDiff = -1; G.missMark = null;
  G.screen = 'play';
  G.message = `Temukan ${G.diffs.length} perubahan sebelum pasar tutup. Pencurinya masih di dalam frame!`;
  announce();
}
function findSilently(indexes) {
  for (const i of indexes) if (!G.found.has(i)) { G.found.add(i); G.foundOrder.push(i); }
}
function announce() {
  status.textContent = `${SCENES[G.sceneIndex].name}: ketemu ${G.found.size} dari ${G.diffs.length}, sisa ${G.diffs.length - G.found.size}, waktu ${formatClock(G.secondsLeft)}. ${G.message}`;
}
function registerFind(i) {
  const d = G.diffs[i];
  G.found.add(i); G.foundOrder.push(i); G.combo += 1;
  const pts = pointsForFind(G.combo, d.kind === 'pencuri');
  G.score += pts;
  if (d.kind === 'pencuri') {
    G.secondsLeft += SCORE_RULES.thiefSeconds; sfx.thief();
    G.message = `Pencuri ketemu menyamar! +${pts} poin, +${SCORE_RULES.thiefSeconds} detik.`;
  } else {
    sfx.find(G.combo);
    G.message = `Ketemu: ${d.what} (${KIND_LABEL[d.kind]}) +${pts} poin${G.combo > 1 ? ` · combo ×${G.combo}` : ''}.`;
  }
  if (G.found.size === G.diffs.length) winScene();
  announce();
}
function winScene() {
  const bonus = Math.floor(G.secondsLeft) * SCORE_RULES.timeBonusPerSecond;
  G.score += bonus; G.timeBonus = bonus;
  G.stars = starsForWin(G.misses, G.secondsLeft, G.hintsUsed);
  const i = G.sceneIndex;
  G.progress.stars[i] = Math.max(G.progress.stars[i], G.stars);
  G.progress.best[i] = Math.max(G.progress.best[i], G.score);
  G.progress.unlocked = Math.min(12, Math.max(G.progress.unlocked, i + 2));
  saveProgress(); G.screen = 'win'; sfx.win();
}
function registerMiss(side, fx, fy) {
  G.misses += 1; G.combo = 0;
  G.secondsLeft = Math.max(0, G.secondsLeft - SCORE_RULES.missSeconds);
  G.missMark = { side, fx, fy, until: G.now + 900 };
  G.message = `Bukan di situ — waktu −${SCORE_RULES.missSeconds} detik, combo putus.`;
  sfx.miss(); announce();
}
function useHint() {
  if (G.screen !== 'play' || G.hintsLeft <= 0) return;
  const target = pickHintTarget(G.diffs, G.found);
  if (target < 0) return;
  G.hintsLeft -= 1; G.hintsUsed += 1; G.score = Math.max(0, G.score - SCORE_RULES.hintCost);
  G.hintDiff = target; G.hintUntil = G.now + 4000;
  G.message = `Hint (−${SCORE_RULES.hintCost}): lingkaran kuning menandai area satu perubahan.`;
  sfx.hint(); announce();
}
function clickAt(mx, my) {
  if (G.screen === 'select') {
    const card = sceneCardAt(mx, my);
    if (card >= 0 && card < G.progress.unlocked) startScene(card);
    return;
  }
  if (G.screen === 'win' || G.screen === 'lose') {
    if (my > 560 && my < 624) {
      if (mx > 400 && mx < 620) startScene(G.sceneIndex);
      else if (mx > 660 && mx < 880) G.screen === 'win' && G.sceneIndex < 11 ? startScene(G.sceneIndex + 1) : (G.screen = 'select');
    }
    return;
  }
  if (mx >= HINT_BTN.x && mx <= HINT_BTN.x + HINT_BTN.w && my >= HINT_BTN.y && my <= HINT_BTN.y + HINT_BTN.h) { useHint(); return; }
  if (mx >= MENU_BTN.x && mx <= MENU_BTN.x + MENU_BTN.w && my >= MENU_BTN.y && my <= MENU_BTN.y + MENU_BTN.h) { G.screen = 'select'; return; }
  const hit = panelAt(mx, my, LAYOUT);
  if (!hit) return;
  const i = hitDifference(G.diffs, G.found, hit.fx, hit.fy);
  if (i >= 0) registerFind(i); else registerMiss(hit.side, hit.fx, hit.fy);
}
function sceneCardAt(mx, my) {
  for (let i = 0; i < 12; i++) {
    const x = 40 + (i % 4) * 306, y = 150 + Math.floor(i / 4) * 196;
    if (mx >= x && mx <= x + 286 && my >= y && my <= y + 176) return i;
  }
  return -1;
}

canvas.addEventListener('pointerdown', e => {
  const r = canvas.getBoundingClientRect();
  clickAt((e.clientX - r.left) / r.width * W, (e.clientY - r.top) / r.height * H);
});
window.addEventListener('keydown', e => {
  if (e.key === 'h' || e.key === 'H') useHint();
  else if (e.key === 'Escape') G.screen = 'select';
  else if (G.screen === 'play' && e.key.startsWith('Arrow')) {
    G.cursor.show = true;
    const step = 0.03;
    if (e.key === 'ArrowLeft') G.cursor.fx = Math.max(0.02, G.cursor.fx - step);
    if (e.key === 'ArrowRight') G.cursor.fx = Math.min(0.98, G.cursor.fx + step);
    if (e.key === 'ArrowUp') G.cursor.fy = Math.max(0.02, G.cursor.fy - step);
    if (e.key === 'ArrowDown') G.cursor.fy = Math.min(0.98, G.cursor.fy + step);
    e.preventDefault();
  } else if (G.screen === 'play' && (e.key === 'Enter' || e.key === ' ')) {
    const p = LAYOUT[G.cursor.side];
    clickAt(p.x + G.cursor.fx * p.w, p.y + G.cursor.fy * p.h);
    e.preventDefault();
  } else if (e.key === 'Tab' && G.screen === 'play') {
    G.cursor.side = G.cursor.side === 'left' ? 'right' : 'left'; G.cursor.show = true; e.preventDefault();
  }
});

function drawHud() {
  const scene = SCENES[G.sceneIndex];
  const sisa = G.diffs.length - G.found.size;
  c.fillStyle = '#150e2e'; c.fillRect(0, 0, W, H);
  text(c, 'LAPAK KEMBAR', 16, 26, 30, '#ffd166', 'left', 900);
  text(c, `${scene.name} · Scene ${G.sceneIndex + 1}/12`, 16, 50, 15, '#cfc4f5', 'left', 700);
  // twist banner, centre
  c.fillStyle = '#c9184a'; rr(c, 372, 8, 536, 40, 20); c.fill();
  text(c, '★ PENCURINYA MASIH DI DALAM FRAME! ★', 640, 29, 21, '#fff', 'center', 900);
  text(c, 'satu perubahan = pencuri menyamar · +10 detik', 640, 56, 13, '#ffb3c6', 'center', 700);
  // counter + clock, right
  text(c, `SISA ${sisa}`, 1264, 24, 34, '#00e676', 'right', 900);
  text(c, `KETEMU ${G.found.size}/${G.diffs.length} · ⏰ ${formatClock(G.secondsLeft)} · HINT ${G.hintsLeft}/3`, 1264, 52, 16, clockUrgency(G.secondsLeft), 'right', 800);
}
function drawBottomStrip() {
  const counts = {};
  G.diffs.forEach((d, i) => { if (!G.found.has(i)) counts[d.kind] = (counts[d.kind] || 0) + 1; });
  text(c, G.message, 16, 700, 17, '#fff3d6', 'left', 700);
  text(c, `SKOR ${G.score}${G.combo > 1 ? ` · COMBO ×${G.combo}` : ''}`, 1264, 700, 19, '#ffd166', 'right', 900);
  // kind chips: what kinds of change still remain
  let cx = 182;
  for (const kind of Object.keys(KIND_LABEL)) {
    const n = counts[kind] || 0;
    c.fillStyle = n ? '#2d1b57' : '#1d1830'; rr(c, cx, 724, 128, 52, 10); c.fill();
    c.strokeStyle = n ? '#7b5ea7' : '#3a3550'; c.lineWidth = 2; rr(c, cx, 724, 128, 52, 10); c.stroke();
    text(c, KIND_LABEL[kind], cx + 64, 742, 14, n ? '#cfc4f5' : '#6b6584');
    text(c, n ? `sisa ${n}` : 'beres ✓', cx + 64, 762, 15, n ? '#ffd166' : '#00e676');
    cx += 140;
  }
  c.fillStyle = '#3a3550'; rr(c, MENU_BTN.x, MENU_BTN.y, MENU_BTN.w, MENU_BTN.h, 10); c.fill();
  text(c, '☰ 12 SCENE', MENU_BTN.x + MENU_BTN.w / 2, MENU_BTN.y + 27, 16, '#fff');
  c.fillStyle = G.hintsLeft ? '#e8a13a' : '#3a3550'; rr(c, HINT_BTN.x, HINT_BTN.y, HINT_BTN.w, HINT_BTN.h, 10); c.fill();
  text(c, `💡 HINT ${G.hintsLeft}/3  (H)`, HINT_BTN.x + HINT_BTN.w / 2, HINT_BTN.y + 27, 18, G.hintsLeft ? '#241447' : '#8b86a3', 'center', 900);
  text(c, formulaLine(), 640, 792, 12.5, '#8b86a3');
}
function drawPlay() {
  drawHud();
  const scene = SCENES[G.sceneIndex];
  drawPanel(c, LAYOUT.left.x, LAYOUT.left.y, LAYOUT.left.w, LAYOUT.left.h, scene, G.sceneIndex, G.diffs, 'left', G);
  drawPanel(c, LAYOUT.right.x, LAYOUT.right.y, LAYOUT.right.w, LAYOUT.right.h, scene, G.sceneIndex, G.diffs, 'right', G);
  if (G.cursor.show) {
    const p = LAYOUT[G.cursor.side], px = p.x + G.cursor.fx * p.w, py = p.y + G.cursor.fy * p.h;
    c.strokeStyle = '#ffea00'; c.lineWidth = 3;
    c.beginPath(); c.arc(px, py, 20, 0, 7); c.stroke();
    c.beginPath(); c.moveTo(px - 28, py); c.lineTo(px - 10, py); c.moveTo(px + 10, py); c.lineTo(px + 28, py);
    c.moveTo(px, py - 28); c.lineTo(px, py - 10); c.moveTo(px, py + 10); c.lineTo(px, py + 28); c.stroke();
  }
  drawBottomStrip();
}
function drawSelect() {
  c.fillStyle = '#150e2e'; c.fillRect(0, 0, W, H);
  text(c, 'LAPAK KEMBAR — Pasar Malam Terakhir', 640, 52, 40, '#ffd166', 'center', 900);
  c.fillStyle = '#c9184a'; rr(c, 340, 82, 600, 38, 19); c.fill();
  text(c, '★ PENCURINYA MASIH DI DALAM FRAME! ★', 640, 102, 20, '#fff', 'center', 900);
  text(c, 'Dua lapak nyaris identik. Temukan semua perubahan sebelum pasar tutup — 5 jenis: hilang · warna · jumlah · arah · tulisan.', 640, 136, 15, '#cfc4f5');
  for (let i = 0; i < 12; i++) {
    const s = SCENES[i], x = 40 + (i % 4) * 306, y = 150 + Math.floor(i / 4) * 196;
    const locked = i >= G.progress.unlocked;
    const mini = { foundOrder: [], now: G.now, hintDiff: -1, hintUntil: 0, missMark: null };
    drawPanel(c, x, y, 140, 108, s, i, differencesForScene(i), 'left', mini);
    drawPanel(c, x + 146, y, 140, 108, s, i, differencesForScene(i), 'right', mini);
    if (locked) { c.fillStyle = 'rgba(10,8,28,.72)'; rr(c, x, y, 286, 176, 12); c.fill(); text(c, '🔒', x + 143, y + 62, 34, '#fff'); }
    text(c, `${i + 1}. ${s.name}`, x + 4, y + 126, 17, '#fff3d6', 'left', 800);
    const stars = '★'.repeat(G.progress.stars[i]) + '☆'.repeat(3 - G.progress.stars[i]);
    text(c, `${s.diffs} perubahan · ${formatClock(s.time)} · sulit ${'●'.repeat(Math.min(5, Math.ceil(s.diffs / 2.4)))}${'○'.repeat(5 - Math.min(5, Math.ceil(s.diffs / 2.4)))}`, x + 4, y + 146, 13.5, '#cfc4f5', 'left', 700);
    text(c, `${stars}${G.progress.best[i] ? ` · rekor ${G.progress.best[i]}` : ''}`, x + 4, y + 166, 14, '#ffd166', 'left', 800);
  }
  text(c, 'Klik scene untuk main · klik perbedaan di panel mana pun · H = hint · panah + Enter juga bisa · Esc = peta scene', 640, 762, 14, '#8b86a3');
}
function drawEnd(win) {
  drawPlay();
  c.fillStyle = 'rgba(10,8,28,.82)'; c.fillRect(0, 0, W, H);
  const scene = SCENES[G.sceneIndex];
  text(c, win ? '🎉 SEMUA KETEMU!' : '🌙 PASAR SUDAH TUTUP', 640, 210, 52, win ? '#00e676' : '#ff8fab', 'center', 900);
  text(c, win ? `${scene.name} bersih — pencuri pun tertangkap di dalam frame.` : `Masih sisa ${G.diffs.length - G.found.size} perubahan di ${scene.name}. Coba lagi besok malam.`, 640, 258, 19, '#fff3d6');
  if (win) text(c, '★'.repeat(G.stars || 1) + '☆'.repeat(3 - (G.stars || 1)), 640, 306, 44, '#ffd166');
  const rows = [
    ['Perubahan ketemu', `${G.found.size}/${G.diffs.length}`],
    ['Sisa waktu', `${formatClock(G.secondsLeft)}  (bonus +${G.timeBonus || 0})`],
    ['Salah klik', `${G.misses}×  (−${G.misses * SCORE_RULES.missSeconds} detik)`],
    ['Hint terpakai', `${G.hintsUsed}/3  (−${G.hintsUsed * SCORE_RULES.hintCost} poin)`],
    ['SKOR AKHIR', String(G.score)],
    ['Rekor scene ini', String(G.progress.best[G.sceneIndex])],
  ];
  rows.forEach(([k, v], i) => {
    const y = 356 + i * 36;
    c.fillStyle = i % 2 ? 'rgba(255,255,255,.05)' : 'rgba(255,255,255,.1)'; rr(c, 440, y - 16, 400, 32, 8); c.fill();
    text(c, k, 458, y, 16, '#cfc4f5', 'left', 700);
    text(c, v, 822, y, 17, i === 4 ? '#ffd166' : '#fff', 'right', 900);
  });
  c.fillStyle = '#3a3550'; rr(c, 400, 560, 220, 64, 12); c.fill();
  text(c, '↻ MAIN LAGI', 510, 593, 19, '#fff', 'center', 900);
  c.fillStyle = '#c9184a'; rr(c, 660, 560, 220, 64, 12); c.fill();
  text(c, win && G.sceneIndex < 11 ? 'SCENE BERIKUT ▶' : '☰ PETA SCENE', 770, 593, 19, '#fff', 'center', 900);
}

function frame(t) {
  G.now = t;
  if (G.screen === 'play' && !shotMode) {
    const dt = Math.min(0.1, (t - G.lastTick) / 1000 || 0);
    G.secondsLeft -= dt;
    if (G.secondsLeft <= 0) { G.secondsLeft = 0; G.screen = 'lose'; G.message = 'Pasar tutup!'; announce(); }
  }
  G.lastTick = t;
  if (G.screen === 'select') drawSelect();
  else if (G.screen === 'win') drawEnd(true);
  else if (G.screen === 'lose') drawEnd(false);
  else drawPlay();
  requestAnimationFrame(frame);
}

const shotMode = new URLSearchParams(location.search).get('shot');
if (shotMode) {
  stageShot(shotMode, {
    state: G, startScene, findSilently,
    forceHint(i) { G.hintDiff = i; G.hintUntil = Number.MAX_SAFE_INTEGER; },
  });
  G.now = 1200;
} else {
  startScene(0); G.screen = 'select';
}
requestAnimationFrame(frame);
void circle;
