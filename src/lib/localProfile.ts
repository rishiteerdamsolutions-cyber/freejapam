export type FreeProfile = {
  name: string;
  gotram: string;
  mobile: string;
};

const KEY = 'freejapam-profile';

export function loadFreeProfile(): FreeProfile {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return { name: '', gotram: '', mobile: '' };
    const p = JSON.parse(raw) as Partial<FreeProfile>;
    return {
      name: String(p.name ?? '').slice(0, 80),
      gotram: String(p.gotram ?? '').slice(0, 80),
      mobile: String(p.mobile ?? '').slice(0, 20),
    };
  } catch {
    return { name: '', gotram: '', mobile: '' };
  }
}

export function saveFreeProfile(profile: FreeProfile): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(profile));
  } catch {
    /* ignore */
  }
}
