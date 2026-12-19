import { createPhysics } from './physics.js';

export function createWorld(rng) {
  const physics = createPhysics(rng);
  let rings = [];

  for (let i = 1; i <= 20; i++) {
    rings.push({
      x: (rng.next() - 0.5) * 600,
      y: 800 + rng.range(-200, 400),
      z: i * 1500,
      radius: 120,
      passed: false
    });
  }

  return {
    state: physics.getState(),
    rings,
    reset() {
      physics.reset();
      rings.forEach(r => r.passed = false);
      this.state = physics.getState();
    },
    step(dt, controls, isTitle = false) {
      if (!isTitle) {
        physics.step(dt, controls);
      } else {
        physics.step(dt, { pitch: 0.01, roll: 0.02, yaw: 0, throttleDelta: 0 });
      }
      this.state = physics.getState();

      for (const r of rings) {
        if (!r.passed) {
          const dz = r.z - this.state.z;
          if (dz > -50 && dz < 50) {
            const dx = r.x - this.state.x;
            const dy = r.y - this.state.y;
            const dist = Math.sqrt(dx*dx + dy*dy);
            if (dist < r.radius) {
              r.passed = true;
              this.state.score += 250;
              this.state.ringsPassed = (this.state.ringsPassed || 0) + 1;
            }
          }
        }
      }
      return 0;
    }
  };
}
