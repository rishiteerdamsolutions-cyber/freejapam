import { useCallback, useEffect, useRef } from 'react';
import { Board } from './Board';
import { BoardDeityHints } from './BoardDeityHints';
import { GamePowersScrollStrip } from './GamePowersScrollStrip';
import { FreeGameOverlay } from './FreeGameOverlay';
import { useGameStore } from '../../store/gameStore';
import { usePowersInventoryStore } from '../../store/powersInventoryStore';
import { useSettingsStore } from '../../store/settingsStore';
import { useSound, stopAllMantras, primeAudio } from '../../hooks/useSound';
import { getDeity, type DeityId } from '../../data/deities';
import { MOVES_INFINITY_CHAR } from '../../lib/formatMovesForDisplay';
import type { GameMode } from '../../types';

const SESSION_TARGET = 108;

interface FreeGameScreenProps {
  deityId: DeityId;
  onBack: () => void;
}

export function FreeGameScreen({ deityId, onBack }: FreeGameScreenProps) {
  const initGame = useGameStore((s) => s.initGame);
  const status = useGameStore((s) => s.status);
  const japasThisLevel = useGameStore((s) => s.japasThisLevel);
  const japasByDeity = useGameStore((s) => s.japasByDeity);
  const moves = useGameStore((s) => s.moves);
  const refreshBoard = useGameStore((s) => s.refreshBoard);
  const matchSfx = useGameStore((s) => s.matchSfx);
  const matchSfxPlayToken = useGameStore((s) => s.matchSfxPlayToken);
  const loadPowers = usePowersInventoryStore((s) => s.load);
  const ensureStarter = usePowersInventoryStore((s) => s.ensureStarterPackOnce);
  const loadSettings = useSettingsStore((s) => s.load);
  const bgVol = useSettingsStore((s) => s.backgroundMusicVolume);

  const { playMantra, playMatchSfx } = useSound(false, bgVol);
  const lastSfxToken = useRef(0);

  const deity = getDeity(deityId);
  const displayJapas =
    deityId && japasByDeity[deityId] != null
      ? Math.max(japasThisLevel, japasByDeity[deityId] ?? 0)
      : japasThisLevel;

  const startSession = useCallback(() => {
    initGame(deityId as GameMode, 0, {
      marathonTargetJapas: SESSION_TARGET,
      isGuest: false,
    });
  }, [deityId, initGame]);

  useEffect(() => {
    void loadSettings();
    void loadPowers().then(() => ensureStarter('freejapam-local'));
    startSession();
    return () => stopAllMantras();
  }, [loadSettings, loadPowers, ensureStarter, startSession]);

  useEffect(() => {
    if (matchSfxPlayToken > 0 && matchSfxPlayToken !== lastSfxToken.current) {
      lastSfxToken.current = matchSfxPlayToken;
      playMatchSfx(matchSfx);
      if (matchSfx?.deity) playMantra(matchSfx.deity);
    }
  }, [matchSfxPlayToken, matchSfx, playMatchSfx, playMantra]);

  return (
    <div className="flex flex-col flex-1 min-h-0 py-3 sm:py-4 gap-2 sm:gap-3">
      <header className="shrink-0 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => {
            stopAllMantras();
            onBack();
          }}
          className="shrink-0 px-3 py-2 rounded-lg border border-amber-400/40 text-amber-100 text-xs sm:text-sm font-medium"
        >
          ← Deities
        </button>
        <div className="min-w-0 flex-1 text-center">
          <h1 className="text-base sm:text-lg font-bold text-amber-100 truncate">{deity?.name ?? deityId}</h1>
          <p className="text-[11px] sm:text-xs text-amber-200/70">Free session · target {SESSION_TARGET}</p>
        </div>
        <div className="shrink-0 text-right text-xs sm:text-sm tabular-nums">
          <p className="text-amber-300 font-bold">
            {displayJapas}/{SESSION_TARGET}
          </p>
          <p className="text-amber-200/60">japas</p>
        </div>
      </header>

      <div className="shrink-0 flex justify-between items-center px-1 text-[11px] sm:text-xs text-amber-200/80">
        <span>
          Moves:{' '}
          <strong className="text-amber-100">
            {moves >= 99_999 ? MOVES_INFINITY_CHAR : String(moves)}
          </strong>
        </span>
        {status === 'playing' && (
          <button
            type="button"
            onClick={() => refreshBoard()}
            className="px-2 py-1 rounded-md bg-amber-500/70 text-black font-semibold text-[10px] sm:text-xs"
          >
            Refresh board
          </button>
        )}
      </div>

      <div
        className="relative mx-auto w-full min-h-0 flex-1 flex items-center justify-center max-w-md"
        onPointerDown={() => primeAudio()}
      >
        <div
          className={`
            relative aspect-square w-full max-w-full min-h-0
            w-[min(100%,26rem,calc(100svw-1.5rem-env(safe-area-inset-left)-env(safe-area-inset-right)),min(68svh,72vmin))]
          `}
        >
          <div className="relative w-full h-full pt-4">
            <BoardDeityHints />
            <Board />
            {(status === 'won' || status === 'lost') && (
              <FreeGameOverlay
                status={status}
                japaCount={displayJapas}
                target={SESSION_TARGET}
                onMenu={onBack}
                onRestart={startSession}
              />
            )}
          </div>
        </div>
      </div>

      {status === 'playing' && (
        <div className="shrink-0 w-full max-w-md mx-auto min-h-[4.5rem]">
          <GamePowersScrollStrip />
        </div>
      )}
    </div>
  );
}
