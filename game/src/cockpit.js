export function drawCockpitAndHUD(ctx, width, height, state) {
  ctx.save();

  ctx.strokeStyle = '#00ffcc';
  ctx.fillStyle = '#00ffcc';
  ctx.lineWidth = 2;

  const cx = width / 2;
  const cy = height / 2;
  ctx.beginPath();
  ctx.arc(cx, cy, 25, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(cx - 35, cy); ctx.lineTo(cx - 15, cy);
  ctx.moveTo(cx + 15, cy); ctx.lineTo(cx + 35, cy);
  ctx.moveTo(cx, cy - 35); ctx.lineTo(cx, cy - 15);
  ctx.stroke();

  ctx.font = 'bold 20px monospace';
  ctx.shadowColor = '#000';
  ctx.shadowBlur = 6;

  ctx.fillText(`IAS: ${Math.round(state.speed)} kts`, 40, 60);
  ctx.fillText(`THR: ${Math.round(state.throttle * 100)}%`, 40, 90);

  ctx.fillText(`ALT: ${Math.round(state.y * 3.28)} ft`, width - 220, 60);
  ctx.fillText(`HDG: ${Math.floor((state.yaw * 57.3 + 360) % 360)}°`, width - 220, 90);

  ctx.textAlign = 'center';
  ctx.fillText(`SCORE: ${state.score}  |  RINGS: ${state.ringsPassed || 0}/20  |  FUEL: ${Math.round(state.fuel)}%`, cx, height - 40);

  ctx.fillStyle = '#161922';
  ctx.beginPath();
  ctx.moveTo(0, height);
  ctx.lineTo(0, height - 120);
  ctx.lineTo(width * 0.25, height - 80);
  ctx.lineTo(width * 0.75, height - 80);
  ctx.lineTo(width, height - 120);
  ctx.lineTo(width, height);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = '#00ffcc';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(width / 2 - 60, height - 100, 120, 70);
  ctx.fillStyle = '#0a2020';
  ctx.fillRect(width / 2 - 58, height - 98, 116, 66);

  ctx.fillStyle = '#00ffcc';
  ctx.font = '12px monospace';
  ctx.fillText('HORIZON', width / 2, height - 82);

  ctx.restore();
}
