// Click hit-testing against the hidden changes, on either panel.
// The thief can be caught at either of his two positions.
export function hitDifference(diffs, foundSet, fx, fy) {
  let best = -1, bestDist = 1e9;
  diffs.forEach((d, i) => {
    if (foundSet.has(i)) return;
    const points = d.kind === 'pencuri' ? [[d.x, d.y], [d.x2, d.y2]] : [[d.x, d.y]];
    for (const [px, py] of points) {
      const dist = Math.hypot(fx - px, (fy - py) * 0.9);
      if (dist < d.r && dist < bestDist) { best = i; bestDist = dist; }
    }
  });
  return best;
}
export function panelAt(mx, my, layout) {
  for (const side of ['left', 'right']) {
    const p = layout[side];
    if (mx >= p.x && mx <= p.x + p.w && my >= p.y && my <= p.y + p.h)
      return { side, fx: (mx - p.x) / p.w, fy: (my - p.y) / p.h };
  }
  return null;
}
