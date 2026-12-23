import { appEditorial, type AppEditorial } from "./app-content";
import { generatedAppArticles } from "./generated/app-articles.generated";
import { handAuthoredAppArticles } from "./hand-authored-articles";
import { generatedGuideIndexEntries } from "./generated/resource-articles.generated";

export type StatusKind = "confirmed";
export type AppCategory = "Rummy" | "Slots" | "Arcade" | "Spin" | "Other";

export type AppRecord = {
  slug: string;
  name: string;
  mark: string;
  image: string;
  category: AppCategory;
  summary: string;
  status: string;
  statusKind: StatusKind;
  availability: string;
  source: string;
  technical: string;
  downloadUrl?: string;
  reviewed: string;
  accent: string;
  editorial: AppEditorial;
};

const categoryAccent: Record<AppCategory, string> = {
  Rummy: "#57dccb",
  Slots: "#ff9fd0",
  Arcade: "#c9ff56",
  Spin: "#5cc5ff",
  Other: "#ffc765",
};

const appDownloadUrls: Partial<Record<string, string>> = {
  "101z": "/go/101z",
  "567-slots": "/go/567-slots",
  "777-game": "https://www.777game2.com/?code=H53WZ731GKT&t=1781948890",
  "789-jackpots": "/go/789-jackpots",
  "abc-rummy": "/go/abc-rummy",
  "bet-213": "https://www.bet213app.com/?code=2QTMHNTC4J9&t=1781949147",
  "bingo-101": "/go/bingo-101",
  "boss-rummy": "/go/boss-rummy",
  "club-inr": "/go/club-inr",
  "dhan-game": "https://dhangamereferral.com/?code=L2VG9FG6812&t=1784884064",
  "game-rummy": "/go/game-rummy",
  "gogo-rummy": "/go/gogo-rummy",
  "hi-rummy": "/go/hi-rummy",
  "hindi-777": "/go/hindi-777",
  "ind-club": "/go/ind-club",
  "ind-rummy": "/go/ind-rummy",
  "ind-slots": "/go/ind-slots",
  "inr-rummy": "/go/inr-rummy",
  "jaiho-777": "/go/jaiho-777",
  "jaiho-91": "/go/jaiho-91",
  "jaiho-arcade": "/go/jaiho-arcade",
  "jaiho-rummy": "/go/rush-gala",
  "jaiho-slots": "/go/jaiho-slots",
  "jaiho-spin": "/go/rummy-zip",
  "jaiho-win": "/go/jaiho-win",
  "joy-rummy": "/go/joy-rummy",
  "love-rummy": "/go/love-rummy",
  "maha-games": "/go/maha-games",
  "max-rummy": "/go/max-rummy",
  "mbm-bet": "/go/mbm-bet",
  "neta-vip": "/go/neta-vip",
  "ok-rummy": "/go/ok-rummy",
  "rumble-rummy": "/go/rumble-rummy",
  "rummy-91": "https://www.rummy91q.bet/?code=UXT67QH88MK&t=1781963162",
  "rummy-ludo": "/go/rummy-ludo",
  "rummy-77": "/go/maha-games",
  "rummy-888": "/go/rummy-888",
  "saga-slots": "/go/saga-slots",
  "share-slots": "https://share977.com/?code=YAZ4PR9XNK4&t=1781964196",
  "slot-spin": "https://slotsspiny.com/?code=C1A3LUE98Y9&t=1781964366",
  "slots-winner": "/go/slots-winner",
  "spin-crush": "/go/spin-crush",
  "spin-gold": "/go/spin-gold",
  "spin-winner": "/go/spin-winner",
  "spin-101": "/go/spin-101",
  "top-rummy": "/go/spin-rummy",
  "yes-spin": "/go/yes-spin",
  "yono-arcade": "/go/yono-arcade",
  "yono-games": "/go/yono-games",
  "yono-rummy": "/go/yono-rummy",
  "yono-slots": "/go/yono-slots",
  "yono-vip": "/go/yono-vip",
  "yono-777": "/go/yono-777",
  "win-rummy": "/go/winrummy",
  "123-rummy": "/go/123-rummy",
  "cash-rummy": "/go/cash-rummy",
  "rush-gala": "/go/rush-gala",
  "spin-dost": "/go/spindost",
  "jeet-spin": "/go/jeet-spin",
  "jaiho-play": "https://jaihogo.com/?code=E4VW58CDZFY&t=1792035058",
  "gold-rummy": "https://goldrummy20.com/?code=JLX7LRP2YTG&t=1787111858",
  "vip-rummy": "/go/vip-rummy",
  "money-rummy": "/go/money-rummy",
  "spin-rummy": "/go/spin-rummy",
  "spin-777": "https://spin777-t.com/?code=YLWAEF9UZ9W&t=1782473441",
  "yn-777": "/go/yn-777",
  "kkk-rummy": "/go/saga-slots",
};

