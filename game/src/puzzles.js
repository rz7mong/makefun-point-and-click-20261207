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
      s.metTomas = true;
      takeItem(s, 'key');
      AudioSys.click();
      showDialog(s, 'Mira', 'Kunci kuningan. Berat, dingin — pas untuk engkol.');
    } else {
      showDialog(s, 'Mira', 'Laci itu kosong sekarang. Kuncinya sudah di tanganku.');
    }
    return;
  }
  if (id === 'cabinet') {
    if (s.inv.indexOf('oil') === -1) {
      takeItem(s, 'oil');
      AudioSys.click();
      showDialog(s, 'Mira', 'Kaleng minyak — masih setengah penuh. Bau solar dan garam.');
    } else {
      showDialog(s, 'Mira', 'Lemari minyak. Hanya debu dan kaleng kosong.');
    }
    return;
  }
  if (id === 'bucket') {
    if (s.inv.indexOf('rag') === -1) {
      takeItem(s, 'rag');
      AudioSys.click();
      showDialog(s, 'Mira', 'Kain lap, masih lembap. Cukup untuk membersihkan lensa.');
    } else {
      showDialog(s, 'Mira', 'Ember kosong. Kainnya sudah di tanganku.');
    }
    return;
  }
  if (id === 'workbench') {
    if (s.inv.indexOf('lighter') === -1) {
      takeItem(s, 'lighter');
      AudioSys.click();
      showDialog(s, 'Mira', 'Pemantik Tomas. Masih menyala — sekali gesek saja.');
    } else {
      showDialog(s, 'Mira', 'Meja kerja Tomas: obeng, minyak pelumas, dan kenangan.');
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
      showDialog(s, 'Mira', 'Teleskop itu untuk melihat, bukan untuk ' + ITEMS[item].name.toLowerCase() + '.');
    } else {
      showDialog(s, 'Mira', 'Sebuah kapal di tengah badai. Mereka mengandalkan cahaya ini.');
    }
    return;
  }
  if (id === 'crank') {
    if (item === 'key') {
      if (!s.wound) {
        s.wound = true;
        AudioSys.creak();
        showDialog(s, 'Tomas', 'Dengar itu? Rodanya berputar lagi. Sekarang minyaknya.');
      } else {
        showDialog(s, 'Mira', 'Rodanya sudah berputar. Kunci ini tidak dibutuhkan lagi.');
      }
      return;
    }
    if (item === 'oil') {
      if (!s.wound) {
        showDialog(s, 'Mira', 'Rodanya diam. Putar dulu dengan kunci kuningan.');
        return;
      }
      if (!s.oiled) {
        s.oiled = true;
        s.oilDrops = 1;
        s.oilTimer = 2.0;
        AudioSys.hiss();
        showDialog(s, 'Mira', 'Minyaknya mengalir. Mesin berjalan halus sekarang.');
      } else {
        showDialog(s, 'Mira', 'Mesinnya sudah licin. Tidak perlu minyak lagi.');
      }
      return;
    }
    if (item) {
      showDialog(s, 'Mira', 'Engkol itu butuh kunci atau minyak, bukan ' + ITEMS[item].name.toLowerCase() + '.');
      return;
    }
    AudioSys.click();
    showDialog(s, 'Mira', s.wound
      ? 'Engkol clockwork. Rodanya berputar pelan, menunggu minyak.'
      : 'Engkol clockwork. Rodanya diam dan berkarat.');
    return;
  }
  if (id === 'lens') {
    if (item === 'rag') {
      if (!s.lensClean) {
        s.lensClean = true;
        AudioSys.wipe();
        showDialog(s, 'Mira', 'Lensa bening — kabutnya hilang. Sekarang tinggal api.');
      } else {
        showDialog(s, 'Mira', 'Lensanya sudah bening.');
      }
      return;
    }
    if (item === 'lighter') {
      if (s.lit) {
        showDialog(s, 'Mira', 'Lampunya sudah menyala. Lihat cahayanya menyapu laut.');
        return;
      }
      if (!s.oiled) {
        s.sputter = 1;
        AudioSys.lighterClick();
        showDialog(s, 'Mira', 'Terlalu kering — mesinnya butuh minyak dulu.');
        return;
      }
      if (!s.lensClean) {
        showDialog(s, 'Mira', 'Lensanya masih berkabut — lap dulu dengan kain.');
        return;
      }
      s.lit = true;
      s.won = true;
      s.winT = 0;
      AudioSys.lighterClick();
      AudioSys.foghorn();
      AudioSys.chime();
      showDialog(s, 'Tomas', 'Cahaya itu... akhirnya kembali.');
      return;
    }
    if (item) {
      showDialog(s, 'Mira', 'Lensa itu butuh kain lap atau api, bukan ' + ITEMS[item].name.toLowerCase() + '.');
      return;
    }
    AudioSys.click();
    showDialog(s, 'Mira', s.lensClean
      ? 'Lensa bening, menunggu api.'
      : 'Lensa Fresnel. Berkabut dan gelap.');
    return;
  }
}
