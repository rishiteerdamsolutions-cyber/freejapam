import { create } from 'zustand';

export const useUnlockStore = create(() => ({
  tier: 'free' as 'free' | 'pro' | 'premium',
  levelsUnlocked: false,
  unlockExpiresAt: null as string | null,
}));
