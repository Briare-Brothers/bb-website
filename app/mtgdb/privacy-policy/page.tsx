import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'MTGDB Privacy Policy',
  description:
    'Privacy policy for MTGDB, the Magic: The Gathering card database, collection tracker and deck builder for Android and iOS by Briare Brothers: what the app stores, what it sends to its analytics, advertising, AI and purchase services, and how to delete your account and data.',
  alternates: {
    canonical: 'https://www.briarebrothers.com/mtgdb/privacy-policy',
  },
};

const linkClass =
  'text-blue-400 hover:text-blue-300 underline underline-offset-4 decoration-blue-400/40 transition-colors';
const strongClass = 'text-white font-semibold';

function H2({ id, children }: { id?: string; children: React.ReactNode }) {
  return (
    <h2
      id={id}
      className="mt-12 mb-4 pt-8 border-t border-white/[0.06] text-xl font-bold tracking-tight text-white scroll-mt-6"
    >
      {children}
    </h2>
  );
}

function P({ children }: { children: React.ReactNode }) {
  return <p className="mb-4 text-zinc-400 leading-relaxed">{children}</p>;
}

function Ul({ children }: { children: React.ReactNode }) {
  return <ul className="mb-4 list-disc pl-6 space-y-2 text-zinc-400 leading-relaxed">{children}</ul>;
}

function Ol({ children }: { children: React.ReactNode }) {
  return <ol className="mb-4 list-decimal pl-6 space-y-2 text-zinc-400 leading-relaxed">{children}</ol>;
}

