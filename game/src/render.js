// Twin-panel renderer: one procedural stall scene drawn twice, identical
// except for the hidden changes. Dense props, string lights and labelled
// signs give the eye plenty to study on both sides.
import { KIND_LABEL } from './scenes.js';

function rng(seed) { let s = seed * 2654435761 % 4294967296; return () => ((s = (s * 1664525 + 1013904223) % 4294967296) / 4294967296); }
function rr(c, x, y, w, h, r) { c.beginPath(); c.roundRect(x, y, w, h, r); }
function circle(c, x, y, r, fill) { c.fillStyle = fill; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }
function text(c, s, x, y, size, fill, align = 'center', weight = 800) {
  c.fillStyle = fill; c.font = `${weight} ${size}px system-ui, sans-serif`;
  c.textAlign = align; c.textBaseline = 'middle'; c.fillText(s, x, y);
}

function drawSkyAndFar(c, x, y, w, h, scene, seed) {
  const g = c.createLinearGradient(0, y, 0, y + h * 0.62);
  g.addColorStop(0, scene.sky[0]); g.addColorStop(1, scene.sky[1]);
  c.fillStyle = g; c.fillRect(x, y, w, h);
  const rand = rng(seed + 7);
  // sun or moon, plus scattered stars / birds
  circle(c, x + w * 0.84, y + h * 0.13, w * 0.045, scene.dark ? '#f6ead2' : '#ffd93d');
  if (scene.dark) circle(c, x + w * 0.825, y + h * 0.115, w * 0.04, scene.sky[0]);
  for (let i = 0; i < 46; i++) {
    const sx = x + rand() * w, sy = y + rand() * h * 0.3;
    if (scene.dark) circle(c, sx, sy, 1.6, 'rgba(255,240,200,.85)');
    else { c.strokeStyle = 'rgba(60,60,80,.55)'; c.lineWidth = 1.6; c.beginPath(); c.arc(sx - 4, sy, 4, 3.4, 5.8); c.arc(sx + 4, sy, 4, 3.6, 6); c.stroke(); }
  }
  // far skyline by motif
  c.fillStyle = scene.far;
  if (scene.motif === 'candi') {
    for (let t = 0; t < 5; t++) { const tw = w * (0.34 - t * 0.055); c.fillRect(x + w * 0.5 - tw / 2, y + h * (0.44 - t * 0.062), tw, h * 0.062); }
    c.beginPath(); c.moveTo(x + w * 0.47, y + h * 0.13); c.lineTo(x + w * 0.53, y + h * 0.13); c.lineTo(x + w * 0.5, y + h * 0.05); c.fill();
  } else if (scene.motif === 'sawah' || scene.motif === 'kebunteh' || scene.motif === 'taman') {
    for (let i = 0; i < 4; i++) { c.beginPath(); c.ellipse(x + w * (0.12 + i * 0.26), y + h * 0.47, w * 0.2, h * (0.09 + (i % 2) * 0.04), 0, Math.PI, 0); c.fill(); }
  } else {
    for (let i = 0; i < 9; i++) { const bw = w * 0.11, bh = h * (0.16 + ((i * 37 + seed) % 5) * 0.035); c.fillRect(x + i * bw + 2, y + h * 0.47 - bh, bw - 4, bh); }
    c.fillStyle = scene.dark ? '#ffd166' : 'rgba(255,255,255,.75)';
    for (let i = 0; i < 60; i++) c.fillRect(x + rand() * w, y + h * (0.2 + rand() * 0.24), 4, 5);
  }
  if (scene.motif === 'pasarmalam' || scene.motif === 'terminal') { // ferris wheel silhouette
    const wx = x + w * 0.27, wy = y + h * 0.3, wr = h * 0.21;
    c.strokeStyle = scene.dark ? 'rgba(255,183,3,.75)' : scene.far; c.lineWidth = 4;
    c.beginPath(); c.arc(wx, wy, wr, 0, 7); c.stroke();
    c.beginPath(); c.arc(wx, wy, wr * 0.72, 0, 7); c.stroke();
    for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4;
      c.beginPath(); c.moveTo(wx, wy); c.lineTo(wx + Math.cos(a) * wr, wy + Math.sin(a) * wr); c.stroke();
      circle(c, wx + Math.cos(a) * wr, wy + Math.sin(a) * wr, 8, ['#ff8fab', '#8ecae6', '#ffd166', '#b9fbc0'][i % 4]); }
    c.beginPath(); c.moveTo(wx - wr * 0.55, y + h * 0.47); c.lineTo(wx, wy); c.lineTo(wx + wr * 0.55, y + h * 0.47); c.stroke();
    circle(c, wx, wy, 9, '#ffd166');
  }
  if (scene.motif === 'pelabuhan' || scene.motif === 'pasarikan') { // boat masts
    c.strokeStyle = scene.far; c.lineWidth = 4;
    for (const mx of [0.16, 0.62]) { c.beginPath(); c.moveTo(x + w * mx, y + h * 0.47); c.lineTo(x + w * mx, y + h * 0.2); c.stroke();
      c.fillStyle = 'rgba(255,244,214,.9)'; c.beginPath(); c.moveTo(x + w * mx, y + h * 0.21); c.lineTo(x + w * (mx + 0.09), y + h * 0.42); c.lineTo(x + w * mx, y + h * 0.42); c.fill(); }
  }
}

