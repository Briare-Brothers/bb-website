import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Pinpoint Privacy Policy',
  description:
    'Privacy policy for Pinpoint, the live wallpaper for Android by Briare Brothers. The app sends crash reports to Sentry and usage data to Google Analytics for Firebase, and a “Share anonymous usage data” switch turns both off. Google Play handles its optional in-app purchase, and RevenueCat keeps track of sales for us.',
  alternates: {
    canonical: 'https://www.briarebrothers.com/pinpoint/privacy-policy',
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
      <p className="text-xs uppercase tracking-[0.2em] text-zinc-600 mb-4">Pinpoint</p>
      <h1 className="text-4xl md:text-6xl font-black tracking-tighter mb-3">
        <span className="gradient-text">Privacy Policy</span>
      </h1>
      <p className="text-zinc-400">Pinpoint live wallpaper for Android</p>
      <p className="text-sm text-zinc-600 mt-1 mb-10">Effective January 1, 2027</p>

      <p className="border-l-2 border-blue-500 pl-5 py-1 text-zinc-300 leading-relaxed">
        <strong className={strongClass}>The short version:</strong> Pinpoint sends a crash report from your phone when
        something goes wrong, and usage data: how long the wallpaper is on screen each day, which settings you choose,
        and which of the app’s screens you open. Both carry a random ID for your copy of the app instead of anything
        that names you, and one switch, “Share anonymous usage data” at the bottom of the settings screen, turns both
        off. Nothing the app sends includes your name, contacts, precise location or advertising ID. The app has no ads
        or accounts, and we never sell your information. Google Play handles the optional in-app purchase. It tells
        RevenueCat, the service we use to keep track of sales, about each one, without your name or payment details. Two
        optional features are off until you turn them on: Move to Music needs the microphone permission, and Pulse on
        Notifications needs Notification access. Both work entirely on your phone, and no sound and nothing from a
        notification is kept or sent.
      </p>

      <H2>Who we are</H2>
      <P>
        Pinpoint (“the app”) is an Android live wallpaper of a board of metal pins that press in under your finger and spring back, published by Briare Brothers (“we”, “us”) under the package name{' '}
        <code className="px-1.5 py-0.5 rounded-md bg-white/[0.06] border border-white/[0.06] font-mono text-[0.9em] text-zinc-200">
          com.briarebrothers.pinpoint
        </code>
        . This policy describes version 1.0 of the app and explains what it does with information on your device. It
        covers the app only, not our website and not Google Play.
      </P>

      <H2>Information we collect</H2>
      <P>
        The app collects crash and error reports, which it sends to Sentry, the crash-reporting service we use, and
        usage data, which it sends to Google Analytics for Firebase. They’re described under “Crash reports” and “Usage
        data” below. The app has:
      </P>
      <Ul>
        <li>no user accounts or sign-in;</li>
        <li>no advertising and no advertising ID;</li>
        <li>no server of its own.</li>
      </Ul>

      <H2>Crash reports</H2>
      <P>
        When the app crashes, stops responding or runs into an error, it sends a report to Sentry so we can find and fix
        the problem. If your phone is offline at the time, or Android isn’t letting the wallpaper use the network, the
        report waits on your phone. It’s sent the next time the wallpaper is on screen and online. A report contains:
      </P>
      <Ul>
        <li>
          <strong className={strongClass}>The error:</strong> what went wrong, which part of the app’s code was running,
          and the app’s recent warning and error messages, which describe problems such as a setting that couldn’t be
          read or a graphics feature the phone doesn’t support.
        </li>
        <li>
          <strong className={strongClass}>App details:</strong> the app’s version, the permissions it has, how much
          memory it was using and when it started.
        </li>
        <li>
          <strong className={strongClass}>Device details:</strong>
          <ul className="mt-2 list-[circle] pl-6 space-y-1">
            <li>the phone’s make and model, Android version, processor and graphics chip;</li>
            <li>its memory and storage, total and free;</li>
            <li>its screen size and orientation;</li>
            <li>the battery level, its temperature, and whether the phone is charging;</li>
            <li>whether the phone is on Wi-Fi or mobile data;</li>
            <li>the language, the time zone, and whether the phone is rooted.</li>
          </ul>
        </li>
        <li>
          <strong className={strongClass}>A random install ID</strong> that the app creates the first time it runs. It
          lets us tell how many phones a problem affects. It isn’t linked to your name, your Google account or your
          advertising ID. Clearing the app’s data deletes it, and so does uninstalling the app, unless Android’s
          backup puts the app’s data back when you reinstall it (see “Settings stored on your device”).
        </li>
        <li>
          <strong className={strongClass}>An approximate location:</strong> Sentry works out the country, and
          sometimes the city, from the IP address the report comes from. The IP address itself isn’t saved with the
          report.
        </li>
      </Ul>
      <P>
        Reports never include your name, email address, contacts, files, photos, precise location, advertising ID,
        payment details or screenshots, any sound, anything from your notifications, or anything you do in other apps.
      </P>
      <P>
        We use crash reports only to find and fix problems in the app. We don’t sell them or use them for advertising,
        and apart from Sentry, nobody receives them. Reports are encrypted on their way to Sentry. Sentry stores them
        for us in the United States under its{' '}
        <a href="https://sentry.io/privacy/" className={linkClass}>
          privacy policy
        </a>
        , and deletes them automatically after its retention period, which is at most 90 days. Turning off “Share
        anonymous usage data” also turns crash reports off, as described under “Turning usage data and crash reports
        off” below.
      </P>

      <H2>Usage data</H2>
      <P>
        The app also sends usage data. It tells us how many phones use the wallpaper, how long it’s on screen and which
        settings people choose, so we know what to improve. The app sends it to Google Analytics for Firebase, the
        analytics service we use. Outside the European Economic Area (EEA) and the United Kingdom, the “Share anonymous
        usage data” switch starts on, and you can turn it off at any time. In the EEA and the UK it starts off: the
        first time you open the app or the wallpaper’s settings, the app asks whether you want to share usage data and
        crash reports, and it sends neither until you agree or turn the switch on. If you close the question without
        answering, it asks again another time. To tell where your phone is, the app checks your SIM card’s country,
        your mobile network’s country, your time zone and your phone’s language, on the phone itself, without sending
        them anywhere. If it can’t tell, the switch starts off and the app asks in the same way. Usage data includes:
      </P>
      <Ul>
        <li>
          <strong className={strongClass}>A daily summary:</strong> for each day the wallpaper was used, how many minutes
          it was on screen, how many times it appeared, how many times you changed a setting, and whether it was your
          home screen wallpaper. It’s sent the next time the wallpaper runs on a later day.
        </li>
        <li>
          <strong className={strongClass}>Your settings:</strong> with each daily summary, the value of each choice on
          the settings screen (Finish, Pin Color, Pin Size, Move With Your Phone, Settle In When You Come Back, Move to Music, Pulse on Notifications, Battery Saver and Smoother Touch), and whether you have unlocked the paid finishes. For Move to Music and Pulse on Notifications this is only whether the switch is on.
        </li>
        <li>
          <strong className={strongClass}>Wallpaper changes:</strong> when you set Pinpoint as your live wallpaper, or
          replace it with another one.
        </li>
        <li>
          <strong className={strongClass}>The app’s own screens:</strong> when you open the app’s launcher screen,
          settings screen or unlock screen, and for how long. On the unlock screen, also when you start a purchase and
          which product you chose, and whether the purchase went through, was cancelled or was restored from an earlier
          one. Google Analytics also records each completed purchase with the product, its price and currency.
        </li>
        <li>
          <strong className={strongClass}>Details Google Analytics adds:</strong> a random app-instance ID that Google
          Analytics creates for your copy of the app, when the app was first opened, the app’s version, the phone’s make,
          model and Android version, its language and screen size, how the app was installed (for example from Google
          Play), and an approximate location (country, region and city), which Google works out from the IP address the
          data comes from. Google Analytics doesn’t store the IP address.
        </li>
      </Ul>
      <P>
        Usage data never includes your name, email address, Google account, contacts, files, photos, precise location,
        advertising ID or payment details, any sound, anything from your notifications, or anything you do in other apps. The app doesn’t request the advertising ID
        permission, and Google Analytics’ advertising features are off.
      </P>
      <P>
        We use usage data only to understand how the wallpaper is used and to improve it. We don’t sell it or use it
        for advertising. Google processes it for us under the{' '}
        <a href="https://business.safety.google/adsprocessorterms/" className={linkClass}>
          Google Ads Data Processing Terms
        </a>
        , which are the terms that cover Google Analytics, and we have turned off the settings that would let Google
        use it for its own purposes. We also copy it into our own database on Google Cloud, stored in the United
        States, to make our reports. It’s encrypted on its way to Google. Google Analytics keeps it for at most 14
        months, and we delete our copy after at most 14 months. Reports we make from it keep only totals, such as how
        many phones used the wallpaper in a week.
      </P>

      <H2>Turning usage data and crash reports off</H2>
      <P>
        Turning off “Share anonymous usage data” stops usage data and crash reports together: the app stops counting and
        sends nothing more to Google Analytics or to Sentry, and crash reports waiting on your phone stay unsent. Turning
        it back on starts both again, though some crash reports only start again after the app next restarts. Turning it off doesn’t delete what was already sent; “Your rights and deleting your
        data” below says how to ask us to.
      </P>

      <H2>Settings stored on your device</H2>
      <P>
        The app remembers the choices you make on its settings screen: the finish, the pin color and the pin size, the Move With Your Phone, Settle In When You Come Back, Move to Music, Pulse on Notifications, Battery Saver and Smoother Touch settings, and whether you have unlocked the paid finishes. These choices are saved in the app’s private storage on your device,
        and they are removed when you clear the app’s data or uninstall the app. If Android’s backup is on for
        the app, Android may keep a copy and put it back when you reinstall the app. They stay on your phone, except that
        the app sends them with the daily summary while “Share anonymous usage data” is on, as described under “Usage
        data” above.
      </P>
      <P>
        The same private storage holds the random install ID, any crash reports waiting to be sent, the day’s usage
        counts until they’re sent, and the app-instance ID Google Analytics created. Clearing the app’s data or
        uninstalling the app removes them too, and the app then gets new IDs, unless Android’s backup puts them back
        when you reinstall it.
      </P>

      <H2>Device features the app uses</H2>
      <Ul>
        <li>
          <strong className={strongClass}>Motion sensors.</strong> To lean the board and run the light over the pins as you tilt your phone, the app reads the phone’s motion sensors. They are on only while the wallpaper is on screen and Move With Your Phone is on. The readings are used in real time on your phone and are not recorded or sent.
        </li>
        <li>
          <strong className={strongClass}>Sound your phone is playing (optional).</strong> Move to Music is off until you turn it on. The app first explains why, and then Android asks for the microphone permission, which it requires before an app can measure the sound the phone is playing. While the wallpaper is on screen, the app measures how loud the low, middle and high notes are, so that the pins can ripple in time. The measurements are used at once on your phone. No sound is recorded, kept or sent. Turn Move to Music off, or take the permission away in Android’s settings, to stop it.
        </li>
        <li>
          <strong className={strongClass}>Notifications (optional).</strong> Pulse on Notifications is off until you turn it on. The app first explains why, and then opens Android’s Notification access page, where you decide. Android’s permission would let an app read notifications. This app uses it only to notice that a new notification has arrived, so that a ring can ripple down the pins. To count each one once, it uses details Android attaches to it, such as whether it’s ongoing and Android’s internal key for it, which are held in memory only while the notification is showing. It doesn’t read the text, the title or the sender, and nothing about your notifications is saved or sent. You can take the access away at any time in Android’s settings.
        </li>
        <li>
          <strong className={strongClass}>Battery.</strong> The app reads the battery level, whether the phone is charging and whether Android’s battery saver is on. While you charge, the pins show the battery level, and Battery Saver slows the wallpaper down when the battery is low. These readings are used in real time and are not recorded. Separately, a crash report includes the battery level, its temperature and whether the phone is charging at the time of the crash.
        </li>
        <li>
          <strong className={strongClass}>Touch.</strong> Touching your home screen presses the pins in. Touches are handled on the device and are not recorded.
        </li>
      </Ul>

      <H2>In-app purchases</H2>
      <P>
        An optional one-time purchase supports the app and unlocks seven more finishes for the pins: Gold, Rose gold, Gunmetal, Neon, Sunset, Aurora and Your color. You choose what to pay from several prices, and any of them unlocks the same
        things. Google Play processes the purchase: the app never sees your payment details. The app asks Google Play on
        your phone which of its products you have bought, so that everything stays unlocked after a reinstall. Google’s
        handling of purchases is described in the{' '}
        <a href="https://policies.google.com/privacy" className={linkClass}>
          Google Privacy Policy
        </a>
        .
      </P>
      <P>
        We use RevenueCat to keep track of sales. When you buy something, or a purchase is refunded, Google Play tells
        RevenueCat which product it was, when, the price and currency, the country, and Google’s order number and
        purchase code. RevenueCat files it under a random ID, and we copy the sale, without that ID, into our own sales
        records on Google Cloud. Neither RevenueCat nor we receive your name, email address or payment details this way.
        RevenueCat keeps these records for us as our service provider, under its{' '}
        <a href="https://www.revenuecat.com/privacy/" className={linkClass}>
          privacy policy
        </a>
        .
      </P>
      <P>
        The app itself sends RevenueCat nothing and includes none of its code. The “Share anonymous usage data” switch
        doesn’t affect these records, because they come from Google Play and not from the app.
      </P>

      <H2>Permissions</H2>
      <P>
        The app requests two of Android’s standard permissions, internet access and seeing whether the phone is online,
        which Google Play’s in-app purchases, crash reports and usage data use. It also requests Google Play’s billing
        permission for the purchase, private permissions that Android requires for the app’s own wallpaper service, and
        two permissions for Google Analytics: one to keep the phone awake for a moment so it can finish sending, and
        Google Play’s install referrer permission, which lets it ask Google Play how the app was installed. For Move to Music it declares the microphone permission and one that Android needs for measuring the sound being played, and for Pulse on Notifications it can be given Notification access. Neither is asked for unless you turn that feature on, and the rest of the app works without them. The app requests no permission that gives access to your contacts, location, camera or files.
      </P>

      <H2>Third parties</H2>
      <P>
        The app is distributed through Google Play. Google may collect information about downloads, installs, purchases
        and crashes under its own privacy policy. The app includes Sentry and Google Analytics for Firebase, described
        under “Crash reports” and “Usage data” above, which handle data for us as our service providers. The app is
        built with the Unity engine, with Unity’s analytics, crash reporting, performance reporting and hardware
        statistics switched off, so it sends Unity nothing. Google Play also sends records of sales to RevenueCat,
        another service provider of ours, as described under “In-app purchases” above. We share nothing with other
        companies.
      </P>

      <H2>Children</H2>
      <P>
        The app collects nothing from anyone beyond the crash reports and usage data described above. These contain no
        name, contact details or advertising ID, whoever is using the phone.
      </P>

      <H2>Your rights and deleting your data</H2>
      <P>
        We hold three kinds of information: crash reports, which Sentry deletes after at most 90 days, usage data, which
        we delete after at most 14 months, and records of sales, described under “In-app purchases” above, which we keep
        until you ask us to delete them. None of them contains your name or contact details, so we usually can’t tell
        which records came from you. If you email us your phone’s model and roughly when you used the app or when it
        crashed, we will delete the matching crash reports and usage data within 30 days. If you email us the order
        number from your Google Play receipt, we will delete that sale from RevenueCat and our copy of it within 30
        days. We keep the sales reports that Google sends us for our accounts. To stop sending crash reports and usage
        data, turn off “Share anonymous usage data” in the settings. To remove the settings, IDs, usage counts and
        waiting reports stored on your device, clear the app’s data in Android’s settings or uninstall the app. If
        Android’s backup is on for the app, Android may put them back when you reinstall it.
      </P>

      <H2>Changes to this policy</H2>
      <P>
        If the app ever changes in a way that affects this policy, we will update this page and the effective date
        above. Use of the app is also covered by its{' '}
        <a href="/pinpoint/terms-of-service" className={linkClass}>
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