function app(slug: string, name: string, category: AppCategory): AppRecord {
  const baseEditorial = appEditorial[slug];
  if (!baseEditorial) throw new Error(`Missing editorial profile for ${slug}`);
  // generatedAppArticles is filled in on the server by the content pipeline (the git copy is an
  // empty stub); handAuthoredAppArticles is tracked in git. When a record has both, the most
  // recently modified article wins, so an older pipeline article never hides a newer one.
  const generated = generatedAppArticles[slug];
  const handAuthored = handAuthoredAppArticles[slug];
  const article = generated && handAuthored
    ? (handAuthored.dateModified > generated.dateModified ? handAuthored : generated)
    : generated ?? handAuthored;
  const editorial: AppEditorial = article ? { ...baseEditorial, article } : baseEditorial;
  const words = name.replace(/[^a-zA-Z0-9 ]/g, " ").split(/\s+/).filter(Boolean);
  const mark = words.length === 1 ? words[0].slice(0, 2).toUpperCase() : words.map((word) => word[0]).join("").slice(0, 2).toUpperCase();
  return {
    slug,
    name,
    mark,
    image: `/apps/${slug}.webp`,
    category,
    summary: editorial.summary,
    status: "Reviewed",
    statusKind: "confirmed",
    availability: editorial.localContext,
    source: editorial.identityFocus,
    technical: editorial.apkFocus,
    downloadUrl: appDownloadUrls[slug],
    reviewed: editorial.article?.dateModified ? `Reviewed ${editorial.article.dateModified}` : "Not yet independently reviewed",
    accent: categoryAccent[category],
    editorial,
  };
}

export const apps: AppRecord[] = [
  app("yono-rummy", "Yono Rummy", "Rummy"),
  app("yono-777", "Yono 777", "Arcade"),
  app("dhan-game", "Dhan Game", "Other"),
  app("win-rummy", "Win Rummy", "Rummy"),
  app("yono-arcade", "Yono Arcade", "Arcade"),
  app("yono-slots", "Yono Slots", "Slots"),
  app("101z", "101Z", "Spin"),
  app("567-slots", "567 Slots", "Slots"),
  app("777-game", "777 Game", "Arcade"),
  app("789-jackpots", "789 Jackpots", "Slots"),
  app("abc-rummy", "ABC Rummy", "Rummy"),
  app("bet-213", "Bet 213", "Slots"),
  app("bingo-101", "Bingo 101", "Other"),
  app("boss-rummy", "Boss Rummy", "Rummy"),
  app("club-inr", "Club INR", "Other"),
  app("game-rummy", "Game Rummy", "Rummy"),
  app("gogo-rummy", "Gogo Rummy", "Rummy"),
  app("hi-rummy", "Hi Rummy", "Rummy"),
  app("hindi-777", "Hindi 777", "Arcade"),
  app("ind-club", "IND Club", "Other"),
  app("ind-rummy", "IND Rummy", "Rummy"),
  app("ind-slots", "IND Slots", "Slots"),
  app("inr-rummy", "INR Rummy", "Rummy"),
  app("jaiho-777", "Jaiho 777", "Arcade"),
  app("jaiho-arcade", "Jaiho Arcade", "Arcade"),
  app("jaiho-rummy", "Jaiho Rummy", "Rummy"),
  app("jaiho-slots", "Jaiho Slots", "Slots"),
  app("jaiho-spin", "Jaiho Spin", "Spin"),
  app("jaiho-win", "Jaiho Win", "Arcade"),
  app("jaiho-91", "Jaiho 91", "Arcade"),
  app("joy-rummy", "Joy Rummy", "Rummy"),
  app("love-rummy", "Love Rummy", "Rummy"),
  app("maha-games", "Maha Games", "Arcade"),
  app("max-rummy", "Max Rummy", "Rummy"),
  app("mbm-bet", "MBM Bet", "Other"),
  app("neta-vip", "Neta VIP", "Other"),
  app("ok-rummy", "OK Rummy", "Rummy"),
  app("rumble-rummy", "Rumble Rummy", "Rummy"),
  app("rummy-91", "Rummy 91", "Rummy"),
  app("rummy-ludo", "Rummy Ludo", "Rummy"),
  app("rummy-77", "Rummy 77", "Rummy"),
  app("rummy-888", "Rummy 888", "Rummy"),
  app("saga-slots", "Saga Slots", "Slots"),
  app("share-slots", "Share Slots", "Slots"),
  app("slot-spin", "Slot Spin", "Spin"),
  app("slots-winner", "Slots Winner", "Slots"),
  app("spin-101", "Spin 101", "Spin"),
  app("spin-crush", "Spin Crush", "Spin"),
  app("spin-gold", "Spin Gold", "Spin"),
  app("spin-winner", "Spin Winner", "Spin"),
  app("top-rummy", "Top Rummy", "Rummy"),
  app("yes-spin", "Yes Spin", "Spin"),
  app("yn-777", "YN 777", "Arcade"),
  app("yono-games", "Yono Games", "Other"),
  app("yono-vip", "Yono VIP", "Other"),
  app("123-rummy", "123 Rummy", "Rummy"),
  app("cash-rummy", "Cash Rummy", "Other"),
  app("rush-gala", "Rush Gala", "Other"),
  app("spin-dost", "Spin Dost", "Spin"),
  app("jeet-spin", "Jeet Spin", "Spin"),
  app("jaiho-play", "Jaiho Play", "Arcade"),
  app("gold-rummy", "Gold Rummy", "Rummy"),
  app("vip-rummy", "VIP Rummy", "Rummy"),
  app("money-rummy", "Money Rummy", "Rummy"),
  app("spin-rummy", "Spin Rummy", "Rummy"),
  app("spin-777", "Spin 777", "Spin"),
  app("kkk-rummy", "KKK Rummy", "Other"),
];

