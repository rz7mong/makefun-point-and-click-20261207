/* The lamp room, painted in code: stone walls, one great arched window on a
   storm sea, the big Fresnel lens as the focal point, spiral stairs, oil
   cabinet, workbench, door and bucket. Warm lamp-light inside, cold blue
   storm outside; when the lamp is lit a beam sweeps the sea. */

const SCENE = { w: 1280, h: 720, floorY: 560, dialogY: 560, invY: 640 };
const LENS = { x: 660, y: 228, r: 128 };
const GEARS = { x: 660, y: 448 };
const WINDOW = { x: 92, y: 52, w: 308, h: 348 };

function archPath(ctx, x, y, w, h) {
  ctx.beginPath();
  ctx.moveTo(x, y + h);
  ctx.lineTo(x, y + w * 0.32);
  ctx.quadraticCurveTo(x, y, x + w / 2, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + w * 0.32);
  ctx.lineTo(x + w, y + h);
  ctx.closePath();
}

function drawRoom(ctx, s, t) {
  const warm = s.lit ? 1 : 0.72;
  /* Stone wall, warm inside, darker toward the edges. */
  const wall = ctx.createLinearGradient(0, 0, 0, 560);
  wall.addColorStop(0, shade('#5a4632', warm));
  wall.addColorStop(0.55, shade('#4a3826', warm));
  wall.addColorStop(1, shade('#33261a', warm));
  ctx.fillStyle = wall;
  ctx.fillRect(0, 0, 1280, 560);
  /* Curved wall courses. */
  ctx.strokeStyle = 'rgba(0,0,0,0.28)';
  ctx.lineWidth = 2;
  for (let row = 0; row < 7; row++) {
    const y = 40 + row * 74;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.bezierCurveTo(320, y - 26, 960, y - 26, 1280, y);
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(0,0,0,0.18)';
  for (let i = 0; i < 22; i++) {
    const x = 30 + i * 58;
    ctx.beginPath();
    ctx.moveTo(x, 20 + (i % 3) * 8);
    ctx.lineTo(x + 8, 540);
    ctx.stroke();
  }
  /* Ceiling beam. */
  ctx.fillStyle = '#241a10';
  ctx.fillRect(0, 0, 1280, 26);
  ctx.fillStyle = 'rgba(255,190,90,0.10)';
  ctx.fillRect(0, 26, 1280, 4);

  drawWindow(ctx, s, t);
  drawStairs(ctx, s);
  drawCabinet(ctx, s);
  drawWorkbench(ctx, s);
  drawDoor(ctx, s);
  drawTelescope(ctx, s);
  drawFloor(ctx, s, t);
  drawPedestal(ctx, s, t);
  drawLens(ctx, s, t);
  if (s.lit) drawBeam(ctx, s, t);
  drawTitle(ctx, s);
  drawVignette(ctx);
}

function shade(hex, f) {
  const n = parseInt(hex.slice(1), 16);
  const r = Math.min(255, Math.round(((n >> 16) & 255) * f));
  const g = Math.min(255, Math.round(((n >> 8) & 255) * f));
  const b = Math.min(255, Math.round((n & 255) * f));
  return 'rgb(' + r + ',' + g + ',' + b + ')';
}

function drawWindow(ctx, s, t) {
  /* Stone frame. */
  ctx.fillStyle = '#6b563e';
  archPath(ctx, WINDOW.x - 14, WINDOW.y - 14, WINDOW.w + 28, WINDOW.h + 14);
  ctx.fill();
  ctx.save();
  archPath(ctx, WINDOW.x, WINDOW.y, WINDOW.w, WINDOW.h);
  ctx.clip();
  /* Storm sky and sea. */
  const sky = ctx.createLinearGradient(0, WINDOW.y, 0, WINDOW.y + 210);
  sky.addColorStop(0, '#1b2b4a');
  sky.addColorStop(0.7, '#2c4266');
  sky.addColorStop(1, '#3a5478');
  ctx.fillStyle = sky;
  ctx.fillRect(WINDOW.x, WINDOW.y, WINDOW.w, 210);
  /* Lightning: a rare brief flash, never at the frozen shot time. */
  if ((t % 7) < 0.12) {
    ctx.fillStyle = 'rgba(220,230,255,0.55)';
    ctx.fillRect(WINDOW.x, WINDOW.y, WINDOW.w, 210);
    ctx.strokeStyle = 'rgba(255,255,230,0.9)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(WINDOW.x + 210, WINDOW.y + 8);
    ctx.lineTo(WINDOW.x + 185, WINDOW.y + 80);
    ctx.lineTo(WINDOW.x + 205, WINDOW.y + 80);
    ctx.lineTo(WINDOW.x + 165, WINDOW.y + 165);
    ctx.stroke();
  }
  /* Clouds. */
  ctx.fillStyle = 'rgba(16,22,40,0.85)';
  for (let i = 0; i < 4; i++) {
    const cx = WINDOW.x + 30 + i * 78 + Math.sin(t * 0.22 + i * 2.1) * 8;
    ctx.beginPath();
    ctx.ellipse(cx, WINDOW.y + 42 + (i % 2) * 26, 62, 20, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  /* Sea. */
  const sea = ctx.createLinearGradient(0, WINDOW.y + 200, 0, WINDOW.y + WINDOW.h);
  sea.addColorStop(0, '#22405f');
  sea.addColorStop(1, '#0d1c33');
  ctx.fillStyle = sea;
  ctx.fillRect(WINDOW.x, WINDOW.y + 200, WINDOW.w, WINDOW.h - 200);
  ctx.strokeStyle = 'rgba(180,210,240,0.5)';
  ctx.lineWidth = 2;
  for (let w = 0; w < 5; w++) {
    const wy = WINDOW.y + 225 + w * 28;
    ctx.beginPath();
    for (let x = 0; x <= WINDOW.w; x += 12) {
      const yy = wy + Math.sin(x * 0.05 + t * (1.6 + w * 0.3) + w * 2.4) * 5;
      if (x === 0) ctx.moveTo(WINDOW.x + x, yy); else ctx.lineTo(WINDOW.x + x, yy);
    }
    ctx.stroke();
  }
  /* A ship riding out the storm. */
  const shipX = WINDOW.x + 118 + Math.sin(t * 0.5) * 6;
  const shipY = WINDOW.y + 252 + Math.sin(t * 0.9) * 3;
  ctx.fillStyle = '#0a1220';
  ctx.beginPath();
  ctx.moveTo(shipX - 42, shipY);
  ctx.lineTo(shipX + 46, shipY);
  ctx.lineTo(shipX + 32, shipY + 16);
  ctx.lineTo(shipX - 30, shipY + 16);
  ctx.closePath();
  ctx.fill();
  ctx.fillRect(shipX - 8, shipY - 34, 5, 34);
  ctx.beginPath();
  ctx.moveTo(shipX - 3, shipY - 34);
  ctx.lineTo(shipX + 22, shipY - 12);
  ctx.lineTo(shipX - 3, shipY - 12);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = 'rgba(255,220,120,0.9)';
  ctx.fillRect(shipX - 26, shipY - 6, 4, 4);
  /* Rain, deterministic from the seeded table and the clock. */
  ctx.strokeStyle = 'rgba(190,210,240,0.45)';
  ctx.lineWidth = 1;
  for (let i = 0; i < 64; i++) {
    const rx = WINDOW.x + ((s.rain[i] * WINDOW.w + t * 300) % WINDOW.w);
    const ry = WINDOW.y + ((s.rain[(i + 32) % 64] * WINDOW.h + t * 520) % WINDOW.h);
    ctx.beginPath();
    ctx.moveTo(rx, ry);
    ctx.lineTo(rx - 5, ry + 13);
    ctx.stroke();
  }
  ctx.restore();
  /* Mullions. */
  ctx.strokeStyle = '#6b563e';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(WINDOW.x + WINDOW.w / 2, WINDOW.y);
  ctx.lineTo(WINDOW.x + WINDOW.w / 2, WINDOW.y + WINDOW.h);
  ctx.moveTo(WINDOW.x, WINDOW.y + 190);
  ctx.lineTo(WINDOW.x + WINDOW.w, WINDOW.y + 190);
  ctx.stroke();
  /* Sill. */
  ctx.fillStyle = '#7a6248';
  ctx.fillRect(WINDOW.x - 20, WINDOW.y + WINDOW.h, WINDOW.w + 40, 14);
}

function drawStairs(ctx, s) {
  ctx.fillStyle = '#3a2c1c';
  ctx.fillRect(0, 60, 78, 500);
  ctx.fillStyle = '#54401f';
  for (let i = 0; i < 9; i++) {
    const y = 90 + i * 46;
    const w = 66 - i * 3;
    ctx.fillRect(6, y, w, 12);
    ctx.fillStyle = 'rgba(0,0,0,0.25)';
    ctx.fillRect(6, y + 12, w, 4);
    ctx.fillStyle = '#54401f';
  }
  ctx.strokeStyle = '#2a1f12';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(70, 80);
  ctx.quadraticCurveTo(30, 300, 66, 540);
  ctx.stroke();
}

function drawCabinet(ctx, s) {
  ctx.fillStyle = '#4d3a22';
  ctx.fillRect(1020, 180, 168, 252);
  ctx.strokeStyle = '#2c2010';
  ctx.lineWidth = 4;
  ctx.strokeRect(1020, 180, 168, 252);
  ctx.strokeStyle = 'rgba(255,200,110,0.25)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(1104, 180);
  ctx.lineTo(1104, 432);
  ctx.stroke();
  /* Oil cans on the shelf inside the open top. */
  ctx.fillStyle = '#7a2e22';
  ctx.fillRect(1040, 214, 26, 34);
  ctx.fillRect(1078, 214, 26, 34);
  ctx.fillStyle = '#c8a24a';
  ctx.fillRect(1046, 206, 14, 8);
  ctx.fillRect(1084, 206, 14, 8);
  /* Brass knob and label. */
  ctx.fillStyle = '#c8a24a';
  ctx.beginPath();
  ctx.arc(1096, 320, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(240,220,170,0.85)';
  ctx.font = 'bold 15px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('MINYAK', 1104, 392);
  ctx.textAlign = 'left';
}

function drawWorkbench(ctx, s) {
  ctx.fillStyle = '#5d4426';
  ctx.fillRect(398, 470, 190, 16);
  ctx.fillStyle = '#4a3419';
  ctx.fillRect(408, 486, 170, 74);
  ctx.strokeStyle = '#2c2010';
  ctx.lineWidth = 3;
  ctx.strokeRect(408, 486, 170, 74);
  /* Drawer front with the brass keyhole. */
  ctx.fillStyle = '#6b4d2a';
  ctx.fillRect(424, 500, 112, 44);
  ctx.strokeStyle = '#2c2010';
  ctx.strokeRect(424, 500, 112, 44);
  ctx.fillStyle = '#c8a24a';
  ctx.beginPath();
  ctx.arc(480, 522, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#2c2010';
  ctx.beginPath();
  ctx.arc(480, 522, 2.5, 0, Math.PI * 2);
  ctx.fill();
  /* Tools and the lighter on top. */
  ctx.strokeStyle = '#8a8f96';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(420, 466);
  ctx.lineTo(452, 452);
  ctx.stroke();
  if (s.inv.indexOf('lighter') === -1) drawLighterIcon(ctx, 540, 458, 1);
  /* A small oil lamp burning on the bench. */
  ctx.fillStyle = '#3a2a16';
  ctx.fillRect(556, 446, 22, 24);
  ctx.fillStyle = s.lit ? '#ffd76a' : '#ff9a3c';
  ctx.beginPath();
  ctx.ellipse(567, 442, 7, 11 + Math.sin(s.animT * 6) * 1.5, 0, 0, Math.PI * 2);
  ctx.fill();
  const glow = ctx.createRadialGradient(567, 442, 2, 567, 442, 60);
  glow.addColorStop(0, 'rgba(255,180,80,0.35)');
  glow.addColorStop(1, 'rgba(255,180,80,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(500, 375, 134, 134);
}

function drawLighterIcon(ctx, x, y, k) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(k, k);
  ctx.fillStyle = '#b9bec6';
  ctx.fillRect(-7, -12, 14, 26);
  ctx.fillStyle = '#8a8f96';
  ctx.fillRect(-7, -12, 14, 5);
  ctx.fillStyle = '#ff9a3c';
  ctx.beginPath();
  ctx.moveTo(0, -20);
  ctx.quadraticCurveTo(6, -12, 0, -8);
  ctx.quadraticCurveTo(-6, -12, 0, -20);
  ctx.fill();
  ctx.restore();
}

function drawDoor(ctx, s) {
  ctx.fillStyle = '#3d2c18';
  ctx.fillRect(1206, 200, 74, 360);
  ctx.strokeStyle = '#241a0e';
  ctx.lineWidth = 4;
  ctx.strokeRect(1206, 200, 74, 360);
  ctx.fillStyle = '#2c2010';
  ctx.fillRect(1216, 216, 54, 130);
  ctx.fillRect(1216, 362, 54, 130);
  ctx.fillStyle = '#c8a24a';
  ctx.beginPath();
  ctx.arc(1222, 350, 6, 0, Math.PI * 2);
  ctx.fill();
  /* Bucket with the rag, by the door. */
  ctx.fillStyle = '#6e6e72';
  ctx.beginPath();
  ctx.moveTo(1128, 500);
  ctx.lineTo(1172, 500);
  ctx.lineTo(1166, 540);
  ctx.lineTo(1134, 540);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#4a4a4e';
  ctx.fillRect(1126, 496, 48, 7);
  if (s.inv.indexOf('rag') === -1) {
    ctx.fillStyle = '#7d9bbd';
    ctx.beginPath();
    ctx.moveTo(1132, 498);
    ctx.quadraticCurveTo(1150, 478, 1168, 498);
    ctx.lineTo(1162, 506);
    ctx.quadraticCurveTo(1150, 492, 1138, 506);
    ctx.closePath();
    ctx.fill();
  }
}

function drawTelescope(ctx, s) {
  ctx.strokeStyle = '#5a4632';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(452, 470);
  ctx.lineTo(430, 540);
  ctx.moveTo(452, 470);
  ctx.lineTo(474, 540);
  ctx.moveTo(452, 470);
  ctx.lineTo(452, 540);
  ctx.stroke();
  ctx.save();
  ctx.translate(452, 452);
  ctx.rotate(-0.5);
  ctx.fillStyle = '#8a6f3c';
  ctx.fillRect(-58, -9, 116, 18);
  ctx.fillStyle = '#c8a24a';
  ctx.fillRect(52, -6, 12, 12);
  ctx.fillStyle = '#2c4a6b';
  ctx.beginPath();
  ctx.arc(-58, 0, 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawFloor(ctx, s, t) {
  const floor = ctx.createLinearGradient(0, 470, 0, 560);
  floor.addColorStop(0, '#6b4c2a');
  floor.addColorStop(1, '#43301a');
  ctx.fillStyle = floor;
  ctx.fillRect(0, 470, 1280, 90);
  ctx.strokeStyle = 'rgba(0,0,0,0.35)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 9; i++) {
    const y = 478 + i * 10;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(1280, y);
    ctx.stroke();
  }
  for (let i = 0; i < 14; i++) {
    const x = 40 + i * 92;
    ctx.beginPath();
    ctx.moveTo(x, 470);
    ctx.lineTo(x - 14, 560);
    ctx.stroke();
  }
  /* Warm pool of lamplight on the floorboards. */
  const pool = ctx.createRadialGradient(660, 520, 10, 660, 520, 260);
  pool.addColorStop(0, s.lit ? 'rgba(255,200,100,0.30)' : 'rgba(255,180,90,0.16)');
  pool.addColorStop(1, 'rgba(255,180,90,0)');
  ctx.fillStyle = pool;
  ctx.fillRect(380, 470, 560, 90);
}

function drawPedestal(ctx, s, t) {
  /* Brass column under the lens. */
  const grad = ctx.createLinearGradient(600, 0, 720, 0);
  grad.addColorStop(0, '#6b5632');
  grad.addColorStop(0.5, '#a8874a');
  grad.addColorStop(1, '#6b5632');
  ctx.fillStyle = grad;
  ctx.fillRect(612, 352, 96, 118);
  ctx.fillStyle = '#3a2c14';
  ctx.fillRect(596, 466, 128, 14);
  ctx.fillStyle = '#8a6f3c';
  ctx.fillRect(600, 352, 120, 10);
  /* Gears, turning once the crank is wound. */
  const angle = s.wound ? t * 0.9 : 0.12;
  drawGear(ctx, 624, 448, 30, angle, '#7d6a3c');
  drawGear(ctx, 692, 452, 22, -angle * 1.4 + 0.4, '#8a7a44');
  /* Crank handle. */
  ctx.strokeStyle = '#c8a24a';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(660, 448, 0, 0, 0);
  ctx.moveTo(660, 448);
  const ca = angle * 2;
  ctx.lineTo(660 + Math.cos(ca) * 34, 448 + Math.sin(ca) * 34);
  ctx.stroke();
  ctx.fillStyle = '#c8a24a';
  ctx.beginPath();
  ctx.arc(660 + Math.cos(ca) * 34, 448 + Math.sin(ca) * 34, 7, 0, Math.PI * 2);
  ctx.fill();
  /* Oil drips while the can is being used on the gears. */
  if (s.oilDrops > 0) {
    ctx.fillStyle = '#3a2a10';
    for (let i = 0; i < 5; i++) {
      const dy = ((t * 90 + i * 26) % 60);
      ctx.beginPath();
      ctx.ellipse(640 + i * 12, 420 + dy, 3, 6, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

function drawGear(ctx, x, y, r, angle, color) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.fillStyle = color;
  for (let i = 0; i < 8; i++) {
    ctx.rotate(Math.PI / 4);
    ctx.fillRect(-4, -r - 7, 8, 12);
  }
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#3a2c14';
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.35, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(0,0,0,0.4)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.62, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

function drawLens(ctx, s, t) {
  const cx = LENS.x, cy = LENS.y, r = LENS.r;
  /* Housing ring. */
  ctx.fillStyle = '#2e2412';
  ctx.beginPath();
  ctx.arc(cx, cy, r + 16, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#8a6f3c';
  ctx.beginPath();
  ctx.arc(cx, cy, r + 16, 0, Math.PI * 2);
  ctx.lineWidth = 5;
  ctx.strokeStyle = '#c8a24a';
  ctx.stroke();
  /* Glass. */
  const glass = ctx.createRadialGradient(cx - 30, cy - 40, 10, cx, cy, r);
  if (s.lit) {
    glass.addColorStop(0, '#fff6c8');
    glass.addColorStop(0.5, '#ffe27a');
    glass.addColorStop(1, '#f5a623');
  } else if (s.lensClean) {
    glass.addColorStop(0, '#bcd4e6');
    glass.addColorStop(0.6, '#5d7d99');
    glass.addColorStop(1, '#2c4258');
  } else {
    glass.addColorStop(0, '#7d8290');
    glass.addColorStop(0.6, '#4a4e5c');
    glass.addColorStop(1, '#23262f');
  }
  ctx.fillStyle = glass;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fill();
  /* Fresnel rings. */
  ctx.strokeStyle = s.lit ? 'rgba(255,240,180,0.75)' : 'rgba(220,230,245,0.28)';
  ctx.lineWidth = 3;
  for (let i = 1; i <= 4; i++) {
    ctx.beginPath();
    ctx.arc(cx, cy, (r / 5) * i, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.moveTo(cx - r, cy);
  ctx.lineTo(cx + r, cy);
  ctx.moveTo(cx, cy - r);
  ctx.lineTo(cx, cy + r);
  ctx.stroke();
  /* Fog and smudges while the lens is dirty. */
  if (!s.lensClean && !s.lit) {
    ctx.fillStyle = 'rgba(160,165,175,0.20)';
    ctx.beginPath();
    ctx.arc(cx - 34, cy - 42, 42, 0, Math.PI * 2);
    ctx.arc(cx + 44, cy + 30, 50, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(200,205,215,0.35)';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(cx - 70, cy + 10);
    ctx.quadraticCurveTo(cx - 20, cy + 40, cx + 30, cy + 18);
    ctx.stroke();
  }
  /* Lit glow. */
  if (s.lit) {
    const glow = ctx.createRadialGradient(cx, cy, r * 0.4, cx, cy, r * 2.4);
    glow.addColorStop(0, 'rgba(255,220,120,0.55)');
    glow.addColorStop(1, 'rgba(255,220,120,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(cx - r * 2.4, cy - r * 2.4, r * 4.8, r * 4.8);
  }
  /* Wick sputter: the lighter fails before the oil is in. */
  if (s.sputter > 0) {
    const a = s.sputter;
    ctx.fillStyle = 'rgba(255,150,60,' + (0.8 * a) + ')';
    ctx.beginPath();
    ctx.ellipse(cx, cy + 6, 10 * a + 2, 16 * a + 3, 0, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawBeam(ctx, s, t) {
  const cx = LENS.x, cy = LENS.y;
  const sweep = Math.sin(t * 0.45) * 0.5;
  const ang = -0.5 + sweep * 0.35;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(ang);
  const beam = ctx.createLinearGradient(0, 0, -900, 0);
  beam.addColorStop(0, 'rgba(255,235,160,0.85)');
  beam.addColorStop(1, 'rgba(255,235,160,0)');
  ctx.fillStyle = beam;
  ctx.beginPath();
  ctx.moveTo(0, -14);
  ctx.lineTo(-900, -150);
  ctx.lineTo(-900, 150);
  ctx.lineTo(0, 14);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
  /* Light spilling onto the sea through the window. */
  ctx.save();
  archPath(ctx, WINDOW.x, WINDOW.y, WINDOW.w, WINDOW.h);
  ctx.clip();
  ctx.fillStyle = 'rgba(255,230,150,0.20)';
  ctx.beginPath();
  ctx.moveTo(WINDOW.x, WINDOW.y + WINDOW.h);
  ctx.lineTo(WINDOW.x + 190, WINDOW.y + 210);
  ctx.lineTo(WINDOW.x + 250, WINDOW.y + WINDOW.h);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawTitle(ctx, s) {
  ctx.fillStyle = 'rgba(10,8,6,0.55)';
  ctx.fillRect(14, 12, 250, 52);
  ctx.strokeStyle = 'rgba(200,162,74,0.8)';
  ctx.lineWidth = 1;
  ctx.strokeRect(14, 12, 250, 52);
  ctx.fillStyle = '#e8c96a';
  ctx.font = 'bold 26px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText('THE LAST LAMP', 26, 38);
  ctx.fillStyle = '#cbb98a';
  ctx.font = 'italic 13px Georgia, serif';
  ctx.fillText('a lighthouse story', 26, 56);
  /* Mute hint, top right. */
  ctx.fillStyle = 'rgba(10,8,6,0.55)';
  ctx.fillRect(1150, 12, 116, 30);
  ctx.fillStyle = '#cbb98a';
  ctx.font = '13px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText(s.muted ? 'M: sound off' : 'M: sound on', 1208, 32);
  ctx.textAlign = 'left';
}

function drawVignette(ctx) {
  const v = ctx.createRadialGradient(640, 300, 260, 640, 300, 760);
  v.addColorStop(0, 'rgba(0,0,0,0)');
  v.addColorStop(1, 'rgba(0,0,0,0.38)');
  ctx.fillStyle = v;
  ctx.fillRect(0, 0, 1280, 560);
}
