import { RAIN_CONFIG, TRASH_ITEMS } from "./constants";
import { createMotionConfig, randomMotion } from "./motion";
import { pickRandom, randomFloat, randomInt } from "./random";
import type { CreateTrashDropOptions, TrashDrop, TrashItem } from "./types";

function randomAvailableTrashItem(unavailableItems: readonly TrashItem[] = []) {
  const unavailable = new Set(unavailableItems);
  const availableItems = TRASH_ITEMS.filter((item) => !unavailable.has(item));

  return pickRandom(availableItems.length > 0 ? availableItems : TRASH_ITEMS);
}

export function createTrashDrop(
  id: number,
  options: CreateTrashDropOptions = {},
): TrashDrop {
  const duration = randomFloat(
    RAIN_CONFIG.dropDurationSeconds.min,
    RAIN_CONFIG.dropDurationSeconds.max,
  );
  const motion = randomMotion();
  const motionConfig = createMotionConfig(motion);

  return {
    id,
    runId: `${id}-${Date.now()}-${Math.random()}`,
    item: randomAvailableTrashItem(options.unavailableItems),
    motion,
    left: `${randomInt(4, 92)}%`,
    duration: `${duration}s`,
    delay: "0s",
    size: randomInt(95, 150),
    drift: `${randomInt(-70, 70)}px`,
    ...motionConfig,
  };
}
