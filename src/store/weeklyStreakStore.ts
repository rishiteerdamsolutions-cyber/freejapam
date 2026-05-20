import { create } from 'zustand';

import type { DeityId } from '../data/deities';

export const useWeeklyStreakStore = create(() => ({
  tryRecordWinForIstToday: async (_deity: DeityId, _proOrPremium: boolean) => {},
}));