function drawStallRow(c, x, y, w, h, scene, seed) {
  const rand = rng(seed + 21);
  const base = y + h * 0.47, stallW = w / 4;
  for (let i = 0; i < 4; i++) {
    const sx = x + i * stallW;
    c.fillStyle = scene.mid; c.fillRect(sx + 4, base, stallW - 8, h * 0.27);
    // striped awning
    for (let s = 0; s < 6; s++) { c.fillStyle = s % 2 ? '#f6ead2' : scene.roof; c.beginPath();
      c.moveTo(sx + 2 + s * (stallW - 4) / 6, base + 4); c.lineTo(sx + 2 + (s + 1) * (stallW - 4) / 6, base + 4);
      c.lineTo(sx - 4 + (s + 1) * (stallW + 8) / 6, base - h * 0.055); c.lineTo(sx - 4 + s * (stallW + 8) / 6, base - h * 0.055); c.fill(); }
    // windows, door, goods shelves
    c.fillStyle = scene.dark ? '#ffd166' : '#dff3ff';
    c.fillRect(sx + stallW * 0.12, base + h * 0.05, stallW * 0.3, h * 0.09);
    c.fillRect(sx + stallW * 0.58, base + h * 0.05, stallW * 0.3, h * 0.09);
    c.strokeStyle = 'rgba(0,0,0,.35)'; c.lineWidth = 2;
    c.strokeRect(sx + stallW * 0.12, base + h * 0.05, stallW * 0.3, h * 0.09);
    c.strokeRect(sx + stallW * 0.58, base + h * 0.05, stallW * 0.3, h * 0.09);
    c.beginPath();
    for (const wx of [0.27, 0.73]) { c.moveTo(sx + stallW * wx, base + h * 0.05); c.lineTo(sx + stallW * wx, base + h * 0.14); }
    c.moveTo(sx + stallW * 0.12, base + h * 0.095); c.lineTo(sx + stallW * 0.42, base + h * 0.095);
    c.moveTo(sx + stallW * 0.58, base + h * 0.095); c.lineTo(sx + stallW * 0.88, base + h * 0.095); c.stroke();
    // hanging price tags under each awning
    for (let t = 0; t < 3; t++) { c.fillStyle = '#fff8e7'; c.fillRect(sx + stallW * (0.2 + t * 0.3), base + h * 0.145, 20, 13);
      text(c, `${(i + t + 2) * 5}rb`, sx + stallW * (0.2 + t * 0.3) + 10, base + h * 0.145 + 7, 9, '#5d4037'); }
    for (let shelf = 0; shelf < 2; shelf++) for (let j = 0; j < 7; j++) {
      c.fillStyle = ['#e63946', '#ffb703', '#2a9d8f', '#f4a261', '#90e0a8'][(j + shelf * 2 + i) % 5];
      c.fillRect(sx + 10 + j * (stallW - 20) / 7, base + h * (0.17 + shelf * 0.055), 9, 14);
    }
    void rand;
  }
  // string lights sagging across the whole panel
  for (let row = 0; row < 2; row++) {
    c.strokeStyle = 'rgba(20,16,30,.6)'; c.lineWidth = 2; c.beginPath();
    for (let px = 0; px <= w; px += 16) { const py = y + h * (0.07 + row * 0.09) + Math.sin(px / w * Math.PI * 3) * h * 0.02 + h * 0.02;
      px === 0 ? c.moveTo(x + px, py) : c.lineTo(x + px, py); }
    c.stroke();
    for (let i = 0; i < 22; i++) { const px = (i + 0.5) / 22 * w;
      const py = y + h * (0.07 + row * 0.09) + Math.sin(px / w * Math.PI * 3) * h * 0.02 + h * 0.02;
      circle(c, x + px, py + 6, 4.5, ['#ffd166', '#ff8fab', '#8ecae6', '#b9fbc0'][i % 4]); }
  }
}

