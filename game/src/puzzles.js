/* The three-step story chain, and the feedback for a wrong order. Nothing
   ends the game: a mistake earns a line of dialogue, never a game over.
   1. brass key (desk drawer) -> clockwork crank: the gears turn.
   2. oil can (oil cabinet) -> the gears: the machine runs smooth.
   3. rag (bucket) -> the lens: it clears. lighter (workbench) -> the lens:
   the lamp lights, the beam sweeps the sea, the win screen appears. */

function showDialog(s, speaker, text) {
  s.dialog = { speaker: speaker, text: text };
  if (speaker === 'Tomas') s.tomasPuff = 1;
}

/* The action Mira runs when she arrives at a hotspot. */
function runHotspotAction(s, id) {
  const item = s.selected;
  if (id === 'drawer') {
    if (!s.keyFound) {
      s.keyFound = true;
      s.drawerOpen = true;
      s.metTomas = true;
      takeItem(s, 'key');
      AudioSys.click();
      showDialog(s, 'Mira', 'A brass key. Heavy, cold — made for the crank.');
    } else {
      showDialog(s, 'Mira', 'The drawer is empty now. The key is in my hand.');
    }
    return;
  }
  if (id === 'cabinet') {
    if (s.inv.indexOf('oil') === -1) {
      takeItem(s, 'oil');
      AudioSys.click();
      showDialog(s, 'Mira', 'An oil can — still half full. Smells of diesel and salt.');
    } else {
      showDialog(s, 'Mira', 'The oil cabinet. Only dust and empty cans.');
    }
    return;
  }
  if (id === 'bucket') {
    if (s.inv.indexOf('rag') === -1) {
      takeItem(s, 'rag');
      AudioSys.click();
      showDialog(s, 'Mira', 'A cloth, still damp. Good enough to wipe the lens.');
    } else {
      showDialog(s, 'Mira', 'The bucket is empty. The cloth is in my hand.');
    }
    return;
  }
  if (id === 'workbench') {
    if (s.inv.indexOf('lighter') === -1) {
      takeItem(s, 'lighter');
      AudioSys.click();
      showDialog(s, 'Mira', 'Tomas’s lighter. It still sparks — one flick is all it takes.');
    } else {
      showDialog(s, 'Mira', 'Tomas’s workbench: screwdrivers, grease, and memories.');
    }
    return;
  }
  if (id === 'tomas') {
    s.metTomas = true;
    AudioSys.click();
    showDialog(s, 'Tomas', tomasLine(s));
    return;
  }
  if (id === 'telescope') {
    AudioSys.click();
    if (item) {
      showDialog(s, 'Mira', 'The telescope is for looking, not for ' + ITEMS[item].name.toLowerCase() + '.');
    } else {
      showDialog(s, 'Mira', 'A ship out in the storm. They are counting on this light.');
    }
    return;
  }
  if (id === 'crank') {
    if (item === 'key') {
      if (!s.wound) {
        s.wound = true;
        /* The key stays in the crank: it leaves the inventory, so the
           strip proves the step is done. */
        s.inv = s.inv.filter(function (i) { return i !== 'key'; });
        if (s.selected === 'key') s.selected = null;
        AudioSys.creak();
        showDialog(s, 'Tomas', 'Hear that? The gears are turning again. Now the oil.');
      } else {
        showDialog(s, 'Mira', 'The gears are already turning. The key is not needed anymore.');
      }
      return;
    }
    if (item === 'oil') {
      if (!s.wound) {
        showDialog(s, 'Mira', 'The gears are still. Turn them with the brass key first.');
        return;
      }
      if (!s.oiled) {
        s.oiled = true;
        s.oilDrops = 1;
        s.oilTimer = 2.0;
        AudioSys.hiss();
        showDialog(s, 'Mira', 'The oil is flowing. The engine runs smooth now.');
      } else {
        showDialog(s, 'Mira', 'The engine is already slick. No more oil needed.');
      }
      return;
    }
    if (item) {
      showDialog(s, 'Mira', 'The crank needs a key or oil, not ' + ITEMS[item].name.toLowerCase() + '.');
      return;
    }
    AudioSys.click();
    showDialog(s, 'Mira', s.wound
      ? 'The clockwork crank. The gears turn slowly, waiting for oil.'
      : 'The clockwork crank. The gears are still and rusted.');
    return;
  }
  if (id === 'lens') {
    if (item === 'rag') {
      if (!s.lensClean) {
        s.lensClean = true;
        AudioSys.wipe();
        showDialog(s, 'Mira', 'The lens is clear — the fog is gone. Now it just needs fire.');
      } else {
        showDialog(s, 'Mira', 'The lens is already clear.');
      }
      return;
    }
    if (item === 'lighter') {
      if (s.lit) {
        showDialog(s, 'Mira', 'The lamp is already lit. Watch the light sweep the sea.');
        return;
      }
      if (!s.oiled) {
        s.sputter = 1;
        AudioSys.lighterClick();
        showDialog(s, 'Mira', 'Too dry — the engine needs oil first.');
        return;
      }
      if (!s.lensClean) {
        showDialog(s, 'Mira', 'The lens is still fogged — wipe it with the cloth first.');
        return;
      }
      s.lit = true;
      s.won = true;
      s.winT = 0;
      AudioSys.lighterClick();
      AudioSys.foghorn();
      AudioSys.chime();
      showDialog(s, 'Tomas', 'The light... it is finally back.');
      return;
    }
    if (item) {
      showDialog(s, 'Mira', 'The lens needs a cloth or a flame, not ' + ITEMS[item].name.toLowerCase() + '.');
      return;
    }
    AudioSys.click();
    showDialog(s, 'Mira', s.lensClean
      ? 'A clear lens, waiting for fire.'
      : 'The Fresnel lens. Fogged and dark.');
    return;
  }
}
