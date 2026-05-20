import { create } from 'zustand';

export const useProgressStore = create(() => ({
  saveLevel: async (_mode: string, _levelId: string, _data: unknown) => {},
}));
