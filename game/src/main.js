/* Bootstrap, game loop and state machine for The Last Lamp. One painted
   lamp room, Mira the keeper, Tomas the retired keeper, and a three-step
   chain to light the lamp before the storm arrives. */

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');

function freshState(seed) {
  return {
    seed: seed,
    rain: randomTable(seed, 64),
    animT: 0,
    mira: { x: 860, floorY: 520, targetX: null, face: -1, walkPhase: 0 },
    inv: [],
    selected: null,
    keyFound: false,
    drawerOpen: false,
    wound: false,
    oiled: false,
    lensClean: false,
    lit: false,
    metTomas: false,
    won: false,
    winT: 0,
    sputter: 0,
    oilDrops: 0,
    oilTimer: 0,
    tomasPuff: 0,
    muted: false,
    mouse: { x: -1, y: -1, inside: false },
    dialog: { speaker: 'Tomas', text: 'The lamp is out, child. The storm is right on our heels.' },
    pendingAction: null,
    shotMode: false,
    cursorOverride: null,
    hover: null
  };
}

const params = new URLSearchParams(window.location.search);
const seed = parseInt(params.get('seed') || '1', 10) || 1;
const shot = params.get('shot');
const state = freshState(seed);
if (shot) applyShot(state, shot);

/* Test hook for the automated playthrough: the state is readable from the
   console, nothing else about the game changes. */
window.__lamp = state;

function resetGame() {
  const keepSeed = state.seed;
  const next = freshState(keepSeed);
  for (const k of Object.keys(next)) state[k] = next[k];
  state.mira.x = 860;
}

