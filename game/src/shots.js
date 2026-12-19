import { SCREEN_TITLE, SCREEN_PLAY, SCREEN_OVER } from './render.js';

export function stageShot(name, world) {
  world.reset();
  if (name === 'start') {
    return { screen: SCREEN_TITLE, best: 1250 };
  } else if (name === 'play') {
    world.state.speed = 220;
    world.state.y = 1200;
    world.state.throttle = 0.85;
    world.state.score = 4850;
    world.state.ringsPassed = 8;
    return { screen: SCREEN_PLAY, best: 5000 };
  } else if (name === 'end') {
    world.state.landed = true;
    world.state.score = 9450;
    world.state.ringsPassed = 20;
    return { screen: SCREEN_OVER, best: 9450 };
  }
  return { screen: SCREEN_TITLE, best: 0 };
}