export const categories = [
  { name: "Rummy", slug: "rummy", code: "RMY", description: "Card-game app records documented in the catalog." },
  { name: "Slots", slug: "slots", code: "SLT", description: "Records associated with slot-style gaming experiences." },
  { name: "Arcade", slug: "arcade", code: "ARC", description: "Arcade-oriented applications and mixed game collections." },
  { name: "Spin", slug: "spin", code: "SPN", description: "Applications associated with spin-style game features." },
  { name: "Other", slug: "other", code: "OTH", description: "App identities that do not yet fit a supported category." },
];

const handAuthoredGuides = [
  {
    slug: "what-is-an-apk",
    number: "01",
    title: "What Is an APK?",
    summary: "Understand Android application packages and why some apps are distributed outside major stores.",
    read: "4 min",
  },
  {
    slug: "how-to-install-apk",
    number: "02",
    title: "How to Install an APK",
    summary: "Follow a careful installation flow without assuming every app or Android device behaves the same way.",
    read: "6 min",
  },
  {
    slug: "how-to-check-apk-source",
    number: "03",
    title: "How to Check an APK Source",
    summary: "Inspect the domain, publisher signals and file context before deciding whether to continue.",
    read: "5 min",
  },
  {
    slug: "android-app-permissions",
    number: "04",
    title: "Android Permissions Explained",
    summary: "Learn what common permissions do and which unexpected requests deserve a closer look.",
    read: "7 min",
  },
  {
    slug: "how-to-check-apk-signer",
    number: "05",
    title: "How to Check an APK's Package Name and Signer",
    summary: "Learn what a package name and signing certificate actually prove, and practical ways to compare them before trusting an install or update.",
    read: "6 min",
  },
  {
    slug: "android-developer-verification",
    number: "06",
    title: "Android Developer Verification: What It Means for Sideloaded APKs",
    summary: "Google's developer-verification rollout is live in four countries (not India yet), with a 2027 global timeline. What the new sideloading \"advanced flow\" changes -- and what it doesn't.",
    read: "6 min",
  },
  {
    slug: "how-to-verify-apk-file-integrity",
    number: "07",
    title: "How to Verify an APK File's Integrity Before Installing It (Checksum Checks)",
    summary: "Learn how a SHA-256 checksum confirms an APK download matches what the source published, and why that checks something different from Android's own signer verification.",
    read: "6 min",
  },
  {
    slug: "123-rummy-launch",
    number: "08",
    title: "123 Rummy: Launch Date and What to Check First",
    summary: "123 Rummy launched 16 November 2026. A download link is now live; no welcome bonus or promo code has been confirmed yet.",
    read: "3 min",
  },
  {
    slug: "rush-gala-launch",
    number: "09",
    title: "Rush Gala: Launch Date and What to Check First",
    summary: "Rush Gala launched 23 November 2026. A download link is now live; bonus, deposit and withdrawal figures are stated by the operator's own listing.",
    read: "3 min",
  },
  {
    slug: "apk-split-files-explained",
    number: "10",
    title: "Why a Single APK File Can Fail to Install (Split APKs Explained)",
    summary: "Some Android apps need a base APK plus separate split files to install. Here's what that means for a sideloaded download, and why one file can be incomplete.",
    read: "6 min",
  },
  {
    slug: "spin-dost-launch",
    number: "11",
    title: "Spin Dost: Launch Date and What to Check First",
    summary: "Spin Dost launched 1 December 2026. A download link is now live; game type, welcome bonus, minimum deposit and withdrawal have not yet been confirmed.",
    read: "3 min",
  },
  {
    slug: "android-minimum-target-api-level-block",
    number: "12",
    title: "Android's Minimum Target API Level Block: Why Some Apps Can't Install At All",
    summary: "Since Android 14, apps built to target SDK 22 or lower can't be installed at all -- a security block aimed at malware that dodges Android's newer permission rules.",
    read: "6 min",
  },
  {
    slug: "cash-rummy-launch",
    number: "13",
    title: "Cash Rummy: Launch Date and What to Check First",
    summary: "Cash Rummy launched 5 November 2026 as a ten-game real-money bundle. A download link is now live; the operator states a 50-500 welcome bonus range and 100 minimum withdrawal, both unconfirmed.",
    read: "4 min",
  },
  {
    slug: "dhangame-play-store-lookalikes",
    number: "14",
    title: "DhanGame on Play Store: Why the Name Isn't Enough",
    summary: "A Play Store search for DhanGame can return more than one result. Here's what a 28 September 2026 check found, and how to tell which listing is which.",
    read: "6 min",
  },
  {
    slug: "are-yono-apps-connected-to-sbi-yono",
    number: "15",
    title: "Is Yono Rummy (or Any Yono-Named App) Connected to SBI's YONO?",
    summary: "Yono Rummy, Yono 777, Yono Arcade, Yono Slots, Yono VIP and Yono Games share a name with SBI's YONO banking app and nothing else. Why the overlap exists, and how to tell them apart.",
    read: "7 min",
  },
  {
    slug: "play-protect-blocked-app-india",
    number: "16",
    title: "Why Play Protect Blocks Some APK Installs in India",
    summary: "Google can stop an APK from outside the Play Store when it asks for SMS, notification or accessibility access. What the block means, and what to do next.",
    read: "4 min",
  },
  {
    slug: "yono-apps-on-iphone",
    number: "17",
    title: "Can You Install Yono Apps on an iPhone?",
    summary: "Yono apps come as APK files, which an iPhone cannot install. What we found on 65 Yono download pages, and what an \"iOS download\" button really is.",
    read: "4 min",
  },
  {
    slug: "kkk-rummy-launch",
    number: "18",
    title: "KKK Rummy Is Live: Download Link and Open Questions",
    summary: "KKK Rummy opened on 21 December 2026. The download link is on its app record; its operator, games, bonus and deposit limits remain unconfirmed.",
    read: "3 min",
  },
  {
    slug: "is-there-a-yono-store-app",
    number: "19",
    title: "Is There a \"Yono Store\" App?",
    summary: "No app or official store called Yono Store turned up in our 19 December 2026 check. What the name usually means, and how to tell a real Play listing from a copy.",
    read: "4 min",
  },
  {
    slug: "chrome-apk-download-warning",
    number: "20",
    title: "Why Chrome Warns You When You Download an APK",
    summary: "Chrome can warn about an APK download or block it. What Google says each kind of warning means, how it differs from Play Protect, and what to check next.",
    read: "5 min",
  },
];

