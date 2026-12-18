import type { Metadata } from "next";
import type { HeroLang } from "@/lib/hero-locale";
import { SITE_NAME, SITE_URL } from "@/lib/seo";

export type GuideSlug =
  | "autopilot"
  | "family-hub"
  | "medicine-reminders"
  | "family-money"
  | "wiseai"
  | "family-safety";

export interface GuideSectionBlock {
  id: string;
  heading: string;
  body: string[];
  bullets?: string[];
  tip?: string;
}

export interface GuideComparisonRow {
  criterion: string;
  typical: string;
  lifewise: string;
}

export interface GuideQAItem {
  q: string;
  a: string;
}

export interface GuideDefinition {
  slug: GuideSlug;
  path: `/${GuideSlug}`;
  category: string;
  readTime: string;
  updatedAt: string;
  /** 50-60 chars optimal SEO title (rendered with metadataBase template or absolute) */
  seoTitle: string;
  /** 150-160 chars optimal meta description */
  seoDescription: string;
  keywords: readonly string[];
  /** Multi-language hero presentation (EN / HI / GU) */
  badge: Record<HeroLang, string>;
  h1: Record<HeroLang, string>;
  pitch: Record<HeroLang, string>;
  /** AEO Definition Block (direct, extractable answer in first 200 words) */
  definitionTitle: string;
  definitionTerm: string;
  definitionBody: string;
  keyStats: { label: string; value: string }[];
  stepsTitle: string;
  steps: { title: string; detail: string }[];
  comparisonTitle: string;
  comparisonRows: GuideComparisonRow[];
  sections: GuideSectionBlock[];
  qas: GuideQAItem[];
  accentGradient: string;
  cardSummary: string;
}

export const AUTOPILOT_LOCALIZED_EXAMPLE: Record<
  HeroLang,
  {
    title: string;
    subtitle: string;
    budgetLabel: string;
    emiLabel: string;
    savingsLabel: string;
    normalTrap: string;
    resultLabel: string;
    pillarsTitle: string;
    pillars: { title: string; points: string[] }[];
    decisionTitle: string;
  }
