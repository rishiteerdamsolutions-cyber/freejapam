import { AdSlot } from '../components/AdSlot';

export function HowToPlayPage() {
  return (
    <article className="py-6 sm:py-8 max-w-prose mx-auto space-y-4 text-amber-100/90 text-sm sm:text-base leading-relaxed">
      <h1 className="text-2xl font-bold text-amber-50">How to play</h1>
      <ol className="list-decimal list-inside space-y-2">
        <li>Choose a deity from the home screen.</li>
        <li>Swap adjacent gems to make rows or columns of three or more matching deity faces.</li>
        <li>Each successful match counts as one japa (mantra audio plays).</li>
        <li>Match four or five in a line to earn powers — scroll the power strip and long-press to use.</li>
        <li>Reach 108 japas in the session, or keep playing with unlimited moves.</li>
        <li>Fill in your name, gotram, and mobile on the home page, then download a rank card after your session.</li>
      </ol>
      <p>
        Tip: turn on sound and tap the board once if mantras do not play on iPhone — the browser needs a tap to unlock
        audio.
      </p>
      <AdSlot id="howto-mid" />
    </article>
  );
}
