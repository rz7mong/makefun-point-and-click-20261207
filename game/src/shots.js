/* The four screenshot states, reached with ?shot=start|play|puzzle|end and a
   seed. Each one stages the scene so the render shows the game at its most
   complete: painted room, Mira, three or more hotspots, one line of dialogue
   and an inventory strip with two objects. The clock is frozen in shot mode,
   so a shot is deterministic for its seed. */
function applyShot(s, name) {
  s.shotMode = true;
  s.muted = true;
  s.animT = 2.5;
  s.metTomas = true;
  s.inv = ['key', 'oil'];
  s.selected = null;
  s.cursorOverride = null;
  if (name === 'start') {
    s.mira.x = 1215;
    s.mira.face = -1;
    showDialog(s, 'Tomas', 'Lampunya padam, Nak. Badai sudah di depan mata.');
    return;
  }
  if (name === 'play') {
    s.keyFound = true;
    s.mira.x = 800;
    s.mira.face = -1;
    s.mira.targetX = 700;
    s.mira.walkPhase = 0.9;
    s.cursorOverride = { verb: 'Use', name: 'Engkol clockwork', x: 660, y: 448 };
    showDialog(s, 'Tomas', 'Bagus. Sekarang putar engkolnya dengan kunci itu.');
    return;
  }
  if (name === 'puzzle') {
    s.keyFound = true;
    s.wound = true;
    s.oilDrops = 1;
    s.selected = 'oil';
    s.mira.x = 700;
    s.mira.face = 1;
    s.cursorOverride = { verb: 'Use', name: 'Engkol clockwork', x: 660, y: 448 };
    showDialog(s, 'Mira', 'Minyaknya mengalir. Mesin berjalan halus sekarang.');
    return;
  }
  if (name === 'end') {
    s.keyFound = true;
    s.wound = true;
    s.oiled = true;
    s.lensClean = true;
    s.lit = true;
    s.won = true;
    s.winT = 2.0;
    s.mira.x = 700;
    s.mira.face = 1;
    showDialog(s, 'Tomas', 'Cahaya itu... akhirnya kembali.');
    return;
  }
  /* Unknown shot name: fall back to the start staging. */
  s.mira.x = 1215;
  s.mira.face = -1;
  showDialog(s, 'Tomas', 'Lampunya padam, Nak. Badai sudah di depan mata.');
}
