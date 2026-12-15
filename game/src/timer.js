// Closing-time clock: the market shuts when it reaches zero.
export function formatClock(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
}
export function clockUrgency(seconds) {
  if (seconds <= 15) return '#ff5252';
  if (seconds <= 45) return '#ffb703';
  return '#b9fbc0';
}
