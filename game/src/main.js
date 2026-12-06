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
    mira: { x: 1215, floorY: 520, targetX: null, face: -1, walkPhase: 0 },
    inv: [],
    selected: null,
    keyFound: false,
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
    dialog: { speaker: 'Tomas', text: 'Lampunya padam, Nak. Badai sudah di depan mata.' },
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
  state.mira.x = 1215;
}

function drawDialogBar(ctx, s) {
  ctx.fillStyle = '#14100a';
  ctx.fillRect(0, 560, 1280, 80);
  ctx.fillStyle = '#3a2c14';
  ctx.fillRect(0, 560, 1280, 3);
  /* Speaker portrait chip. */
  ctx.fillStyle = s.dialog.speaker === 'Tomas' ? '#5a4632' : '#e8b81e';
  ctx.fillRect(24, 576, 48, 48);
  ctx.fillStyle = s.dialog.speaker === 'Tomas' ? '#e8e8e8' : '#2a2018';
  ctx.font = 'bold 22px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText(s.dialog.speaker === 'Tomas' ? 'T' : 'M', 48, 608);
  ctx.textAlign = 'left';
  ctx.fillStyle = '#e8c96a';
  ctx.font = 'bold 14px Georgia, serif';
  ctx.fillText(s.dialog.speaker.toUpperCase(), 88, 592);
  ctx.fillStyle = '#f2ead2';
  ctx.font = 'italic 20px Georgia, serif';
  ctx.fillText(s.dialog.text, 88, 620);
  ctx.fillStyle = '#8a7a5a';
  ctx.font = '12px Georgia, serif';
  ctx.textAlign = 'right';
  ctx.fillText('klik bar dialog untuk petunjuk', 1264, 592);
  ctx.textAlign = 'left';
}

function drawWinOverlay(ctx, s) {
  const a = Math.min(1, s.winT / 1.2);
  ctx.fillStyle = 'rgba(8,6,4,' + (0.45 * a) + ')';
  ctx.fillRect(0, 0, 1280, 560);
  ctx.textAlign = 'center';
  ctx.fillStyle = 'rgba(255,230,150,' + a + ')';
  ctx.font = 'bold 64px Georgia, serif';
  ctx.fillText('The light is back.', 640, 250);
  ctx.fillStyle = 'rgba(242,234,210,' + a + ')';
  ctx.font = 'italic 24px Georgia, serif';
  ctx.fillText('Cahaya mercusuar menyapu laut — kapal-kapal pulang dengan selamat.', 640, 300);
  ctx.fillStyle = 'rgba(200,162,74,' + a + ')';
  ctx.font = 'bold 20px Georgia, serif';
  ctx.fillText('Press R — Play again', 640, 540);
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
