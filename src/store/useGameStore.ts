import { create } from 'zustand';

export interface Character {
  code: string;
  status: string;
  stats: Record<string, number>;
  effects: string[];
  hidden_counters: Record<string, number>;
}

export interface GameState {
  inventory: Record<string, number>;
  flags: Record<string, boolean>;
  characters: Character[];
  day: number;
}

interface GameStore extends GameState {
  setGameState: (state: Partial<GameState>) => void;
  updateInventory: (item: string, amount: number) => void;
  nextDay: () => void;
}

export const useGameStore = create<GameStore>((set) => ({
  inventory: {},
  flags: {},
  characters: [],
  day: 1,

  setGameState: (state) => set((prev) => ({ ...prev, ...state })),

  updateInventory: (item, amount) =>
    set((state) => {
      const currentAmount = state.inventory[item] || 0;
      return {
        inventory: {
          ...state.inventory,
          [item]: Math.max(0, currentAmount + amount),
        },
      };
    }),

  nextDay: () =>
    set((state) => ({
      day: state.day + 1,
      // Implement additional client-side day transition logic here if needed
    })),
}));
