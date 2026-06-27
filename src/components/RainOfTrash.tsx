"use client";

import Image from "next/image";
import {
  useCallback,
  type AnimationEvent,
  type CSSProperties,
} from "react";
import { useTrashRain } from "@/features/trash-rain";

type TrashDropStyle = CSSProperties & {
  "--fall-duration": string;
  "--fall-delay": string;
  "--fall-drift": string;
  "--fall-start-rotation": string;
  "--fall-mid-rotation": string;
  "--fall-rotation": string;
};

export default function RainOfTrash() {
  const { drops, removeDrop } = useTrashRain();

  const handleAnimationEnd = useCallback(
    (event: AnimationEvent<HTMLDivElement>, dropId: number) => {
      if (event.currentTarget !== event.target) {
        return;
      }

      removeDrop(dropId);
    },
    [removeDrop],
  );

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden opacity-60"
    >
      {drops.map((drop) => (
        <div
          key={drop.runId}
          className="trash-drop absolute top-0 drop-shadow-2xl"
          onAnimationEnd={(event) => handleAnimationEnd(event, drop.id)}
          style={
            {
              left: drop.left,
              "--fall-duration": drop.duration,
              "--fall-delay": drop.delay,
              "--fall-drift": drop.drift,
              "--fall-start-rotation": drop.startRotation,
              "--fall-mid-rotation": drop.midRotation,
              "--fall-rotation": drop.rotation,
            } as TrashDropStyle
          }
        >
          <div className={`trash-spin trash-spin-${drop.motion}`}>
            <Image
              src={`/assets/items/${drop.item}.png`}
              alt=""
              width={drop.size}
              height={drop.size}
              className="object-contain"
              draggable={false}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
