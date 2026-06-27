import { pickRandom, randomInt, randomSign } from "./random";
import type { TrashMotion, TrashMotionConfig } from "./types";

const MOTION_POOL: TrashMotion[] = [
  "still",
  "lazy-spin",
  "lazy-spin",
  "hard-spin",
  "wobble",
  "wobble",
  "upside-down",
];

export function randomMotion(): TrashMotion {
  return pickRandom(MOTION_POOL);
}

function randomRotation() {
  return randomInt(90, 540) * randomSign();
}

export function createMotionConfig(motion: TrashMotion): TrashMotionConfig {
  const spin = randomRotation();
  const spinDirection = spin < 0 ? -1 : 1;

  switch (motion) {
    case "still":
      return {
        startRotation: `${randomInt(-32, 32)}deg`,
        midRotation: `${randomInt(-8, 8)}deg`,
        rotation: "0deg",
      };
    case "lazy-spin":
      return {
        startRotation: `${randomInt(-42, 42)}deg`,
        midRotation: `${Math.round(spin * 0.45)}deg`,
        rotation: `${randomInt(45, 150) * spinDirection}deg`,
      };
    case "hard-spin":
      return {
        startRotation: `${randomInt(-30, 30)}deg`,
        midRotation: `${Math.round(spin * 0.5)}deg`,
        rotation: `${randomInt(260, 720) * spinDirection}deg`,
      };
    case "wobble": {
      const swing = randomInt(24, 72) * randomSign();

      return {
        startRotation: `${randomInt(-26, 26)}deg`,
        midRotation: `${swing}deg`,
        rotation: `${randomInt(-24, 24)}deg`,
      };
    }
    case "upside-down":
      return {
        startRotation: `${randomInt(145, 215)}deg`,
        midRotation: `${randomInt(-35, 35)}deg`,
        rotation: `${randomInt(-45, 45)}deg`,
      };
  }
}