> = {
  en: {
    title: "Real-World Example: Monthly Budget ₹50,000",
    subtitle: "How Autopilot protects your rent, EMIs, and savings from day 1",
    budgetLabel: "Monthly Salary / Budget: ₹50,000",
    emiLabel: "Rent / EMI on 10th: ₹15,000 (Locked)",
    savingsLabel: "Monthly SIP / Savings: ₹5,000 (Locked)",
    normalTrap:
      "In a normal tracker you see ₹50,000 sitting in your account, overspend early in the month, and scramble before the 10th.",
    resultLabel: "Safe to Spend Today: ₹1,000 / day",
    pillarsTitle: "5 Core Pillars of LifeWise Autopilot",
    pillars: [
      {
        title: "1. Safe to Spend Today",
        points: [
          "Separates your savings target, month-to-date spend, and all unpaid EMIs/bills to compute one exact daily limit.",
          "Updates live whenever you mark a bill Paid or add a daily UPI/Cash expense — and never deducts the same bill twice."
        ]
      },
      {
        title: "2. Fixed Money Shield (Rent, EMIs & Bills)",
        points: [
          "Keeps rent, loan EMIs, electricity-gas-fiber bills, milk/maid/tuition cash expenses, credit cards, and SIPs in one place.",
          "Detects recurring patterns from SMS or history and asks Yes / Edit / Ignore — wrong entries never auto-save.",
          "Pay directly via GPay / UPI apps from inside the bill card and flip Paid / Unpaid with one tap."
        ]
      },
      {
        title: "3. Smart Bounce Shield & Cash Crunch Alerts",
        points: [
          "Salary-Week (1st–10th) Warning alerts early if 60% or more of your EMIs/bills hit between the 1st and 10th.",
          "Low-Balance Check compares your last 72h bank balance SMS with upcoming EMIs and warns before any auto-debit bounces."
        ]
      },
      {
        title: "4. On-Time Reminders & Morning Daily Brief",
        points: [
          "Sends scheduled reminders 3 days before, 1 day before, and on the due date — and stops alerts once marked Paid.",
          "Morning Autopilot Brief lands at your chosen hour so every day starts with exact clarity on safe daily spend."
        ]
      },
      {
        title: "5. Two Smart Decision Tools (New EMI Impact + Loan Killer)",
        points: [
          "New EMI Impact Check tests how a new phone, bike, or loan EMI reduces your daily Safe to Spend limit before you commit.",
          "Loan Killer Calculator shows live total interest saved in ₹ and months shaved off by adding +₹500/+₹1,000 monthly or lump-sum bonuses."
        ]
      }
    ],
    decisionTitle: "Interactive Autopilot Calculators — Test Your Numbers Live"
  },
  gu: {
    title: "Real-World ઉદાહરણ: મહિનાનું બજેટ ₹50,000",
    subtitle: "Autopilot પહેલા દિવસથી જ તમારી બચત, ભાડું અને EMIs કેવી રીતે સુરક્ષિત રાખે છે",
    budgetLabel: "મહિનાનું બજેટ: ₹50,000",
    emiLabel: "10 તારીખે ભાડું / EMI: ₹15,000 (Locked)",
    savingsLabel: "માસિક SIP / બચત: ₹5,000 (Locked)",
    normalTrap:
      "નોર્મલ એપમાં ₹50,000 પડ્યા દેખાય એટલે શરૂઆતમાં વધારે ખર્ચાઈ જાય અને મહિનાના અંતે તકલીફ પડે.",
    resultLabel: "Safe to Spend Today: ₹1,000 / દિવસ",
    pillarsTitle: "Autopilot ના 5 મુખ્ય ફાયદા (Step-by-Step)",
    pillars: [
      {
        title: "1. Safe to Spend Today (આજની ચોક્કસ ખર્ચ મર્યાદા)",
        points: [
          "તમારી બચત, અત્યાર સુધીનો ખર્ચ અને બાકી Fixed બિલો/EMIs અલગ કાઢીને રોજની exact લિમિટ આપે છે.",
          "બિલ Paid કરો કે UPI/Cash ખર્ચ ઉમેરો એટલે તરત રિયલ-ટાઇમ અપડેટ થાય — કોઈ બિલ બે વાર બાદ થતું નથી."
        ]
      },
      {
        title: "2. Fixed Money Shield (બધા બિલ, EMI અને ઘરખર્ચનું કવચ)",
        points: [
          "ભાડું, લોન EMI, લાઇટ-ગેસ-ફાઇબર બિલ, દૂધ/કામવાળા/ટ્યુશન કેશ ઘરખર્ચ, Credit Card અને SIP એક જ જગ્યાએ રહે છે.",
          "SMS કે જૂની હિસ્ટ્રીમાંથી વારંવાર આવતા ખર્ચ પકડીને ફક્ત Yes / Edit / Ignore પૂછે છે.",
          "UPI ID હોય તો અંદરથી જ GPay દ્વારા સીધું પેમેન્ટ અને એક ટૉગલથી Paid / Unpaid બદલી શકાય."
        ]
      },
      {
        title: "3. Smart Bounce Shield & Cash Crunch Alerts (પેનલ્ટીથી બચાવ)",
        points: [
          "Salary-Week (1st–10th) Warning: 60% કે વધુ EMIs/બિલ 1 થી 10 તારીખ વચ્ચે કપાતા હોય તો અગાઉથી ચેતવે છે.",
          "Low-Balance Check: છેલ્લા 72 કલાકના બેંક બેલેન્સ SMS ને upcoming EMI સાથે સરખાવી બાઉન્સ પહેલાં અલર્ટ આપે છે."
        ]
      },
      {
        title: "4. On-Time Reminders & Morning Daily Brief",
        points: [
          "દરેક બિલ માટે 3 દિવસ પહેલાં, 1 દિવસ પહેલાં અને Due તારીખે રિમાઇન્ડર — Paid થયે એલર્ટ જાતે બંધ.",
          "રોજ સવારે Morning Autopilot Brief દ્વારા આજની સેફ ખર્ચ લિમિટ તરત મળી જાય."
        ]
      },
      {
        title: "5. બે સ્માર્ટ નિર્ણય ટૂલ્સ (New EMI Impact + Loan Killer)",
        points: [
          "New EMI Impact Check: નવો ફોન, બાઇક કે લોન EMI લેતા પહેલાં check કરો કે રોજની ખર્ચ મર્યાદા કેટલી ઘટશે.",
          "Loan Killer Calculator: +₹500 કે +₹1,000 વધારે ભરવાથી અથવા બોનસ જમા કરવાથી કેટલું વ્યાજ અને કેટલા મહિના બચશે તે live જુઓ."
        ]
      }
    ],
    decisionTitle: "લાઈવ Autopilot સિમ્યુલેટર — તમારા બજેટ સાથે ટેસ્ટ કરો"
  },
  hi: {
    title: "Real-World उदाहरण: महीने का बजट ₹50,000",
    subtitle: "Autopilot पहले दिन से आपकी बचत, किराया और EMIs को कैसे सुरक्षित रखता है",
    budgetLabel: "मासिक सैलरी / बजट: ₹50,000",
    emiLabel: "10 तारीख को किराया / EMI: ₹15,000 (Locked)",
    savingsLabel: "मासिक SIP / बचत: ₹5,000 (Locked)",
    normalTrap:
      "सामान्य ऐप में ₹50,000 दिखने से शुरुआती दिनों में ज्यादा खर्च हो जाता है और महीने के अंत में दिक्कत आती है।",
    resultLabel: "Safe to Spend Today: ₹1,000 / दिन",
    pillarsTitle: "LifeWise Autopilot के 5 मुख्य फायदे",
    pillars: [
      {
        title: "1. Safe to Spend Today (आज की सटीक खर्च सीमा)",
        points: [
          "बचत, अब तक का खर्च और बचे Fixed बिल/EMIs अलग रखकर रोज़ की सटीक खर्च सीमा दिखाता है।",
          "बिल Paid करने या UPI/Cash खर्च जोड़ते ही रियल-टाइम अपडेट होता है — कोई बिल दो बार नहीं घटता।"
        ]
      },
      {
        title: "2. Fixed Money Shield (सभी बिल, EMI और घर का खर्च)",
        points: [
          "किराया, लोन EMI, बिजली-गैस-फाइबर बिल, दूध/मेड/ट्यूशन कैश खर्च, Credit Card और SIP एक जगह रहते हैं।",
          "SMS या पुरानी हिस्ट्री से बार-बार आने वाले खर्च पहचानकर सिर्फ Yes / Edit / Ignore पूछता है।",
          "UPI ID से अंदर ही GPay के ज़रिए पेमेंट और एक टॉगल से Paid / Unpaid बदल सकते हैं।"
        ]
      },
      {
        title: "3. Smart Bounce Shield & Cash Crunch Alerts",
        points: [
          "Salary-Week (1st–10th) Warning: 60% या अधिक EMIs/बिल 1 से 10 तारीख के बीच हों तो पहले ही चेतावनी देता है।",
          "Low-Balance Check: पिछले 72 घंटों के बैंक बैलेंस SMS को आने वाले EMI से मिलाकर ऑटो-डेबिट बाउंस से पहले अलर्ट देता है।"
        ]
      },
      {
        title: "4. On-Time Reminders & Morning Daily Brief",
        points: [
          "हर बिल के लिए 3 दिन पहले, 1 दिन पहले और Due डेट पर रिमाइंडर — Paid होते ही अलर्ट अपने आप बंद।",
          "हर सुबह Morning Autopilot Brief से पता चलता है कि आज कितना खर्च करना सेफ है।"
        ]
      },
      {
        title: "5. दो स्मार्ट निर्णय टूल्स (New EMI Impact + Loan Killer)",
        points: [
          "New EMI Impact Check: नया फोन, बाइक या लोन EMI लेने से पहले देखें कि रोज़ की खर्च सीमा कितनी घटेगी।",
          "Loan Killer Calculator: हर महीने सिर्फ +₹500 या +₹1,000 अतिरिक्त या बोनस देने से कितना ब्याज और कितने महीने बचेंगे, लाइव देखें।"
        ]
      }
    ],
    decisionTitle: "लाइव Autopilot कैलकुलेटर — अपने नंबर टेस्ट करें"
  }
};

