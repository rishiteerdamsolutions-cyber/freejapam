import { Link } from 'react-router-dom';

const JAPAM_URL = 'https://japam.digital';

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-amber-500/20 bg-black/30 px-4 py-6 text-center text-sm text-amber-100/75">
      <p className="mb-3 max-w-lg mx-auto leading-relaxed">
        Want no ads, cloud save, yagnas, and handwritten japa PDFs?{' '}
        <a
          href={JAPAM_URL}
          className="font-semibold text-amber-300 underline underline-offset-2 hover:text-amber-200"
          rel="noopener noreferrer"
        >
          Go to japam.digital
        </a>
      </p>
      <nav className="flex flex-wrap justify-center gap-x-4 gap-y-2 text-xs text-amber-200/60">
        <Link to="/" className="hover:text-amber-200">
          Play
        </Link>
        <Link to="/how-to-play" className="hover:text-amber-200">
          How to play
        </Link>
        <Link to="/about" className="hover:text-amber-200">
          About
        </Link>
        <Link to="/privacy" className="hover:text-amber-200">
          Privacy
        </Link>
        <Link to="/contact" className="hover:text-amber-200">
          Contact
        </Link>
      </nav>
      <p className="mt-3 text-[10px] text-amber-200/40">© {new Date().getFullYear()} Free Japam · freejapam.digital</p>
    </footer>
  );
}
