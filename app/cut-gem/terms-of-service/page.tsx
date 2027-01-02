import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Cut Gem Terms of Service',
  description:
    'Terms of service for Cut Gem, the live wallpaper for Android by Briare Brothers, including its optional pay-what-you-want unlock, a one-time in-app purchase sold through Google Play.',
  alternates: {
    canonical: 'https://www.briarebrothers.com/cut-gem/terms-of-service',
  },
};

const linkClass = 'text-blue-400 hover:text-blue-300 underline underline-offset-4 decoration-blue-400/40 transition-colors';

function H2({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mt-12 mb-4 pt-8 border-t border-white/[0.06] text-xl font-bold tracking-tight text-white">
      {children}
    </h2>
  );
}

function P({ children }: { children: React.ReactNode }) {
  return <p className="mb-4 text-zinc-400 leading-relaxed">{children}</p>;
}

export default function TermsOfServicePage() {
  return (
    <article className="max-w-3xl mx-auto px-6 pt-16 pb-24 md:pt-24">
      <p className="text-xs uppercase tracking-[0.2em] text-zinc-600 mb-4">Cut Gem</p>
      <h1 className="text-4xl md:text-6xl font-black tracking-tighter mb-3">
        <span className="gradient-text">Terms of Service</span>
      </h1>
      <p className="text-zinc-400">Cut Gem live wallpaper for Android</p>
      <p className="text-sm text-zinc-600 mt-1 mb-10">Effective January 1, 2027</p>

      <P>
        These terms apply to Cut Gem (“the app”), a live wallpaper for Android published by Briare Brothers (“we”,
        “us”), and to the purchase that unlocks the paid stones, ring and scenes. By installing or using the app you agree to them. If
        you don’t agree, please uninstall the app.
      </P>

      <H2>Using the app</H2>
      <P>
        We give you a personal, non-exclusive, non-transferable licence to install and use the app on Android devices
        you own or control, for your own non-commercial use. You may not copy, sell, rent or redistribute the app or its
        artwork, or reverse engineer it except where the law allows you to.
      </P>

      <H2>Purchases</H2>
      <P>
        The app is free. An optional in-app purchase supports its development and unlocks ten more stones (Emerald, Sapphire, Alexandrite, Garnet, Amethyst, Aquamarine, Peridot, Tourmaline, Citrine and Tanzanite), the gold ring, Birthstone of the month and two more scenes (Light underneath and A handful). You pay what you want: the unlock screen offers several
        prices, and any one of them unlocks the same things. It is a one-time purchase, not a subscription. The price
        is shown in Google Play before you buy. Purchases are made through Google Play under the{' '}
        <a href="https://play.google.com/about/play-terms/" className={linkClass}>
          Google Play Terms of Service
        </a>
        , and refunds follow Google Play’s refund policies. A purchase belongs to the Google account you made it with
        and works on the devices where you use that account.
      </P>
      <P>
        Content in the app may change over time. We may add stones, scenes or settings, and we may change or
        retire features, but we won’t take away anything you have unlocked except where a feature has to change to keep
        the app working, safe or compliant with Google Play’s rules.
      </P>

      <H2>Your device</H2>
      <P>
        A live wallpaper draws while it is on screen and uses battery to do so. You are responsible for choosing
        settings that suit your device.
      </P>

      <H2>Your engraving</H2>
      <P>
        The words you type for the gold ring are yours. They stay on your device, and we never see them.
      </P>

      <H2>Ownership</H2>
      <P>
        The app, its code, artwork and name belong to Briare Brothers and its licensors. Open-source components are
        used under their own licences, listed in the app’s credits.
      </P>

      <H2>No warranty</H2>
      <P>
        The app is provided “as is”. To the extent the law allows, we make no warranties about it, including that it
        will work without interruption or errors on every device.
      </P>

      <H2>Limitation of liability</H2>
      <P>
        To the extent the law allows, Briare Brothers is not liable for indirect or consequential losses arising from
        your use of the app, and our total liability to you is limited to the amount you paid for in-app purchases.
        Nothing in these terms limits liability that can’t be limited by law, or your statutory rights as a consumer,
        including your rights under the consumer protection laws of the European Economic Area and the United Kingdom.
      </P>

      <H2>Changes and ending</H2>
      <P>
        We may update these terms. The new version will be posted on this page with a new effective date, and
        continuing to use the app means you accept it. You can stop using the app at any time by uninstalling it.
      </P>

      <H2>Privacy</H2>
      <P>
        How the app handles information is described in its{' '}
        <a href="/cut-gem/privacy-policy" className={linkClass}>
          Privacy Policy
        </a>
        .
      </P>

      <H2>Contact</H2>
      <P>
        Questions about these terms go to Briare Brothers at{' '}
        <a href="mailto:hello@briarebrothers.com" className={linkClass}>
          hello@briarebrothers.com
        </a>
        .
      </P>
    </article>
  );
}
