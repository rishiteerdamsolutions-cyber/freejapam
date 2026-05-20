import { AdSlot } from '../components/AdSlot';

export function PrivacyPage() {
  return (
    <article className="py-6 sm:py-8 max-w-prose mx-auto space-y-4 text-amber-100/90 text-sm sm:text-base leading-relaxed">
      <h1 className="text-2xl font-bold text-amber-50">Privacy Policy</h1>
      <p>Last updated: May 2026</p>
      <h2 className="text-lg font-semibold text-amber-200">What we store on your device</h2>
      <p>
        Free Japam uses your browser&apos;s local storage for game settings, power inventory, optional name/gotram/mobile
        for rank cards, and lifetime japa totals per deity. This data does not leave your device unless you download a
        rank card image to your gallery/files.
      </p>
      <h2 className="text-lg font-semibold text-amber-200">Advertising</h2>
      <p>
        We use Google AdSense (or similar ad partners after approval). Ad partners may use cookies and similar
        technologies to serve and measure ads, subject to their policies. You can control ad personalization in your
        Google account and browser settings.
      </p>
      <h2 className="text-lg font-semibold text-amber-200">No accounts</h2>
      <p>We do not collect sign-in credentials, email, or phone numbers on this site unless you voluntarily type them into the rank card form (stored locally only).</p>
      <h2 className="text-lg font-semibold text-amber-200">Contact</h2>
      <p>
        Questions: see our <a href="/contact" className="text-amber-300 underline">Contact</a> page or visit{' '}
        <a href="https://japam.digital" className="text-amber-300 underline" rel="noopener noreferrer">
          japam.digital
        </a>{' '}
        for the full app privacy policy.
      </p>
      <AdSlot id="privacy-mid" />
    </article>
  );
}
