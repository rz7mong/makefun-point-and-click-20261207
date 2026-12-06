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
  /* Legs: two-frame walk. */
  ctx.strokeStyle = '#3a2e1a';
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  const legSwing = walking ? phase * 9 : 0;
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
  /* Hood and face. */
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
  /* Arm forward, holding the lantern. */
  const armSwing = walking ? phase * 5 : 0;
  ctx.strokeStyle = '#e8b81e';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(dir * 8, -66);
  ctx.lineTo(dir * 22, -48 + armSwing);
  ctx.stroke();
  /* Lantern: warm glow that follows her. */
  const lx = dir * 24, ly = -42 + armSwing;
  const glow = ctx.createRadialGradient(lx, ly, 2, lx, ly, 46);
  glow.addColorStop(0, 'rgba(255,200,100,0.5)');
  glow.addColorStop(1, 'rgba(255,200,100,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(lx - 46, ly - 46, 92, 92);
  ctx.fillStyle = '#3a2a16';
  ctx.fillRect(lx - 6, ly - 12, 12, 18);
  ctx.fillStyle = '#ffd76a';
  ctx.beginPath();
  ctx.ellipse(lx, ly - 2, 4.5, 7, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  /* Name tag. */
  ctx.fillStyle = 'rgba(10,8,6,0.6)';
  ctx.fillRect(x - 22, y - 118, 44, 16);
  ctx.fillStyle = '#f2d98a';
  ctx.font = 'bold 11px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('MIRA', x, y - 106);
  ctx.textAlign = 'left';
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
