import { create } from 'zustand';

export const useProfileStore = create(() => ({
  displayName: null as string | null,
}));