function drawGroundAndCrowd(c, x, y, w, h, scene, seed) {
  const gy = y + h * 0.74;
  c.fillStyle = scene.ground; c.fillRect(x, gy, w, h * 0.26);
  c.strokeStyle = 'rgba(0,0,0,.18)'; c.lineWidth = 2;
  for (let i = 0; i < 7; i++) { c.beginPath(); c.moveTo(x, gy + i * h * 0.04); c.lineTo(x + w, gy + i * h * 0.04); c.stroke(); }
  for (let i = 0; i < 12; i++) { c.beginPath(); c.moveTo(x + i * w / 11, gy); c.lineTo(x + (i - 1) * w / 11, y + h); c.stroke(); }
  const rand = rng(seed + 33);
  // crates, jars, plants along the front
  for (let i = 0; i < 10; i++) {
    const px = x + (0.04 + i * 0.1) * w, py = y + h * (0.9 + (i % 2) * 0.035);
    if (i % 3 === 0) { c.fillStyle = '#8a5a33'; c.fillRect(px, py, 34, 24); c.strokeStyle = '#5d3a1a'; c.strokeRect(px, py, 34, 24);
      for (let j = 0; j < 4; j++) circle(c, px + 7 + j * 8, py - 2, 5, ['#e63946', '#ffb703', '#f77f00'][j % 3]); }
    else if (i % 3 === 1) { c.fillStyle = '#b5651d'; rr(c, px + 4, py - 6, 22, 30, 8); c.fill(); c.fillStyle = '#7f4f24'; c.fillRect(px + 9, py - 12, 12, 8); }
    else { c.fillStyle = '#386641'; for (let j = 0; j < 5; j++) { c.beginPath(); c.ellipse(px + 14 + Math.cos(j * 1.26) * 11, py + 2 + Math.sin(j * 1.26) * 7, 11, 5, j * 1.26, 0, 7); c.fill(); } }
  }
  // shoppers: simple silhouettes with hats, same on both panels
  const people = [[0.24, 0.78, '#e63946'], [0.44, 0.8, '#2a9d8f'], [0.63, 0.78, '#f4a261'], [0.8, 0.81, '#4361ee']];
  for (const [fx, fy, col] of people) {
    const px = x + fx * w, py = y + fy * h;
    circle(c, px, py - 34, 10, '#f2c29b');
    c.fillStyle = col; rr(c, px - 11, py - 24, 22, 34, 8); c.fill();
    c.fillStyle = '#33304d'; c.fillRect(px - 10, py + 10, 8, 22); c.fillRect(px + 2, py + 10, 8, 22);
    c.fillStyle = '#ffd166'; c.beginPath(); c.ellipse(px, py - 42, 17, 5, 0, 0, 7); c.fill();
  }
  void rand;
}

