export function randomFloat(min: number, max: number) {
  return Math.random() * (max - min) + min;
}

export function randomInt(min: number, max: number) {
  return Math.floor(randomFloat(min, max + 1));
}

export function randomSign() {
  return Math.random() < 0.5 ? -1 : 1;
}

export function pickRandom<T>(items: readonly T[]) {
  return items[randomInt(0, items.length - 1)];
}

export function shuffle<T>(items: readonly T[]) {
  const shuffled = [...items];

  for (let i = shuffled.length - 1; i > 0; i -= 1) {
    const j = randomInt(0, i);
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return shuffled;
}