export const guides = [...handAuthoredGuides, ...generatedGuideIndexEntries];

export const safetyChecks = [
  ["01", "Check the app name", "Confirm that the name and identity match the app you intended to find."],
  ["02", "Inspect the source", "Look closely at the domain or store providing the application."],
  ["03", "Check the publisher", "Compare publisher information using an appropriate primary source."],
  ["04", "Compare details", "Use package, version and file details only when a reliable record exists."],
  ["05", "Review permissions", "Consider whether requested access is appropriate for the app’s purpose."],
  ["06", "Reject guarantees", "A ‘100% safe’ badge is not a substitute for source verification."],
];

export const faqs = [
  ["What is Yono Play Store?", "Yono Play Store is an independent catalog for discovering Yono gaming applications and reviewing available app, source, installation and verification information."],
  ["Is this the Google Play Store?", "No. YonoPlayStore.com is an independent website. It is not Google Play and is not operated by Google."],
  ["Is every listed app official?", "No. A catalog listing does not mean Yono Play Store develops, operates or officially represents the application."],
  ["Can I download apps here?", "Many records include a Download APK button that opens a third-party source supplied for that app. Yono Play Store does not host those files; visitors should verify the final domain, publisher, package and permissions before installing."],
  ["Are all Yono apps safe?", "No blanket guarantee is made. Safety depends on the specific app, publisher, source, file and requested permissions."],
  ["Does this site publish promo codes?", "No. The catalog focuses on app discovery, download-source information and installation guidance rather than maintaining a general promo-code database."],
];