export const GUIDES: readonly GuideDefinition[] = [
  {
    slug: "autopilot",
    path: "/autopilot",
    category: "Money & EMIs",
    readTime: "6 min guide + live tools",
    updatedAt: "2026-12-18",
    seoTitle: "LifeWise Autopilot: Safe to Spend & Loan Killer App",
    seoDescription:
      "Lock savings, rent, EMIs, and bills first with LifeWise Autopilot. Get Safe to Spend Today, 72h Bounce Shield alerts, New EMI check, Loan Killer tools.",
    keywords: [
      "LifeWise Autopilot",
      "Safe to Spend Today app India",
      "EMI bounce shield alert",
      "salary week warning app",
      "Loan Killer calculator India",
      "New EMI impact checker",
      "fixed money shield bill tracker"
    ],
    badge: {
      en: "Money Engine · Replaces Manual Scanning",
      gu: "મની એન્જિન · સ્માર્ટ બજેટ અને EMI કવચ",
      hi: "मनी इंजन · स्मार्ट बजट और EMI सुरक्षा"
    },
    h1: {
      en: "Autopilot: Know Your Real Safe to Spend Today — Before EMIs Hit",
      gu: "Autopilot: બચત અને બધા EMI અલગ રાખીને આજની ચોક્કસ Safe to Spend લિમિટ જુઓ",
      hi: "Autopilot: बचत और सभी EMI अलग रखकर आज की असली Safe to Spend लिमिट जानें"
    },
    pitch: {
      en: "Setting aside your savings, rent, utility bills, and every EMI first, LifeWise Autopilot calculates every morning how many rupees you can safely spend today without anxiety.",
      gu: "તમારી સેલેરી કે બજેટમાંથી બચત (Savings), ભાડું, બિલ અને બધા EMIs પહેલેથી અલગ રાખીને, આજે તમે બેફિકર થઈને કેટલા રૂપિયા ખર્ચી શકો છો તે LifeWise Autopilot દરરોજ સવારે ચોક્કસ ગણીને બતાવે છે.",
      hi: "आपकी सैलरी या बजट से बचत (Savings), किराया, बिल और सभी EMIs पहले ही अलग रखकर, आज आप बेफिक्र होकर कितने रुपये खर्च कर सकते हैं यह LifeWise Autopilot हर सुबह सटीक गिनकर बताता है।"
    },
    definitionTitle: "What is LifeWise Autopilot?",
    definitionTerm: "LifeWise Autopilot",
    definitionBody:
      "LifeWise Autopilot is a proactive cash-flow and commitment engine inside LifeWise: Your Smart Life Assistant. Instead of showing your entire bank balance as spendable money, Autopilot locks your monthly savings target and upcoming fixed bills, rent, EMIs, SIPs, credit cards, and household cash obligations upfront—calculating an exact Safe to Spend Today allowance, guarding against low-balance auto-debit bounces, and simulating loan prepayments.",
    keyStats: [
      { label: "Daily Clarity", value: "Morning 8 AM Brief" },
      { label: "Reminder Window", value: "3d · 1d · Due Date" },
      { label: "Salary-Week Alert", value: "≥60% 1st–10th Flag" },
      { label: "Decision Tools", value: "EMI Check + Loan Killer" }
    ],
    stepsTitle: "How LifeWise Autopilot Protects Every Rupee",
    steps: [
      {
        title: "Lock Savings & Fixed Money Shield Upfront",
        detail:
          "Set your monthly budget (e.g., ₹50,000), lock your SIP/savings (₹5,000), and place rent, EMIs, electricity, fiber, milk/maid cash, and credit cards into Fixed Money Shield."
      },
      {
        title: "Review Auto-Detected Recurring Expenses Safely",
        detail:
          "When recurring bills or EMIs appear in SMS or history, Autopilot prompts Yes, Edit, or Ignore—nothing wrong ever enters automatically."
      },
      {
        title: "Prevent Auto-Debit Penalties with Bounce Shield",
        detail:
          "Receive early Salary-Week (1st–10th) warnings when 60%+ obligations cluster together, plus 72-hour Low-Balance checks comparing SMS bank balance with upcoming EMIs."
      },
      {
        title: "Pay Directly via UPI & Auto-Stop Alerts",
        detail:
          "Tap Pay via GPay or any UPI app from inside the card, toggle Paid/Unpaid once, and Autopilot stops notifications immediately without double-deducting."
      },
      {
        title: "Simulate Future Loans & Accelerate Debt Payoff",
        detail:
          "Test any bike or phone purchase with New EMI Impact Check before signing, or use the Loan Killer Calculator to see exact months and interest saved with +₹500/₹1,000 extra."
      }
    ],
    comparisonTitle: "Typical Expense Trackers vs LifeWise Autopilot",
    comparisonRows: [
      {
        criterion: "Daily budget visibility",
        typical: "Shows gross balance left—causes early-month overspending",
        lifewise: "Locks savings & EMIs first → true Safe to Spend Today"
      },
      {
        criterion: "Double-deduction protection",
        typical: "Manual entry + paid bill both reduce budget twice",
        lifewise: "Single linked shield flips cleanly when Paid"
      },
      {
        criterion: "Auto-debit bounce protection",
        typical: "No warning until bank charges bounce penalty",
        lifewise: "72h Low-Balance check + 1st–10th Salary-Week ≥60% alert"
      },
      {
        criterion: "Recurring SMS & cash bills",
        typical: "Auto-dumps noisy data or misses cash milk/maid",
        lifewise: "Smart detection asks Yes / Edit / Ignore + household cash track"
      },
      {
        criterion: "New loan / prepayment planning",
        typical: "Separate spreadsheets required",
        lifewise: "Built-in New EMI Impact Check + Loan Killer Calculator"
      }
    ],
    sections: [
      {
        id: "safe-to-spend-logic",
        heading: "How Safe to Spend Today Eliminates Month-End Crunch",
        body: [
          "Most budgeting apps fail Indian salaried households because they divide total income without subtracting obligations scheduled for the 5th, 10th, or 15th. Seeing ₹50,000 in an account feels abundant on the 2nd of the month, even when ₹20,000 is already spoken for.",
          "LifeWise Autopilot isolates Committed Money (unpaid rent, loan EMIs, credit card dues, utilities, cash domestic help, and SIP savings) the moment the month begins. Each morning, your remaining free buffer is divided evenly across remaining calendar days so every coffee, grocery run, or outing has a guilt-free green boundary."
        ],
        tip: "Zero double deduction: Marking an electricity bill Paid updates its shield status immediately without subtracting the amount twice."
      },
      {
        id: "bounce-shield-mechanics",
        heading: "Inside Smart Bounce Shield & 72-Hour Low Balance Checks",
        body: [
          "One missed NACH or ECS auto-debit bounce in India triggers ₹295–₹750 bank penalties and hurts CIBIL credit health. Autopilot runs two proactive shields continuously:",
          "First, Salary-Week Clustering Detection flags your month whenever 60% or more of fixed EMIs and bills fall between the 1st and 10th—giving immediate visibility before heavy debit week starts. Second, the 72-hour Low-Balance Check compares your most recent bank balance SMS against upcoming unpaid EMIs so you can move funds before any mandate hits."
        ]
      }
    ],
    qas: [
      {
        q: "Does LifeWise Autopilot add SMS expenses or cancel subscriptions automatically?",
        a: "No. Detected recurring commitments enter a review confirmation step asking Yes, Edit, or Ignore. You stay in complete control of every entry and every UPI payment."
      },
      {
        q: "What happens to reminders once I pay a bill inside Autopilot?",
        a: "Autopilot notifies at 3 days before, 1 day before, and on the due date at your preferred hour. As soon as you toggle Paid or pay via GPay/UPI, remaining alerts for that billing cycle stop automatically."
      },
      {
        q: "How does New EMI Impact Check differ from Loan Killer?",
        a: "New EMI Impact Check is prospective—showing how taking a new phone, bike, or personal loan EMI lowers your daily Safe to Spend limit right now. Loan Killer is retrospective—showing how paying +₹500/+₹1,000 monthly or a lump-sum bonus cuts total interest and closes an active loan months early."
      }
    ],
    accentGradient: "from-emerald-500/20 via-indigo-500/15 to-teal-500/10",
    cardSummary:
      "Lock savings & EMIs upfront, compute daily Safe to Spend Today, stop auto-debit bounces, and test New EMI Impact & Loan Killer."
  },
  {
    slug: "family-hub",
    path: "/family-hub",
    category: "Core Architecture",
    readTime: "5 min guide + interactive builder",
    updatedAt: "2026-12-18",
    seoTitle: "LifeWise Family Hub: 22 Member Modules in One Smart App",
    seoDescription:
      "Inside LifeWise Family Hub: per-member cards with 22 customizable modules across Care, Money, Daily Life, Home, scoped caregiver roles, real-time sync.",
    keywords: [
      "LifeWise Family Hub",
      "family management app India",
      "family operating system",
      "22 family modules",
      "caregiver permission app India"
    ],
    badge: {
      en: "Flagship Architecture · Member-First",
      gu: "ફ્લેગશિપ ફીચર · ફેમિલી હબ (22 મોડ્યુલ્સ)",
      hi: "फ्लैगशिप फीचर · फैमिली हब (22 मॉड्यूल)"
    },
    h1: {
      en: "Family Hub: Why Organizing by Family Member Beats Dozens of Separate Apps",
      gu: "Family Hub: દરેક સભ્યનું અલગ કાર્ડ — દવા, બિલ, હેલ્થ અને ડોક્યુમેન્ટ એક જગ્યાએ",
      hi: "Family Hub: हर सदस्य का अलग कार्ड — दवाई, बिल, हेल्थ और डॉक्यूमेंट एक ही जगह"
    },
    pitch: {
      en: "Each member of your household gets their own card inside Family Hub—showing only the modules they actually need across Care, Money, Daily Life, and Home.",
      gu: "Family Hub માં દરેક પરિવારજનનું અલગ કાર્ડ હોય છે—જેમાં ફક્ત તેમના કામના મોડ્યુલ્સ (દવા, બિલ, હેલ્થ, ડોક્યુમેન્ટ, SOS) જ ચાલુ રહે છે.",
      hi: "Family Hub में परिवार के हर सदस्य का अपना कार्ड होता है—जिसमें सिर्फ़ उनके काम के मॉड्यूल (दवाई, बिल, हेल्थ, डॉक्यूमेंट, SOS) सक्रिय रहते हैं।"
    },
    definitionTitle: "What is LifeWise Family Hub?",
    definitionTerm: "LifeWise Family Hub",
    definitionBody:
      "LifeWise Family Hub is the flagship member-first workspace inside LifeWise: Your Smart Life Assistant. Instead of lumping everyone's medicines, appointments, insurance policies, bills, and expenses into one chaotic inbox, Family Hub gives each person—parents, spouse, kids, or grandparents—a dedicated profile card powered by 22 modular capabilities synced in real time across authorized caregivers.",
    keyStats: [
      { label: "Total Modules", value: "22 Member Modules" },
      { label: "Core Families", value: "Care · Money · Daily · Home" },
      { label: "Real-Time Sync", value: "Socket + Offline Queue" },
      { label: "Safe History", value: "Toggle keeps past data" }
    ],
    stepsTitle: "How to Set Up Your Family Hub in 3 Minutes",
    steps: [
      {
        title: "Create Cards Only for People You Manage",
        detail:
          "Add Papa, Mummy, spouse, kids, or keep a personal card—every card stays clean with zero dashboard clutter."
      },
      {
        title: "Enable Relevant Modules Per Person",
        detail:
          "Turn on Medicines, Health & SOS for grandparents; Study & Routine for students; Autopilot Bills, Shifts & Family Money for working adults."
      },
      {
        title: "Invite Siblings or Caregivers with Scoped Consent",
        detail:
          "Share medicine or bill access with adult siblings while sensitive Health vitals and Family Location stay governed by each member's explicit consent switch."
      },
      {
        title: "Act Once—Everyone Syncs Without Refreshing",
        detail:
          "Powered by real-time sync with offline idempotency queues, updates reflect instantly across every caregiver phone."
      }
    ],
    comparisonTitle: "Single-Purpose Tools vs LifeWise Family Hub",
    comparisonRows: [
      {
        criterion: "Data organization",
        typical: "Individual account; hard to separate Papa vs Mummy vs self",
        lifewise: "Member-first cards with dedicated Overview, Reminders, Health & Docs"
      },
      {
        criterion: "Module overload",
        typical: "Forces 30 tabs on elderly users",
        lifewise: "Only enabled modules appear on a member's card (reversible anytime)"
      },
      {
        criterion: "Notifications engine",
        typical: "5 apps sending overlapping generic pings",
        lifewise: "25 distinct module sounds + central Family Notifications inbox"
      },
      {
        criterion: "Offline reliability",
        typical: "Fails or creates duplicates offline",
        lifewise: "Offline-first writes with idempotency keys sync cleanly later"
      }
    ],
    sections: [
      {
        id: "module-families",
        heading: "All 22 Modules Grouped Into Four Clean Families",
        body: [
          "LifeWise replaces cluttered dashboards with modular cards tailored to life stage:",
          "Care covers Medicine Tracking, Medication Stock, Doctor Appointments, Health Monitoring (Apple Health & Health Connect), Emergency Hub (SOS), Diet & Indian Food Lookup, Fitness, and Mental Wellness. Money covers Autopilot & Bills, Subscriptions (80+ brands), Family Money, Insurance & DigiLocker Vault, and Digital Keys. Daily Life handles Routines, Tasks, Elder Check-ins, Work & Shifts, Travel & Countdown Cards, Study, and Custom Trackers. Home & Assets adds Vehicles (RC/PUC), Home AMC Maintenance, and Consent Location."
        ]
      }
    ],
    qas: [
      {
        q: "If I turn off a module for my father later, is his historical data deleted?",
        a: "No. Disabling any module hides it cleanly from the member card to keep the interface simple while preserving all historical logs safely."
      },
      {
        q: "Can NRIs abroad manage parents' Family Hub in India?",
        a: "Yes. Adult children in the US, UK, UAE, Canada, Australia, or Singapore routinely manage parents' cards in India—receiving instant missed-dose escalations, doctor reminders, insurance alerts, and multi-currency displays."
      }
    ],
    accentGradient: "from-indigo-500/20 via-violet-500/15 to-sky-500/10",
    cardSummary:
      "Member-first household cards across Care, Money, Daily Life & Home—with scoped caregivers and real-time sync."
  },
  {
    slug: "medicine-reminders",
    path: "/medicine-reminders",
    category: "Family Care & Health",
    readTime: "5 min guide + escalation sim",
    updatedAt: "2026-12-18",
    seoTitle: "Medicine Reminder App for Parents & Caregivers India",
    seoDescription:
      "Never miss Papa or Mummy's BP, sugar, or heart tablets. Senior Mode alerts in 7 Indian languages, 30-min caregiver escalation, and pill stock refills.",
    keywords: [
      "medicine reminder app for parents India",
      "Papa BP tablet reminder",
      "missed dose caregiver alert app",
      "medication stock refill tracker",
      "Senior Mode medicine app Hindi Gujarati"
    ],
    badge: {
      en: "Caregiver Escalation · 7 Indian Languages",
      gu: "દવા રિમાઇન્ડર · કેરગિવર એલર્ટ અને રિફિલ",
      hi: "दवाई रिमाइंडर · केयरगिवर अलर्ट और रिफिल"
    },
    h1: {
      en: "Medicine Reminders That Don't Just Ping Papa — They Alert the Whole Family If Missed",
      gu: "માત્ર અલાર્મ નહીં — પપ્પા દવા ચૂકી જાય તો તરત આખા પરિવારને એલર્ટ આપતું સ્માર્ટ રિમાઇન્ડર",
      hi: "सिर्फ़ अलार्म नहीं — पापा दवाई भूल जाएं तो पूरे परिवार को तुरंत अलर्ट देने वाला सिस्टम"
    },
    pitch: {
      en: "Parents don't want complex charts—one large Taken button on Papa's phone syncs live to you and your siblings, with a 30-minute caregiver escalation safety net.",
      gu: "પપ્પાના ફોનમાં ફક્ત એક મોટું 'Taken' બટન — અને 30 મિનિટમાં ન દબાય તો તમને અને ભાઈ-બહેનને તરત Missed Alert મળી જાય.",
      hi: "पापा के फोन पर सिर्फ़ एक बड़ा 'Taken' बटन — और 30 मिनट में न दबाने पर आपको व भाई-बहन को तुरंत Missed Alert मिल जाता है।"
    },
    definitionTitle: "How LifeWise Medicine Tracking Works for Parents",
    definitionTerm: "LifeWise Medicine Caregiver Loop",
    definitionBody:
      "LifeWise Medicine Tracking combines localized reminder alarms (across 7 Indian languages including Hindi and Gujarati), Senior Mode one-tap confirmation, automatic 30-minute missed-dose escalation to connected caregivers, and Medication Stock monitoring with one-tap deep-link refills to Apollo, 1mg, PharmEasy, Wellness Forever, and Netmeds.",
    keyStats: [
      { label: "Escalation Window", value: "30-Min Missed Alert" },
      { label: "Refill Partners", value: "Apollo · 1mg · PharmEasy" },
      { label: "Senior Action", value: "1-Tap Taken + SOS" },
      { label: "Real-Time Sync", value: "All Siblings Updated" }
    ],
    stepsTitle: "From Morning Dose to Caregiver Peace of Mind",
    steps: [
      {
        title: "Child or Caregiver Configures Everything Remotely",
        detail:
          "Set medicine names, dosages, timings, frequencies, and start/end dates from your own phone onto Papa or Mummy's Family Hub card."
      },
      {
        title: "Senior-Friendly Loud Alert in Own Language",
        detail:
          "At 8:00 AM or 8:00 PM, your parent hears a distinct medicine ringtone (from LifeWise's 25-sound kit) with a clear Taken button in English, Hindi, Gujarati, or regional language."
      },
      {
        title: "30-Minute Automated Caregiver Escalation",
        detail:
          "If not marked Taken within 30 minutes, LifeWise flips the status to Missed in red and notifies every authorized caregiver—eliminating evening WhatsApp guessing."
      },
      {
        title: "Track Pill Stock & Reorder Before Running Out",
        detail:
          "Each Taken tap decrements Medication Stock automatically and warns before strips finish, linking directly to Apollo, 1mg, PharmEasy, Wellness Forever, or Netmeds."
      }
    ],
    comparisonTitle: "Basic Alarm / Pill Apps vs LifeWise Family Care",
    comparisonRows: [
      {
        criterion: "When parent misses a pill",
        typical: "Snoozes silently on parent's phone; family never knows",
        lifewise: "Wait 30 min → real-time Missed push alert to children & caregivers"
      },
      {
        criterion: "Caregiver coordination",
        typical: "Constant calls or WhatsApp 'Did anyone ask Papa?'",
        lifewise: "Live Taken timestamp synced simultaneously across siblings"
      },
      {
        criterion: "Refill prevention",
        typical: "Discovered empty strip at night",
        lifewise: "Pill countdown + 1-tap Apollo / 1mg / PharmEasy / Netmeds link"
      },
      {
        criterion: "Safety net",
        typical: "Medication only, no interaction or emergency card",
        lifewise: "Pro medicine interaction check + free Medical ID & SOS card"
      }
    ],
    sections: [
      {
        id: "interaction-safety",
        heading: "Medical Safety & Adherence History Without Diagnosing",
        body: [
          "LifeWise maintains clean historical logs for doctor visits—combining medicine adherence streaks with Blood Pressure, Sugar, and Weight readings synced from manual entries, Apple Health, or Android Health Connect.",
          "Following strict medical safety principles, LifeWise highlights trends, refill alerts, and Pro-tier potential medicine interaction warnings without claiming clinical diagnosis."
        ]
      }
    ],
    qas: [
      {
        q: "Does my elderly parent need to type anything or remember passwords?",
        a: "No. Once you install LifeWise and set their reminders remotely, parents use device fingerprint/Face ID App Lock and only tap one large 'Taken' or 'I'm OK' button."
      },
      {
        q: "What if Papa takes his medicine without internet connectivity?",
        a: "Scheduled reminders work from local device caches offline, and tapping Taken queues safely for zero-duplicate sync once internet returns."
      }
    ],
    accentGradient: "from-rose-500/15 via-pink-500/15 to-amber-500/10",
    cardSummary:
      "Localized medicine alarms, Senior Mode 1-tap Taken, 30-min caregiver missed-dose escalation, and pill stock refill links."
  },
  {
    slug: "family-money",
    path: "/family-money",
    category: "Household Finance",
    readTime: "6 min guide + interactive khata",
    updatedAt: "2026-12-18",
    seoTitle: "Family Money: Shared Family Khata & Safety Net App",
    seoDescription:
      "Modern Indian family khata: see who paid and for whom, auto-capture GPay UPI alerts with Needs Your OK review, spot Money Leaks, build Safety Net funds.",
    keywords: [
      "Family Money app India",
      "shared family khata app",
      "household expense tracker India",
      "Money Leak subscription detector",
      "Safety Net family fund app"
    ],
    badge: {
      en: "Shared Household Khata · Auto-Capture",
      gu: "ફેમિલી મની · શેર્ડ ખાતું અને Money Leak",
      hi: "फैमिली मनी · साझा खाता और Money Leak"
    },
    h1: {
      en: "Family Money: Modern Shared Khata + Safety Net Funds Without Accounting Clutter",
      gu: "Family Money: પરિવારના ખર્ચ, શેર્ડ બેલેન્સ અને સેફ્ટી ફંડ્સનું સરળ ડિજિટલ ખાતું",
      hi: "Family Money: परिवार के खर्च, साझा हिसाब और सेफ्टी फंड्स का आसान डिजिटल खाता"
    },
    pitch: {
      en: "Track who paid, for whom, and balances across the household—separate from fixed Autopilot bills—with opt-in UPI capture, Money Leak detection, and Safety Net savings pools.",
      gu: "કોણે, કોના માટે કેટલા ચૂકવ્યા, Money Leak સબ્સ્ક્રિપ્શન એલર્ટ અને મેડિકલ/એજ્યુકેશન માટે ફેમિલી સેફ્ટી નેટ ફંડ — બધું એક ખાતામાં.",
      hi: "किसने, किसके लिए कितना खर्च किया, Money Leak सब्सक्रिप्शन अलर्ट और मेडिकल/एजुकेशन के लिए फैमिली सेफ्टी फंड — सब एक साफ खाते में।"
    },
    definitionTitle: "What is LifeWise Family Money?",
    definitionTerm: "LifeWise Family Money",
    definitionBody:
      "LifeWise Family Money is a shared household ledger designed specifically for multi-generational families rather than casual roommates. It tracks who paid, who the expense was for, net balances, internal transfers (son to father cleanly separated from spending), Safety Net savings pools, PDF/CSV bank statement imports, and Android UPI payment notification detection with raw message text never stored or uploaded.",
    keyStats: [
      { label: "Bills vs Spend", value: "Never Double-Counted" },
      { label: "Privacy Guarantee", value: "Zero Raw SMS Storage" },
      { label: "NRI Ready", value: "INR + Live FX View" },
      { label: "Shared Goals", value: "Safety Net Funds" }
    ],
    stepsTitle: "How Family Money Keeps Household Finances Fair",
    steps: [
      {
        title: "Separate Obligations from Spending",
        detail:
          "Bills and EMIs live in Fixed Money Shield / Bills; marking a bill Paid can optionally create one linked Family Money ledger entry without duplicating."
      },
      {
        title: "Capture UPI Payments Without Dirty Data",
        detail:
          "On Android, opt-in payment alerts from GPay, PhonePe, Paytm & BHIM (plus clipboard or bank PDF/CSV on iOS & Android) land in a Needs Your OK review queue—never raw text stored on servers."
      },
      {
        title: "Detect Intra-Family Transfers Automatically",
        detail:
          "Money sent from son to Papa is recognized cleanly as a family transfer rather than inflating monthly household grocery or medical expenses."
      },
      {
        title: "Build Approved Safety Net Funds & Close Money Leaks",
        detail:
          "Pool family reserves for Medical, Education, Wedding, or Emergencies with contributor approvals, while Money Leak spots forgotten OTT subscriptions."
      }
    ],
    comparisonTitle: "Roommate Splitters & Paper Khata vs Family Money",
    comparisonRows: [
      {
        criterion: "Intra-family transfers",
        typical: "Counts money sent to parents as personal expense",
        lifewise: "Recognizes internal family transfers without skewing charts"
      },
      {
        criterion: "iPhone & Android capture",
        typical: "Android SMS scrape or purely manual entry",
        lifewise: "PDF/CSV statement import + share-sheet/clipboard (iOS) + notification queue (Android)"
      },
      {
        criterion: "Message privacy",
        typical: "Uploads full raw bank SMS bodies to cloud",
        lifewise: "Reduces locally to structured fields; raw message text never stored"
      },
      {
        criterion: "NRI / Global families",
        typical: "Single currency locks out relatives abroad",
        lifewise: "Stored accurately in INR with ECB multi-currency view (USD, GBP, EUR, AED)"
      }
    ],
    sections: [
      {
        id: "safety-net-pools",
        heading: "Shared Safety Net Funds with Transparent Approvals",
        body: [
          "Indian families rarely keep money purely in isolated silos—siblings contribute toward Papa's medical reserve or a family wedding fund. LifeWise Safety Net Funds let members contribute transparently into named family pools where withdrawals follow clear contributor and approver confirmation rules."
        ]
      }
    ],
    qas: [
      {
        q: "Does Family Money upload my private bank SMS or UPI notification text to servers?",
        a: "No. Payment capture follows strict privacy-by-design: structured amount, merchant, and date fields are extracted for your confirmation under the Needs Your OK queue, while raw message text is never uploaded or stored."
      },
      {
        q: "Does Money Leak cancel unused subscriptions by itself?",
        a: "Never. Money Leak highlights duplicate charges or unused autopay subscriptions (for example two overlapping OTT plans saving ~₹3,600/year) and lets you decide what to pause or cancel."
      }
    ],
    accentGradient: "from-violet-500/20 via-indigo-500/15 to-emerald-500/10",
    cardSummary:
      "Shared household ledger, Needs Your OK UPI auto-capture, Money Leak alerts, Safety Net pools & INR/FX display."
  },
  {
    slug: "wiseai",
    path: "/wiseai",
    category: "AI & Privacy",
    readTime: "5 min guide + live voice/AI demo",
    updatedAt: "2026-12-18",
    seoTitle: "WiseAI: Bilingual Voice & Private Family AI Assistant",
    seoDescription:
      "Speak reminders or expenses in natural Hindi, English, Hinglish or ask WiseAI about bills, medicines and family spend. Zero document photos sent to AI.",
    keywords: [
      "WiseAI family assistant",
      "Hindi voice reminder app India",
      "Hinglish expense voice app",
      "DPDP Act private family AI",
      "Whisper voice expense entry"
    ],
    badge: {
      en: "Scoped AI · Bilingual Voice · Private Vault",
      gu: "WiseAI · હિન્દી-અંગ્રેજી વોઈસ અને પ્રાઈવસી",
      hi: "WiseAI · हिंदी-अंग्रेज़ी वॉइस और प्राइवेसी"
    },
    h1: {
      en: "WiseAI & Bilingual Voice: Speak Natural Hindi/English and Act Across Your Family Hub",
      gu: "WiseAI અને વોઈસ એન્ટ્રી: હિન્દી-અંગ્રેજીમાં બોલો અને પરિવારના ડેટા પરથી તરત જવાબ મેળવો",
      hi: "WiseAI और वॉइस एंट्री: हिंदी-अंग्रेज़ी में बोलें और परिवार के डेटा से तुरंत जवाब पाएं"
    },
    pitch: {
      en: "Unlike generic chatbots that know nothing about your home, WiseAI answers directly from your family's schedules, bills, and expenses—and opens the exact right app screen in one tap.",
      gu: "સામાન્ય AI ચેટબોટથી અલગ — WiseAI ફક્ત તમારા પરિવારની દવા, બિલ, ખર્ચ અને મુલાકાતો સમજે છે, અને જવાબ સાથે સીધી Action બટન આપે છે.",
      hi: "सामान्य AI चैटबॉट से अलग — WiseAI आपके परिवार की दवाई, बिल, खर्च और अपॉइंटमेंट जानता है और जवाब के साथ सीधे सही स्क्रीन के एक्शन बटन देता है।"
    },
    definitionTitle: "What Makes WiseAI Different from Generic AI Chatbots?",
    definitionTerm: "WiseAI Assistant",
    definitionBody:
      "WiseAI is LifeWise's in-app scoped family assistant paired with OpenAI Whisper bilingual speech parsing. It answers questions about upcoming appointments, overdue bills, Safe to Spend limits, and Family Money across 30+ actionable deep links while maintaining strict privacy isolation: uploaded Aadhaar, PAN, insurance photos, and raw SMS texts are never sent to the AI assistant.",
    keyStats: [
      { label: "Deep-Link Actions", value: "30+ App Actions" },
      { label: "Voice Engine", value: "Hindi + English + Hinglish" },
      { label: "Vault Isolation", value: "0 Photos Sent to AI" },
      { label: "Indian Law Aligned", value: "DPDP Act 2023" }
    ],
    stepsTitle: "Speak, Confirm, or Ask in Seconds",
    steps: [
      {
        title: "Speak Naturally in Hindi, English, or Mixed Voice",
        detail:
          "Say 'Papa ko kal subah 8 baje BP tablet leni hai' or '₹500 Swiggy dinner for family yesterday'—Whisper extracts family member, amount, category, and schedule into a prefilled card."
      },
      {
        title: "Ask Real Household Questions in Plain Words",
        detail:
          "Ask 'Who spent the most this month?' or 'Mummy ki next doctor appointment kab hai?' and receive grounded answers directly from your Family Hub."
      },
      {
        title: "Jump Straight Into Action Buttons",
        detail:
          "Every WiseAI reply includes interactive action buttons to open the right reminder, pay button, or ledger filter immediately."
      },
      {
        title: "Keep Sensitive IDs Strictly Isolated",
        detail:
          "Your encrypted Aadhaar, PAN, passport images, and device biometrics (App Lock) stay isolated from conversational AI prompts."
      }
    ],
    comparisonTitle: "Generic Chatbots vs LifeWise WiseAI",
    comparisonRows: [
      {
        criterion: "Context on your household",
        typical: "Zero context unless you manually paste private info",
        lifewise: "Knows schedules, bills, Autopilot buffer & member cards cleanly"
      },
      {
        criterion: "Actionability",
        typical: "Text reply only; no reminders created in-app",
        lifewise: "30+ deep-link buttons to open screens or create reminders"
      },
      {
        criterion: "Hinglish / Indian voice input",
        typical: "Often misparses names, ₹ amounts & 'Papa/Mummy'",
        lifewise: "Tuned for Indian currency, family terms & mixed speech"
      },
      {
        criterion: "Document photo privacy",
        typical: "Uploads sensitive scans directly to chat model",
        lifewise: "Aadhaar/PAN/policy images are strictly excluded from WiseAI"
      }
    ],
    sections: [
      {
        id: "auto-fetch-life-memory",
        heading: "Auto-Fetch Inbox, Proactive Automation & Monthly Life Memory",
        body: [
          "Beyond chat, LifeWise's smart engine quietly spots train or flight bookings from allow-listed read-only Gmail senders or share sheets (learning trust over 3 confirmations), sends proactive weekly family digests, and creates monthly Life Memory spending insight cards without overwhelming notifications."
        ]
      }
    ],
    qas: [
      {
        q: "Are my Aadhaar card, passport, or medical report images sent to WiseAI?",
        a: "Never. Your S3-encrypted vault documents and images stay completely isolated from WiseAI prompts."
      },
      {
        q: "Does WiseAI store my fingerprint or phone PIN for App Lock?",
        a: "No. Biometric Face ID / Fingerprint / PIN authentication stays owned entirely by Android or iOS; LifeWise stores zero PIN data."
      }
    ],
    accentGradient: "from-sky-500/20 via-indigo-500/15 to-violet-500/10",
    cardSummary:
      "Mixed Hindi/English Whisper voice entry, scoped family AI with 30+ actions, and strict vault & SMS privacy."
  },
  {
    slug: "family-safety",
    path: "/family-safety",
    category: "Safety & Wearables",
    readTime: "5 min guide + pulse simulator",
    updatedAt: "2026-12-18",
    seoTitle: "Family Safety: Live Pulse, Crash SOS & Watch Sync App",
    seoDescription:
      "Consent-based Family Pulse map, Safe Places alerts, phone battery warnings (25/15/10%), free Crash Auto-SOS, Apple Health and Galaxy Watch vitals sync.",
    keywords: [
      "consent based family location India",
      "senior citizen Im OK check in app",
      "free emergency SOS crash detection app",
      "Apple Health Health Connect family sync",
      "family battery monitor app"
    ],
    badge: {
      en: "Consent Safety · Always Free SOS · Wearables",
      gu: "ફેમિલી સેફ્ટી · મફત SOS અને હેલ્થ સિંક",
      hi: "फैमिली सेफ्टी · मुफ्त SOS और हेल्थ सिंक"
    },
    h1: {
      en: "Family Safety & Wearables: Consent Location, Free Crash SOS & Apple/Galaxy Watch Sync",
      gu: "Family Safety & Health: પરવાનગી સાથેનું લાઈવ લોકેશન, મફત Crash SOS અને સ્માર્ટવોચ સિંક",
      hi: "Family Safety & Health: सहमति वाला लाइव लोकेशन, मुफ्त Crash SOS और स्मार्टवॉच सिंक"
    },
    pitch: {
      en: "Never covert tracking—a phone can only share its own owner's location, pauses in one tap, keeps SOS/battery/crash alerts always free, and syncs Apple Watch & Galaxy Watch readings separately.",
      gu: "કોઈ છુપું ટ્રેકિંગ નહીં — ફક્ત સંમતિથી લાઈવ લોકેશન, એક ટેપમાં Pause, મફત SOS અને બેટરી એલર્ટ, અને Apple Watch / Galaxy Watch હેલ્થ સિંક.",
      hi: "कोई गुप्त ट्रैकिंग नहीं — केवल सहमति से लाइव लोकेशन, एक टैप में Pause, हमेशा मुफ्त SOS व बैटरी अलर्ट, और Apple Watch / Galaxy Watch हेल्थ सिंक।"
    },
    definitionTitle: "What is LifeWise Family Pulse & Safety Principle?",
    definitionTerm: "LifeWise Family Safety",
    definitionBody:
      "LifeWise Family Safety is built around explicit owner consent and a core Never-Behind-a-Paywall rule: Emergency SOS, Crash Detection, Safe Places presence, and low-battery warnings (25%, 15%, 10%) never require a paid plan for core safety, while Health Monitoring reads Apple Health (iOS) and Health Connect (Android) under separate family sharing switches.",
    keyStats: [
      { label: "Core Safety Rule", value: "SOS & Crash Always Free" },
      { label: "Battery Alerts", value: "25% · 15% · 10% Alerts" },
      { label: "Health Gateways", value: "Apple Health · Health Connect" },
      { label: "Privacy Control", value: "1-Tap Pause Sharing" }
    ],
    stepsTitle: "Calm Safety Without Intrusion",
    steps: [
      {
        title: "Enable Consent-Based Family Pulse on Your Own Device",
        detail:
          "A phone can only share its owner's own GPS status with dynamic walk, bike, or car pins gliding smoothly between checkpoints."
      },
      {
        title: "Set Safe Places & Elder 'I'm OK' Routine Check-Ins",
        detail:
          "Get automatic arrival/leave nudges for School, Work, or Hospital, plus Mummy's 9:00 AM one-tap 'I'm OK' check-in without nagging phone calls."
      },
      {
        title: "Keep Battery, Crash & Medical Quick Card Protected Free",
        detail:
          "Low-battery push warnings prevent silent dead phones, sustained-speed hard-stop Crash alerts raise an SOS banner, and Emergency Medical ID stays instant-access."
      },
      {
        title: "Connect Apple Watch or Galaxy Watch Separately",
        detail:
          "Sync steps, sleep, heart rate, oxygen, BP, or sugar via Apple Health / Health Connect with transparent 'Last synced' timestamps and manual entries preserved."
      }
    ],
    comparisonTitle: "Covert Trackers vs LifeWise Consent Architecture",
    comparisonRows: [
      {
        criterion: "Location control",
        typical: "Often stealth or confusing background toggles",
        lifewise: "100% owner opt-in + visible sharing badge + 1-tap Pause"
      },
      {
        criterion: "Emergency SOS paywall",
        typical: "Locks crash & SOS behind expensive monthly subscriptions",
        lifewise: "Emergency Hub, Crash SOS & Battery alerts stay permanently free"
      },
      {
        criterion: "Smartwatch vs family sharing",
        typical: "All-or-nothing device dump",
        lifewise: "Device gateway connection & family visibility are two separate switches"
      },
      {
        criterion: "Senior daily reassurance",
        typical: "Repeated 'Pahunch gaye?' / 'Thik ho?' calls",
        lifewise: "1-tap 'I'm OK' check-in + Safe Places geofence notifications"
      }
    ],
    sections: [
      {
        id: "travel-countdown",
        heading: "Bonus: Live Train/Flight Countdown Cards & Family Trips Readiness",
        body: [
          "Paired with Family Safety, LifeWise's Travel module generates Trip Readiness checklists (passport, visa, insurance, per-traveler medicine supply) and live lock-screen countdown cards showing IndiGo/Air India gate updates or Indian Railways platform and delay status automatically."
        ]
      }
    ],
    qas: [
      {
        q: "Are Crash Detection, Low-Battery Alerts, and SOS locked behind paid plans?",
        a: "No. LifeWise follows a strict Always-Free Safety Principle: SOS, Medical ID Quick Card, crash alerts, and battery notifications are never paywalled."
      },
      {
        q: "Does connecting my Apple Watch automatically expose my health stats to everyone?",
        a: "No. Connecting Apple Health or Health Connect syncs metrics to your card only; sharing health data with caregivers is an independent opt-in toggle."
      }
    ],
    accentGradient: "from-teal-500/20 via-emerald-500/15 to-blue-500/10",
    cardSummary:
      "Owner-consent Family Pulse map, Safe Places, free Crash & Battery SOS, Senior 'I'm OK', and Apple Watch / Galaxy Watch sync."
  }
] as const;

export function getGuideBySlug(slug: GuideSlug): GuideDefinition {
  const found = GUIDES.find((g) => g.slug === slug);
  if (!found) {
    throw new Error(`Unknown guide slug: ${slug}`);
  }
  return found;
}

export function buildGuideMetadata(slug: GuideSlug): Metadata {
  const g = getGuideBySlug(slug);
  const url = `${SITE_URL}${g.path}`;
  return {
    title: { absolute: g.seoTitle },
    description: g.seoDescription,
    keywords: [...g.keywords],
    alternates: {
      canonical: url
    },
    robots: {
      index: true,
      follow: true
    },
    openGraph: {
      type: "article",
      url,
      siteName: SITE_NAME,
      title: g.seoTitle,
      description: g.seoDescription,
      locale: "en_IN",
      images: [
        {
          url: `${SITE_URL}/og-image.png`,
          width: 1200,
          height: 630,
          alt: g.seoTitle
        }
      ]
    },
    twitter: {
      card: "summary_large_image",
      title: g.seoTitle,
      description: g.seoDescription,
      images: [`${SITE_URL}/og-image.png`]
    }
  };
}
