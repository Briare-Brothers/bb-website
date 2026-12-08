import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'ChefAide Privacy Policy',
  description:
    'Privacy policy for ChefAide, the AI recipe app for Android and iOS by Briare Brothers: what the app stores with your account, what it sends to its AI, analytics, advertising and purchase services, and how to delete your account and data.',
  alternates: {
    canonical: 'https://www.briarebrothers.com/chefaide/privacy-policy',
  },
};

const linkClass = 'text-blue-400 hover:text-blue-300 underline underline-offset-4 decoration-blue-400/40 transition-colors';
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

export default function PrivacyPolicyPage() {
  return (
    <article className="max-w-3xl mx-auto px-6 pt-16 pb-24 md:pt-24">
      <p className="text-xs uppercase tracking-[0.2em] text-zinc-600 mb-4">ChefAide</p>
      <h1 className="text-4xl md:text-6xl font-black tracking-tighter mb-3">
        <span className="gradient-text">Privacy Policy</span>
      </h1>
      <p className="text-zinc-400">ChefAide AI recipe app for Android and iOS</p>
      <p className="text-sm text-zinc-600 mt-1 mb-10">Effective December 8, 2026</p>

      <p className="border-l-2 border-blue-500 pl-5 py-1 text-zinc-300 leading-relaxed">
        <strong className={strongClass}>The short version:</strong> ChefAide needs an account. It keeps your email
        address, your name, your recipes and your chats on our servers so the app can show them to you. What you type
        is sent to AI services (Anthropic, OpenAI and Google) so they can write your recipes. The app sends usage
        data to Mixpanel under your account ID, without your email address or name, and it sends usage data and crash
        reports to Google. If you watch an ad to unlock a recipe, Google’s ad service collects data too. You can
        delete your account, and
        everything stored in it, from the app’s settings.
      </p>

      <H2>Who we are</H2>
      <P>
        ChefAide (“the app”) is a recipe app for Android and iOS that writes recipes with AI and changes them as you
        chat. It is published by Briare Brothers (“we”, “us”) as Space Cadet Apps, under the app ID{' '}
        <code className="px-1.5 py-0.5 rounded-md bg-white/[0.06] border border-white/[0.06] font-mono text-[0.9em] text-zinc-200">
          com.space.chefaide
        </code>
        . This policy explains what the app and the servers behind it do with information about you. It doesn’t cover
        our website, the App Store or Google Play.
      </P>
      <P>
        It describes the rebuilt app, the one with recipe chat and the ChefAide Pro subscription. The older ChefAide
        app, last updated on the App Store in September 2023 and on Google Play in February 2024, is covered by the{' '}
        <a href="https://spacecadetapps.com/chefaide/privacy_policy.html" className={linkClass}>
          earlier privacy policy
        </a>
        .
      </P>

      <H2>Your account</H2>
      <P>
        You need an account to use the app. You can create one with an email address and a password, with Google, or
        with Apple where the app offers it. The account is held by Firebase Authentication, a Google service. It
        stores:
      </P>
      <Ul>
        <li>
          <strong className={strongClass}>Your email address.</strong> If you sign in with Apple and choose to hide
          your email, we get the relay address Apple creates instead.
        </li>
        <li>
          <strong className={strongClass}>Your name,</strong> if Google or Apple passes it on or you enter one under{' '}
          <strong className={strongClass}>Settings › Profile</strong>, and the link to your Google profile picture if
          you sign in with Google.
        </li>
        <li>
          <strong className={strongClass}>Your password,</strong> if you signed up with one. Firebase stores it in a
          scrambled form that we can’t read.
        </li>
        <li>
          <strong className={strongClass}>Sign-in details:</strong> a random account ID, which sign-in method you use,
          when the account was created and when you last signed in.
        </li>
      </Ul>
      <P>
        Firebase sends the email that confirms your address and, if you ask for one, the email that resets your
        password. Those are the only emails the app sends.
      </P>

      <H2>Your recipes and chats</H2>
      <P>
        The app stores these with your account so they’re there when you come back, on any device you sign in on:
      </P>
      <Ul>
        <li>
          <strong className={strongClass}>Recipes:</strong> the title, description, ingredients, steps, times, tags,
          dietary labels and estimated calories, the request you typed to get the recipe, and the earlier versions the
          app keeps as you change it. For a recipe imported from a link, the link too.
        </li>
        <li>
          <strong className={strongClass}>Conversations:</strong> the messages you send and the app’s replies,
          including the chat about changes on a recipe’s own page.
        </li>
        <li>
          <strong className={strongClass}>Recipe pictures.</strong> The app makes pictures for recipes with AI and
          stores them for you.
        </li>
        <li>
          <strong className={strongClass}>Counts and limits:</strong> how many recipes you have created and imported,
          how many of your free recipes you have used, how many times each recipe has been changed, and daily and
          monthly totals of how much AI work your account has used. The app uses these to apply the limits described
          in its{' '}
          <a href="/chefaide/terms-of-service" className={linkClass}>
            Terms of Service
          </a>
          .
        </li>
      </Ul>
      <P>
        They are kept in Cloud Firestore and Cloud Storage, which are Google Cloud services, in the United States, and
        they are encrypted on the way there and while stored. Recipes and conversations can be read only by someone
        signed in to your account. Other people who use the app can’t see them. Each recipe picture is loaded through
        a long web link that is made to be impossible to guess and that works without signing in. The app doesn’t show
        you that link or share it.
      </P>

      <H2>What is sent to the AI</H2>
      <P>
        When you ask for a recipe, change one, ask a cooking question or ask for ideas, our server sends the text
        involved to an AI service and gets the answer back. That text is:
      </P>
      <Ul>
        <li>your message, and the earlier messages in the same conversation;</li>
        <li>the recipe you are changing;</li>
        <li>your units setting (imperial or metric, Fahrenheit or Celsius).</li>
      </Ul>
      <P>
        The same services also name your conversations and help read recipes you import. We use Anthropic and OpenAI
        for text, and Google for recipe pictures. We may move a task from one of these three to another. Your name,
        email address and account ID are not sent with these requests. Your message is sent as you typed it, so don’t
        put personal or confidential information in one.
      </P>
      <P>
        A recipe picture is made from a short description of the finished dish. The AI writes that description along
        with the recipe. For an imported recipe, it is built from the recipe’s title and description.
      </P>
      <P>
        When you paste a link to a recipe, our server fetches that page, so the website receives a request from our
        server and not from your phone. If the page doesn’t mark up its recipe in a way the server can read directly,
        the page’s text is sent to the AI service to pick the recipe out.
      </P>

      <H2>Usage data</H2>
      <P>
        The app sends usage data to Mixpanel, the analytics service we use to see how the app is used and what to
        improve. It starts when the app opens. Before you sign in it is tied to a random ID. Once you sign in, it is
        tied to your account. Mixpanel receives:
      </P>
      <Ul>
        <li>
          <strong className={strongClass}>Your account:</strong> its ID, when it was created and when you last signed
          in, and, once you buy or restore ChefAide Pro, that you have Pro and which plan. Your email address and name
          are not sent.
        </li>
        <li>
          <strong className={strongClass}>What you do in the app:</strong> opening it, the welcome screens you see,
          signing up, in and out and which method you used, the tabs you open, opening the settings, and starting,
          opening and deleting conversations. When you send a chat message, its length is sent but not its text. If
          signing up, signing in, a purchase or a restore fails, a short code for the kind of failure is sent, such as
          the one for a wrong password or a network problem. The error’s own text is not sent.
        </li>
        <li>
          <strong className={strongClass}>Your recipes:</strong> the recipe’s ID when you view a recipe, delete one or
          undo the deletion, change one on its own page, or unlock one with an ad or a subscription. With a change,
          which kind it is and, if you typed the request, how long it is. A recipe’s title and the text of your request are not
          sent.
        </li>
        <li>
          <strong className={strongClass}>Subscription steps:</strong> seeing the subscription screen, the plan you
          pick and its price, and whether a purchase or a restore went through.
        </li>
        <li>
          <strong className={strongClass}>Details Mixpanel adds:</strong> your device’s model and operating system,
          the app’s version, and an approximate location (city, region and country) that Mixpanel works out from your
          IP address.
        </li>
      </Ul>
      <P>
        The app also includes Google Analytics for Firebase. We don’t send it anything of our own, but it collects its
        standard data: a random ID for your copy of the app, when the app was first opened, how often and for how long
        it is used, its version, your device’s model, operating system and language, an approximate location that
        Google works out from your IP address, and your device’s advertising ID where the device makes it available.
      </P>
      <P>
        The app has no switch that turns usage data off. To have what Mixpanel holds about you deleted, see “Deleting
        your account and data” below.
      </P>

      <H2>Crash reports</H2>
      <P>
        When the app crashes or hits an error, it sends a report to Firebase Crashlytics, a Google service, so we can
        find and fix the problem. A report contains the error and the part of the app’s code that was running, the
        app’s version, your device’s model and operating system, how much memory and storage were free, and a random
        ID for your copy of the app. It doesn’t contain your name, email address or account ID.
      </P>

      <H2>Ads</H2>
      <P>
        The app has no banner ads. On a free account, once your free recipes are used up, a new recipe is locked until
        you watch a video ad or subscribe. The ads come from Google AdMob. The app sends Google no ad request until
        Google’s consent check has run. Where the law requires your consent, for example in the European Economic
        Area, the United Kingdom and Switzerland, the app shows Google’s consent form first, and you can change your
        answer later under <strong className={strongClass}>Settings › Ad privacy choices</strong>, which appears where
        a consent choice applies.
      </P>
      <P>
        When the app loads or shows an ad, Google’s ad software collects your device’s advertising ID (on an iPhone,
        only if you have allowed the app to track), other device details, your IP address, which gives an approximate
        location, and how you respond to the ad. Google uses these to choose and measure ads, as described in{' '}
        <a href="https://policies.google.com/technologies/partner-sites" className={linkClass}>
          how Google uses information from apps that use its services
        </a>
        .
      </P>
      <P>
        With each ad, the app also sends Google your account ID and the ID of the recipe you are unlocking. Google’s
        servers pass these back to ours to confirm that the ad was watched to the end. We keep that confirmation until
        the recipe is unlocked. Your email address, name, recipes and chats are not sent to the ad service.
      </P>

      <H2>Purchases</H2>
      <P>
        ChefAide Pro is bought through the App Store or Google Play, which take the payment. We never see your card
        details. The app uses RevenueCat to keep track of subscriptions. RevenueCat receives your account ID, the
        store’s record of what you bought and when, the price, currency and store country, and basic details of your
        device and app version.
      </P>
      <P>
        RevenueCat tells our server when a subscription starts, renews, is cancelled or ends. We store with your
        account whether you have Pro, the plan, the store, and when it was bought and when it runs out, and we keep a
        log entry for each of those events with the product, store, price and currency.
      </P>

      <H2>Stored on your device</H2>
      <P>
        The app saves your choices in its private storage on your device: the theme, units, Keep Screen On, how many
        recipe ideas to suggest, the notification switches, and which tips and welcome screens you’ve already seen. The
        same storage holds your sign-in, copies of recipe pictures so they load faster, your ad consent answer, and the
        IDs the analytics, crash and ad software create. Clearing the app’s data or uninstalling the app removes them.
      </P>
      <P>
        The app doesn’t send notifications. The switches under{' '}
        <strong className={strongClass}>Settings › Notifications</strong> are saved for a later version and stay on
        your device.
      </P>

      <H2>What the app doesn’t access</H2>
      <P>
        The app doesn’t ask for your camera, microphone, photos, files, contacts or location. The approximate
        locations mentioned above come from your IP address, not from your device’s location services.
      </P>

      <H2>Who receives your information</H2>
      <P>These companies handle information for the app, each under its own privacy terms:</P>
      <Ul>
        <li>
          <strong className={strongClass}>Google</strong> (
          <a href="https://firebase.google.com/support/privacy" className={linkClass}>
            Firebase
          </a>{' '}
          and Google Cloud, Google Analytics, AdMob, and sign-in with Google): accounts, the stored recipes, chats and
          pictures, our servers, recipe pictures made with AI, usage data, crash reports and ads.
        </li>
        <li>
          <strong className={strongClass}>
            <a href="https://www.anthropic.com/legal/privacy" className={linkClass}>
              Anthropic
            </a>
          </strong>{' '}
          and{' '}
          <strong className={strongClass}>
            <a href="https://openai.com/policies/privacy-policy/" className={linkClass}>
              OpenAI
            </a>
          </strong>
          : the text described under “What is sent to the AI”.
        </li>
        <li>
          <strong className={strongClass}>
            <a href="https://mixpanel.com/legal/privacy-policy/" className={linkClass}>
              Mixpanel
            </a>
          </strong>
          : usage data.
        </li>
        <li>
          <strong className={strongClass}>
            <a href="https://www.revenuecat.com/privacy/" className={linkClass}>
              RevenueCat
            </a>
          </strong>
          : purchase records.
        </li>
        <li>
          <strong className={strongClass}>Apple</strong>, if you sign in with Apple or buy through the App Store.
        </li>
      </Ul>
      <P>
        Apart from these, we don’t pass your information to anyone unless the law requires us to.
      </P>

      <H2>Children</H2>
      <P>
        The app isn’t meant for children under 13, and you must be at least 13 to create an account. We don’t
        knowingly collect information from children under 13. If you believe a child has created an account, email us
        and we will delete it.
      </P>

      <H2>How long we keep it</H2>
      <P>
        We keep your account, recipes, conversations, pictures and usage totals until you delete them or delete your
        account. Deleting a recipe or a conversation in the app removes it from our database. A deleted recipe’s
        picture stays in our storage until you delete your account, or until you ask us to remove it. Our servers
        keep logs for finding faults. They note your account ID, the first 50 characters of each message or request
        you send, and the link when you import a recipe. Google Cloud keeps those logs for a limited time and then
        deletes them. Mixpanel keeps the record of what you did in the app, and RevenueCat keeps its purchase
        records, until we delete them. Google keeps crash reports and Google Analytics data for the periods set out in Firebase’s privacy terms,
        linked above.
      </P>

      <H2 id="delete-account">Deleting your account and data</H2>
      <P>
        You can delete your account in the app under <strong className={strongClass}>Settings › Delete Account</strong>
        . That permanently deletes your sign-in, your recipes with their earlier versions and chats, your
        conversations, your recipe pictures, your usage totals, any ad confirmations, and our log of your subscription
        events. It cannot be undone. The app then asks Mixpanel to delete the analytics profile kept under your
        account ID.
      </P>
      <P>
        Deleting your account doesn’t cancel a ChefAide Pro subscription. To stop being charged, cancel it in your App
        Store or Google Play subscriptions.
      </P>
      <P>
        Deleting your account in the app doesn’t remove the record of what you did in the app that Mixpanel already
        holds, or RevenueCat’s purchase records. Both are kept under your account ID. Mixpanel’s record holds IDs,
        counts and codes, and not your email address, your name or the text of your recipes or messages. To have
        these records deleted too, email us from the address on the account before you delete it, and we will delete
        them within 30 days. Once the account is gone, we may not be able to tell which records were yours. If you no
        longer have the app, email us from that address and we will delete the account, everything above and those
        records for you.
      </P>

      <H2>Your rights</H2>
      <P>
        You can see your recipes and chats in the app and change your name under{' '}
        <strong className={strongClass}>Settings › Profile</strong>. You can ask us for a copy of the information we
        hold about you, or ask us to correct or delete it, by emailing the address below. If you live in the European
        Economic Area or the United Kingdom, you can also object to how we use your information or ask us to limit it,
        and you can complain to your data protection authority.
      </P>

      <H2>Changes to this policy</H2>
      <P>
        If the app changes in a way that affects this policy, we will update this page and the effective date above.
        Use of the app is also covered by its{' '}
        <a href="/chefaide/terms-of-service" className={linkClass}>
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
