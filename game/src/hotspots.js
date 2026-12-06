/* Hotspots: the things in the room that answer back. Each has a place, a
   radius, a verb the cursor shows, and a name tag so the screenshot reads
   what can be used. Clicking one makes Mira walk over first, then act. */
const HOTSPOTS = [
  { id: 'lens', x: 660, y: 228, r: 128, verb: 'Look', name: 'Lensa Fresnel', approach: 700 },
  { id: 'crank', x: 660, y: 448, r: 58, verb: 'Use', name: 'Engkol clockwork', approach: 700 },
  { id: 'cabinet', x: 1104, y: 300, r: 92, verb: 'Take', name: 'Lemari minyak', approach: 1020 },
  { id: 'telescope', x: 452, y: 440, r: 56, verb: 'Look', name: 'Teleskop', approach: 470 },
  { id: 'tomas', x: 300, y: 440, r: 74, verb: 'Talk', name: 'Tomas', approach: 380 },
  { id: 'drawer', x: 480, y: 522, r: 56, verb: 'Take', name: 'Laci meja', approach: 480 },
  { id: 'bucket', x: 1150, y: 516, r: 46, verb: 'Take', name: 'Ember & kain lap', approach: 1090 },
  { id: 'workbench', x: 540, y: 458, r: 40, verb: 'Take', name: 'Pemantik', approach: 560 }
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

/* Pulsing marker rings and name tags, so every hotspot reads as usable. */
function drawHotspotMarkers(ctx, s, t) {
  for (let i = 0; i < HOTSPOTS.length; i++) {
    const h = HOTSPOTS[i];
    const hovered = s.hover === h.id;
    const pulse = 0.5 + 0.5 * Math.sin(t * 2.2 + i * 1.3);
    /* Marker dot at the hotspot's edge. */
    const mx = h.x, my = h.y - h.r - 6;
    ctx.fillStyle = hovered ? '#ffd76a' : 'rgba(255,215,106,' + (0.55 + 0.35 * pulse) + ')';
    ctx.beginPath();
    ctx.arc(mx, my, hovered ? 7 : 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(20,14,6,0.8)';
    ctx.lineWidth = 2;
    ctx.stroke();
    /* Name tag. */
    ctx.font = 'bold 12px Georgia, serif';
    const w = ctx.measureText(h.name).width + 16;
    const tx = Math.max(8, Math.min(1272 - w, mx - w / 2));
    const ty = my - 24;
    ctx.fillStyle = hovered ? 'rgba(60,40,8,0.92)' : 'rgba(10,8,6,0.72)';
    ctx.fillRect(tx, ty, w, 18);
    ctx.strokeStyle = hovered ? '#ffd76a' : 'rgba(200,162,74,0.6)';
    ctx.lineWidth = 1;
    ctx.strokeRect(tx, ty, w, 18);
    ctx.fillStyle = hovered ? '#ffe9a8' : '#e8d9a8';
    ctx.textAlign = 'center';
    ctx.fillText(h.name, tx + w / 2, ty + 13);
    ctx.textAlign = 'left';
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
