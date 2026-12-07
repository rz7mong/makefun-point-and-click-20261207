/* The four screenshot states, reached with ?shot=start|play|puzzle|end and a
   seed. Each one stages the scene so the render shows the game at its most
   complete: painted room, Mira, three or more hotspots, one line of dialogue
   and an inventory strip with two objects. The clock is frozen in shot mode,
   so a shot is deterministic for its seed. Every shot must read as a
   different moment: the inventory, the drawer, the gears and the beam all
   change from one shot to the next. */
function applyShot(s, name) {
  s.shotMode = true;
  s.muted = true;
  s.animT = 2.5;
  s.metTomas = true;
  s.inv = ['key', 'oil'];
  s.selected = null;
  s.cursorOverride = null;
  if (name === 'start') {
    /* Cover: Mira center-right with her lantern, Tomas by the window,
       the dark lens as the focal point. */
    s.mira.x = 860;
    s.mira.face = -1;
    showDialog(s, 'Tomas', 'The lamp is out, child. The storm is right on our heels.');
    return;
  }
  if (name === 'play') {
    /* Mid-action: the drawer stands open, the brass key is selected in the
       strip, Mira walks to the crank with the Use label beside the cursor. */
    s.keyFound = true;
    s.drawerOpen = true;
    s.selected = 'key';
    s.mira.x = 800;
    s.mira.face = -1;
    s.mira.targetX = 700;
    s.mira.walkPhase = 0.9;
    s.cursorOverride = { verb: 'Use', name: 'Clockwork Crank', x: 660, y: 448 };
    showDialog(s, 'Tomas', 'Good. Now turn the crank with that key.');
    return;
  }
  if (name === 'puzzle') {
    /* Oiling: amber drops fall on the gears, the oiled gears shine, the
       brass key is spent and the cloth waits in the second slot. */
    s.keyFound = true;
    s.wound = true;
    s.oiled = true;
    s.oilDrops = 1;
    s.inv = ['oil', 'rag'];
    s.selected = 'oil';
    s.mira.x = 700;
    s.mira.face = 1;
    s.cursorOverride = { verb: 'Use', name: 'Clockwork Crank', label: 'Use Oil Can on Clockwork Crank', x: 660, y: 448 };
    showDialog(s, 'Mira', 'The oil is flowing. The engine runs smooth now.');
    return;
  }
  if (name === 'end') {
    /* Victory: the lens floods the room, the beam sweeps out of the window
       across the storm sea, no hotspot labels anywhere. The strip shows
       the true end-of-game inventory: key spent, oil, cloth, lighter. */
    s.keyFound = true;
    s.wound = true;
    s.oiled = true;
    s.lensClean = true;
    s.lit = true;
    s.won = true;
    s.winT = 2.0;
    s.inv = ['oil', 'rag', 'lighter'];
    s.mira.x = 700;
    s.mira.face = 1;
    showDialog(s, 'Tomas', 'The light... it is finally back.');
    return;
  }
  /* Unknown shot name: fall back to the start staging. */
  s.mira.x = 860;
  s.mira.face = -1;
  showDialog(s, 'Tomas', 'The lamp is out, child. The storm is right on our heels.');
}
