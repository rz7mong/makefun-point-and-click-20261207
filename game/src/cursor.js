/* The cursor says what answers back: a small gold ring plus a verb label
   (Look / Take / Use / Talk / Walk) beside it, and the hotspot's name.
   The label sits well above the cursor so it never covers a character's
   head, and a small pointer arrow marks the exact spot. */
function cursorVerb(s) {
  if (s.cursorOverride) return s.cursorOverride;
  const m = s.mouse;
  if (!m.inside) return null;
  if (m.y >= 640) {
    const slot = inventorySlotAt(m.x, m.y);
    if (slot >= 0 && s.inv[slot]) return { verb: 'Pick', name: ITEMS[s.inv[slot]].name, x: m.x, y: m.y };
    return null;
  }
  if (m.y >= 560) return null;
  const h = hotspotAt(m.x, m.y);
  if (h) {
    const verb = s.selected ? 'Use' : h.verb;
    return { verb: verb, name: h.name, x: m.x, y: m.y };
  }
  return { verb: 'Walk', name: '', x: m.x, y: m.y };
}

function drawCursor(ctx, s) {
  const c = cursorVerb(s);
  if (!c) return;
  const x = c.x, y = c.y;
  /* Gold ring. */
  ctx.strokeStyle = '#ffd76a';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(x, y, 9, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = '#ffd76a';
  ctx.beginPath();
  ctx.arc(x, y, 2.5, 0, Math.PI * 2);
  ctx.fill();
  /* Custom pointer arrow just above-left of the ring. */
  ctx.fillStyle = '#ffe9a8';
  ctx.strokeStyle = 'rgba(20,14,6,0.9)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(x - 4, y - 14);
  ctx.lineTo(x + 2, y - 26);
  ctx.lineTo(x + 4, y - 13);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  /* Verb label, offset 16px right and 56px up from the cursor. */
  const label = c.label ? c.label : (c.name ? c.verb + ' — ' + c.name : c.verb);
  ctx.font = 'bold 13px Georgia, serif';
  const w = ctx.measureText(label).width + 16;
  let lx = x + 16;
  let ly = y - 56;
  if (lx + w > 1272) lx = x - w - 16;
  if (ly < 8) ly = y + 22;
  ctx.fillStyle = 'rgba(20,14,6,0.92)';
  ctx.fillRect(lx, ly, w, 22);
  ctx.strokeStyle = '#c8a24a';
  ctx.lineWidth = 1;
  ctx.strokeRect(lx, ly, w, 22);
  ctx.fillStyle = '#ffe9a8';
  ctx.textAlign = 'left';
  ctx.fillText(label, lx + 8, ly + 15);
}
