import { create } from 'zustand';

export const useLivesStore = create(() => ({
  lives: 99,
  consumeLife: () => true,
  hasLives: () => true,
}));
