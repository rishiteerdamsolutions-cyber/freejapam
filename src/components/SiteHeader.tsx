import { Link, useLocation } from 'react-router-dom';

const links = [
  { to: '/', label: 'Play' },
  { to: '/how-to-play', label: 'How to play' },
  { to: '/about', label: 'About' },
];

export function SiteHeader() {
  const { pathname } = useLocation();
  return (
    <header className="sticky top-0 z-40 shrink-0 border-b border-amber-500/20 bg-[#c2185b]/95 backdrop-blur-sm pt-[env(safe-area-inset-top)]">
      <div className="flex items-center justify-between gap-2 py-2 sm:py-3">
        <Link to="/" className="text-sm sm:text-base font-bold text-amber-50 whitespace-nowrap">
          Free Japam
        </Link>
        <nav className="flex flex-wrap justify-end gap-1 sm:gap-2 text-[11px] sm:text-xs">
          {links.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              className={`px-2 py-1.5 rounded-lg touch-manipulation ${
                pathname === to
                  ? 'bg-amber-500/90 text-black font-semibold'
                  : 'text-amber-100/85 hover:bg-black/25'
              }`}
            >
              {label}
            </Link>
          ))}
          <a
            href="https://japam.digital"
            className="px-2 py-1.5 rounded-lg border border-amber-400/40 text-amber-200 font-medium hover:bg-black/25 touch-manipulation"
            rel="noopener noreferrer"
          >
            japam.digital
          </a>
        </nav>
      </div>
    </header>
  );
}
