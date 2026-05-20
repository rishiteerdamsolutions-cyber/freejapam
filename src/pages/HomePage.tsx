import { useState } from 'react';
import { Link } from 'react-router-dom';
import { DEITIES } from '../data/deities';
import { AdSlot } from '../components/AdSlot';
import { loadFreeProfile, saveFreeProfile } from '../lib/localProfile';

const JAPAM_URL = 'https://japam.digital';

export function HomePage() {
  const [profile, setProfile] = useState(loadFreeProfile);

  const update = (field: 'name' | 'gotram' | 'mobile', value: string) => {
    setProfile((p) => {
      const next = { ...p, [field]: value };
      saveFreeProfile(next);
      return next;
    });
  };

  return (
    <div className="py-4 sm:py-6 space-y-5 sm:space-y-6">
      <header className="text-center space-y-2 px-1">
        <h1 className="text-2xl sm:text-3xl font-bold text-amber-50 heading-on-bg">Free Japam</h1>
        <p className="text-sm sm:text-base text-amber-100/85 max-w-md mx-auto leading-relaxed">
          Completely free japa — no account, no payment. Pick a deity, play on the board, count your japas on this device.
        </p>
        <a
          href={JAPAM_URL}
          className="inline-block mt-2 px-4 py-2.5 rounded-xl bg-amber-500 text-black font-semibold text-sm shadow-md hover:bg-amber-400 transition-colors"
          rel="noopener noreferrer"
        >
          No ads on japam.digital →
        </a>
      </header>

      <AdSlot id="home-top" className="max-w-2xl" />

      <section>
        <h2 className="text-lg font-bold text-amber-200 mb-3 text-center">Choose your deity</h2>
        <ul className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2 sm:gap-3">
          {DEITIES.map((d) => (
            <li key={d.id}>
              <Link
                to={`/play/${d.id}`}
                className="flex flex-col items-center gap-1.5 p-2 sm:p-3 rounded-xl border border-amber-500/30 bg-black/25 hover:bg-black/40 hover:border-amber-400/50 transition-colors touch-manipulation"
              >
                <img
                  src={d.image}
                  alt=""
                  className="w-12 h-12 sm:w-14 sm:h-14 rounded-full object-cover ring-2 ring-amber-500/40"
                  loading="lazy"
                />
                <span className="text-[10px] sm:text-xs font-medium text-amber-100 text-center leading-tight line-clamp-2">
                  {d.name}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="rounded-2xl border border-amber-500/25 bg-black/25 p-4 sm:p-5 space-y-3 max-w-lg mx-auto w-full">
        <h2 className="text-base font-bold text-amber-200">Your details (for rank card)</h2>
        <p className="text-xs text-amber-200/65">Stored only on this device — never sent to our servers.</p>
        <label className="block text-xs text-amber-200/80">
          Name
          <input
            type="text"
            value={profile.name}
            onChange={(e) => update('name', e.target.value)}
            className="mt-1 w-full rounded-lg border border-amber-500/30 bg-black/40 px-3 py-2 text-sm text-amber-50"
            autoComplete="name"
          />
        </label>
        <label className="block text-xs text-amber-200/80">
          Gotram
          <input
            type="text"
            value={profile.gotram}
            onChange={(e) => update('gotram', e.target.value)}
            className="mt-1 w-full rounded-lg border border-amber-500/30 bg-black/40 px-3 py-2 text-sm text-amber-50"
          />
        </label>
        <label className="block text-xs text-amber-200/80">
          Mobile
          <input
            type="tel"
            value={profile.mobile}
            onChange={(e) => update('mobile', e.target.value)}
            className="mt-1 w-full rounded-lg border border-amber-500/30 bg-black/40 px-3 py-2 text-sm text-amber-50"
            autoComplete="tel"
          />
        </label>
      </section>

      <AdSlot id="home-bottom" className="max-w-2xl" />
    </div>
  );
}
