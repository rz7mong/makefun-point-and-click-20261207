/* Tomas, the retired keeper: white beard, blanket on his lap, seated by the
   window. He remembers every step the player has taken, and his lines change
   with the progress flags: metTomas, keyFound, wound, oiled, lensClean, lit. */

function drawTomas(ctx, s, t) {
  const x = 300, y = 486;
  ctx.save();
  ctx.translate(x, y);
  /* Chair: tall back, armrests, four legs — clearly a chair. */
  ctx.fillStyle = '#3d2c15';
  ctx.fillRect(-42, -118, 12, 118);
  ctx.fillRect(30, -118, 12, 118);
  ctx.fillRect(-42, -118, 84, 16);
  ctx.fillStyle = '#4a3419';
  ctx.fillRect(-38, -58, 10, 58);
  ctx.fillRect(28, -58, 10, 58);
  ctx.fillRect(-42, -64, 84, 10);
  ctx.fillStyle = '#5d4426';
  ctx.fillRect(-48, -74, 12, 12);
  ctx.fillRect(36, -74, 12, 12);
  /* Blanket over his lap: warm red, folded, fringed at the hem. */
  ctx.fillStyle = '#8a4a34';
  ctx.beginPath();
  ctx.moveTo(-32, -56);
  ctx.quadraticCurveTo(0, -70, 32, -56);
  ctx.lineTo(28, -4);
  ctx.lineTo(-28, -4);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#c8a24a';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-30, -34);
  ctx.lineTo(30, -34);
  ctx.moveTo(-29, -18);
  ctx.lineTo(29, -18);
  ctx.stroke();
  ctx.strokeStyle = '#d9a08a';
  ctx.lineWidth = 2;
  for (let i = -3; i <= 3; i++) {
    ctx.beginPath();
    ctx.moveTo(i * 8, -4);
    ctx.lineTo(i * 8, 3);
    ctx.stroke();
  }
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
  /* Head, white beard, and a flat cap. */
  ctx.fillStyle = '#e8c39a';
  ctx.beginPath();
  ctx.arc(0, -116, 13, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e8e8e8';
  ctx.beginPath();
  ctx.moveTo(-13, -118);
  ctx.quadraticCurveTo(-14, -94, 0, -90);
  ctx.quadraticCurveTo(14, -94, 13, -118);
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
  /* Flat cap: dark crown with a small brim. */
  ctx.fillStyle = '#2e2412';
  ctx.beginPath();
  ctx.ellipse(0, -128, 16, 6, 0, Math.PI, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(-16, -130, 32, 4);
  ctx.beginPath();
  ctx.ellipse(6, -127, 10, 3, 0, 0, Math.PI);
  ctx.fill();
  /* A walking cane leaning on the chair. */
  ctx.strokeStyle = '#8a6f3c';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(44, -100);
  ctx.lineTo(52, 0);
  ctx.stroke();
  ctx.restore();
}

/* The line Tomas says right now, from what the player has already done. */
function tomasLine(s) {
  if (s.lit) return 'The light... it is finally back.';
  if (s.lensClean) return 'The lens is clear. Light it with the lighter on the workbench.';
  if (s.oiled) return 'The engine runs smooth now. Wipe the lens with the cloth.';
  if (s.wound) return 'Hear that? The gears are turning again. Now the oil.';
  if (s.keyFound) return 'Good. Now turn the crank with that key.';
  if (s.metTomas) return 'The key is in the desk drawer, child.';
  return 'The lamp is out, child. The storm is right on our heels.';
}

function tomasHint(s) {
  if (s.lit) return 'Tomas smiles, watching the light sweep the sea.';
  if (!s.keyFound) return 'Tomas nods toward the workbench drawer.';
  if (!s.wound) return 'Tomas waits, hand resting on his cane.';
  if (!s.oiled) return 'Tomas taps the oil cabinet.';
  if (!s.lensClean) return 'Tomas points at the rag bucket by the door.';
  return 'Tomas holds his breath, watching the lens.';
}
