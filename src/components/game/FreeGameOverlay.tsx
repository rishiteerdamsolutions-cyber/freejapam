import { motion } from 'framer-motion';

interface FreeGameOverlayProps {
  status: 'won' | 'lost';
  japaCount: number;
  target: number;
  onMenu: () => void;
  onRestart: () => void;
}

export function FreeGameOverlay({ status, japaCount, target, onMenu, onRestart }: FreeGameOverlayProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="absolute inset-0 z-30 flex items-center justify-center rounded-2xl bg-black/75 px-4"
    >
      <div className="max-w-sm w-full text-center space-y-4">
        {status === 'won' ? (
          <>
            <h2 className="text-xl sm:text-2xl font-bold text-amber-300">Jai!</h2>
            <p className="text-amber-100/90 text-sm sm:text-base">
              You completed {japaCount} japas (target {target}).
            </p>
          </>
        ) : (
          <>
            <h2 className="text-xl sm:text-2xl font-bold text-amber-300">Out of moves</h2>
            <p className="text-amber-100/85 text-sm">
              You chanted {japaCount} of {target} japas. Try again!
            </p>
          </>
        )}
        <div className="flex flex-col gap-2 sm:flex-row sm:justify-center">
          <button
            type="button"
            onClick={onRestart}
            className="px-4 py-2.5 rounded-xl bg-amber-500 text-black font-semibold text-sm"
          >
            Play again
          </button>
          <button
            type="button"
            onClick={onMenu}
            className="px-4 py-2.5 rounded-xl border border-amber-400/50 text-amber-100 font-semibold text-sm"
          >
            Choose deity
          </button>
        </div>
      </div>
    </motion.div>
  );
}
