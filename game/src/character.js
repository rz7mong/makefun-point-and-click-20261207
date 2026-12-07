/* Mira, the player: a young keeper in a yellow raincoat, lantern in hand,
   readable by silhouette from across the room. Click the floor and she
   walks there; click a hotspot and she walks over first, then acts. */
const MIRA = { speed: 250, floorY: 520, height: 96 };

function drawMira(ctx, s, t) {
  const m = s.mira;
  const walking = m.targetX !== null;
  const phase = walking ? Math.sin(m.walkPhase) : 0;
  const x = m.x, y = m.floorY;
  const dir = m.face;
  ctx.save();
  ctx.translate(x, y);
  /* Shadow. */
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.beginPath();
  ctx.ellipse(0, 2, 26, 6, 0, 0, Math.PI * 2);
  ctx.fill();
  const bob = walking ? Math.abs(Math.sin(m.walkPhase)) * -3 : Math.sin(t * 1.8) * 1;
  ctx.translate(0, bob);
  const legSwing = walking ? phase * 9 : 0;
  /* Boots: dark, chunky, planted on the floorboards. */
  ctx.fillStyle = '#2a2012';
  ctx.beginPath();
  ctx.ellipse(-6 - legSwing * 0.4, -3, 7, 5, 0, 0, Math.PI * 2);
  ctx.ellipse(6 + legSwing * 0.4, -3, 7, 5, 0, 0, Math.PI * 2);
  ctx.fill();
  /* Legs: two-frame walk. */
  ctx.strokeStyle = '#3a2e1a';
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-4, -34);
  ctx.lineTo(-4 - legSwing, 0);
  ctx.moveTo(4, -34);
  ctx.lineTo(4 + legSwing, 0);
  ctx.stroke();
  /* Yellow raincoat. */
  ctx.fillStyle = '#e8b81e';
  ctx.beginPath();
  ctx.moveTo(-16, -78);
  ctx.quadraticCurveTo(-20, -52, -17, -32);
  ctx.lineTo(17, -32);
  ctx.quadraticCurveTo(20, -52, 16, -78);
  ctx.quadraticCurveTo(0, -86, -16, -78);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#c99610';
  ctx.fillRect(-17, -52, 34, 4);
  /* Hood with a pointed peak and a darker rim, face tucked inside. */
  ctx.fillStyle = '#d9a41a';
  ctx.beginPath();
  ctx.moveTo(-15, -80);
  ctx.quadraticCurveTo(-17, -102, dir * 6, -102);
  ctx.quadraticCurveTo(17, -102, 15, -80);
  ctx.quadraticCurveTo(10, -88, 0, -88);
  ctx.quadraticCurveTo(-10, -88, -15, -80);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#e8b81e';
  ctx.beginPath();
  ctx.arc(0, -84, 15, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#f2c98a';
  ctx.beginPath();
  ctx.arc(dir * 4, -83, 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#2a2018';
  ctx.beginPath();
  ctx.arc(dir * 7, -85, 1.6, 0, Math.PI * 2);
  ctx.fill();
  /* Arm forward, bent at the elbow, holding the lantern out. */
  const armSwing = walking ? phase * 5 : 0;
  ctx.strokeStyle = '#d9a41a';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(dir * 8, -66);
  ctx.lineTo(dir * 20, -56);
  ctx.lineTo(dir * 24, -48 + armSwing);
  ctx.stroke();
  ctx.fillStyle = '#f2c98a';
  ctx.beginPath();
  ctx.arc(dir * 24, -48 + armSwing, 4, 0, Math.PI * 2);
  ctx.fill();
  /* Lantern: a strong warm glow that falls on the floor and the wall. */
  const lx = dir * 24, ly = -42 + armSwing;
  const wideGlow = ctx.createRadialGradient(lx, ly, 4, lx, ly, 120);
  wideGlow.addColorStop(0, 'rgba(255,200,100,0.34)');
  wideGlow.addColorStop(0.55, 'rgba(255,190,90,0.12)');
  wideGlow.addColorStop(1, 'rgba(255,190,90,0)');
  ctx.fillStyle = wideGlow;
  ctx.fillRect(lx - 120, ly - 120, 240, 240);
  const glow = ctx.createRadialGradient(lx, ly, 2, lx, ly, 52);
  glow.addColorStop(0, 'rgba(255,200,100,0.6)');
  glow.addColorStop(1, 'rgba(255,200,100,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(lx - 52, ly - 52, 104, 104);
  ctx.fillStyle = '#3a2a16';
  ctx.fillRect(lx - 6, ly - 12, 12, 18);
  ctx.fillStyle = '#ffd76a';
  ctx.beginPath();
  ctx.ellipse(lx, ly - 2, 4.5, 7, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function updateMira(s, dt) {
  const m = s.mira;
  if (m.targetX === null) return;
  const dx = m.targetX - m.x;
  const step = MIRA.speed * dt;
  if (Math.abs(dx) <= step) {
    m.x = m.targetX;
    m.targetX = null;
    m.walkPhase = 0;
    if (s.pendingAction) {
      const act = s.pendingAction;
      s.pendingAction = null;
      runHotspotAction(s, act.id);
    }
    return;
  }
  m.face = dx > 0 ? 1 : -1;
  m.x += Math.sign(dx) * step;
  const before = Math.floor(m.walkPhase / Math.PI);
  m.walkPhase += (step / 14);
  const after = Math.floor(m.walkPhase / Math.PI);
  if (after !== before) AudioSys.step();
}

function miraWalkTo(s, x) {
  s.mira.targetX = Math.max(60, Math.min(1230, x));
}