// One hidden change, drawn in its before (left) or after (right) state.
function drawDifference(c, px, py, w, scene, diff, side) {
  const after = side === 'right';
  c.save(); c.translate(px, py); c.scale(w / 616, w / 616);
  if (diff.what === 'lampion gantung') {
    if (!after) { c.strokeStyle = '#222'; c.beginPath(); c.moveTo(0, -44); c.lineTo(0, -18); c.stroke();
      c.fillStyle = '#e63946'; c.beginPath(); c.ellipse(0, 0, 20, 24, 0, 0, 7); c.fill();
      c.strokeStyle = '#ffd166'; for (const dx of [-12, 0, 12]) { c.beginPath(); c.ellipse(dx * 0.4, 0, 8, 23, 0, 0, 7); c.stroke(); }
      text(c, '福', 0, 0, 20, '#ffd166'); }
  } else if (diff.what === 'tenda lapak') {
    for (let s = 0; s < 8; s++) { c.fillStyle = s % 2 ? '#f6ead2' : (after ? '#2a9d8f' : '#c9184a');
      c.beginPath(); c.moveTo(-72 + s * 18, 16); c.lineTo(-72 + (s + 1) * 18, 16);
      c.lineTo(-64 + (s + 1) * 16, -18); c.lineTo(-64 + s * 16, -18); c.fill(); }
    c.fillStyle = 'rgba(0,0,0,.25)'; c.fillRect(-72, 14, 144, 5);
  } else if (diff.what === 'botol di meja') {
    c.fillStyle = '#6d4c2f'; c.fillRect(-52, 16, 104, 8);
    const n = after ? 5 : 3;
    for (let i = 0; i < n; i++) { const bx = -(n - 1) * 9.5 + i * 19 - 6;
      c.fillStyle = ['#2a9d8f', '#e9c46a', '#e76f51', '#4361ee', '#90e0a8'][i];
      rr(c, bx, -14, 13, 30, 4); c.fill(); c.fillRect(bx + 4, -22, 5, 9); }
  } else if (diff.what === 'papan panah') {
    c.fillStyle = '#5d4037'; c.fillRect(-3, -6, 6, 46);
    c.fillStyle = '#ffd166'; const d = after ? -1 : 1;
    c.beginPath(); c.moveTo(-34 * d, -34); c.lineTo(22 * d, -34); c.lineTo(40 * d, -20); c.lineTo(22 * d, -6); c.lineTo(-34 * d, -6); c.fill();
    text(c, 'MASUK', 0, -20, 13, '#5d4037');
  } else if (diff.what === 'papan nama') {
    const word = after ? scene.sign[1] : scene.sign[0];
    c.fillStyle = '#fff8e7'; rr(c, -70, -24, 140, 48, 8); c.fill();
    c.strokeStyle = scene.roof; c.lineWidth = 4; rr(c, -70, -24, 140, 48, 8); c.stroke();
    text(c, word, 0, 1, Math.min(30, 190 / word.length), scene.roof);
  } else if (diff.what === 'kucing oren') {
    if (!after) { c.fillStyle = '#f08c2e'; c.beginPath(); c.ellipse(-4, 8, 22, 13, 0, 0, 7); c.fill();
      c.strokeStyle = '#c96a1b'; c.lineWidth = 3;
      for (const dx of [-16, -6, 4]) { c.beginPath(); c.moveTo(dx, -3); c.lineTo(dx + 3, 12); c.stroke(); }
      circle(c, 20, -4, 12, '#f08c2e');
      c.beginPath(); c.moveTo(15, -16); c.lineTo(19, -28); c.lineTo(24, -17); c.moveTo(26, -17); c.lineTo(32, -27); c.lineTo(35, -14); c.fill();
      c.strokeStyle = '#f08c2e'; c.lineWidth = 6; c.beginPath(); c.arc(-30, -2, 14, 2.6, 5.6); c.stroke();
      circle(c, 28, -8, 2.4, '#222'); }
  } else if (diff.what === 'payung pedagang') {
    c.strokeStyle = '#333'; c.lineWidth = 4; c.beginPath(); c.moveTo(0, -6); c.lineTo(0, 44); c.stroke();
    c.fillStyle = after ? '#4361ee' : '#e63946';
    c.beginPath(); c.arc(0, -4, 46, Math.PI, 0); c.fill();
    c.fillStyle = 'rgba(255,255,255,.35)';
    for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(0, -50); c.arc(0, -4, 46, Math.PI + i * Math.PI / 4, Math.PI + (i + 0.5) * Math.PI / 4); c.fill(); }
  } else if (diff.what === 'bintang / burung') {
    const n = after ? 2 : 5;
    for (let i = 0; i < n; i++) { const bx = -44 + i * 22, by = (i % 2) * 16 - 8;
      if (scene.dark) { c.fillStyle = '#ffd166'; c.beginPath();
        for (let p = 0; p < 10; p++) { const a = p * Math.PI / 5 - Math.PI / 2, rad = p % 2 ? 5 : 12;
          p ? c.lineTo(bx + Math.cos(a) * rad, by + Math.sin(a) * rad) : c.moveTo(bx + Math.cos(a) * rad, by + Math.sin(a) * rad); } c.fill(); }
      else { c.strokeStyle = '#33415c'; c.lineWidth = 3; c.beginPath(); c.arc(bx - 7, by, 7, 3.4, 5.9); c.arc(bx + 7, by, 7, 3.5, 6); c.stroke(); } }
  } else if (diff.what === 'bendera tiang') {
    c.strokeStyle = '#22223b'; c.lineWidth = 4; c.beginPath(); c.moveTo(0, -48); c.lineTo(0, 48); c.stroke();
    const d = after ? -1 : 1; c.fillStyle = '#e63946';
    c.beginPath(); c.moveTo(0, -48); c.lineTo(46 * d, -36); c.lineTo(0, -22); c.fill();
    circle(c, 0, -50, 5, '#ffd166');
  } else if (diff.what === 'pintu lapak') {
    c.fillStyle = after ? '#2a9d8f' : '#7b2d8b'; rr(c, -24, -42, 48, 86, 6); c.fill();
    c.strokeStyle = 'rgba(0,0,0,.4)'; c.lineWidth = 3; rr(c, -24, -42, 48, 86, 6); c.stroke();
    c.beginPath(); c.moveTo(0, -42); c.lineTo(0, 44); c.stroke();
    circle(c, -7, 2, 4, '#ffd166'); circle(c, 7, 2, 4, '#ffd166');
  } else if (diff.what === 'peti buah') {
    if (!after) { c.fillStyle = '#8a5a33'; c.fillRect(-36, -8, 72, 38); c.strokeStyle = '#5d3a1a'; c.lineWidth = 3; c.strokeRect(-36, -8, 72, 38);
      c.beginPath(); c.moveTo(-36, 11); c.lineTo(36, 11); c.stroke();
      for (let i = 0; i < 6; i++) circle(c, -26 + i * 11, -14 - (i % 2) * 7, 8, i % 2 ? '#ffb703' : '#e63946'); }
  } else if (diff.what === 'lampu tanah') {
    const n = after ? 4 : 2;
    for (let i = 0; i < n; i++) { const lx = -42 + i * 28;
      c.fillStyle = '#3a3f58'; c.fillRect(lx - 2, -8, 4, 26);
      circle(c, lx, -16, 10, '#ffd166'); circle(c, lx, -16, 16, 'rgba(255,209,102,.25)'); }
  }
  c.restore(); void w;
}

