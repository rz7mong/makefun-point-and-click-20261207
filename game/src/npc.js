/* Tomas, the retired keeper: white beard, blanket on his lap, seated by the
   window. He remembers every step the player has taken, and his lines change
   with the progress flags: metTomas, keyFound, wound, oiled, lensClean, lit. */

function drawTomas(ctx, s, t) {
  const x = 300, y = 486;
  ctx.save();
  ctx.translate(x, y);
  /* Chair. */
  ctx.fillStyle = '#4a3419';
  ctx.fillRect(-34, -52, 10, 52);
  ctx.fillRect(24, -52, 10, 52);
  ctx.fillRect(-38, -58, 76, 10);
  ctx.fillStyle = '#5d4426';
  ctx.fillRect(-40, -96, 10, 40);
  ctx.fillRect(30, -96, 10, 40);
  ctx.fillRect(-44, -104, 88, 12);
  /* Blanket over his lap. */
  ctx.fillStyle = '#7a4a3a';
  ctx.beginPath();
  ctx.moveTo(-30, -52);
  ctx.quadraticCurveTo(0, -66, 30, -52);
  ctx.lineTo(26, -6);
  ctx.lineTo(-26, -6);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#c8a24a';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-28, -30);
  ctx.lineTo(28, -30);
  ctx.stroke();
  /* Body: heavy coat. */
  ctx.fillStyle = '#5a4632';
  ctx.beginPath();
  ctx.moveTo(-20, -104);
  ctx.quadraticCurveTo(-26, -70, -22, -52);
  ctx.lineTo(22, -52);
  ctx.quadraticCurveTo(26, -70, 20, -104);
  ctx.quadraticCurveTo(0, -112, -20, -104);
  ctx.closePath();
  ctx.fill();
  /* Head and white beard. */
  ctx.fillStyle = '#e8c39a';
  ctx.beginPath();
  ctx.arc(0, -116, 13, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e8e8e8';
  ctx.beginPath();
  ctx.moveTo(-13, -118);
  ctx.quadraticCurveTo(-14, -96, 0, -92);
  ctx.quadraticCurveTo(14, -96, 13, -118);
  ctx.quadraticCurveTo(8, -108, 0, -108);
  ctx.quadraticCurveTo(-8, -108, -13, -118);
  ctx.closePath();
  ctx.fill();
  /* White hair and bushy brows. */
  ctx.fillStyle = '#f0f0f0';
  ctx.beginPath();
  ctx.arc(0, -124, 12, Math.PI, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(-11, -122, 9, 3);
  ctx.fillRect(2, -122, 9, 3);
  ctx.fillStyle = '#2a2018';
  ctx.beginPath();
  ctx.arc(-5, -117, 1.5, 0, Math.PI * 2);
  ctx.arc(5, -117, 1.5, 0, Math.PI * 2);
  ctx.fill();
  /* A walking cane leaning on the chair. */
  ctx.strokeStyle = '#8a6f3c';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(44, -100);
  ctx.lineTo(52, 0);
  ctx.stroke();
  ctx.restore();
  /* Name tag. */
  ctx.fillStyle = 'rgba(10,8,6,0.6)';
  ctx.fillRect(x - 26, y - 152, 52, 16);
  ctx.fillStyle = '#f2d98a';
  ctx.font = 'bold 11px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('TOMAS', x, y - 140);
  ctx.textAlign = 'left';
}

/* The line Tomas says right now, from what the player has already done. */
function tomasLine(s) {
  if (s.lit) return 'Cahaya itu... akhirnya kembali.';
  if (s.lensClean) return 'Lensa bening. Nyalakan dengan pemantik di meja kerja.';
  if (s.oiled) return 'Mesinnya halus sekarang. Bersihkan lensanya dengan kain.';
  if (s.wound) return 'Dengar itu? Rodanya berputar lagi. Sekarang minyaknya.';
  if (s.keyFound) return 'Bagus. Sekarang putar engkolnya dengan kunci itu.';
  if (s.metTomas) return 'Kuncinya di laci meja, Nak.';
  return 'Lampunya padam, Nak. Badai sudah di depan mata.';
}

function tomasHint(s) {
  if (s.lit) return 'Tomas tersenyum, menatap cahaya yang menyapu laut.';
  if (!s.keyFound) return 'Tomas menunjuk laci meja kerja dengan dagunya.';
  if (!s.wound) return 'Tomas menunggu, tangan di atas tongkatnya.';
  if (!s.oiled) return 'Tomas mengetuk-ngetuk lemari minyak.';
  if (!s.lensClean) return 'Tomas menunjuk ember kain di dekat pintu.';
  return 'Tomas menahan napas, menatap lensa.';
}
