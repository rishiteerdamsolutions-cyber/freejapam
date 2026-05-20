export function hasActivePaidAccess(levelsUnlocked?: boolean, _unlockExpiresAt?: string | null): boolean {
  return levelsUnlocked === true;
}

export function getProfileRingFlags(_opts?: unknown): { showProRing: boolean; showPremiumRing: boolean } {
  return { showProRing: false, showPremiumRing: false };
}