/* A small stylized face for the speaker, drawn in the portrait chip. */
function drawPortrait(ctx, speaker, x, y) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, 48, 48);
  ctx.clip();
  if (speaker === 'Tomas') {
    ctx.fillStyle = '#5a4632';
    ctx.fillRect(x, y, 48, 48);
    /* White beard. */
    ctx.fillStyle = '#e8e8e8';
    ctx.beginPath();
    ctx.moveTo(x + 10, y + 24);
    ctx.quadraticCurveTo(x + 10, y + 46, x + 24, y + 46);
    ctx.quadraticCurveTo(x + 38, y + 46, x + 38, y + 24);
    ctx.quadraticCurveTo(x + 32, y + 32, x + 24, y + 32);
    ctx.quadraticCurveTo(x + 16, y + 32, x + 10, y + 24);
    ctx.closePath();
    ctx.fill();
    /* Face and flat cap. */
    ctx.fillStyle = '#e8c39a';
    ctx.beginPath();
    ctx.arc(x + 24, y + 20, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#2e2412';
    ctx.beginPath();
    ctx.ellipse(x + 24, y + 11, 14, 5, 0, Math.PI, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(x + 10, y + 9, 28, 3);
    ctx.fillStyle = '#2a2018';
    ctx.beginPath();
    ctx.arc(x + 19, y + 20, 1.5, 0, Math.PI * 2);
    ctx.arc(x + 29, y + 20, 1.5, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.fillStyle = '#e8b81e';
    ctx.fillRect(x, y, 48, 48);
    /* Hood around the face. */
    ctx.fillStyle = '#d9a41a';
    ctx.beginPath();
    ctx.moveTo(x + 8, y + 14);
    ctx.quadraticCurveTo(x + 8, y + 2, x + 24, y + 2);
    ctx.quadraticCurveTo(x + 40, y + 2, x + 40, y + 14);
    ctx.quadraticCurveTo(x + 36, y + 8, x + 24, y + 8);
    ctx.quadraticCurveTo(x + 12, y + 8, x + 8, y + 14);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#f2c98a';
    ctx.beginPath();
    ctx.arc(x + 24, y + 24, 11, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#2a2018';
    ctx.beginPath();
    ctx.arc(x + 20, y + 23, 1.5, 0, Math.PI * 2);
    ctx.arc(x + 28, y + 23, 1.5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
  ctx.strokeStyle = 'rgba(200,162,74,0.7)';
  ctx.lineWidth = 1;
  ctx.strokeRect(x, y, 48, 48);
}

function drawDialogBar(ctx, s) {
  ctx.fillStyle = '#14100a';
  ctx.fillRect(0, 560, 1280, 80);
  ctx.fillStyle = '#3a2c14';
  ctx.fillRect(0, 560, 1280, 3);
  /* Speaker portrait chip. */
  drawPortrait(ctx, s.dialog.speaker, 24, 576);
  ctx.fillStyle = '#e8c96a';
  ctx.font = 'bold 14px Georgia, serif';
  ctx.fillText(s.dialog.speaker.toUpperCase(), 88, 592);
  ctx.fillStyle = '#f2ead2';
  ctx.font = 'italic 20px Georgia, serif';
  ctx.fillText(s.dialog.text, 88, 620);
  ctx.fillStyle = '#d8c8a8';
  ctx.font = '14px Georgia, serif';
  ctx.textAlign = 'right';
  ctx.fillText('click the dialog bar for a hint', 1264, 592);
  ctx.textAlign = 'left';
}

function drawWinOverlay(ctx, s) {
  const a = Math.min(1, s.winT / 1.2);
  /* Lighter full-scene dim so the lit lens + beam read through (was 0.45). */
  ctx.fillStyle = 'rgba(8,6,4,' + (0.32 * a) + ')';
  ctx.fillRect(0, 0, 1280, 560);
  /* Narrow title panel (was 800x150 at 240,180): the lit Fresnel lens is
     centred at (660,228) r=128 (glass y 100-356), so a 560x90 panel at
     (380,195) leaves the glowing top + bottom arcs of the lens visible
     above and below it, and the beam sweeping out the window stays clear
     of the panel. Subtitle moved out of the panel onto the veil. */
  ctx.fillStyle = 'rgba(8,6,4,' + (0.50 * a) + ')';
  ctx.fillRect(380, 195, 560, 90);
  ctx.strokeStyle = 'rgba(200,162,74,' + (0.8 * a) + ')';
  ctx.lineWidth = 2;
  ctx.strokeRect(380, 195, 560, 90);
  ctx.textAlign = 'center';
  ctx.fillStyle = 'rgba(255,230,150,' + a + ')';
  ctx.font = 'bold 64px Georgia, serif';
  ctx.fillText('The light is back.', 640, 260);
  /* Subtitle on the veil below the panel, with a soft shadow so it stays
     legible over the lens glow without a panel blocking the lens. */
  ctx.shadowColor = 'rgba(0,0,0,' + (0.8 * a) + ')';
  ctx.shadowBlur = 6;
  ctx.fillStyle = 'rgba(242,234,210,' + a + ')';
  ctx.font = 'italic 22px Georgia, serif';
  ctx.fillText('The lighthouse beam sweeps the sea — the ships are coming home safe.', 640, 322);
  ctx.shadowBlur = 0;
  /* Framed Play again button. */
  ctx.fillStyle = 'rgba(20,14,6,' + (0.92 * a) + ')';
  ctx.fillRect(520, 512, 240, 52);
  ctx.strokeStyle = 'rgba(255,215,106,' + a + ')';
  ctx.lineWidth = 2;
  ctx.strokeRect(520, 512, 240, 52);
  ctx.fillStyle = 'rgba(255,233,168,' + a + ')';
  ctx.font = 'bold 20px Georgia, serif';
  ctx.fillText('Press R — Play again', 640, 546);
  ctx.textAlign = 'left';
}

function render(s) {
  const t = s.shotMode ? 2.5 : s.animT;
  ctx.clearRect(0, 0, 1280, 720);
  drawRoom(ctx, s, t);
  drawHotspotMarkers(ctx, s, t);
  drawTomas(ctx, s, t);
  drawMira(ctx, s, t);
  drawDialogBar(ctx, s);
  drawInventoryStrip(ctx, s, t);
  if (s.won) drawWinOverlay(ctx, s);
  drawCursor(ctx, s);
}

let lastNow = 0;
function tick(now) {
  const dt = lastNow ? Math.min(0.05, (now - lastNow) / 1000) : 0.016;
  lastNow = now;
  if (!state.shotMode) {
    state.animT += dt;
    updateMira(state, dt);
    if (state.won) state.winT += dt;
    if (state.sputter > 0) state.sputter = Math.max(0, state.sputter - dt * 0.45);
    if (state.oilTimer > 0) {
      state.oilTimer -= dt;
      if (state.oilTimer <= 0) state.oilDrops = 0;
    }
    if (state.tomasPuff > 0) state.tomasPuff = Math.max(0, state.tomasPuff - dt * 0.8);
  }
  render(state);
  requestAnimationFrame(tick);
}

function canvasPos(e) {
  const r = canvas.getBoundingClientRect();
  return {
    x: (e.clientX - r.left) * (1280 / r.width),
    y: (e.clientY - r.top) * (720 / r.height)
  };
}

canvas.addEventListener('mousemove', (e) => {
  const p = canvasPos(e);
  state.mouse.x = p.x;
  state.mouse.y = p.y;
  state.mouse.inside = true;
  state.hover = p.y < 560 ? (hotspotAt(p.x, p.y) || {}).id || null : null;
});

canvas.addEventListener('mouseleave', () => {
  state.mouse.inside = false;
  state.hover = null;
});

canvas.addEventListener('mousedown', () => {
  AudioSys.ensure();
  if (AudioSys.ctx && AudioSys.ctx.state === 'suspended') AudioSys.ctx.resume();
});

canvas.addEventListener('click', (e) => {
  AudioSys.ensure();
  const p = canvasPos(e);
  if (p.y >= 640) {
    const slot = inventorySlotAt(p.x, p.y);
    if (slot >= 0 && state.inv[slot]) {
      const id = state.inv[slot];
      state.selected = state.selected === id ? null : id;
      AudioSys.click();
    } else {
      state.selected = null;
    }
    return;
  }
  if (p.y >= 560) {
    showDialog(state, 'Tomas', tomasLine(state));
    return;
  }
  const h = hotspotAt(p.x, p.y);
  if (h) {
    state.pendingAction = { id: h.id };
    miraWalkTo(state, h.approach);
    return;
  }
  state.pendingAction = null;
  miraWalkTo(state, p.x);
});

window.addEventListener('keydown', (e) => {
  AudioSys.ensure();
  const k = e.key.toLowerCase();
  if (k === 'm') {
    state.muted = AudioSys.toggleMute();
  } else if (k === 'r' && state.won) {
    resetGame();
  } else if (k === 'escape') {
    state.selected = null;
  } else if (k >= '1' && k <= '4') {
    const idx = parseInt(k, 10) - 1;
    if (state.inv[idx]) {
      state.selected = state.selected === state.inv[idx] ? null : state.inv[idx];
      AudioSys.click();
    }
  }
});

requestAnimationFrame(tick);
