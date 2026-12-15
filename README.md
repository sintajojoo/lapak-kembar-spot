# LAPAK KEMBAR — Pasar Malam Terakhir

![make.fun bounty](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)
![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/sintajojoo/lapak-kembar-spot/rank.svg)
![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/sintajojoo/lapak-kembar-spot/reward.svg)

Entry for the make.fun bounty [Make the best spot the difference game](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400).

**The thief is still in the frame.** Two near-identical market stalls stand
side by side — the left is the original, the right is after the mischievous
hand passed. One of the changes in every scene is the thief himself, moved
and disguised; catching him pays **+250 points and +10 seconds** before the
market closes. Hunt through **12 named scenes** (Sawah Pagi, Dapur Warteg,
Bengkel Sepeda, Perpustakaan Tua, Taman Kota, Stasiun Kecil, Pelabuhan
Senja, Pasar Ikan, Candi di Atas Awan, Kebun Teh, Terminal Bus, Pasar Malam
Terakhir) with **5 to 12 hidden changes** each, in **5 labelled kinds** —
hilang (vanished), warna (colour), jumlah (count), arah (direction),
tulisan (sign text) — plus the thief. A big **SISA** counter, numbered
markers on **both** panels, kind chips showing what remains, a closing-time
clock, and hint rings that circle one unfound change keep the hunt fair and
tense. Scoring is printed on screen: find 100 + combo 25 per streak, thief
+250 and +10s, hint −50, wrong click −5s, leftover time ×10.

## Play

Static files, no build step, no network: serve `game/` with any static
server (`node serve.ts`, then http://localhost:8080) and open it in desktop
Chrome. Click a difference on either panel, press **H** for a hint, or move
the keyboard crosshair with the arrow keys, **Tab** to switch panels and
**Enter** to click. **Esc** returns to the 12-scene map, where stars and
best scores per scene are kept.

## Structure

`game/src/` splits one job per file: `scenes.js` (12 scenes, palettes, the
difference slots), `render.js` (twin-panel procedural stalls, markers, hint
rings, the thief), `input.js` (click hit-testing on either panel),
`hint.js`, `timer.js` (closing-time clock), `score.js` (the visible
formula), `audio.js` (WebAudio blips, no assets), `shots.js` (screenshot
scenes staged through real state), `main.js` (game flow, HUD, scene map).
`main.ts` hands the game in with `vendor/makefun-game.ts`.
