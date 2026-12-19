import { FIELD, FONT, PALETTE } from './config.js';
import { drawCockpitAndHUD } from './cockpit.js';

export const SCREEN_TITLE = 'title';
export const SCREEN_PLAY = 'play';
export const SCREEN_PAUSED = 'paused';
export const SCREEN_OVER = 'over';

const PANEL = { width: 680, top: 134, line: 36, bottom: 70 };

function cachedLabel(prefix) {
  let value = -1;
  let text = '';
  return function label(next) {
    if (next !== value) {
      value = next;
      text = prefix + next;
    }
    return text;
  };
}

export function createRenderer(canvas) {
  const context = canvas.getContext('2d');
  const view = { scale: 1, x: 0, y: 0 };
  const finalLabel = cachedLabel('Final Score: ');
  const bestLabel = cachedLabel('Best Score: ');

  function resize() {
    const ratio = window.devicePixelRatio || 1;
    const width = Math.round(window.innerWidth * ratio);
    const height = Math.round(window.innerHeight * ratio);
    canvas.width = width;
    canvas.height = height;
    view.scale = Math.min(width / FIELD.width, height / FIELD.height);
    view.x = (width - FIELD.width * view.scale) / 2;
    view.y = (height - FIELD.height * view.scale) / 2;
  }

  const fonts = new Map();
  function text(value, x, y, size, color, align) {
    if (!fonts.has(size)) fonts.set(size, `bold ${size}px ${FONT}`);
    context.font = fonts.get(size);
    context.fillStyle = color;
    context.textAlign = align;
    context.fillText(value, x, y);
  }

  function drawFlightScene(state) {
    // Sky gradient
    const skyGrad = context.createLinearGradient(0, 0, 0, FIELD.height);
    skyGrad.addColorStop(0, '#0a1128');
    skyGrad.addColorStop(0.5, '#1c2d59');
    skyGrad.addColorStop(1, '#ff7b54');
    context.fillStyle = skyGrad;
    context.fillRect(0, 0, FIELD.width, FIELD.height);

    // Sun / Moon
    context.fillStyle = '#ffd166';
    context.beginPath();
    context.arc(FIELD.width * 0.7, FIELD.height * 0.35, 60, 0, Math.PI * 2);
    context.fill();

    // Horizon with pitch offset
    const horizonY = FIELD.height * 0.55 - (state.pitch * 300);

    // Mountains / Ground
    context.fillStyle = '#2b3a25';
    context.beginPath();
    context.moveTo(0, horizonY);
    for (let x = 0; x <= FIELD.width; x += 40) {
      const hOffset = Math.sin((x + state.x * 2) * 0.005) * 80 + Math.cos((x - state.z) * 0.003) * 50;
      context.lineTo(x, horizonY + hOffset + 150);
    }
    context.lineTo(FIELD.width, FIELD.height);
    context.lineTo(0, FIELD.height);
    context.closePath();
    context.fill();

    // Runway ahead
    context.fillStyle = '#3a3a40';
    context.beginPath();
    context.moveTo(FIELD.width / 2 - 100, horizonY + 80);
    context.lineTo(FIELD.width / 2 + 100, horizonY + 80);
    context.lineTo(FIELD.width / 2 + 300, FIELD.height);
    context.lineTo(FIELD.width / 2 - 300, FIELD.height);
    context.closePath();
    context.fill();

    // Runway centerline lights
    context.strokeStyle = '#ffffff';
    context.lineWidth = 4;
    context.setLineDash([20, 20]);
    context.beginPath();
    context.moveTo(FIELD.width / 2, horizonY + 80);
    context.lineTo(FIELD.width / 2, FIELD.height);
    context.stroke();
    context.setLineDash([]);
  }

  function drawPanel(title, lines, prompt) {
    const height = PANEL.top + lines.length * PANEL.line + PANEL.bottom;
    const x = (FIELD.width - PANEL.width) / 2;
    const y = (FIELD.height - height) / 2;
    context.fillStyle = 'rgba(22, 25, 34, 0.92)';
    context.fillRect(x, y, PANEL.width, height);
    context.strokeStyle = '#00ffcc';
    context.lineWidth = 2;
    context.strokeRect(x, y, PANEL.width, height);

    context.textBaseline = 'alphabetic';
    text(title, FIELD.width / 2, y + 68, 38, '#00ffcc', 'center');
    for (let index = 0; index < lines.length; index += 1) {
      text(lines[index], FIELD.width / 2, y + PANEL.top + index * PANEL.line, 20, PALETTE.text, 'center');
    }
    text(prompt, FIELD.width / 2, y + height - 35, 22, '#ffd166', 'center');
  }

  const TITLE_LINES = [
    'Pilot through mountain terrain & hit target rings.',
    'Throttle: Q / E   |   Steer: Arrow Keys / WASD',
    'Manage altitude, speed & fuel. Land on runway.',
    ''
  ];
  const PAUSED_LINES = ['Flight paused. Take a breather.'];
  const OVER_LINES = ['', '', 'Press Space or Click to fly again'];

  function draw(state, screen, best) {
    context.setTransform(1, 0, 0, 1, 0, 0);
    context.fillStyle = PALETTE.backdrop;
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.setTransform(view.scale, 0, 0, view.scale, view.x, view.y);

    drawFlightScene(state);

    if (screen === SCREEN_TITLE) {
      TITLE_LINES[3] = bestLabel(best);
      drawPanel('AEROFLIGHT 3D: HORIZON RUNNER', TITLE_LINES, 'Press Space or Click to Start Mission');
      return;
    }

    drawCockpitAndHUD(context, FIELD.width, FIELD.height, state);

    if (screen === SCREEN_PAUSED) {
      drawPanel('Flight Paused', PAUSED_LINES, 'Press P or ESC to Resume');
    } else if (screen === SCREEN_OVER) {
      OVER_LINES[0] = state.landed ? 'MISSION SUCCESSFUL: PERFECT LANDING' : 'MISSION FAILED: CRASHED';
      OVER_LINES[1] = finalLabel(state.score);
      drawPanel(state.landed ? 'Landed Safely' : 'Crash Detected', OVER_LINES, 'Press Space or Click to Restart');
    }
  }

  resize();
  window.addEventListener('resize', resize);
  return { draw };
}
