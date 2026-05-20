import { getDeity, type DeityId } from '../data/deities';
import { renderRankCardBlob } from './rankCard';
import type { FreeProfile } from './localProfile';

function formatIstDate(): string {
  try {
    return new Date().toLocaleDateString('en-IN', {
      timeZone: 'Asia/Kolkata',
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  } catch {
    return new Date().toLocaleDateString();
  }
}

function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export async function downloadFreeSessionRankCard(
  deityId: DeityId,
  japaCount: number,
  profile: FreeProfile,
): Promise<boolean> {
  const deity = getDeity(deityId);
  const name = profile.name.trim() || 'Devotee';
  const gotram = profile.gotram.trim() || '—';
  const mobile = profile.mobile.trim() || '—';
  const date = formatIstDate();

  const blob = await renderRankCardBlob({
    title: 'Free Japam',
    headerName: name,
    deityName: deity?.name ?? deityId,
    subtitleLine: `${japaCount} japas · ${date}`,
    leaderboard: [],
    currentUserUid: 'local',
    currentUserJapasOverride: japaCount,
    currentUserDisplayName: name,
    currentUserParticipated: true,
    soloPersonalMarathon: true,
    rankCardFooterSoloLine: 'freejapam.digital — No account needed',
    japaSummaryLine: `Gotram: ${gotram} · Mobile: ${mobile}`,
    leaderboardScoreUnit: 'japas',
  });

  if (!blob) return false;
  downloadBlob(blob, `free-japam-${deityId}-${Date.now()}.png`);
  return true;
}
