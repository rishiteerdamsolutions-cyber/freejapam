import { AdSlot } from '../components/AdSlot';

export function AboutPage() {
  return (
    <article className="py-6 sm:py-8 max-w-prose mx-auto space-y-4 text-amber-100/90 text-sm sm:text-base leading-relaxed">
      <h1 className="text-2xl font-bold text-amber-50">About Free Japam</h1>
      <p>
        Free Japam (freejapam.digital) is a charity-style, completely free way to chant and count japas using the same
        match-3 japa game as Japam — without creating an account or paying anything.
      </p>
      <p>
        We show a small number of advertisements so hosting and development can be supported. If you prefer no ads,
        cloud save, marathons, yagnas, and Pro features such as handwritten japa PDFs, please use{' '}
        <a href="https://japam.digital" className="text-amber-300 underline" rel="noopener noreferrer">
          japam.digital
        </a>
        .
      </p>
      <p>
        Your japa counts and profile fields for the rank card stay on your device only. We do not operate a login or
        sync server on this site.
      </p>
      <AdSlot id="about-mid" />
    </article>
  );
}
