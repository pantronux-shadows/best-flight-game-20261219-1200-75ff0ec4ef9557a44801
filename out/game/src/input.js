export const ACTION_CONFIRM = 1;
export const ACTION_PAUSE = 2;

export function createInput(canvas) {
  const keys = new Set();
  let pointerActive = false;
  let lastActions = 0;
  let currentActions = 0;

  window.addEventListener('keydown', (e) => {
    keys.add(e.code);
    if (['Space', 'KeyW', 'KeyS', 'KeyA', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) {
      e.preventDefault();
    }
  });

  window.addEventListener('keyup', (e) => {
    keys.delete(e.code);
  });

  canvas.addEventListener('pointerdown', () => {
    currentActions |= ACTION_CONFIRM;
  });

  return {
    isDown(code) {
      return keys.has(code);
    },
    takeActions() {
      let actions = 0;
      if (keys.has('Space') || keys.has('Enter')) {
        actions |= ACTION_CONFIRM;
      }
      if (keys.has('KeyP') || keys.has('Escape')) {
        actions |= ACTION_PAUSE;
      }
      const res = actions & ~lastActions;
      lastActions = actions;
      const ret = res | currentActions;
      currentActions = 0;
      return ret;
    },
    getControls() {
      let pitch = 0;
      let roll = 0;
      let throttleDelta = 0;

      if (keys.has('ArrowUp') || keys.has('KeyW')) pitch -= 1;
      if (keys.has('ArrowDown') || keys.has('KeyS')) pitch += 1;
      if (keys.has('ArrowLeft') || keys.has('KeyA')) roll -= 1;
      if (keys.has('ArrowRight') || keys.has('KeyD')) roll += 1;

      if (keys.has('KeyQ') || keys.has('Digit1')) throttleDelta += 1;
      if (keys.has('KeyE') || keys.has('Digit2')) throttleDelta -= 1;

      return { pitch, roll, throttleDelta };
    }
  };
}
