/* The inventory strip: always visible at the bottom of the screen. Click an
   object to pick it up, click a hotspot to use it there. The strip never
   stands empty in a screenshot: the shot states carry two objects. */
const ITEMS = {
  key: { name: 'Kunci kuningan', hint: 'kunci engkol' },
  oil: { name: 'Kaleng minyak', hint: 'minyak mesin' },
  rag: { name: 'Kain lap', hint: 'lap lensa' },
  lighter: { name: 'Pemantik', hint: 'api lensa' }
};
const INV_SLOTS = [
  { x: 180, y: 648, w: 150, h: 64 },
  { x: 342, y: 648, w: 150, h: 64 },
  { x: 504, y: 648, w: 150, h: 64 },
  { x: 666, y: 648, w: 150, h: 64 }
];

function drawItemIcon(ctx, id, x, y, k) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(k, k);
  if (id === 'key') {
    ctx.strokeStyle = '#c8a24a';
    ctx.fillStyle = '#e8c96a';
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(-8, -6, 9, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, -4);
    ctx.lineTo(16, 10);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(10, 4);
    ctx.lineTo(16, 10);
    ctx.lineTo(12, 14);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(5, -1);
    ctx.lineTo(11, 5);
    ctx.lineTo(7, 9);
    ctx.stroke();
  } else if (id === 'oil') {
    ctx.fillStyle = '#7a2e22';
    ctx.fillRect(-12, -8, 24, 22);
    ctx.fillStyle = '#9a3e2e';
    ctx.fillRect(-12, -8, 24, 6);
    ctx.fillStyle = '#c8a24a';
    ctx.fillRect(-4, -14, 8, 7);
    ctx.strokeStyle = '#c8a24a';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(10, -6);
    ctx.lineTo(18, -12);
    ctx.stroke();
    ctx.fillStyle = '#e8d9a8';
    ctx.font = 'bold 8px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('OIL', 0, 8);
    ctx.textAlign = 'left';
  } else if (id === 'rag') {
    ctx.fillStyle = '#7d9bbd';
    ctx.beginPath();
    ctx.moveTo(-14, 8);
    ctx.quadraticCurveTo(-16, -12, 0, -10);
    ctx.quadraticCurveTo(16, -12, 14, 8);
    ctx.quadraticCurveTo(0, 2, -14, 8);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.5)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-10, -2);
    ctx.quadraticCurveTo(0, -6, 10, -2);
    ctx.stroke();
  } else if (id === 'lighter') {
    ctx.fillStyle = '#b9bec6';
    ctx.fillRect(-7, -10, 14, 24);
    ctx.fillStyle = '#8a8f96';
    ctx.fillRect(-7, -10, 14, 5);
    ctx.fillStyle = '#ff9a3c';
    ctx.beginPath();
    ctx.moveTo(0, -20);
    ctx.quadraticCurveTo(6, -11, 0, -7);
    ctx.quadraticCurveTo(-6, -11, 0, -20);
    ctx.fill();
  }
  ctx.restore();
}

function drawInventoryStrip(ctx, s, t) {
  ctx.fillStyle = '#1c1408';
  ctx.fillRect(0, 640, 1280, 80);
  ctx.fillStyle = '#3a2c14';
  ctx.fillRect(0, 640, 1280, 4);
  ctx.fillStyle = '#c8a24a';
  ctx.font = 'bold 12px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText('INVENTORY', 16, 668);
  ctx.fillStyle = '#8a7a5a';
  ctx.font = '12px Georgia, serif';
  ctx.fillText('klik objek,', 16, 686);
  ctx.fillText('lalu klik hotspot', 16, 704);
  for (let i = 0; i < INV_SLOTS.length; i++) {
    const slot = INV_SLOTS[i];
    const id = s.inv[i] || null;
    const selected = id !== null && s.selected === id;
    ctx.fillStyle = selected ? '#4a3410' : '#241a0c';
    ctx.fillRect(slot.x, slot.y, slot.w, slot.h);
    ctx.strokeStyle = selected ? '#ffd76a' : 'rgba(200,162,74,0.45)';
    ctx.lineWidth = selected ? 3 : 1;
    if (id === null) ctx.setLineDash([4, 4]);
    ctx.strokeRect(slot.x, slot.y, slot.w, slot.h);
    ctx.setLineDash([]);
    if (id !== null) {
      drawItemIcon(ctx, id, slot.x + 30, slot.y + 34, 1.1);
      ctx.fillStyle = selected ? '#ffe9a8' : '#e8d9a8';
      ctx.font = 'bold 13px Georgia, serif';
      ctx.fillText(ITEMS[id].name, slot.x + 56, slot.y + 30);
      ctx.fillStyle = '#8a7a5a';
      ctx.font = 'italic 11px Georgia, serif';
      ctx.fillText(ITEMS[id].hint, slot.x + 56, slot.y + 48);
    }
  }
  /* Selected-item reminder on the right. */
  ctx.fillStyle = '#cbb98a';
  ctx.font = 'italic 14px Georgia, serif';
  const msg = s.selected
    ? 'Memegang: ' + ITEMS[s.selected].name + ' — klik hotspot untuk memakai (Esc untuk meletakkan)'
    : 'Pilih objek di strip, lalu klik hotspot.';
  ctx.textAlign = 'right';
  ctx.fillText(msg, 1264, 682);
  ctx.textAlign = 'left';
}

function inventorySlotAt(x, y) {
  for (let i = 0; i < INV_SLOTS.length; i++) {
    const sl = INV_SLOTS[i];
    if (x >= sl.x && x <= sl.x + sl.w && y >= sl.y && y <= sl.y + sl.h) return i;
  }
  return -1;
}

function takeItem(s, id) {
  if (s.inv.indexOf(id) === -1) s.inv.push(id);
}
