"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createTrashDrop } from "./dropFactory";
import {
  canSpawnDrop,
  getFirstSpawnDelayMs,
  getNextSpawnDelayMs,
} from "./scheduler";
import type { TrashDrop } from "./types";

function getUnavailableItems(drops: readonly TrashDrop[]) {
  return drops.map((drop) => drop.item);
}

export function useTrashRain() {
  const [drops, setDrops] = useState<TrashDrop[]>([]);
  const nextDropIdRef = useRef(0);
  const spawnTimerRef = useRef<number | null>(null);

  const clearSpawnTimer = useCallback(() => {
    if (spawnTimerRef.current === null) {
      return;
    }

    window.clearTimeout(spawnTimerRef.current);
    spawnTimerRef.current = null;
  }, []);

  const spawnDrop = useCallback(() => {
    setDrops((currentDrops) => {
      if (!canSpawnDrop(currentDrops.length)) {
        return currentDrops;
      }

      const nextDrop = createTrashDrop(nextDropIdRef.current, {
        unavailableItems: getUnavailableItems(currentDrops),
      });

      nextDropIdRef.current += 1;

      return [...currentDrops, nextDrop];
    });
  }, []);

  const removeDrop = useCallback((dropId: number) => {
    setDrops((currentDrops) => {
      return currentDrops.filter((drop) => drop.id !== dropId);
    });
  }, []);

  useEffect(() => {
    let isMounted = true;

    const scheduleNextSpawn = (delayMs: number) => {
      clearSpawnTimer();

      spawnTimerRef.current = window.setTimeout(() => {
        if (!isMounted) {
          return;
        }

        spawnDrop();
        scheduleNextSpawn(getNextSpawnDelayMs());
      }, delayMs);
    };

    scheduleNextSpawn(getFirstSpawnDelayMs());

    return () => {
      isMounted = false;
      clearSpawnTimer();
    };
  }, [clearSpawnTimer, spawnDrop]);

  return {
    drops,
    removeDrop,
  };
}