// The thief: masked on the left, disguised and moved on the right.
function drawThief(c, px, py, disguised, w = 616) {
  c.save(); c.translate(px, py); c.scale(w / 616, w / 616);
  c.fillStyle = 'rgba(0,0,0,.3)'; c.beginPath(); c.ellipse(0, 52, 26, 7, 0, 0, 7); c.fill();
  c.fillStyle = disguised ? '#6a4c93' : '#22223b'; rr(c, -15, -22, 30, 48, 10); c.fill();
  c.fillRect(-14, 24, 11, 28); c.fillRect(3, 24, 11, 28);
  circle(c, 0, -36, 15, '#f2c29b');
  if (disguised) { c.fillStyle = '#ffb703'; c.beginPath(); c.ellipse(0, -48, 26, 7, 0, 0, 7); c.fill(); rr(c, -13, -66, 26, 20, 6); c.fill();
    c.fillStyle = '#222'; c.fillRect(-16, -34, 32, 6); } // sunglasses
  else { c.fillStyle = '#111'; rr(c, -16, -44, 32, 15, 7); c.fill(); circle(c, -6, -36, 3, '#fff'); circle(c, 6, -36, 3, '#fff'); }
  // loot sack over the shoulder
  c.fillStyle = '#c9a86a'; c.beginPath(); c.ellipse(24, -8, 17, 21, 0.4, 0, 7); c.fill();
  text(c, 'Rp', 24, -8, 13, '#6d4c2f');
  c.restore();
}

