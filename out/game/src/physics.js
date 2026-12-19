export function createPhysics(rng) {
  let x = 0;
  let y = 1500;
  let z = 0;
  let speed = 180;
  let throttle = 0.7;
  let pitch = 0;
  let roll = 0;
  let yaw = 0;
  let fuel = 100;
  let health = 100;
  let score = 0;
  let ringsPassed = 0;
  let landed = false;
  let crashed = false;

  return {
    reset() {
      x = 0;
      y = 1500;
      z = 0;
      speed = 180;
      throttle = 0.7;
      pitch = 0.05;
      roll = 0;
      yaw = 0;
      fuel = 100;
      health = 100;
      score = 0;
      ringsPassed = 0;
      landed = false;
      crashed = false;
    },
    getState() {
      return { x, y, z, speed, throttle, pitch, roll, yaw, fuel, health, score, ringsPassed, landed, crashed };
    },
    setState(st) {
      if (!st) return;
      if (st.x !== undefined) x = st.x;
      if (st.y !== undefined) y = st.y;
      if (st.z !== undefined) z = st.z;
      if (st.speed !== undefined) speed = st.speed;
      if (st.throttle !== undefined) throttle = st.throttle;
      if (st.pitch !== undefined) pitch = st.pitch;
      if (st.roll !== undefined) roll = st.roll;
      if (st.score !== undefined) score = st.score;
      if (st.fuel !== undefined) fuel = st.fuel;
      if (st.health !== undefined) health = st.health;
      if (st.landed !== undefined) landed = st.landed;
      if (st.crashed !== undefined) crashed = st.crashed;
    },
    step(dt, controls) {
      if (landed || crashed) return 0;

      throttle = Math.max(0, Math.min(1, throttle + controls.throttleDelta * dt * 0.5));
      pitch += controls.pitch * dt * 1.5;
      roll += controls.roll * dt * 2.5;
      roll *= 0.98;
      pitch = Math.max(-1.2, Math.min(1.2, pitch));

      const targetSpeed = throttle * 350 + (Math.sin(pitch) * 100);
      speed += (targetSpeed - speed) * dt * 2.0;
      speed = Math.max(40, Math.min(450, speed));

      const forwardX = Math.sin(yaw) * Math.cos(pitch);
      const forwardY = Math.sin(pitch);
      const forwardZ = Math.cos(yaw) * Math.cos(pitch);

      x += forwardX * speed * dt * 2.0;
      z += forwardZ * speed * dt * 2.0;
      y += forwardY * speed * dt * 2.0 - 15 * dt;
      x += roll * speed * dt * 0.5;

      fuel = Math.max(0, fuel - throttle * dt * 0.8);

      if (y < 20) {
        if (Math.abs(pitch) < 0.2 && Math.abs(roll) < 0.2 && speed < 220) {
          landed = true;
          score += 500;
        } else {
          crashed = true;
          health = 0;
        }
      }

      if (fuel <= 0 && speed < 80) {
        crashed = true;
      }

      score += Math.floor(speed * dt * 0.1);
      return 0;
    }
  };
}
