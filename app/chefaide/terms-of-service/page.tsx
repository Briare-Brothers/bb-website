import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'ChefAide Terms of Service',
  description:
    'Terms of service for ChefAide, the AI recipe app for Android and iOS by Briare Brothers, including accounts, AI-written recipes, the free version and its ads, and the ChefAide Pro subscription.',
  alternates: {
    canonical: 'https://www.briarebrothers.com/chefaide/terms-of-service',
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

export default function TermsOfServicePage() {
  return (
    <article className="max-w-3xl mx-auto px-6 pt-16 pb-24 md:pt-24">
      <p className="text-xs uppercase tracking-[0.2em] text-zinc-600 mb-4">ChefAide</p>
      <h1 className="text-4xl md:text-6xl font-black tracking-tighter mb-3">
        <span className="gradient-text">Terms of Service</span>
      </h1>
      <p className="text-zinc-400">ChefAide AI recipe app for Android and iOS</p>
      <p className="text-sm text-zinc-600 mt-1 mb-10">Effective December 7, 2026</p>

      <P>
        These terms apply to ChefAide (“the app”), a recipe app for Android and iOS that writes recipes with AI and
        changes them as you chat, published by Briare Brothers (“we”, “us”) as Space Cadet Apps, and to the ChefAide
        Pro subscription. By creating an account or using the app you agree to them. If you don’t agree, please don’t
        use the app.
      </P>
      <P>
        They describe the rebuilt app, the one with recipe chat and ChefAide Pro. They don’t cover the older ChefAide
        app, last updated on the App Store in September 2023 and on Google Play in February 2024.
      </P>

      <H2>Using the app</H2>
      <P>
        We give you a personal, non-exclusive, non-transferable licence to install and use the app on Android and Apple
        devices you own or control, for your own non-commercial use. You may not copy, sell, rent or redistribute the
        app or its artwork, or reverse engineer it except where the law allows you to. You may not interfere with the
        app’s online services, use them through automated tools, or try to get around the app’s limits.
      </P>

      <H2>Accounts</H2>
      <P>
        You need an account to use the app. You can create one with an email address and password, with Google, or
        with Apple where the app offers it. You must be at least 13 years old. You are responsible for keeping your
        sign-in details safe and for what is done with your account.
      </P>
      <P>
        You can delete your account in the app under <strong className={strongClass}>Settings › Delete Account</strong>
        . That permanently deletes your recipes, your chats and the account itself, and cannot be undone. It does not
        cancel a ChefAide Pro subscription: see “ChefAide Pro” below. If the app can’t complete the deletion, contact
        us at the email address below and we will do it.
      </P>

      <H2>Recipes are written by AI</H2>
      <P>
        The app’s recipes, answers, substitution ideas and suggestions are generated automatically by AI. Nobody has
        cooked, tested or checked them, and they can contain mistakes: a wrong quantity, time or temperature, a missing
        step, or an ingredient that doesn’t belong.
      </P>
      <P>
        Read a recipe through before you cook it, and use your own judgement about food safety, including cooking
        meat, poultry, fish and eggs to a safe temperature and storing food properly.
      </P>
      <P>
        <strong className={strongClass}>Allergies and diets.</strong> Dietary labels such as vegetarian, vegan,
        gluten-free or dairy-free, and a recipe changed to fit one, are the AI’s best attempt and can be wrong. If you
        or someone you cook for has an allergy, an intolerance or a medical diet, check every ingredient yourself,
        including the labels on the products you buy. Calorie figures are rough estimates. Nothing in the app is
        medical or nutritional advice.
      </P>

      <H2>Your content</H2>
      <P>
        The recipes you create and the messages you send are yours. We store them so the app can keep them and show
        them on the devices where you sign in, and they are not shown to other users. Recipes the app writes for you
        are yours to use. Because they are generated, the app may write the same or a similar recipe for someone else.
      </P>
      <P>
        You are responsible for what you type into the app. Don’t enter anything unlawful or anything that infringes
        someone else’s rights, and don’t use the app to try to produce content that is unlawful, harmful or
        offensive.
      </P>
      <P>
        When you import a recipe from a link, the app reads that web page and saves a copy for your own use. The
        recipe still belongs to whoever published it, so don’t republish it as your own.
      </P>

      <H2>The free version and ads</H2>
      <P>
        The app is free to download. The free version limits how many recipes you can create and how many times you
        can change each one. Once your free recipes are used up, a new recipe is locked until you watch a video ad to
        the end or subscribe to ChefAide Pro. The ads are provided by Google, and one may not always be available. We
        may change the free version’s limits.
      </P>

      <H2>ChefAide Pro</H2>
      <P>
        ChefAide Pro is a subscription that removes the free version’s recipe and change limits, so you aren’t asked
        to watch ads. The plans on offer, their prices and billing periods, and any free trial are shown in the app
        before you subscribe.
      </P>
      <P>
        Payment is charged to your Apple or Google account when you confirm the purchase. A subscription renews
        automatically at the end of each billing period until you cancel it. If a plan starts with a free trial, you
        are charged when the trial ends unless you cancel before then. To
        avoid the next charge, cancel at least 24 hours before the current period or trial ends. After you cancel,
        Pro stays active until the end of the period you have paid for.
      </P>
      <P>
        You manage and cancel a subscription in your App Store or Google Play subscription settings, not in the app.
        Uninstalling the app or deleting your ChefAide account does not cancel it. Purchases are made under the{' '}
        <a href="https://www.apple.com/legal/internet-services/itunes/" className={linkClass}>
          Apple Media Services Terms and Conditions
        </a>{' '}
        or the{' '}
        <a href="https://play.google.com/about/play-terms/" className={linkClass}>
          Google Play Terms of Service
        </a>
        , and refunds follow that store’s refund policies. If a plan’s price changes, the store will tell you before
        the new price applies to you.
      </P>
      <P>
        Pro is linked to the ChefAide account you were signed in to when you subscribed. If Pro doesn’t appear after
        you reinstall the app or change device, sign in to the same account and use{' '}
        <strong className={strongClass}>Restore</strong> on the subscription screen.
      </P>
      <P>
        To keep the service running for everyone, daily and monthly fair-use limits on AI use may apply to every
        account, including Pro. The app may change over time: we may add, change or retire features, and we may change
        what the free version and Pro include. If a change to Pro doesn’t suit you, you can cancel so that it doesn’t
        renew.
      </P>

      <H2>An online service</H2>
      <P>
        The app needs an internet connection, and it may use mobile data that your carrier charges for. Recipes,
        answers and pictures are produced by outside AI services, so they can be slow or unavailable at times, and we
        may change, limit or suspend a feature that depends on them.
      </P>

      <H2>Ownership</H2>
      <P>
        The app, its code, design and name belong to Briare Brothers and its licensors. Open-source components are
        used under their own licences, listed in the app under{' '}
        <strong className={strongClass}>Settings › About ChefAide › Open Source Licenses</strong>.
      </P>

      <H2>No warranty</H2>
      <P>
        The app is provided “as is”. To the extent the law allows, we make no warranties about it, including that it
        will work without interruption or errors on every device, that a recipe is accurate, safe, or suitable for
        your diet or allergies, or that stored recipes will never be lost. Keep your own copy of any recipe you can’t
        afford to lose.
      </P>

      <H2>Limitation of liability</H2>
      <P>
        To the extent the law allows, Briare Brothers is not liable for indirect or consequential losses arising from
        your use of the app, including from cooking or eating food made from a recipe in it, and our total liability
        to you is limited to the amount you paid for ChefAide Pro in the twelve months before the claim, if any.
        Nothing in these terms limits liability that can’t be limited by law, or your statutory rights as a consumer,
        including your rights under the consumer protection laws of the European Economic Area and the United Kingdom.
      </P>

      <H2>Changes and ending</H2>
      <P>
        We may update these terms. The new version will be posted on this page with a new effective date, and
        continuing to use the app means you accept it.
      </P>
      <P>
        You can stop using the app at any time. Uninstalling it does not delete your account or what is stored in it,
        so if you want them removed, delete the account first under{' '}
        <strong className={strongClass}>Settings › Delete Account</strong>. We may suspend or close an account that is
        used to abuse the app’s services or break these terms.
      </P>

      <H2>Privacy</H2>
      <P>
        How the app handles information is described in its{' '}
        <a href="/chefaide/privacy-policy" className={linkClass}>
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
