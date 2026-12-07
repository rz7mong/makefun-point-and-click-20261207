/* Hotspots: the things in the room that answer back. Each has a place, a
   radius and a verb the cursor shows. Clicking one makes Mira walk over
   first, then act. No floating name tags: hotspots read through visual
   affordances (a warm glint on the brass, a glow on the drawer) and the
   single verb label that follows the cursor. */
const HOTSPOTS = [
  { id: 'lens', x: 660, y: 228, r: 128, verb: 'Look', name: 'Fresnel Lens', approach: 700 },
  { id: 'crank', x: 660, y: 448, r: 58, verb: 'Use', name: 'Clockwork Crank', approach: 700 },
  { id: 'cabinet', x: 1104, y: 300, r: 92, verb: 'Take', name: 'Oil Cabinet', approach: 1020 },
  { id: 'telescope', x: 452, y: 440, r: 56, verb: 'Look', name: 'Telescope', approach: 470 },
  { id: 'tomas', x: 300, y: 440, r: 74, verb: 'Talk', name: 'Tomas', approach: 380 },
  { id: 'drawer', x: 480, y: 522, r: 56, verb: 'Take', name: 'Desk Drawer', approach: 480 },
  { id: 'bucket', x: 1150, y: 516, r: 46, verb: 'Take', name: 'Bucket & Cloth', approach: 1090 },
  { id: 'workbench', x: 540, y: 458, r: 40, verb: 'Take', name: 'Lighter', approach: 560 }
];

function hotspotAt(x, y) {
  for (let i = 0; i < HOTSPOTS.length; i++) {
    const h = HOTSPOTS[i];
    const dx = x - h.x, dy = y - h.y;
    if (dx * dx + dy * dy <= h.r * h.r) return h;
  }
  return null;
}

function hotspotById(id) {
  for (let i = 0; i < HOTSPOTS.length; i++) {
    if (HOTSPOTS[i].id === id) return HOTSPOTS[i];
  }
  return null;
}

/* One small pulsing glint per hotspot — a warm sparkle on the brass, never
   a floating label. The hover ring and the cursor's verb label do the rest.
   Nothing is drawn on the win screen: the victory shot stays clean. */
function drawHotspotMarkers(ctx, s, t) {
  if (s.won) return;
  for (let i = 0; i < HOTSPOTS.length; i++) {
    const h = HOTSPOTS[i];
    const hovered = s.hover === h.id;
    const pulse = 0.5 + 0.5 * Math.sin(t * 2.2 + i * 1.3);
    /* Glint at the hotspot's edge: subtle when idle, bright on hover. */
    const mx = h.x, my = h.y - h.r - 6;
    ctx.fillStyle = hovered ? '#ffd76a' : 'rgba(255,215,106,' + (0.28 + 0.22 * pulse) + ')';
    ctx.beginPath();
    ctx.arc(mx, my, hovered ? 7 : 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(20,14,6,0.7)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    /* Hover ring around the hotspot itself. */
    if (hovered) {
      ctx.strokeStyle = 'rgba(255,215,106,0.9)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(h.x, h.y, h.r * (1 + 0.03 * pulse), 0, Math.PI * 2);
      ctx.stroke();
    }
  }
}
