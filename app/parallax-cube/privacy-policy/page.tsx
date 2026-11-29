import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Parallax Cube Privacy Policy',
  description:
    'Privacy policy for Parallax Cube, the live wallpaper for Android by Briare Brothers. The app sends usage data, crash reports and settings requests to Google Firebase, and Google Play handles its in-app purchases.',
  alternates: {
    canonical: 'https://www.briarebrothers.com/parallax-cube/privacy-policy',
  },
};

const linkClass = 'text-blue-400 hover:text-blue-300 underline underline-offset-4 decoration-blue-400/40 transition-colors';
const strongClass = 'text-white font-semibold';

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

function Ul({ children }: { children: React.ReactNode }) {
  return <ul className="mb-4 list-disc pl-6 space-y-2 text-zinc-400 leading-relaxed">{children}</ul>;
}

export default function PrivacyPolicyPage() {
  return (
    <article className="max-w-3xl mx-auto px-6 pt-16 pb-24 md:pt-24">
      <p className="text-xs uppercase tracking-[0.2em] text-zinc-600 mb-4">Parallax Cube</p>
      <h1 className="text-4xl md:text-6xl font-black tracking-tighter mb-3">
        <span className="gradient-text">Privacy Policy</span>
      </h1>
      <p className="text-zinc-400">Parallax Cube live wallpaper for Android</p>
      <p className="text-sm text-zinc-600 mt-1 mb-10">Effective November 28, 2026</p>

      <p className="border-l-2 border-blue-500 pl-5 py-1 text-zinc-300 leading-relaxed">
        <strong className={strongClass}>The short version:</strong> Parallax Cube sends Google Firebase usage data,
        such as when the wallpaper starts and which settings you choose, and a crash report when something goes wrong,
        along with standard details about your phone. Firebase identifies your copy of the app by random IDs, and where
        Android makes it available, Google Analytics also collects your phone’s advertising ID. Nothing the app sends
        includes your name, contacts, precise location or payment details. The app has no ads or accounts, and we never
        sell your information. Google Play handles the optional in-app purchases.
      </p>

      <H2>Who we are</H2>
      <P>
        Parallax Cube (“the app”) is an Android live wallpaper published by Briare Brothers (“we”, “us”) as Space Cadet
        Apps, under the package name{' '}
        <code className="px-1.5 py-0.5 rounded-md bg-white/[0.06] border border-white/[0.06] font-mono text-[0.9em] text-zinc-200">
          com.space.parallaxcube
        </code>
        . This policy explains what the app does with information on your device. It covers the app only, not our
        website and not Google Play.
      </P>

      <H2>Information we collect</H2>
      <P>
        The app includes three Google services: Google Analytics for Firebase, Firebase Crashlytics and Firebase Remote
        Config. What each one sends is described under “Usage data”, “Crash reports” and “Remote Config” below. The app
        has:
      </P>
      <Ul>
        <li>no user accounts or sign-in;</li>
        <li>no advertising;</li>
        <li>no server of its own.</li>
      </Ul>

      <H2>Usage data</H2>
      <P>
        The app sends usage data to Google Analytics for Firebase, the analytics service we use. It tells us how many
        phones use the wallpaper and which settings people choose, so we know what to improve. Usage data includes:
      </P>
      <Ul>
        <li>
          <strong className={strongClass}>Wallpaper use:</strong> when the wallpaper starts.
        </li>
        <li>
          <strong className={strongClass}>Your settings:</strong> the new value each time a setting the app saves
          changes while its settings screen is open. That covers the cube color, springiness, invert gyroscope and the
          double-tap action, whether you have unlocked the app, and two touch-sensitivity values Android reports for
          your screen.
        </li>
        <li>
          <strong className={strongClass}>The app’s own screens and purchases:</strong> when you open the app’s
          screens, and each completed in-app purchase with the product, its price and currency.
        </li>
        <li>
          <strong className={strongClass}>Details Google Analytics adds:</strong> a random app-instance ID that Google
          Analytics creates for your copy of the app, when the app was first opened, the app’s version, the phone’s make,
          model and Android version, its language and screen size, and an approximate location (country, region and
          city), which Google works out from the IP address the data comes from. Where Android makes it available,
          Google Analytics also collects the phone’s advertising ID. You can reset it, or on newer versions of Android
          delete it, in Android’s settings.
        </li>
      </Ul>
      <P>
        Usage data never includes your name, email address, Google account, contacts, files, photos, precise location
        or payment details, or anything you do in other apps.
      </P>

      <H2>Crash reports</H2>
      <P>
        When the app crashes, it sends a report to Firebase Crashlytics so we can find and fix the problem. If your
        phone is offline at the time, the report waits on your phone and is sent the next time the app runs. A report
        contains:
      </P>
      <Ul>
        <li>
          <strong className={strongClass}>The error:</strong> what went wrong, which part of the app’s code was running,
          and the app’s recent activity before the crash, such as the screens opened and the settings changed.
        </li>
        <li>
          <strong className={strongClass}>App and device details:</strong> the app’s version; the phone’s make, model
          and Android version; its orientation and battery level; how much of its memory and storage was in use; and
          whether the phone is rooted.
        </li>
        <li>
          <strong className={strongClass}>A random installation ID</strong> that Crashlytics creates for your copy of the
          app, which lets us tell how many phones a problem affects.
        </li>
      </Ul>
      <P>
        Reports never include your name, email address, contacts, files, photos, precise location, payment details or
        screenshots, or anything you do in other apps.
      </P>

      <H2>Remote Config</H2>
      <P>
        Firebase Remote Config lets us change some of the app’s behavior without releasing an update. When it checks
        Google for new settings, it sends a random installation ID, the app’s version, and the phone’s Android version,
        language, country setting and time zone.
      </P>

      <H2>How the data is used and kept</H2>
      <P>
        We use usage data and crash reports only to understand how the wallpaper is used, to improve it, and to find and
        fix problems. We don’t sell them or use them for advertising, and apart from Google, nobody receives them. They
        are encrypted on their way to Google, which processes them for us under the terms described on{' '}
        <a href="https://firebase.google.com/support/privacy" className={linkClass}>
          Firebase’s privacy page
        </a>{' '}
        and in the{' '}
        <a href="https://policies.google.com/privacy" className={linkClass}>
          Google Privacy Policy
        </a>
        . Crashlytics keeps crash reports for 90 days, and Google Analytics keeps usage data linked to an app-instance
        ID for at most 14 months.
      </P>
      <P>The app has no setting to turn usage data or crash reports off. Uninstalling the app stops them.</P>

      <H2>Settings stored on your device</H2>
      <P>
        The app remembers the choices you make on its settings screen: the cube color, springiness, invert gyroscope and
        the double-tap action, and whether you have unlocked the app. It also saves two touch-sensitivity values Android
        reports for your screen, which help it tell taps from swipes. These are saved in the app’s private storage on
        your device, and they are removed when you clear the app’s data or uninstall the app. They stay on your phone,
        except that the app sends them to Google Analytics as described under “Usage data” above.
      </P>
      <P>
        The same private storage holds the IDs the Firebase services create and any crash reports waiting to be sent.
        Clearing the app’s data or uninstalling the app removes them too, and the app then gets new IDs.
      </P>

      <H2>Device features the app uses</H2>
      <Ul>
        <li>
          <strong className={strongClass}>Gyroscope.</strong> The app reads the gyroscope to tilt the cube as you move
          your phone. The Springiness and Invert Gyroscope settings change how it responds. The readings are used in
          real time and are not recorded.
        </li>
        <li>
          <strong className={strongClass}>Home screen scrolling.</strong> The app reads how far you have scrolled between
          home screen pages, to move the cube as you swipe. This is used in real time and is not recorded.
        </li>
        <li>
          <strong className={strongClass}>Touch.</strong> Depending on the double-tap setting, a double tap on your home
          screen changes the cube’s color or opens the settings screen. Touches are handled on the device and are not
          recorded.
        </li>
      </Ul>

      <H2>In-app purchases</H2>
      <P>
        An optional one-time purchase unlocks the colors beyond White and Black, and the app may also offer optional
        purchases that support its development. Google Play processes every purchase: the app never sees your payment
        details. Google Analytics records completed purchases as described under “Usage data” above. Google’s handling
        of purchases is described in the{' '}
        <a href="https://policies.google.com/privacy" className={linkClass}>
          Google Privacy Policy
        </a>
        .
      </P>

      <H2>Permissions</H2>
      <P>
        The app requests two of Android’s standard permissions, internet access and seeing whether the phone is online,
        which Google Play’s in-app purchases and the Firebase services use. It also requests permission to keep the
        phone awake for a moment, so that Google Analytics can finish sending; Google Play’s billing permission for the
        purchases; permission to receive multicast traffic on Wi-Fi; and private permissions that Android requires for
        the app’s own wallpaper service. The wallpaper doesn’t look for or talk to other devices on your network. The
        app requests no permission that gives access to your contacts, location, camera, microphone or files.
      </P>

      <H2>Third parties</H2>
      <P>
        The app is distributed through Google Play. Google may collect information about downloads, installs, purchases
        and crashes under its own privacy policy. The app includes Google Analytics for Firebase, Firebase Crashlytics
        and Firebase Remote Config, described above, which handle data for us as our service providers.
      </P>
      <P>
        The app is built with the Unity engine. Unity’s analytics, crash reporting and performance reporting are
        switched off, but the build’s hardware statistics option is on, so the Unity engine may send Unity Technologies
        anonymous details about the phone’s hardware, such as its model, processor, graphics chip, memory and Android
        version, under{' '}
        <a href="https://unity.com/legal/privacy-policy" className={linkClass}>
          Unity’s privacy policy
        </a>
        . We share nothing with other companies.
      </P>

      <H2>Children</H2>
      <P>
        The app isn’t directed at children. It sends the usage data and crash reports described above whoever is using
        the phone, and none of it includes a name or contact details. If you believe a child has used the app and want
        its data deleted, contact us as described below.
      </P>

      <H2>Your rights and deleting your data</H2>
      <P>
        Google holds the usage data and crash reports for us. They are linked to random IDs, not to your name or contact
        details, so we usually can’t tell which records came from you. If you email us your phone’s model and roughly
        when you used the app or when it crashed, we will delete whatever matching data we can identify within 30 days.
        To stop sending data, uninstall the app. To remove the settings, IDs and waiting reports stored on your device,
        clear the app’s data in Android’s settings or uninstall the app.
      </P>

      <H2>Changes to this policy</H2>
      <P>
        If the app ever changes in a way that affects this policy, we will update this page and the effective date
        above. Use of the app is also covered by its{' '}
        <a href="/parallax-cube/terms-of-service" className={linkClass}>
          Terms of Service
        </a>
        .
      </P>

      <H2>Contact</H2>
      <P>
        Questions about this policy go to Briare Brothers at{' '}
        <a href="mailto:hello@briarebrothers.com" className={linkClass}>
          hello@briarebrothers.com
        </a>{' '}
        or through{' '}
        <a href="https://briarebrothers.com" className={linkClass}>
          briarebrothers.com
        </a>
        .
      </P>
    </article>
  );
}