export function drawPanel(c, x, y, w, h, scene, sceneIndex, diffs, side, state) {
  c.save(); rr(c, x, y, w, h, 14); c.clip();
  drawSkyAndFar(c, x, y, w, h, scene, sceneIndex + 1);
  drawStallRow(c, x, y, w, h, scene, sceneIndex + 1);
  drawGroundAndCrowd(c, x, y, w, h, scene, sceneIndex + 1);
  for (const d of diffs) {
    if (d.kind === 'pencuri') {
      if (side === 'left') drawThief(c, x + d.x2 * w, y + d.y2 * h, false, w);
      else drawThief(c, x + d.x * w, y + d.y * h, true, w);
    } else drawDifference(c, x + d.x * w, y + d.y * h, w, scene, d, side);
  }
  // found markers: numbered rings on BOTH panels
  state.foundOrder.forEach((di, n) => {
    const d = diffs[di];
    const mx = x + (d.kind === 'pencuri' && side === 'left' ? d.x2 : d.x) * w;
    const my = y + (d.kind === 'pencuri' && side === 'left' ? d.y2 : d.y) * h;
    const pulse = 1 + Math.sin(state.now / 220 + n) * 0.05;
    c.strokeStyle = '#00e676'; c.lineWidth = 5;
    c.beginPath(); c.arc(mx, my, d.r * w * 0.72 * pulse, 0, 7); c.stroke();
    circle(c, mx + d.r * w * 0.55, my - d.r * w * 0.55, 15, '#00c853');
    c.strokeStyle = '#fff'; c.lineWidth = 2.5; c.beginPath(); c.arc(mx + d.r * w * 0.55, my - d.r * w * 0.55, 15, 0, 7); c.stroke();
    text(c, String(n + 1), mx + d.r * w * 0.55, my - d.r * w * 0.55 + 1, 17, '#fff');
  });
  // active hint ring
  if (state.hintDiff >= 0 && state.now < state.hintUntil) {
    const d = diffs[state.hintDiff];
    const hx = x + (d.kind === 'pencuri' && side === 'left' ? d.x2 : d.x) * w;
    const hy = y + (d.kind === 'pencuri' && side === 'left' ? d.y2 : d.y) * h;
    c.strokeStyle = '#ffea00'; c.lineWidth = 5; c.setLineDash([12, 8]);
    c.beginPath(); c.arc(hx, hy, d.r * w * (1.15 + Math.sin(state.now / 160) * 0.12), 0, 7); c.stroke(); c.setLineDash([]);
  }
  // wrong-click X flash
  if (state.missMark && state.missMark.side === side && state.now < state.missMark.until) {
    const { fx, fy } = state.missMark; c.strokeStyle = '#ff1744'; c.lineWidth = 7; c.lineCap = 'round';
    c.beginPath(); c.moveTo(x + fx * w - 18, y + fy * h - 18); c.lineTo(x + fx * w + 18, y + fy * h + 18);
    c.moveTo(x + fx * w + 18, y + fy * h - 18); c.lineTo(x + fx * w - 18, y + fy * h + 18); c.stroke();
  }
  c.restore();
  c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 3; rr(c, x, y, w, h, 14); c.stroke();
  // panel caption (full-size panels only; mini map panels stay clean)
  if (w > 300) {
    c.fillStyle = 'rgba(10,8,28,.78)'; rr(c, x + 12, y + h - 40, side === 'left' ? 168 : 196, 28, 8); c.fill();
    text(c, side === 'left' ? 'LAPAK ASLI' : 'SETELAH TANGAN USIL', x + 24, y + h - 25, 15, '#ffe9b8', 'left');
  }
}

export { text, rr, circle, KIND_LABEL };
