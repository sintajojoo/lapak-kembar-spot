// Twelve named twin-stall scenes, dawn sawah to the last night market.
// Each scene carries its own palette, skyline motif, sign words and a
// rising count of hidden changes (5 up to 12) before the market closes.
export const SCENES = [
  { name: 'Sawah Pagi', motif: 'sawah', diffs: 5, time: 150, sky: ['#ffe9b8', '#bfe3ff'], far: '#7fae6a', mid: '#a4713e', roof: '#c9573f', ground: '#8fbf6f', accent: '#e8a13a', sign: ['PADI', 'JAGUNG'], dark: false },
  { name: 'Dapur Warteg', motif: 'warteg', diffs: 6, time: 150, sky: ['#ffd9a0', '#fff1d6'], far: '#b08968', mid: '#d9a05b', roof: '#a63d2f', ground: '#c98d5a', accent: '#3f7d5a', sign: ['NASI', 'MIE'], dark: false },
  { name: 'Bengkel Sepeda', motif: 'bengkel', diffs: 6, time: 160, sky: ['#cfe8ff', '#eaf6ff'], far: '#7d8ca3', mid: '#9aa7b8', roof: '#44546e', ground: '#8b93a1', accent: '#d94f30', sign: ['BAN', 'RANTAI'], dark: false },
  { name: 'Perpustakaan Tua', motif: 'perpus', diffs: 7, time: 170, sky: ['#e8dcc3', '#f7efdc'], far: '#8a6d4f', mid: '#a9835f', roof: '#5d4037', ground: '#9c7a55', accent: '#31556e', sign: ['BUKU', 'PETA'], dark: false },
  { name: 'Taman Kota', motif: 'taman', diffs: 7, time: 170, sky: ['#bfe9ff', '#e6fbff'], far: '#5f9e6e', mid: '#7fb069', roof: '#e07a5f', ground: '#6ab04c', accent: '#f2cc8f', sign: ['TAMAN', 'DANAU'], dark: false },
  { name: 'Stasiun Kecil', motif: 'stasiun', diffs: 8, time: 180, sky: ['#ffc98b', '#ffe8c9'], far: '#6b7c93', mid: '#c08552', roof: '#37474f', ground: '#7a7f87', accent: '#c0392b', sign: ['KERETA', 'PERON 2'], dark: false },
  { name: 'Pelabuhan Senja', motif: 'pelabuhan', diffs: 8, time: 180, sky: ['#3b2d5c', '#e2703a'], far: '#2c2340', mid: '#5a3d5c', roof: '#8e3b46', ground: '#274156', accent: '#ffb703', sign: ['KAPAL', 'DERMAGA'], dark: true },
  { name: 'Pasar Ikan', motif: 'pasarikan', diffs: 9, time: 190, sky: ['#a8dadc', '#f1faee'], far: '#457b9d', mid: '#e9c46a', roof: '#1d3557', ground: '#6d9dc5', accent: '#e63946', sign: ['IKAN', 'UDANG'], dark: false },
  { name: 'Candi di Atas Awan', motif: 'candi', diffs: 10, time: 200, sky: ['#f4a261', '#ffe5d9'], far: '#6d597a', mid: '#8d6e63', roof: '#4a3728', ground: '#b08968', accent: '#ffd166', sign: ['CANDI', 'ARCA'], dark: false },
  { name: 'Kebun Teh', motif: 'kebunteh', diffs: 10, time: 200, sky: ['#d8f3dc', '#fefae0'], far: '#40916c', mid: '#74c69d', roof: '#7f4f24', ground: '#52b788', accent: '#e76f51', sign: ['TEH', 'KOPI'], dark: false },
  { name: 'Terminal Bus', motif: 'terminal', diffs: 11, time: 210, sky: ['#2b2d5c', '#7b5ea7'], far: '#23233f', mid: '#4a4e69', roof: '#22223b', ground: '#3a3f58', accent: '#ffd60a', sign: ['BUS', 'ANTRE'], dark: true },
  { name: 'Pasar Malam Terakhir', motif: 'pasarmalam', diffs: 12, time: 220, sky: ['#191038', '#4a1d6b'], far: '#241447', mid: '#6b2d5c', roof: '#c9184a', ground: '#33204d', accent: '#ffb703', sign: ['SATE', 'SOTO'], dark: true },
];

// The five labelled kinds of change, plus the thief who never left the frame.
export const KIND_LABEL = {
  hilang: 'HILANG', warna: 'WARNA', jumlah: 'JUMLAH',
  arah: 'ARAH', tulisan: 'TULISAN', pencuri: 'PENCURI',
};

// Difference slots in panel-normalised coordinates. The right panel is the
// same stall after the mischievous hand has passed; each slot renders its
// own before/after object so every change is fair and findable.
export const SLOTS = [
  { kind: 'hilang', x: 0.13, y: 0.15, r: 0.075, what: 'lampion gantung' },
  { kind: 'warna', x: 0.31, y: 0.44, r: 0.085, what: 'tenda lapak' },
  { kind: 'jumlah', x: 0.52, y: 0.63, r: 0.080, what: 'botol di meja' },
  { kind: 'arah', x: 0.79, y: 0.29, r: 0.075, what: 'papan panah' },
  { kind: 'tulisan', x: 0.50, y: 0.22, r: 0.090, what: 'papan nama' },
  { kind: 'hilang', x: 0.87, y: 0.79, r: 0.070, what: 'kucing oren' },
  { kind: 'warna', x: 0.19, y: 0.56, r: 0.085, what: 'payung pedagang' },
  { kind: 'jumlah', x: 0.69, y: 0.11, r: 0.075, what: 'bintang / burung' },
  { kind: 'arah', x: 0.91, y: 0.16, r: 0.070, what: 'bendera tiang' },
  { kind: 'warna', x: 0.67, y: 0.56, r: 0.075, what: 'pintu lapak' },
  { kind: 'hilang', x: 0.37, y: 0.84, r: 0.075, what: 'peti buah' },
  { kind: 'jumlah', x: 0.58, y: 0.85, r: 0.075, what: 'lampu tanah' },
];

// Pick this scene's changes: rotate the slots so no two scenes hide the
// same set, then always add the thief, still inside the frame.
export function differencesForScene(sceneIndex) {
  const scene = SCENES[sceneIndex];
  const picked = [];
  // one of every labelled kind first (rotated within the kind), so the
  // kind chips never claim a kind is "beres" that was never hidden
  for (const kind of ['tulisan', 'hilang', 'warna', 'jumlah', 'arah']) {
    const ofKind = SLOTS.filter(s => s.kind === kind);
    picked.push(ofKind[sceneIndex % ofKind.length]);
  }
  let k = sceneIndex * 3;
  while (picked.length < scene.diffs - 1) {
    const slot = SLOTS[(k++) % SLOTS.length];
    if (!picked.includes(slot)) picked.push(slot);
  }
  return [...picked.slice(0, scene.diffs - 1),
    { kind: 'pencuri', x: 0.93, y: 0.68, x2: 0.07, y2: 0.72, r: 0.080, what: 'pencuri menyamar' }];
}
