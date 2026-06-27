import { RAIN_CONFIG } from "./constants";
import { randomInt } from "./random";

export function getNextSpawnDelayMs() {
  return randomInt(
    RAIN_CONFIG.spawnIntervalMs.min,
    RAIN_CONFIG.spawnIntervalMs.max,
  );
}

export function canSpawnDrop(activeDropCount: number) {
  return activeDropCount < RAIN_CONFIG.maxActiveDrops;
}

export function getFirstSpawnDelayMs() {
  return RAIN_CONFIG.firstSpawnDelayMs;
}

