import type { TRASH_ITEMS } from "./constants";

export type TrashItem = (typeof TRASH_ITEMS)[number];

export type TrashMotion =
  | "still"
  | "lazy-spin"
  | "hard-spin"
  | "wobble"
  | "upside-down";

export type TrashDrop = {
  id: number;
  runId: string;
  item: TrashItem;
  motion: TrashMotion;
  left: string;
  duration: string;
  delay: string;
  size: number;
  drift: string;
  startRotation: string;
  midRotation: string;
  rotation: string;
};

export type CreateTrashDropOptions = {
  unavailableItems?: readonly TrashItem[];
};

export type TrashMotionConfig = Pick<
  TrashDrop,
  "startRotation" | "midRotation" | "rotation"
>;
