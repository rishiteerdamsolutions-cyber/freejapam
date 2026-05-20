import { create } from 'zustand';
import { JAPA_COUNT_DEITY_IDS, type DeityId } from '../data/deities';

const STORAGE_KEY = 'freejapam-lifetime-japa';

type Counts = Record<DeityId, number> & { total: number };

function emptyCounts(): Counts {
  const byDeity = JAPA_COUNT_DEITY_IDS.reduce(
    (acc, id) => ({ ...acc, [id]: 0 }),
    {} as Record<DeityId, number>,
  );
  return { ...byDeity, total: 0 };
}

function loadCounts(): Counts {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptyCounts();
    const parsed = JSON.parse(raw) as Partial<Counts>;
    const base = emptyCounts();
    for (const id of JAPA_COUNT_DEITY_IDS) {
      base[id] = Math.max(0, Math.round(Number(parsed[id]) || 0));
    }
    base.total = Math.max(0, Math.round(Number(parsed.total) || 0));
    return base;
  } catch {
    return emptyCounts();
  }
}

function persistCounts(counts: Counts) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(counts));
  } catch {
    /* ignore */
  }
}

export const useJapaStore = create(() => {
  const counts = loadCounts();
  return {
    counts,
    loaded: true,
    lastLoadedJapaUserId: null as string | null,
    load: async () => {},
    addJapa: (deity: DeityId, n = 1, _opts?: { matchTier?: 3 | 4 | 5; deferBackendPersist?: boolean }) => {
      const c = loadCounts();
      const add = Math.max(0, Math.round(n));
      c[deity] = (c[deity] ?? 0) + add;
      c.total = (c.total ?? 0) + add;
      persistCounts(c);
      useJapaStore.setState({ counts: c });
    },
    addOccasionJapa: (_kind: 'birthday' | 'anniversary' | 'coupleGame', _count = 1) => {},
    addPushpaAradhanaCount: () => {},
    addSpecial108JapaCompletion: (_deity: DeityId, _count = 1) => {},
    flushJapas: async () => {},
  };
});
