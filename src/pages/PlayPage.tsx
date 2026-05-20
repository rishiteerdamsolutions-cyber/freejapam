import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { getDeity, DEITY_IDS, type DeityId } from '../data/deities';
import { FreeGameScreen } from '../components/game/FreeGameScreen';
import { AdSlot } from '../components/AdSlot';
import { loadFreeProfile } from '../lib/localProfile';
import { downloadFreeSessionRankCard } from '../lib/downloadFreeRankCard';
import { useGameStore } from '../store/gameStore';

function parseDeity(raw: string | undefined): DeityId | null {
  if (!raw) return null;
  const id = raw.toLowerCase() as DeityId;
  return (DEITY_IDS as readonly string[]).includes(id) ? id : null;
}

export function PlayPage() {
  const navigate = useNavigate();
  const { deityId: raw } = useParams();
  const deityId = parseDeity(raw);
  const [cardError, setCardError] = useState<string | null>(null);
  const [cardLoading, setCardLoading] = useState(false);

  const japasThisLevel = useGameStore((s) => s.japasThisLevel);
  const japasByDeity = useGameStore((s) => s.japasByDeity);
  const mode = useGameStore((s) => s.mode);

  if (!deityId) {
    return (
      <div className="py-8 text-center">
        <p className="text-amber-200">Unknown deity.</p>
        <Link to="/" className="mt-4 inline-block text-amber-400 underline">
          Back home
        </Link>
      </div>
    );
  }

  const deity = getDeity(deityId);
  const sessionJapas =
    mode === deityId
      ? Math.max(japasThisLevel, japasByDeity[deityId] ?? 0)
      : japasByDeity[deityId] ?? 0;

  const handleDownloadCard = async () => {
    setCardError(null);
    setCardLoading(true);
    try {
      const ok = await downloadFreeSessionRankCard(deityId, Math.max(sessionJapas, 1), loadFreeProfile());
      if (!ok) setCardError('Could not create rank card. Try again.');
    } catch {
      setCardError('Could not create rank card. Try again.');
    } finally {
      setCardLoading(false);
    }
  };

  return (
    <div className="flex flex-col flex-1 min-h-0 gap-3">
      <AdSlot id="play-top" className="shrink-0 max-w-2xl mx-auto w-full" />
      <FreeGameScreen deityId={deityId} onBack={() => navigate('/')} />
      <section className="shrink-0 rounded-xl border border-amber-500/25 bg-black/30 p-3 sm:p-4 max-w-md mx-auto w-full space-y-2">
        <p className="text-xs text-amber-200/75 text-center">
          Download your session rank card ({deity?.name ?? deityId}) for WhatsApp / status.
        </p>
        <button
          type="button"
          disabled={cardLoading}
          onClick={() => void handleDownloadCard()}
          className="w-full py-2.5 rounded-xl bg-amber-500 text-black font-semibold text-sm disabled:opacity-60"
        >
          {cardLoading ? 'Creating…' : 'Download rank card'}
        </button>
        {cardError && <p className="text-xs text-red-300/90 text-center">{cardError}</p>}
        <p className="text-[10px] text-amber-200/50 text-center">
          Handwritten japa PDF is only on japam.digital (Pro).
        </p>
      </section>
      <AdSlot id="play-bottom" className="shrink-0 max-w-2xl mx-auto w-full" />
    </div>
  );
}
