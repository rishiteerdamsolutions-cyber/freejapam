/** Reserved space for Google AdSense — replace with ad unit code after approval. */
export function AdSlot({
  id,
  label = 'Advertisement',
  className = '',
}: {
  id: string;
  label?: string;
  className?: string;
}) {
  return (
    <aside
      id={id}
      aria-label={label}
      className={`ad-slot mx-auto w-full max-w-3xl overflow-hidden rounded-lg border border-amber-500/20 bg-black/25 ${className}`}
      data-adsense-placeholder="true"
    >
      <div className="flex min-h-[90px] sm:min-h-[100px] md:min-h-[250px] flex-col items-center justify-center px-3 py-4 text-center">
        <p className="text-[10px] uppercase tracking-wider text-amber-200/40">{label}</p>
        <p className="mt-1 text-xs text-amber-100/50 max-w-md">
          Ad space ({id}). Insert AdSense code after your site is approved.
        </p>
      </div>
    </aside>
  );
}
