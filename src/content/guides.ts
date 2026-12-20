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

const PUBLISHED = "2026-12-20";

export const HOW_TO_GUIDES: HowToGuide[] = [
  {
    slug: "download",
    path: "/download",
    title: "How to Download VH777 on Android and iPhone",
    h1: "How to Download VH777 on Android and iPhone",
    description:
      "Download VH777 for Android and iPhone in Pakistan. Affiliate partner link, file checks, Home Screen steps, and what to do after the download finishes.",
    keywords: [
      "VH777 APK download",
      "vh777 apk download",
      "VH777 download Pakistan",
      "vh777 game download",
    ],
    datePublished: PUBLISHED,
    dateModified: PUBLISHED,
    heroImage: "/assets/VH777-game-download-app-bonus.webp",
    heroAlt: "VH777 download prompt shown after opening the app download path",
    heroWidth: 581,
    heroHeight: 1024,
    intro:
      "This VH777 download page is for players in Pakistan who want a clear path from vh777.online to an install. Android uses an APK. iPhone uses Add to Home Screen. The Download button is an affiliate partner link.",
    sections: [
      {
        heading: "Where to download VH777",
        paragraphs: [
          `Use the Download VH777 button on ${SITE_DOMAIN}. It opens the configured affiliate destination. Exact file name, size and build number appear at that destination — this guide does not invent those values.`,
          "If a page asks you to join Telegram first, or to download a ZIP with extra scripts, leave. A normal Android package ends with .apk.",
        ],
      },
      {
        heading: "VH777 Android download steps",
        steps: [
          `Open ${SITE_DOMAIN} in Chrome or another Android browser.`,
          "Tap Download VH777 on this page or the homepage CTA.",
          "Stay on a stable connection until the file finishes in Downloads.",
          "Open the completed .apk from the browser notification or Files app.",
          "Continue to the install permission prompts, then open the app.",
        ],
      },
      {
        heading: "VH777 on iPhone",
        paragraphs: [
          "An Android APK will not install on iOS. Open the partner link in Safari, tap Share, choose Add to Home Screen, then confirm Add.",
          "After the icon appears, open it like an app and continue to Register or Login.",
        ],
      },
      {
        heading: "Quick checks before you trust the file",
        bullets: [
          "The download started from the button on this domain, not a forwarded mirror.",
          "The finished Android file ends with .apk and is not a few kilobytes.",
          "The lobby screenshots on this site match Hot, Slot, Cards, Fishing and Sports.",
          "Deposit methods on the Pakistan build say EasyPaisa QR, JazzCash or PK wallet.",
        ],
      },
      {
        heading: "What to do right after download",
        paragraphs: [
          "Move to the VH777 install guide next if Android blocks unknown apps. New players should then open Register; returning players use Login.",
          "Keep this download URL bookmarked so future updates come from the same path.",
        ],
      },
    ],
    faq: [
      {
        question: "Is VH777 on Google Play?",
        answer:
          "This flow uses a direct Android package or an iPhone Home Screen icon, not a Play Store or App Store listing on this guide.",
      },
      {
        question: "Is the Download button an official store listing?",
        answer:
          "No. Download VH777 is an affiliate partner link from this independent guide. Check the live destination before you install.",
      },
    ],
    ctaLabel: "Download VH777 APK",
  },
  {
    slug: "install",
    path: "/install",
    title: "How to Install VH777 on Android and iPhone",
    h1: "How to Install VH777 on Android and iPhone",
    description:
      "Install VH777 in Pakistan: Android unknown-apps permission, APK confirmation, iPhone Add to Home Screen, and common install errors.",
    keywords: [
      "how to install VH777",
      "VH777 install",
      "vh777 apk install Android",
      "VH777 iPhone Home Screen",
    ],
    datePublished: PUBLISHED,
    dateModified: PUBLISHED,
    heroImage: "/assets/vh777-ios-install.webp",
    heroAlt: "VH777 iPhone Add to Home Screen install steps",
    heroWidth: 864,
    heroHeight: 1152,
    intro:
      "VH777 installs outside Google Play and the App Store on this guide. Android users download an APK and allow the browser or Files app to install it. iPhone users add the web app to the Home Screen from Safari.",
    sections: [
      {
        heading: "Before you install VH777",
        paragraphs: [
          "Free enough storage for the package plus room for first-launch caches. Unstable Wi-Fi mid-download is a common cause of “App not installed” errors.",
          "If an older incomplete package already sits in Downloads, delete duplicates so Android opens the newest file.",
        ],
      },
      {
        heading: "Step-by-step Android install",
        steps: [
          "Download the VH777 package from the download page on this site.",
          "Open the finished file from Downloads.",
          "When Android says the source is blocked, tap Settings and enable Allow from this source for that browser or file manager.",
          "Return to the file and tap Install.",
          "When setup finishes, tap Open and continue to Register or Login.",
          "Optional: revoke unknown-source access for that app after install if you prefer a tighter device policy.",
        ],
      },
      {
        heading: "iPhone Home Screen install",
        steps: [
          "Open the partner download link in Safari, not inside another app’s browser.",
          "Tap the Share button.",
          "Choose Add to Home Screen.",
          "Confirm the name and tap Add.",
          "Open the new icon and continue to Register or Login.",
        ],
      },
      {
        heading: "Fix common VH777 install errors",
        bullets: [
          "Installation blocked — enable Install unknown apps for the app that opened the APK.",
          "App not installed — remove older copies, free storage, re-download, try again.",
          "Parse error / cannot open — the download is incomplete; grab a fresh file.",
          "Closes on first open — reboot once, reopen the app, confirm network access.",
        ],
      },
      {
        heading: "Safety habits for APK installs",
        paragraphs: [
          `Only install from the Download button on ${SITE_DOMAIN}. Skip modded, cracked or “unlimited coins” bundles.`,
          "Grant only permissions required for normal use. Account passwords belong in the app fields, never on random websites.",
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
        question: "Can I install the Android APK on iPhone?",
        answer:
          "No. iPhone uses Safari Add to Home Screen. The APK flow is for Android only.",
      },
    ],
    ctaLabel: "Download to Install",
  },
  {
    slug: "register",
    path: "/register",
    title: "VH777 Register – Create Account Pakistan 2026",
    h1: "VH777 Register – Create Account Pakistan 2026",
    description:
      "Register on VH777 with phone number or profile, password, 18+ agreement and optional referral. Fix “Please enter Profile” and the first-deposit popup.",
    keywords: [
      "VH777 register",
      "how to register VH777",
      "vh777 register",
      "VH777 create account",
    ],
    datePublished: PUBLISHED,
    dateModified: PUBLISHED,
    heroImage: "/assets/VH777-game-register.webp",
    heroAlt: "VH777 register screen with phone or profile, password and 18+ agreement",
    heroWidth: 581,
    heroHeight: 1024,
    intro:
      "Create one VH777 account with a phone number or profile you control. Registration on this Pakistan build asks for that identifier, a password, password confirmation, and the 18+ user agreement.",
    sections: [
      {
        heading: "What you need to register on VH777",
        paragraphs: [
          "Have a phone number or profile name ready, a password you will remember, and confirmation that you are 18 or older.",
          "The register panel also shows Binding registration with a Google button. If you use it, remember which Google account you bound.",
        ],
      },
      {
        heading: "VH777 registration steps",
        steps: [
          "Open the app and switch to the Register tab.",
          "Enter your phone number or profile. An empty first field shows “Please enter Profile”.",
          "Create a password and confirm it.",
          "Leave the user agreement checked only if you accept the terms and are 18+.",
          "Tap Register and wait for the success state before logging in or depositing.",
        ],
      },
      {
        heading: "After VH777 registration succeeds",
        paragraphs: [
          "The app can show a first-deposit gift with a Deposit Now button. You can close that popup and explore the lobby first. A deposit is optional and carries loss risk.",
          "SMS verification appears later as a task-center item. Complete it only on your own number.",
        ],
      },
      {
        heading: "Registration mistakes to avoid",
        bullets: [
          "Typos in the phone number or profile — recovery is harder later.",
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
          "The register screen asks for phone or profile and password. Opening the app from a referral link can attach an invitation automatically. You do not need to invent a code.",
      },
      {
        question: "Does VH777 registration need CNIC or email?",
        answer:
          "The register form in this Pakistan build asks for phone number or profile, password, confirmation and the 18+ agreement. Follow the live screens instead of a copied form from another VH777 website.",
      },
    ],
    ctaLabel: "Download VH777 to Register",
  },
  {
    slug: "login",
    path: "/login",
    title: "VH777 Login – Sign In Guide Pakistan 2026",
    h1: "VH777 Login – Sign In Guide Pakistan 2026",
    description:
      "Log in to VH777 with phone number or profile and password. Use Forgot Password, Google quick login, and fix a failed login.",
    keywords: [
      "VH777 login",
      "how to login VH777",
      "vh777 login",
      "VH777 forgot password",
    ],
    datePublished: PUBLISHED,
    dateModified: PUBLISHED,
    heroImage: "/assets/VH777-game-login.webp",
    heroAlt: "VH777 login screen with phone or profile and password fields",
    heroWidth: 581,
    heroHeight: 1024,
    intro:
      "VH777 login uses the same phone number or profile you registered with, plus your password. The login card also shows Customer Service, Forgot Password, Remember account password, and Google quick login.",
    sections: [
      {
        heading: "How VH777 login works",
        paragraphs: [
          "Open the Login tab, enter Phone number/Profile plus password, then submit. A stable connection reduces false failed-login states during busy hours.",
          "On a private device you may enable remember options if the screen offers them. Skip that on shared phones.",
        ],
      },
      {
        heading: "VH777 login steps",
        steps: [
          "Launch the app and open the Login tab.",
          "Enter the registered phone number or profile.",
          "Enter your password and submit.",
          "If offered, enable remember-login only on a device you control.",
          "On failure, use Forgot Password or Customer Service on the same screen instead of registering again.",
        ],
      },
      {
        heading: "Login troubleshooting",
        bullets: [
          "Wrong password — reset through Forgot Password; do not open a second account.",
          "Wrong identifier — match the phone or profile spelling used at registration.",
          "Google login — use the same Google account you bound during registration.",
          "Suspected lock — contact in-app Customer Service with your registered identifier.",
        ],
      },
      {
        heading: "After you reach the lobby",
        paragraphs: [
          "From the lobby you can open deposit, withdrawal settings or game categories. If this is your first session, bind a receiving account before you plan a cash-out.",
        ],
      },
    ],
    faq: [
      {
        question: "I forgot my VH777 password",
        answer:
          "Use Forgot Password on the login screen. Creating a new account with the same identifier often fails or splits your balance history. Never give the new password to anyone who messages you.",
      },
      {
        question: "Login works but the lobby is empty",
        answer:
          "Check network access, force-close and reopen the app, then update from the download page if the build is old.",
      },
    ],
    ctaLabel: "Download VH777 APK",
  },
  {
    slug: "deposit",
    path: "/deposit",
    title: "VH777 Deposit – EasyPaisa, JazzCash & PK Wallet",
    h1: "VH777 Deposit – EasyPaisa, JazzCash & PK Wallet",
    description:
      "Deposit money in VH777 using EasyPaisa QR, JazzCash and PK wallet. Amount range, first-deposit promotion, and delayed-credit help for Pakistan.",
    keywords: [
      "VH777 deposit",
      "how to deposit VH777",
      "VH777 EasyPaisa",
      "VH777 JazzCash",
    ],
    datePublished: PUBLISHED,
    dateModified: PUBLISHED,
    heroImage: "/assets/VH777-game-deposit.webp",
    heroAlt: "VH777 deposit screen with EasyPaisa QR, JazzCash and PK wallet",
    heroWidth: 854,
    heroHeight: 1504,
    intro:
      "Add funds inside VH777 from Deposit. This Pakistan build lists EasyPaisa QR, JazzCash and PK wallet. Always copy the receiving details shown on your screen, not from chats.",
    sections: [
      {
        heading: "Deposit options inside VH777",
        paragraphs: [
          "The deposit screen lists EasyPaisa QR, JazzCash and PK wallet. Amount tiles currently run from Rs 100 to Rs 50,000, and the custom field repeats that range. Some method cards show a small +1% badge when that promotion is on.",
          "Each amount tile can show a promotional extra under the deposit figure. That extra follows the live promotion rules. It is not free withdrawable cash. Start with a small first deposit while you learn the lobby.",
        ],
      },
      {
        heading: "How to deposit in VH777",
        steps: [
          "Log in and open Deposit from the header.",
          "Choose EasyPaisa QR, JazzCash or PK wallet.",
          "Enter or select the amount you want to add.",
          "Pay only the QR or wallet details shown on that order.",
          "Complete payment, keep the confirmation, then wait for the in-app balance to refresh.",
        ],
      },
      {
        heading: "Deposit safety checklist",
        bullets: [
          "Never send funds to numbers shared outside the official deposit screen.",
          "Screenshot the payment confirmation and any order ID.",
          "If balance does not update, open Message Center with transaction details — do not re-send blindly.",
          "Use your own wallet identity to reduce later withdrawal mismatches.",
        ],
      },
      {
        heading: "When a VH777 deposit is delayed",
        paragraphs: [
          "Delays usually come from mistyped amounts, wrong receiving details, or wallet processing time. Re-check the deposit screen instructions, then contact in-app support with proof rather than opening multiple identical payments.",
        ],
      },
    ],
    faq: [
      {
        question: "What is the minimum VH777 deposit?",
        answer:
          "The deposit screen currently shows a minimum of Rs 100 and a maximum of Rs 50,000. Confirm the live field before you pay, because limits can change.",
      },
      {
        question: "Can I deposit without registering?",
        answer:
          "No. Create or log into your VH777 account first, then open the wallet deposit flow.",
      },
    ],
    ctaLabel: "Download VH777 APK",
  },
  {
    slug: "withdraw",
    path: "/withdraw",
    title: "VH777 Withdraw – EasyPaisa, JazzCash or Bank",
    h1: "VH777 Withdraw – EasyPaisa, JazzCash or Bank",
    description:
      "Withdraw from VH777: set a withdrawal password, add EasyPaisa, JazzCash, PKpay or bank, clear remaining turnover, and avoid fake release fees.",
    keywords: [
      "VH777 withdrawal",
      "how to withdraw VH777",
      "vh777 withdraw",
      "VH777 cash out",
    ],
    datePublished: PUBLISHED,
    dateModified: PUBLISHED,
    heroImage: "/assets/VH777-game-withdrawal.webp",
    heroAlt: "VH777 request withdrawal screen showing remaining turnover",
    heroWidth: 854,
    heroHeight: 1504,
    intro:
      "Cash out from VH777 after your withdrawal password, receiving account and turnover are in order. Most delays come from remaining valid bets or mismatched wallet names — not from tapping Withdraw once.",
    sections: [
      {
        heading: "Prepare before you withdraw",
        paragraphs: [
          "Successful cash-outs usually need three pieces: a 6-digit withdrawal password, a bound receiving account in your own name, and enough cleared turnover for the amount on screen.",
          "The receiving account screen lists PKpay wallet, EasyPaisa, JazzCash and Bank (PKR). Friend wallets and typo digits are common rejection reasons.",
        ],
      },
      {
        heading: "VH777 withdrawal steps",
        steps: [
          "Set a withdrawal password if the app asks. This PIN is separate from login.",
          "Open Receiving account and add PKpay, EasyPaisa, JazzCash or Bank (PKR) in your own name.",
          "Open Request withdrawal and compare Withdrawable balance with Remaining Turnover.",
          "Enter an allowed cash-out amount.",
          "Confirm the request once and keep the app online until the status updates.",
          "Watch withdrawal records. Valid-bet calculation may take about 10 minutes.",
        ],
      },
      {
        heading: "If a VH777 withdrawal is delayed",
        bullets: [
          "Recheck receiving-account digits and account-holder name.",
          "If Withdrawable shows 0.00 while Remaining Turnover is open, finish the required valid bets.",
          "Keep the request ID or screenshot for support.",
          "Avoid duplicate withdrawal requests for the same amount.",
          "Do not pay a tax, unlock or release fee to a private number.",
        ],
      },
      {
        heading: "Responsible cash-out habits",
        paragraphs: [
          "Treat VH777 as entertainment with real-money risk. Withdraw only what you can afford to wait on during review windows, and never share withdrawal passwords.",
        ],
      },
    ],
    faq: [
      {
        question: "Why is my VH777 withdrawable balance 0?",
        answer:
          "The withdraw screen can show Withdrawable 0.00 while Remaining Turnover is still above zero. Finish the required valid bets and wait for the turnover figure to update.",
      },
      {
        question: "Someone asked me to pay a fee to release my VH777 withdrawal.",
        answer:
          "Do not pay. A request for tax, unlock, or release money on WhatsApp or Telegram is a scam pattern. Use in-app Customer Service only.",
      },
    ],
    ctaLabel: "Download VH777 APK",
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
