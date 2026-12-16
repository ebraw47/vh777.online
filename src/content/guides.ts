import { BRAND, SITE_DOMAIN, SITE_URL } from "@/content/home";

export type HowToGuide = {
  slug:
    | "download"
    | "install"
    | "register"
    | "login"
    | "deposit"
    | "withdraw";
  path: `/${string}`;
  title: string;
  h1: string;
  description: string;
  keywords: string[];
  datePublished: string;
  dateModified: string;
  heroImage: string;
  heroAlt: string;
  heroWidth: number;
  heroHeight: number;
  intro: string;
  sections: Array<{
    heading: string;
    paragraphs?: string[];
    steps?: string[];
    bullets?: string[];
  }>;
  faq: Array<{ question: string; answer: string }>;
  ctaLabel: string;
};

const PUBLISHED = "2026-12-16";

export const HOW_TO_GUIDES: HowToGuide[] = [
  {
    slug: "download",
    path: "/download",
    title: "BetAA Game APK Download Pakistan 2026",
    h1: "BetAA Game APK Download Pakistan 2026",
    description:
      "Download BetAA Game APK for Android in Pakistan from betaa-app.com.pk. Trusted referral link, file checks, and what to do after the download finishes.",
    keywords: [
      "BetAA Game APK download",
      "betaa apk download",
      "BetAA download Pakistan",
      "betaa game download",
    ],
    datePublished: PUBLISHED,
    dateModified: PUBLISHED,
    heroImage: "/assets/betaa-game-home-lobby.webp",
    heroAlt: "BetAA Game lobby shown after a successful APK download and open",
    heroWidth: 595,
    heroHeight: 1024,
    intro:
      "This BetAA Game download page is for Android users in Pakistan who want the referral APK path from betaa-app.com.pk — not a random renamed package from chat groups.",
    sections: [
      {
        heading: "Where to download BetAA Game APK",
        paragraphs: [
          `Use the Download APK button on ${SITE_DOMAIN}. It opens the configured BetAA referral destination. Exact file name, size and build number appear at that destination — this guide does not invent those values.`,
          "If a site asks you to join Telegram first or download a ZIP with scripts inside, leave. BetAA Game installs as a normal Android APK.",
        ],
      },
      {
        heading: "BetAA Game download steps",
        steps: [
          `Open ${SITE_DOMAIN} in Chrome or another Android browser.`,
          "Tap Download APK on this page or the homepage CTA.",
          "Stay on a stable connection until the file finishes in Downloads.",
          "Open the completed .apk from the browser notification or Files app.",
          "Continue to the install permission prompts, then open BetAA Game.",
        ],
      },
      {
        heading: "Quick checks before you trust the file",
        bullets: [
          "The download started from the button on this domain, not a forwarded mirror.",
          "The finished file ends with .apk and is not a few kilobytes.",
          "The lobby screenshots on this site match Hot, Slot, Fishing and Cards categories.",
          "You are ready to install, then register or log in with one phone number.",
        ],
      },
      {
        heading: "What to do right after download",
        paragraphs: [
          "Move to the BetAA Game install guide next if Android blocks unknown apps. New players should then open Register; returning players use Login.",
          "Keep this download URL bookmarked so future updates come from the same trusted path.",
        ],
      },
    ],
    faq: [
      {
        question: "Is BetAA Game on Google Play?",
        answer:
          "This flow uses a direct Android APK through the referral download linked from betaa-app.com.pk, not a Play Store listing on this guide.",
      },
      {
        question: "Can I download BetAA Game on iPhone?",
        answer:
          "These instructions cover Android APK install. iOS is outside the scope of this download page.",
      },
    ],
    ctaLabel: "Download BetAA Game APK",
  },
  {
    slug: "install",
    path: "/install",
    title: "How to Install BetAA Game on Android",
    h1: "How to Install BetAA Game on Android",
    description:
      "Install BetAA Game APK on Android: allow unknown apps, confirm Install, fix common errors, and open the app safely in Pakistan.",
    keywords: [
      "how to install BetAA Game",
      "BetAA Game install",
      "betaa apk install Android",
      "install BetAA Game Pakistan",
    ],
    datePublished: PUBLISHED,
    dateModified: PUBLISHED,
    heroImage: "/assets/betaa-game-registration-success.webp",
    heroAlt: "BetAA Game screen after a successful install and registration path",
    heroWidth: 613,
    heroHeight: 1024,
    intro:
      "BetAA Game installs outside Google Play on this guide. You download the APK, allow your browser or Files app to install unknown apps, then confirm Install once.",
    sections: [
      {
        heading: "Before you install BetAA Game",
        paragraphs: [
          "Free enough storage for the package plus room for first launch caches. Unstable Wi‑Fi mid-download is a common cause of “App not installed” errors.",
          "If an older incomplete BetAA package already sits in Downloads, delete duplicates so Android opens the newest file.",
        ],
      },
      {
        heading: "Step-by-step BetAA Game install",
        steps: [
          "Download the BetAA Game APK from the download page on this site.",
          "Open the finished file from Downloads.",
          "When Android says the source is blocked, tap Settings and enable Allow from this source for that browser or file manager.",
          "Return to the APK and tap Install.",
          "When setup finishes, tap Open and continue to Register or Login.",
          "Optional: revoke unknown-source access for that app after install if you prefer a tighter device policy.",
        ],
      },
      {
        heading: "Fix common BetAA install errors",
        bullets: [
          "Installation blocked — enable Install unknown apps for the app that opened the APK (Android 8+ is per-app).",
          "App not installed — remove older copies, free storage, re-download, try again.",
          "Parse error / cannot open — the download is incomplete; grab a fresh APK.",
          "Closes on first open — reboot once, reopen BetAA Game, confirm network access.",
        ],
      },
      {
        heading: "Safety habits for APK installs",
        paragraphs: [
          "Only install from the Download APK button on betaa-app.com.pk. Skip modded, cracked or “unlimited coins” bundles.",
          "Grant only permissions required for normal use. Account passwords belong in the BetAA Game app fields, never on random websites.",
        ],
      },
    ],
    faq: [
      {
        question: "Do I leave Unknown sources on forever?",
        answer:
          "No. On modern Android you only need Allow from this source for the browser or Files app during install. You can turn it off afterward.",
      },
      {
        question: "Should I uninstall before updating?",
        answer:
          "Usually install over the existing package from the same trusted download path. Uninstall only if the update fails and you accept losing local app data.",
      },
    ],
    ctaLabel: "Download APK to Install",
  },
  {
    slug: "register",
    path: "/register",
    title: "BetAA Game Register – Create Account",
    h1: "BetAA Game Register – Create Account",
    description:
      "Register on BetAA Game with phone number, password, optional referral code and 18+ confirmation. Screenshot-matched signup steps for Pakistan.",
    keywords: [
      "BetAA Game register",
      "how to register BetAA",
      "betaa register",
      "BetAA Game create account",
    ],
    datePublished: PUBLISHED,
    dateModified: PUBLISHED,
    heroImage: "/assets/betaa-game-register.webp",
    heroAlt: "BetAA Game register screen with phone, password and referral fields",
    heroWidth: 613,
    heroHeight: 1024,
    intro:
      "Create one BetAA Game account with the phone number you control. Registration mirrors the Android Register tab: phone, password, optional referral, terms and 18+ confirmation.",
    sections: [
      {
        heading: "What you need to register on BetAA Game",
        paragraphs: [
          "Have an active mobile number, a password you will remember, and any referral code from the person who invited you.",
          "BetAA Game registration is for adults only. Confirm the 18+ agreement on the register screen before you submit.",
        ],
      },
      {
        heading: "BetAA Game registration steps",
        steps: [
          "Open BetAA Game and switch to the Register tab.",
          "Enter your phone number with the correct country code.",
          "Create a password and confirm it if the form asks twice.",
          "Paste a referral code only if you have a real invite code.",
          "Accept the user terms and confirm age eligibility.",
          "Tap Register and wait for the registration-successful state before logging in or depositing.",
        ],
      },
      {
        heading: "After BetAA registration succeeds",
        paragraphs: [
          "If the app shows a success confirmation, return to Login when asked, then explore the lobby categories.",
          "Use one account per person. Duplicate signups often create deposit and withdrawal friction later.",
        ],
      },
      {
        heading: "Registration mistakes to avoid",
        bullets: [
          "Typos in the phone number — you will struggle to recover the account later.",
          "Sharing passwords in chats or screenshots.",
          "Skipping 18+ confirmation and wondering why submit stays disabled.",
          "Creating a second account because login failed — reset the first password instead.",
        ],
      },
    ],
    faq: [
      {
        question: "Is a referral code required?",
        answer:
          "Only if your invite flow provides one. Empty referral fields are fine when you are joining without a code, unless the live app marks the field required.",
      },
      {
        question: "Can I register without installing?",
        answer:
          "This guide covers in-app registration after you download and install the BetAA Game APK on Android.",
      },
    ],
    ctaLabel: "Download BetAA to Register",
  },
  {
    slug: "login",
    path: "/login",
    title: "BetAA Game Login – Sign In Guide",
    h1: "BetAA Game Login – Sign In Guide",
    description:
      "Log in to BetAA Game with your registered phone number and password. Fix wrong password, number format and outdated APK issues.",
    keywords: [
      "BetAA Game login",
      "how to login BetAA",
      "betaa login",
      "BetAA Game sign in",
    ],
    datePublished: PUBLISHED,
    dateModified: PUBLISHED,
    heroImage: "/assets/betaa-game-login.webp",
    heroAlt: "BetAA Game login screen with phone number and password fields",
    heroWidth: 613,
    heroHeight: 1024,
    intro:
      "BetAA Game login uses the same phone number you registered with, plus your password. Match the country-code format from signup so the account resolves correctly.",
    sections: [
      {
        heading: "How BetAA Game login works",
        paragraphs: [
          "Open the Login tab, enter phone + password, then submit. A stable connection reduces false failed-login states during busy hours.",
          "On a private device you may enable remember options if the screen offers them. Skip that on shared phones.",
        ],
      },
      {
        heading: "BetAA Game login steps",
        steps: [
          "Launch BetAA Game and open the Login tab.",
          "Enter the registered phone number with the same country code used at signup.",
          "Enter your password and submit.",
          "If offered, enable remember-login only on a device you control.",
          "On failure, use forgot-password or customer-service links on the same screen instead of registering again.",
        ],
      },
      {
        heading: "Login troubleshooting",
        bullets: [
          "Wrong password — reset through recovery; do not open a second account.",
          "Wrong number format — match the +92 / local format used at registration.",
          "Outdated APK — re-download from this site and install over the current package.",
          "Suspected lock — contact support through the in-app message center with your registered number.",
        ],
      },
      {
        heading: "After you reach the lobby",
        paragraphs: [
          "From the lobby you can move into deposit, withdrawal settings or game categories. If this is your first session, bind receiving-account details before you plan a cash-out.",
        ],
      },
    ],
    faq: [
      {
        question: "I forgot my BetAA Game password",
        answer:
          "Use the forgot-password or customer-service path on the login screen. Creating a new account with the same phone often fails or splits your balance history.",
      },
      {
        question: "Login works but lobby is empty",
        answer:
          "Check network access, force-close and reopen the app, then update the APK from the download page if the build is old.",
      },
    ],
    ctaLabel: "Download BetAA Game APK",
  },
  {
    slug: "deposit",
    path: "/deposit",
    title: "BetAA Game Deposit – Add Funds",
    h1: "BetAA Game Deposit – Add Funds",
    description:
      "Deposit money in BetAA Game using the online and crypto-style wallet channels shown in the Android app. Safe first-deposit habits for Pakistan.",
    keywords: [
      "BetAA Game deposit",
      "how to deposit BetAA",
      "betaa deposit",
      "add funds BetAA Game",
    ],
    datePublished: PUBLISHED,
    dateModified: PUBLISHED,
    heroImage: "/assets/betaa-game-online-deposit.webp",
    heroAlt: "BetAA Game online deposit screen with funding channel options",
    heroWidth: 880,
    heroHeight: 1514,
    intro:
      "Add funds inside BetAA Game from the Deposit / wallet area. Available channels can change in the live app — always copy the receiving details shown on your screen, not from chats.",
    sections: [
      {
        heading: "Deposit options inside BetAA Game",
        paragraphs: [
          "The wallet shows online funding routes and crypto-style top-up options. Pakistani players often look for local wallet-style deposits; confirm the exact channel list on your build before sending money.",
          "Start with a small first deposit while you learn lobby timing and withdrawal rules.",
        ],
      },
      {
        heading: "How to deposit in BetAA Game",
        steps: [
          "Log in and open Deposit from the home or wallet area.",
          "Choose an online channel or a crypto-style option currently listed.",
          "Enter or select the amount you want to add.",
          "Match payer and receiving details exactly as the app displays them.",
          "Complete payment, keep the confirmation, then wait for the in-app balance to refresh before playing.",
        ],
      },
      {
        heading: "Deposit safety checklist",
        bullets: [
          "Never send funds to numbers shared outside the official deposit screen.",
          "Screenshot the payment confirmation and any order ID.",
          "If balance does not update, open Message Center with transaction details — do not re-send blindly.",
          "Use your own wallet or bank identity to reduce later withdrawal mismatches.",
        ],
      },
      {
        heading: "When a BetAA deposit is delayed",
        paragraphs: [
          "Delays usually come from mistyped amounts, wrong receiving accounts, or bank/wallet processing time. Re-check the deposit screen instructions, then contact support with proof rather than opening multiple identical payments.",
        ],
      },
    ],
    faq: [
      {
        question: "What is the minimum BetAA Game deposit?",
        answer:
          "Follow the minimum shown on your live deposit screen. Amounts can differ by channel and campaign.",
      },
      {
        question: "Can I deposit without registering?",
        answer:
          "No. Create or log into your BetAA Game account first, then open the wallet deposit flow.",
      },
    ],
    ctaLabel: "Download BetAA Game APK",
  },
  {
    slug: "withdraw",
    path: "/withdraw",
    title: "BetAA Game Withdraw – Cash Out Guide",
    h1: "BetAA Game Withdraw – Cash Out Guide",
    description:
      "Withdraw from BetAA Game: bind a receiving account, set a withdrawal password, submit request-withdrawal, and fix common cash-out delays.",
    keywords: [
      "BetAA Game withdrawal",
      "how to withdraw BetAA",
      "betaa withdraw",
      "BetAA Game cash out",
    ],
    datePublished: PUBLISHED,
    dateModified: PUBLISHED,
    heroImage: "/assets/betaa-game-request-withdrawal.webp",
    heroAlt: "BetAA Game request withdrawal screen for cash-out",
    heroWidth: 880,
    heroHeight: 1514,
    intro:
      "Cash out from BetAA Game after your receiving account and withdrawal password are set. Most delays come from mismatched wallet names or incomplete security setup — not from tapping Withdraw once.",
    sections: [
      {
        heading: "Prepare before you withdraw",
        paragraphs: [
          "Successful cash-outs usually need three pieces: a bound receiving account, a withdrawal password where the app requires one, and enough eligible balance for the amount on screen.",
          "Use an account registered in your own name. Friend wallets and typo digits are common rejection reasons.",
        ],
      },
      {
        heading: "BetAA Game withdrawal steps",
        steps: [
          "Open profile or wallet settings and bind your receiving account.",
          "Create a withdrawal password if BetAA Game shows that security screen.",
          "Open Request Withdrawal and choose the saved receiving account.",
          "Enter an allowed cash-out amount.",
          "Confirm with the withdrawal password and submit once.",
          "Watch status updates and check Message Center if review is required.",
        ],
      },
      {
        heading: "If a BetAA withdrawal is delayed",
        bullets: [
          "Recheck receiving-account digits and account-holder name.",
          "Confirm any minimum cash-out amount on the request screen.",
          "Keep the request ID or screenshot for support.",
          "Avoid duplicate withdrawal requests for the same amount.",
        ],
      },
      {
        heading: "Responsible cash-out habits",
        paragraphs: [
          "Treat BetAA Game as entertainment with real-money risk. Withdraw only what you can afford to wait on during review windows, and never share withdrawal passwords.",
        ],
      },
    ],
    faq: [
      {
        question: "Why was my BetAA withdrawal rejected?",
        answer:
          "Common causes are unbound or mismatched receiving accounts, missing withdrawal password, or amounts below the on-screen minimum. Fix those fields, then submit a single clean request.",
      },
      {
        question: "Do I need a deposit before withdrawing?",
        answer:
          "Most real-money apps require funded play and eligibility rules before cash-out. Follow the wallet rules shown inside your BetAA Game build.",
      },
    ],
    ctaLabel: "Download BetAA Game APK",
  },
];

export function getGuideBySlug(slug: string) {
  return HOW_TO_GUIDES.find((guide) => guide.slug === slug);
}

export function guideUrl(path: HowToGuide["path"]) {
  return `${SITE_URL}${path}`;
}

export function getRelatedGuides(slug: HowToGuide["slug"], limit = 4) {
  return HOW_TO_GUIDES.filter((guide) => guide.slug !== slug).slice(0, limit);
}

export { BRAND, SITE_DOMAIN, SITE_URL };