export default function PrivacyPolicyPage() {
  return (
    <article className="max-w-3xl mx-auto px-6 pt-16 pb-24 md:pt-24">
      <p className="text-xs uppercase tracking-[0.2em] text-zinc-600 mb-4">MTGDB</p>
      <h1 className="text-4xl md:text-6xl font-black tracking-tighter mb-3">
        <span className="gradient-text">Privacy Policy</span>
      </h1>
      <p className="text-zinc-400">MTGDB card database and deck builder for Android and iOS</p>
      <p className="text-sm text-zinc-600 mt-1 mb-10">Effective December 28, 2026</p>

      <p className="border-l-2 border-blue-500 pl-5 py-1 text-zinc-300 leading-relaxed">
        <strong className={strongClass}>The short version:</strong> You can use MTGDB without signing in. Your
        collection, decks and tags are stored on our servers so the app can keep and sync them. The app sends usage data
        and crash reports to Google, and the free version may show Google ads, which collect data too. If you use the AI
        deck builder, what you ask for goes to OpenAI. The card scanner reads cards on your device and doesn’t save or
        send the pictures. You can delete your account, and what’s stored in it, in the app.
      </p>

      <H2>Who we are</H2>
      <P>
        MTGDB (“the app”) is a Magic: The Gathering card database, collection tracker and deck builder for Android and
        iOS. It is published by Briare Brothers (“we”, “us”) under the app ID{' '}
        <code className="px-1.5 py-0.5 rounded-md bg-white/[0.06] border border-white/[0.06] font-mono text-[0.9em] text-zinc-200">
          com.space.mtgdb
        </code>
        . This policy explains what the app and the servers behind it do with information about you. It doesn’t cover
        our website, the App Store or Google Play.
      </P>

      <H2>Using the app without an account</H2>
      <P>
        The first time you open the app, it creates a random ID for you with Firebase Authentication, a Google service.
        No name or email address is attached to it. The collection, decks, tags and life tracker you make are stored on
        our servers under that ID.
      </P>
      <P>
        If you later create an account, that data becomes part of it. If you sign in to an account you already had, your
        collection, decks and tags are copied into it, and the earlier copy stays under the random ID.
      </P>

      <H2>Your account</H2>
      <P>
        An account is optional. You need one for the AI deck builder and to buy MTGDB Pro. You can create one with an
        email address and a password, with Google, or with Apple. Firebase Authentication holds it and stores:
      </P>
      <Ul>
        <li>
          <strong className={strongClass}>Your email address.</strong> If you sign in with Apple and hide your email, we
          get the relay address Apple creates instead.
        </li>
        <li>
          <strong className={strongClass}>Your name,</strong> if Google or Apple passes it on, and the link to your
          Google profile picture if you sign in with Google.
        </li>
        <li>
          <strong className={strongClass}>Your password,</strong> if you signed up with one. Firebase stores it in a
          scrambled form that we can’t read.
        </li>
        <li>
          <strong className={strongClass}>Sign in details:</strong> your account ID, which sign in method you use, when
          the account was created and when you last signed in.
        </li>
      </Ul>
      <P>The only email the app sends is the one that resets your password, when you ask for it.</P>

      <H2>Your collection and decks</H2>
      <P>We store these so the app can show them to you and sync them between your devices:</P>
      <Ul>
        <li>the cards in your collection;</li>
        <li>your decks: name, description, format, cards, and when you made and last changed them;</li>
        <li>your tags and the cards they are on;</li>
        <li>your life tracker: player names, colors, life totals and counters;</li>
        <li>how many AI decks and replacement cards you have asked for, which the app uses to apply its limits.</li>
      </Ul>
      <P>
        They are kept in Cloud Firestore, a Google Cloud service, on servers that may be in the United States. They are
        encrypted on the way there and while stored. Other people who use the app can’t see them.
      </P>

      <H2>AI deck builder</H2>
      <P>
        When you ask for a deck or a replacement card, our server sends the request to OpenAI and gets the answer back.
        The request holds:
      </P>
      <Ul>
        <li>the card you picked, or the description you typed;</li>
        <li>the format and colors;</li>
        <li>for a replacement, the deck’s strategy and its list of cards.</li>
      </Ul>
      <P>
        Your name, email address and account ID are not sent to OpenAI. Your description is sent as you typed it, so
        don’t put personal information in one.
      </P>

      <H2>Card scanner</H2>
      <P>
        The scanner uses your camera only while it is open, and only if you allow it. Google’s ML Kit software reads the
        card’s text on your device. The app doesn’t save the camera pictures or send them to anyone. ML Kit sends Google
        technical data about how it runs, such as your device’s model, the app’s version, an ID for your copy of the
        app, speed and errors.
      </P>

      <H2>Usage data</H2>
      <P>
        The app uses Google Analytics for Firebase to see how it is used and what to improve. This starts when the app
        opens. Once you sign in, it is tied to your account ID. Google Analytics receives:
      </P>
      <Ul>
        <li>
          <strong className={strongClass}>What you do in the app:</strong> the screens you open, the cards and sets you
          view, and actions such as making a deck, importing cards, using the scanner, rolling dice, or starting an AI
          deck. For a search, the number of results is sent but not what you typed.
        </li>
        <li>
          <strong className={strongClass}>Deck details:</strong> the format and number of cards. When you open a card
          from one of your decks, the name you gave the deck is sent too.
        </li>
        <li>
          <strong className={strongClass}>Your account:</strong> its ID, which method you signed in with, and whether
          you have MTGDB Pro. Your email address and name are not sent.
        </li>
        <li>
          <strong className={strongClass}>Purchase steps:</strong> seeing the MTGDB Pro screen and whether the purchase
          went through.
        </li>
        <li>
          <strong className={strongClass}>Device details:</strong> its model, operating system, language and screen
          size, the kind of network you are on, the app’s version, a random ID for your copy of the app, an approximate
          location that Google works out from your IP address, and your device’s advertising ID where the device makes
          it available.
        </li>
      </Ul>
      <P>The app has no switch that turns usage data off.</P>

      <H2>Crash reports</H2>
      <P>
        When the app crashes or hits an error, it sends a report to Firebase Crashlytics, a Google service, so we can
        fix the problem. A report contains the error, the part of the app’s code that was running, the screens and
        actions that led up to it, the app’s version, your device’s model and operating system, whether you have MTGDB
        Pro, and your account ID, or your random ID if you aren’t signed in. It is not meant to contain your name or
        email address.
      </P>

      <H2>Ads</H2>
      <P>
        The free version may show banner ads from Google AdMob. MTGDB Pro removes them. To load, choose and measure ads,
        Google’s ad software collects your device’s advertising ID where the device makes it available, other device
        details, your IP address, which gives an approximate location, and how you respond to the ad. Google may{' '}
        <a href="https://policies.google.com/technologies/partner-sites" className={linkClass}>
          use these to choose ads based on your interests
        </a>
        . We don’t send the ad service your email address, name, collection or decks.
      </P>
      <P>
        You can reset or delete your advertising ID, or limit ad tracking, in your device’s privacy settings. The app
        doesn’t ask iPhone users for permission to track, so it doesn’t get an iPhone’s advertising ID.
      </P>

      <H2>Purchases</H2>
      <P>
        MTGDB Pro is bought through Google Play or the App Store, which take the payment. We never see your card
        details. The app uses RevenueCat to keep track of purchases. It gives RevenueCat a random ID when the app first
        opens and your account ID once you sign in. RevenueCat also receives the store’s record of what you bought and
        when, the price, currency and store country, and basic details of your device and app version.
      </P>
      <P>
        We store with your account whether you have Pro, and the product, date and receipt number of the purchase. We
        also keep a log entry each time RevenueCat tells us about a purchase or refund, with your account ID, the
        product, the store and the transaction number.
      </P>

      <H2>Card images, prices and store links</H2>
      <P>
        The app downloads card images, rulings and card updates from Scryfall, and prices from TCGplayer. Those
        companies receive your IP address and which cards were asked for. The app doesn’t send them your account ID.
      </P>
      <P>
        If you tap a link to buy cards, your browser opens TCGplayer, and the link carries the cards you chose and a
        code that shows you came from MTGDB. We may earn a commission.
      </P>

      <H2>Stored on your device</H2>
      <P>
        The app keeps its card database, your settings, recent search results, card images, a copy of your collection
        and decks, your sign in, and the IDs that the analytics, crash, purchase and ad software create. Uninstalling
        the app removes them from an Android phone. An iPhone may keep your sign in.
      </P>
      <P>
        The app opens a file only when you choose one to import, and saves or shares a picture only when you ask it to.
        It can show a notification when new card sets have been downloaded. It doesn’t ask for your microphone, contacts
        or location.
      </P>

      <H2>Who receives your information</H2>
      <Ul>
        <li>
          <strong className={strongClass}>Google</strong> (Firebase, Google Cloud, Google Analytics, AdMob, ML Kit and
          sign in with Google): accounts, stored collections and decks, our servers, usage data, crash reports and ads.
        </li>
        <li>
          <strong className={strongClass}>
            <a href="https://openai.com/policies/privacy-policy/" className={linkClass}>
              OpenAI
            </a>
            :
          </strong>{' '}
          AI deck builder requests.
        </li>
        <li>
          <strong className={strongClass}>
            <a href="https://www.revenuecat.com/privacy/" className={linkClass}>
              RevenueCat
            </a>
            :
          </strong>{' '}
          purchase records.
        </li>
        <li>
          <strong className={strongClass}>Scryfall and TCGplayer:</strong> requests for card data, images and prices.
        </li>
        <li>
          <strong className={strongClass}>Apple,</strong> if you sign in with Apple or buy through the App Store.
        </li>
      </Ul>
      <P>
        Each handles the information under its own privacy terms. Apart from these, we don’t pass your information to
        anyone unless the law requires us to.
      </P>

      <H2>Children</H2>
      <P>
        The app isn’t meant for children under 13, and we don’t knowingly collect information from them. If you believe
        a child has given us information, email us and we will delete it.
      </P>

      <H2>How long we keep it</H2>
      <P>
        We keep your account, collection, decks and tags until you delete them or delete your account. Data stored under
        a random ID stays until you ask us to delete it. Our servers keep logs for finding faults. For an AI deck they
        note your account ID, the card you picked and the first 100 characters of your description. Google Cloud keeps
        those logs for a limited time and then deletes them. Google keeps usage data and crash reports for the periods
        set out in{' '}
        <a href="https://firebase.google.com/support/privacy" className={linkClass}>
          Firebase’s privacy terms
        </a>
        .
      </P>

      <H2 id="delete-account">Deleting your account and data</H2>
      <P>To delete your MTGDB account in the app:</P>
      <Ol>
        <li>
          Open <strong className={strongClass}>Settings</strong> and tap{' '}
          <strong className={strongClass}>Account</strong>.
        </li>
        <li>
          Tap <strong className={strongClass}>Delete Account</strong>.
        </li>
        <li>Confirm it’s you.</li>
      </Ol>
      <P>
        This permanently deletes your sign in, collection, decks, tags, life tracker, AI usage counts and Pro status,
        and asks RevenueCat to delete its record of you. It can’t be undone, and MTGDB Pro can’t be restored afterwards.
      </P>
      <P>
        These are not removed when you delete your account in the app: our purchase log, the usage data and crash
        reports already sent to Google, and anything stored earlier under a random ID.
      </P>
      <P>
        To have those deleted, or if you no longer have the app or never made an account, email{' '}
        <a href="mailto:support@briarebrothers.com" className={linkClass}>
          support@briarebrothers.com
        </a>
        . Write from the address on your account and include the Support ID shown on the app’s Account screen if you
        can. We will delete what we can match to you within 30 days.
      </P>

      <H2>Your rights</H2>
      <P>
        You can see your collection, decks and account details in the app. You can ask us for a copy of the information
        we hold about you, or ask us to correct or delete it, by emailing the address below. If you live in the European
        Economic Area or the United Kingdom, you can also object to how we use your information or ask us to limit it,
        and you can complain to your data protection authority.
      </P>

      <H2>Changes to this policy</H2>
      <P>
        If the app changes in a way that affects this policy, we will update this page and the effective date above. Use
        of the app is also covered by its{' '}
        <a href="/mtgdb/terms-of-service" className={linkClass}>
          Terms of Service
        </a>
        .
      </P>

      <H2>Contact</H2>
      <P>
        Questions about this policy go to Briare Brothers at{' '}
        <a href="mailto:support@briarebrothers.com" className={linkClass}>
          support@briarebrothers.com
        </a>
        .
      </P>
    </article>
  );
}
