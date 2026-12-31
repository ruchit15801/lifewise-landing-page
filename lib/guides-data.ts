import type { Metadata } from "next";
import type { HeroLang } from "@/lib/hero-locale";
import { SITE_NAME, SITE_URL } from "@/lib/seo";

export type GuideSlug =
  | "autopilot"
  | "family-hub"
  | "medicine-reminders"
  | "family-money"
  | "wiseai"
  | "family-safety"
  | "insurance-vault"
  | "life-score"
  | "family-trips"
  | "nri-parents-care";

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
          "Updates live whenever you mark a bill Paid or add a daily UPI/Cash expense, and never deducts the same bill twice."
        ]
      },
      {
        title: "2. Fixed Money Shield (Rent, EMIs & Bills)",
        points: [
          "Keeps rent, loan EMIs, electricity-gas-fiber bills, milk/maid/tuition cash expenses, credit cards, and SIPs in one place.",
          "Detects recurring patterns from SMS or history and asks Yes / Edit / Ignore so wrong entries never auto-save.",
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
          "Sends scheduled reminders 3 days before, 1 day before, and on the due date, and stops alerts once marked Paid.",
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
    decisionTitle: "Interactive Autopilot Calculators: Test Your Numbers Live"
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
          "બિલ Paid કરો કે UPI/Cash ખર્ચ ઉમેરો એટલે તરત રિયલ-ટાઇમ અપડેટ થાય છે અને કોઈ બિલ બે વાર બાદ થતું નથી."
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
          "દરેક બિલ માટે 3 દિવસ પહેલાં, 1 દિવસ પહેલાં અને Due તારીખે રિમાઇન્ડર આવે છે, અને Paid થયે એલર્ટ જાતે બંધ થાય છે.",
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
    decisionTitle: "લાઈવ Autopilot સિમ્યુલેટર: તમારા બજેટ સાથે ટેસ્ટ કરો"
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
          "बिल Paid करने या UPI/Cash खर्च जोड़ते ही रियल-टाइम अपडेट होता है, और कोई बिल दो बार नहीं घटता।"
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
          "हर बिल के लिए 3 दिन पहले, 1 दिन पहले और Due डेट पर रिमाइंडर मिलता है, और Paid होते ही अलर्ट अपने आप बंद हो जाते हैं।",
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
    decisionTitle: "लाइव Autopilot कैलकुलेटर: अपने नंबर टेस्ट करें"
  }
};

export const GUIDES: readonly GuideDefinition[] = [
  {
    slug: "autopilot",
    path: "/autopilot",
    category: "Money & EMIs",
    readTime: "6 min read",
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
      en: "Autopilot: Know Your Real Safe to Spend Today Before EMIs Hit",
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
      "LifeWise Autopilot is a proactive cash-flow and commitment engine inside LifeWise: Your Smart Life Assistant. Instead of showing your entire bank balance as spendable money, Autopilot locks your monthly savings target and upcoming fixed bills, rent, EMIs, SIPs, credit cards, and household cash obligations upfront, calculating an exact Safe to Spend Today allowance, guarding against low-balance auto-debit bounces, and simulating loan prepayments.",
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
          "When recurring bills or EMIs appear in SMS or history, Autopilot prompts Yes, Edit, or Ignore so nothing wrong ever enters automatically."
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
        typical: "Shows gross balance left and causes early-month overspending",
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
          "First, Salary-Week Clustering Detection flags your month whenever 60% or more of fixed EMIs and bills fall between the 1st and 10th, giving immediate visibility before heavy debit week starts. Second, the 72-hour Low-Balance Check compares your most recent bank balance SMS against upcoming unpaid EMIs so you can move funds before any mandate hits."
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
        a: "New EMI Impact Check is prospective, showing how taking a new phone, bike, or personal loan EMI lowers your daily Safe to Spend limit right now. Loan Killer is retrospective, showing how paying +₹500/+₹1,000 monthly or a lump-sum bonus cuts total interest and closes an active loan months early."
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
    readTime: "5 min read",
    updatedAt: "2026-12-18",
    seoTitle: "LifeWise Family Hub: 24 Member Modules in One Smart App",
    seoDescription:
      "Inside LifeWise Family Hub: per-member cards with 24 customizable modules across Care, Money, Daily Life, Home, scoped caregiver roles, real-time sync.",
    keywords: [
      "LifeWise Family Hub",
      "family management app India",
      "family operating system",
      "24 family modules",
      "caregiver permission app India"
    ],
    badge: {
      en: "Flagship Architecture · Member-First",
      gu: "ફ્લેગશિપ ફીચર · ફેમિલી હબ (24 મોડ્યુલ્સ)",
      hi: "फ्लैगशिप फीचर · फैमिली हब (24 मॉड्यूल)"
    },
    h1: {
      en: "Family Hub: How Organizing Around Each Family Member Replaces Separate Apps",
      gu: "Family Hub: દરેક સભ્યનું અલગ કાર્ડ, દવા, બિલ, હેલ્થ અને ડોક્યુમેન્ટ એક જગ્યાએ",
      hi: "Family Hub: हर सदस्य का अलग कार्ड, दवाई, बिल, हेल्थ और डॉक्यूमेंट एक ही जगह"
    },
    pitch: {
      en: "Each member of your household gets their own card inside Family Hub, showing only the modules they actually need across Care, Money, Daily Life, and Home.",
      gu: "Family Hub માં દરેક પરિવારજનનું અલગ કાર્ડ હોય છે, જેમાં ફક્ત તેમના કામના મોડ્યુલ્સ (દવા, બિલ, હેલ્થ, ડોક્યુમેન્ટ, SOS) જ ચાલુ રહે છે.",
      hi: "Family Hub में परिवार के हर सदस्य का अपना कार्ड होता है, जिसमें सिर्फ़ उनके काम के मॉड्यूल (दवाई, बिल, हेल्थ, डॉक्यूमेंट, SOS) सक्रिय रहते हैं।"
    },
    definitionTitle: "What is LifeWise Family Hub?",
    definitionTerm: "LifeWise Family Hub",
    definitionBody:
      "LifeWise Family Hub is the flagship member-first workspace inside LifeWise: Your Smart Life Assistant. Instead of lumping everyone's medicines, appointments, insurance policies, bills, and expenses into one chaotic inbox, Family Hub gives each person (parents, spouse, kids, or grandparents) a dedicated profile card powered by 24 modular capabilities synced in real time across authorized caregivers.",
    keyStats: [
      { label: "Total Modules", value: "24 Member Modules" },
      { label: "Core Families", value: "Care · Money · Daily · Home" },
      { label: "Real-Time Sync", value: "Socket + Offline Queue" },
      { label: "Safe History", value: "Toggle keeps past data" }
    ],
    stepsTitle: "How to Set Up Your Family Hub in 3 Minutes",
    steps: [
      {
        title: "Create Cards Only for People You Manage",
        detail:
          "Add Papa, Mummy, spouse, kids, or keep a personal card so every card stays clean with zero dashboard clutter."
      },
      {
        title: "Enable Relevant Modules Per Person",
        detail:
          "Turn on Medicines, Health & SOS for grandparents; Study & Routine for students; Autopilot Bills, Shifts & Family Money for working adults."
      },
      {
        title: "Invite Siblings or Caregivers Across 5 Permission Layers",
        detail:
          "Assign Owner, Admin, Member, or Caregiver access across 5 isolated switches: Location, Health, Reminders, Documents, and Family Money, and every toggle is revocable anytime."
      },
      {
        title: "Act Once and Everyone Syncs Without Refreshing",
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
        heading: "All 24 Modules Grouped Into Four Clean Families",
        body: [
          "LifeWise replaces cluttered dashboards with modular cards tailored to life stage:",
          "Care & Health (9 modules): Medicine Tracking, Medication Stock, Doctor Appointments, Health Monitoring, Doctors & Nearby Care (24x7 hospitals & AI triage), Emergency Hub (SOS), Diet & Food, Fitness Tracking, and Mental Health & Wellness.",
          "Money & Essentials (5 modules): Bill Management & Official Bill Pay, Subscription Tracking, Family Money khata, Insurance & Documents Quick Cards, and Digital Keys (Wi-Fi & household codes). Daily Life & Productivity (7 modules): Daily Routine, Reminder Tasks, Call & Check-in, Work & Shifts, Travel & Visits, Study & Education, and Custom Feature. Home & Safety (3 modules): Assets & Vehicles (RC/PUC), Home Maintenance (AMC), and consent-based Family Location.",
          "Real-Time Family Chat ties modules together cleanly: attach a live Reminder card or Expense receipt straight into chat (2 MB Starter / 50 MB Family attachment caps), while toggling off any unused module hides it from a card with zero loss of past history."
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
        a: "Yes. Adult children in the US, UK, UAE, Canada, Australia, or Singapore routinely manage parents' cards in India, receiving instant missed-dose escalations, doctor reminders, insurance alerts, and multi-currency displays."
      }
    ],
    accentGradient: "from-indigo-500/20 via-violet-500/15 to-sky-500/10",
    cardSummary:
      "Member-first household cards across Care, Money, Daily Life & Home, with scoped caregivers and real-time sync."
  },
  {
    slug: "medicine-reminders",
    path: "/medicine-reminders",
    category: "Family Care & Health",
    readTime: "5 min read",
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
      en: "Medicine Reminders That Don't Just Ping Papa: They Alert the Whole Family If Missed",
      gu: "માત્ર અલાર્મ નહીં, પપ્પા દવા ચૂકી જાય તો તરત આખા પરિવારને એલર્ટ આપતું સ્માર્ટ રિમાઇન્ડર",
      hi: "सिर्फ़ अलार्म नहीं, पापा दवाई भूल जाएं तो पूरे परिवार को तुरंत अलर्ट देने वाला सिस्टम"
    },
    pitch: {
      en: "Parents don't want complex charts. One large Taken button on Papa's phone syncs live to you and your siblings, with a 30-minute caregiver escalation safety net.",
      gu: "પપ્પાના ફોનમાં ફક્ત એક મોટું 'Taken' બટન, અને 30 મિનિટમાં ન દબાય તો તમને અને ભાઈ-બહેનને તરત Missed Alert મળી જાય.",
      hi: "पापा के फोन पर सिर्फ़ एक बड़ा 'Taken' बटन, और 30 मिनट में न दबाने पर आपको व भाई-बहन को तुरंत Missed Alert मिल जाता है।"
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
          "If not marked Taken within 30 minutes, LifeWise flips the status to Missed in red and notifies every authorized caregiver, eliminating evening WhatsApp guessing."
      },
      {
        title: "Track Pill Stock, Family Refill Alerts & Doctor Visits",
        detail:
          "Each Taken tap decrements Medication Stock automatically, triggers a 1-tap Alert Family Chat refill ping before strips finish, links to Apollo, 1mg, PharmEasy, Wellness Forever, or Netmeds, and bridges into 12-specialty Doctor Appointments."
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
        heading: "Medical Safety, Care Cascade & Doctor Visit Briefs",
        body: [
          "LifeWise maintains clean historical logs for doctor visits by combining medicine adherence streaks with Blood Pressure, Sugar, and Weight readings synced from manual entries, Apple Health, or Android Health Connect.",
          "When logged vitals trend high (such as BP >= 140/90 or fasting sugar >= 160), LifeWise bridges Health into Diet meal adjustments, Doctors & Nearby Care (10 facility categories + 24x7 hospital finder), and a printable Doctor Visit Brief, highlighting trends and Pro-tier medicine interaction warnings without claiming clinical diagnosis."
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
    readTime: "6 min read",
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
      en: "Track who paid, for whom, and balances across the household (separate from fixed Autopilot bills), with opt-in UPI capture, Money Leak detection, and Safety Net savings pools.",
      gu: "કોણે, કોના માટે કેટલા ચૂકવ્યા, Money Leak સબ્સ્ક્રિપ્શન એલર્ટ અને મેડિકલ/એજ્યુકેશન માટે ફેમિલી સેફ્ટી નેટ ફંડ: બધું એક ખાતામાં.",
      hi: "किसने, किसके लिए कितना खर्च किया, Money Leak सब्सक्रिप्शन अलर्ट और मेडिकल/एजुकेशन के लिए फैमिली सेफ्टी फंड: सब एक साफ खाते में।"
    },
    definitionTitle: "What is LifeWise Family Money?",
    definitionTerm: "LifeWise Family Money",
    definitionBody:
      "LifeWise Family Money enforces a strict Two-Layer architecture separating Personal Spend History from Shared Family Money so private purchases never leak onto relatives' screens. Every opt-in UPI prompt asks 'Is this a family expense?' with 4 clear choices (Add to Family Money, Keep Personal, Always share, Never share), paired with internal transfers separation, Safety Net savings pools, Official Bill Pay verified HTTPS portals with 1-tap UPI Settle, and Android/iOS statement imports.",
    keyStats: [
      { label: "Bills vs Spend", value: "Never Double-Counted" },
      { label: "Privacy Guarantee", value: "Zero Raw SMS Storage" },
      { label: "NRI Ready", value: "INR + Live FX View" },
      { label: "Shared Goals", value: "Safety Net Funds" }
    ],
    stepsTitle: "How Family Money Keeps Household Finances Fair",
    steps: [
      {
        title: "Separate Obligations, Personal History & Family Money",
        detail:
          "Bills and EMIs live in Fixed Money Shield / Official Bill Pay; Personal purchases stay invisible to other family members unless you explicitly add or 'Always share' a payee into Family Money."
      },
      {
        title: "Capture UPI Payments Without Dirty Data",
        detail:
          "On Android, opt-in payment alerts from GPay, PhonePe, Paytm & BHIM (plus clipboard or bank PDF/CSV on iOS & Android) land in a Needs Your OK review queue with zero raw text stored on servers."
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
        heading: "Shared Safety Net Funds, Bill Spikes & Appliance Service Bridge",
        body: [
          "Indian families rarely keep money purely in isolated silos. Siblings contribute toward Papa's medical reserve or a family wedding fund. LifeWise Safety Net Funds let members contribute transparently into named family pools where withdrawals follow clear contributor and approver confirmation rules.",
          "When an Electricity bill spikes (>= 30% above baseline or >= Rs 4,500), LifeWise surfaces an in-context nudge to book AC/appliance maintenance via verified Home Maintenance Trust Score directories and settle pending dues via Official Bill Pay or 1-tap UPI Settle."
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
    readTime: "5 min read",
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
      en: "Unlike generic chatbots that know nothing about your home, WiseAI answers directly from your family's schedules, bills, and expenses, and opens the exact right app screen in one tap.",
      gu: "સામાન્ય AI ચેટબોટથી અલગ, WiseAI ફક્ત તમારા પરિવારની દવા, બિલ, ખર્ચ અને મુલાકાતો સમજે છે, અને જવાબ સાથે સીધી Action બટન આપે છે.",
      hi: "सामान्य AI चैटबॉट से अलग, WiseAI आपके परिवार की दवाई, बिल, खर्च और अपॉइंटमेंट जानता है और जवाब के साथ सीधे सही स्क्रीन के एक्शन बटन देता है।"
    },
    definitionTitle: "What Makes WiseAI Different from Generic AI Chatbots?",
    definitionTerm: "WiseAI Assistant",
    definitionBody:
      "WiseAI pairs an app-wide family assistant (49 executable deep links across your schedules, Autopilot Safe-to-Spend, and Family Money) with 9 Specialized Module AI Coaches (Doctor, Fitness, Diet, Mental Health, Travel, Work, Study, Money, and Custom) and Whisper Compound Multi-Command Voice Batch parsing, while strictly isolating Aadhaar, PAN, insurance photos, and raw SMS texts from AI prompts.",
    keyStats: [
      { label: "Deep-Link Actions", value: "49 App Actions · 9 Coaches" },
      { label: "Voice Engine", value: "Multi-Command Hindi · Eng · Guj" },
      { label: "Vault Isolation", value: "0 Photos Sent to AI" },
      { label: "Indian Law Aligned", value: "DPDP Act 2023" }
    ],
    stepsTitle: "Speak Multi-Commands, Consult Coaches, or Jump to Action",
    steps: [
      {
        title: "Speak Compound Voice Batches in English, Hindi or Gujarati",
        detail:
          "Say 'Add Rs 180 milk to Family Money and remind Papa at 8pm for BP tablet', and Whisper Voice Batch splits one breath into separate prefilled expense and reminder actions to review in one tap."
      },
      {
        title: "Switch Between App-Wide WiseAI & 9 Specialized Module Coaches",
        detail:
          "Consult domain-scoped coaches for Doctor Visits, Diet, Fitness Streaks, Mental Health, Work Shifts, Study Prep, Travel, Money/Autopilot, or Custom habits without context bleed."
      },
      {
        title: "Execute 49 Deep-Link App Actions in One Tap",
        detail:
          "Every WiseAI reply includes interactive action buttons across 49 app routes to log pills, open Official Bill Pay, settle splits, or review stocks immediately."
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
        lifewise: "49 deep-link app actions, 9 coaches & multi-command Voice Batch"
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
      "Compound Voice Batch, 9 Specialized Module AI Coaches, 49 app actions, and strict vault & SMS privacy."
  },
  {
    slug: "family-safety",
    path: "/family-safety",
    category: "Safety & Wearables",
    readTime: "5 min read",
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
      en: "Never covert tracking. A phone can only share its own owner's location, pauses in one tap, keeps SOS/battery/crash alerts always free, and syncs Apple Watch & Galaxy Watch readings separately.",
      gu: "કોઈ છુપું ટ્રેકિંગ નહીં: ફક્ત સંમતિથી લાઈવ લોકેશન, એક ટેપમાં Pause, મફત SOS અને બેટરી એલર્ટ, અને Apple Watch / Galaxy Watch હેલ્થ સિંક.",
      hi: "कोई गुप्त ट्रैकिंग नहीं: केवल सहमति से लाइव लोकेशन, एक टैप में Pause, हमेशा मुफ्त SOS व बैटरी अलर्ट, और Apple Watch / Galaxy Watch हेल्थ सिंक।"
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
        title: "Share Instant QR Location Codes & View Stop Dwell Timeline",
        detail:
          "Beyond live pins, generate a temporary LOC- QR code to share location quickly with relatives, inspect Stop Dwell timelines (Home 6h 20m -> Clinic 42m), and get Safe Places arrival nudges plus Mummy's 1-tap 'I'm OK' check-in."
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
        heading: "Home Maintenance 0-100 Trust Score & Travel Countdowns",
        body: [
          "Family Safety pairs consent-first location with verified Home Maintenance AMC directories across 30+ appliance brands (Daikin, LG, Samsung, Voltas, Kent, Aquaguard) using a transparent 0-100 Trust Score (Official Portal +30, Phone +25, Website +20, Hours +25, with zero fake ratings or invented repair prices).",
          "For journeys, LifeWise's Travel module generates Trip Readiness checklists (passport, visa, insurance, per-traveler medicine supply) and live lock-screen countdown cards showing IndiGo/Air India gate updates or Indian Railways platform and delay status automatically."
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
  },
  {
    slug: "insurance-vault",
    path: "/insurance-vault",
    category: "Vault & Assets",
    readTime: "5 min read",
    updatedAt: "2026-12-18",
    seoTitle: "Family Document Vault, Insurance & RC/PUC Tracker App",
    seoDescription:
      "Store health insurance, DigiLocker IDs, vehicle RC/PUC & Wi-Fi Digital Keys safely. Get 30/7/1-day renewal alerts, spot coverage gaps & show Quick Cards.",
    keywords: [
      "family document vault app India",
      "health insurance renewal reminder app India",
      "DigiLocker family document manager",
      "vehicle RC PUC expiry tracker India",
      "Emergency Insurance Quick Card app",
      "home AMC maintenance tracker",
      "family coverage gap checker"
    ],
    badge: {
      en: "Vault & Assets · Coverage Gap + 30/7/1d Alerts",
      gu: "ડોક્યુમેન્ટ વૉલ્ટ · ઈન્શ્યોરન્સ, DigiLocker અને RC/PUC",
      hi: "डॉक्यूमेंट वॉल्ट · इंश्योरेंस, DigiLocker और RC/PUC"
    },
    h1: {
      en: "Family Insurance Vault, DigiLocker IDs & Vehicle RC/PUC: Zero Lapsed Policies",
      gu: "ફેમિલી ઈન્શ્યોરન્સ વૉલ્ટ, DigiLocker અને વાહન RC/PUC: હવે એક પણ પોલિસી લેપ્સ નહીં થાય",
      hi: "फैमिली इंश्योरेंस वॉल्ट, DigiLocker और वाहन RC/PUC: अब कोई पॉलिसी लैप्स नहीं होगी"
    },
    pitch: {
      en: "Never hunt for Papa's health policy at a hospital desk or pay expired insurance penalties. Spot who is uncovered, keep DigiLocker IDs & RC/PUC synced on AWS S3, and get 30, 7, and 1-day renewal nudges.",
      gu: "હોસ્પિટલમાં પોલિસી શોધવાની દોડધામ બંધ. આખા પરિવારનું કવરેજ જુઓ, DigiLocker, RC/PUC અને Digital Keys સુરક્ષિત રાખો, અને 30, 7 અને 1 દિવસ પહેલાં રિન્યૂઅલ એલર્ટ મેળવો.",
      hi: "अस्पताल में पॉलिसी ढूंढने की भागदौड़ खत्म। पूरे परिवार का कवरेज देखें, DigiLocker, RC/PUC और Digital Keys सुरक्षित रखें, और 30, 7 व 1 दिन पहले रिन्यूअल अलर्ट पाएं।"
    },
    definitionTitle: "What is LifeWise Family Insurance & Asset Vault?",
    definitionTerm: "LifeWise Insurance & Document Vault",
    definitionBody:
      "LifeWise Insurance & Document Vault inside LifeWise: Your Smart Life Assistant combines an encrypted AWS S3 family document wallet (health, term life, motor, passport, Aadhaar, PAN) with an Insurance Coverage At A Glance radar, hospital-ready Emergency Quick Cards, DigiLocker and Parivahan imports, automated 30/7/1-day renewal alerts, Indian vehicle RC/PUC OCR scanning, Home AMC schedules, and household Digital Keys.",
    keyStats: [
      { label: "Renewal Windows", value: "30d · 7d · 1d Nudges" },
      { label: "Emergency Ready", value: "Offline Insurance Card" },
      { label: "India Imports", value: "DigiLocker & Parivahan" },
      { label: "AI Isolation", value: "0 Vault Photos to AI" }
    ],
    stepsTitle: "How LifeWise Protects Policies, Papers & Vehicles",
    steps: [
      {
        title: "Import from DigiLocker, Parivahan or Scan OCR",
        detail:
          "Upload PDFs, snap Indian RC cards/PUC certificates/policies, or import directly from DigiLocker. Smart OCR prefills policy number, insurer, expiry date, and coverage amount."
      },
      {
        title: "Check Family Coverage At A Glance",
        detail:
          "See instantly which family member is on a floater plan, who has individual cover, whose policy expires next month, and any uncovered family gaps."
      },
      {
        title: "Get 30-Day, 7-Day & 1-Day Renewal Reminders",
        detail:
          "Automatic alerts notify both the owner and caregivers before grace periods lapse or no-claim bonuses vanish."
      },
      {
        title: "Share Insurance Quick Card & Digital Keys Safely",
        detail:
          "Hospital admissions get a one-tap Quick Card with insurer helpline, policy ID, and Medical ID, while Digital Keys keep Wi-Fi and gate codes handy at home."
      }
    ],
    comparisonTitle: "Cloud Drives & Paper Files vs LifeWise Vault",
    comparisonRows: [
      {
        criterion: "Hospital emergency speed",
        typical: "Scrolling WhatsApp chats or Drive folders for 15 minutes",
        lifewise: "Dedicated Insurance Quick Card with instant helpline dialer"
      },
      {
        criterion: "Expiry & grace-period protection",
        typical: "Silent lapse; discovered after policy expires or fine hits",
        lifewise: "Escalating 30d, 7d, and 1d alerts to family + caregivers"
      },
      {
        criterion: "Coverage gap visibility",
        typical: "No clear view of parents vs kids vs floater limits",
        lifewise: "Family Coverage matrix highlights uncovered or expiring members"
      },
      {
        criterion: "Vehicle & Home AMC records",
        typical: "Separate notes or missed PUCC/servicing dates",
        lifewise: "Indian RC/PUC OCR extraction + AC/RO/appliance AMC tracker"
      }
    ],
    sections: [
      {
        id: "zero-ai-leak-vault",
        heading: "Privacy Architecture: Why Encrypted Vault IDs Never Touch WiseAI",
        body: [
          "Indian households routinely store sensitive Aadhaar, PAN, passport, visa, medical reports, and vehicle insurance copies in one app. LifeWise stores uploaded files in encrypted AWS S3 buckets restricted exclusively to your connected member permissions.",
          "Unlike generic assistants that forward uploaded images directly into conversational LLMs, LifeWise maintains hard architectural separation: document images and raw vault files are strictly isolated from WiseAI chat prompts."
        ],
        tip: "Pro plan tip: Unlock unlimited vault documents plus the Insurance Claim Assistant Wizard alongside 5 joint-family sub-accounts."
      }
    ],
    qas: [
      {
        q: "Can I import Aadhaar, PAN, and driving licenses from DigiLocker or Parivahan?",
        a: "Yes. LifeWise supports DigiLocker and Parivahan import paths plus smart camera OCR that automatically extracts Indian RC, insurance policy, and PUC renewal dates."
      },
      {
        q: "What happens if an elderly parent is admitted to hospital when siblings live abroad?",
        a: "Any authorized caregiver can pull up the Insurance Quick Card offline or online in one tap, revealing policy number, TPA helpline, blood group, allergies, and current medications immediately."
      }
    ],
    accentGradient: "from-amber-500/20 via-indigo-500/15 to-emerald-500/10",
    cardSummary:
      "Family coverage gap checker, 30/7/1d policy & PUC renewal alerts, DigiLocker/RC vault, Digital Keys & Emergency Quick Cards."
  },
  {
    slug: "life-score",
    path: "/life-score",
    category: "Insights & Automation",
    readTime: "6 min read",
    updatedAt: "2026-12-18",
    seoTitle: "Life Score, Smart Automation & Family PDF Reports App",
    seoDescription:
      "Track your 0-100 Family Life Score, automate missed-dose & bill alerts, pick 25 custom sounds, view Work Shifts & export doctor-ready family PDF reports.",
    keywords: [
      "LifeWise Life Score 0 100",
      "family automation reminder engine",
      "monthly health compliance PDF report",
      "custom notification sound reminder app",
      "Work and Shifts geofence tracker India",
      "Life Memory monthly spending insights",
      "family calendar week month year view"
    ],
    badge: {
      en: "Insights & Automation · Score · 25 Sounds · PDFs",
      gu: "લાઈફ સ્કોર (0–100) · સ્માર્ટ ઓટોમેશન અને PDF રિપોર્ટ્સ",
      hi: "लाइफ स्कोर (0–100) · स्मार्ट ऑटोमेशन और PDF रिपोर्ट्स"
    },
    h1: {
      en: "Life Score (0-100), Smart Automation, 25 Custom Sounds & Doctor-Ready PDF Reports",
      gu: "Life Score (0-100), સ્માર્ટ ઓટોમેશન, 25 ખાસ રિંગટોન અને ડૉક્ટર-રેડી PDF રિપોર્ટ્સ",
      hi: "Life Score (0-100), स्मार्ट ऑटोमेशन, 25 खास साउंड और डॉक्टर-रेडी PDF रिपोर्ट्स"
    },
    pitch: {
      en: "One unified Life Score across Home and Reports shows how well health, bills, and routines are running, backed by background automation, 25 module ringtones, and one-tap PDF exports.",
      gu: "હોમ અને રિપોર્ટ્સમાં એક જ Life Score (0-100) બતાવે છે કે પરિવારનું સ્વાસ્થ્ય અને બજેટ કેટલું સ્થિર છે, સાથે 25 અલગ સાઉન્ડ, ઓટોમેશન અને PDF એક્સપોર્ટ.",
      hi: "होम और रिपोर्ट्स में एक जैसा Life Score (0-100) दिखाता है कि परिवार की सेहत, बिल और रूटीन कितने ट्रैक पर हैं, साथ ही 25 कस्टम साउंड और PDF रिपोर्ट।"
    },
    definitionTitle: "How Life Score & Family Automation Work Together",
    definitionTerm: "LifeWise Life Score & Automation",
    definitionBody:
      "LifeWise Life Score & Smart Automation inside LifeWise: Your Smart Life Assistant turn daily medicine adherence, on-time Autopilot bill payments, health readings, and routine completions into a single transparent 0-100 score synced between Home and Reports, supported by a 25-sound notification kit, a Week/Month/Quarter/Year family calendar, monthly Life Memory insight cards, Work & Shifts hour logging, and downloadable doctor or finance PDFs.",
    keyStats: [
      { label: "Unified Metric", value: "0–100 Life Score" },
      { label: "Alert Clarity", value: "25 Distinct Module Sounds" },
      { label: "Export Format", value: "Doctor & Finance PDF" },
      { label: "Calendar Horizon", value: "Week / Month / Year" }
    ],
    stepsTitle: "From Daily Taps to Calm Household Visibility",
    steps: [
      {
        title: "Track One Consistent Life Score (0-100)",
        detail:
          "Combines medicine adherence, zero late bills, logged health metrics, and daily routines into one honest number matching across Home and Reports."
      },
      {
        title: "Let Smart Automation Escalate & Nudge Automatically",
        detail:
          "Background rules catch missed tablets at 30 minutes, upcoming EMI crunches, fitness streaks stalling, sudden spending spikes, and weekly work digests."
      },
      {
        title: "Hear Which Alert Is Ringing Without Looking",
        detail:
          "Assign any of 25 distinct sounds across Medicine, SOS, Bill, Payment, Arrival, Battery, and Travel with granular vibration and quiet-hours schedules."
      },
      {
        title: "Export Clean Monthly & Annual PDFs or Life Memory",
        detail:
          "Generate doctor-ready BP/Sugar/Adherence history PDFs in English, Hindi, or Gujarati, view monthly Life Memory spending cards, or export Work & Shifts CSV logs."
      }
    ],
    comparisonTitle: "Passive Apps vs LifeWise Automation & Insights",
    comparisonRows: [
      {
        criterion: "Notification clarity",
        typical: "Same generic chime for spam, chats, and Papa's medicine",
        lifewise: "25 distinct feature sounds + custom quiet hours per category"
      },
      {
        criterion: "Doctor visit preparation",
        typical: "Scattering paper prescriptions and guessing missed doses",
        lifewise: "1-tap Health Compliance & Vitals PDF across 12+ months"
      },
      {
        criterion: "Work & Shift tracking",
        typical: "Separate clock-in apps missing break or outside prompts",
        lifewise: "Job-site geofence clock-in/out prompts, weekly totals & CSV"
      },
      {
        criterion: "Calendar unified horizon",
        typical: "Bills in finance app, tasks in notes, trips in email",
        lifewise: "Single Week/Month/Quarter/Year timeline across every module"
      }
    ],
    sections: [
      {
        id: "proactive-engine-and-life-memory",
        heading: "Proactive Automation, Diet/Fitness Balance, Study Prep & Life Memory",
        body: [
          "LifeWise tracks Diet intake minus Workout calories for daily energy balance, adds student Study Prep (20M/40M/80M modes plus MCQ Test Paper Generator with answer keys), and tracks Custom Habits alongside proactive automation for unpaid bills, spending spikes, fitness stalls, and weekly Work & Shifts totals.",
          "At month-end, bite-sized Life Memory insight cards highlight your top category shifts, savings buffer progress, and compliance wins in an intuitive recap you can share across the household."
        ]
      }
    ],
    qas: [
      {
        q: "Are PDF reports and multi-language health summaries available on Starter or Family?",
        a: "Starter includes monthly in-app summaries, Family unlocks unlimited monthly & annual Finance + Health PDF exports, and Pro adds doctor-ready annual health PDFs in Hindi and Gujarati plus full JSON family backup."
      },
      {
        q: "How does Work & Shifts inside Daily Life help working adults?",
        a: "Working adults can pin a workplace location from current GPS coordinates, log shifts with smart 'Are you still at work?' check-ins (Break / Working outside / Shift over), and export CSV timesheets cleanly."
      }
    ],
    accentGradient: "from-indigo-500/20 via-purple-500/15 to-cyan-500/10",
    cardSummary:
      "Unified 0-100 Life Score, proactive automation, 25 distinct module ringtones, Week-to-Year calendar, Work Shifts & PDF reports."
  },
  {
    slug: "family-trips",
    path: "/family-trips",
    category: "Travel & Visits",
    readTime: "5 min read",
    updatedAt: "2026-12-18",
    seoTitle: "Family Trip Planner, IRCTC & Flight Countdown App India",
    seoDescription:
      "Plan every family trip with per-traveler medicine & visa checklists, live IndiGo, Air India & IRCTC countdown cards, plus Wallet boarding passes.",
    keywords: [
      "family trip checklist app India",
      "live IRCTC train countdown notification",
      "IndiGo Air India lock screen countdown",
      "travel medicine checklist seniors",
      "Apple Wallet boarding pass India",
      "vehicle RC PUC road trip readiness"
    ],
    badge: {
      en: "Travel & Visits · Flights, IRCTC & Road Readiness",
      gu: "ફેમિલી ટ્રિપ્સ · ફ્લાઈટ, ટ્રેન કાઉન્ટડાઉન અને ટ્રાવેલ ચેકલિસ્ટ",
      hi: "फैमिली ट्रिप्स · फ्लाइट, IRCTC ट्रेन काउंटडाउन और तैयारी"
    },
    h1: {
      en: "Family Trips & Live Countdown Cards: Flights, IRCTC Trains & Senior Travel Readiness",
      gu: "ફેમિલી ટ્રિપ્સ અને લાઈવ કાઉન્ટડાઉન: ફ્લાઈટ ગેટ, IRCTC પ્લેટફોર્મ અને દવાની તૈયારી",
      hi: "फैमिली ट्रिप्स और लाइव काउंटडाउन: फ्लाइट गेट, IRCTC प्लेटफ़ॉर्म और दवाई की तैयारी"
    },
    pitch: {
      en: "Make sure Papa's 7-day BP medicine pack, passports, and travel insurance are packed before leaving home, while lock-screen countdown cards track IndiGo, Air India, and IRCTC gate/platform updates live.",
      gu: "પ્રવાસ પહેલાં પપ્પાની દવા, પાસપોર્ટ, વિઝા અને ઈન્શ્યોરન્સ તૈયાર રાખો, અને લોક-સ્ક્રીન પર ફ્લાઈટ ગેટ કે ટ્રેન પ્લેટફોર્મનું લાઈવ કાઉન્ટડાઉન જુઓ.",
      hi: "सफ़र से पहले पापा की दवाई, पासपोर्ट, वीज़ा और इंश्योरेंस की जांच करें और लॉक-स्क्रीन पर फ्लाइट गेट व IRCTC ट्रेन प्लेटफ़ॉर्म लाइव देखें।"
    },
    definitionTitle: "What is LifeWise Travel & Live Journey Countdown?",
    definitionTerm: "LifeWise Family Trips",
    definitionBody:
      "LifeWise Family Trips connects Auto-Fetch Gmail ticket parsing, Apple Wallet boarding-pass imports, per-traveler medicine/passport/visa/insurance Trip Readiness checklists, Indian airline web check-in links (IndiGo, Air India, Akasa, SpiceJet), live lock-screen countdown notifications with gate, platform, and delay tracking, plus highway Vehicle RC/PUC checks inside Family Hub.",
    keyStats: [
      { label: "Indian Airlines", value: "IndiGo · Air India · Akasa" },
      { label: "Rail Tracking", value: "IRCTC Platform & Delays" },
      { label: "Senior Safety", value: "Per-Traveler Med Pack" },
      { label: "Lock Screen", value: "Live Sticky Countdown" }
    ],
    stepsTitle: "Stress-Free Family Travel from Ticket to Arrival",
    steps: [
      {
        title: "Auto-Fetch Tickets or Import Apple Wallet Passes",
        detail:
          "Allow-listed Gmail scan, Share Sheet, or Apple Wallet boarding-pass import turns booking confirmations into structured trip cards in one tap."
      },
      {
        title: "Verify Per-Traveler Passport, Visa, Insurance & Meds",
        detail:
          "LifeWise checks each traveler's Family Hub profile to confirm Passport validity, Travel Insurance Quick Card, and extra strips in Papa's Medicine Stock."
      },
      {
        title: "Pin Live Gate & IRCTC Platform Countdowns to Lock Screen",
        detail:
          "Get sticky countdown notifications showing departure hours left, airline web check-in links, boarding gate, or railway platform/delay shifts automatically."
      },
      {
        title: "Coordinate Arrival & Safe Places Across the Household",
        detail:
          "Combined with optional Family Pulse, relatives waiting at home or pickup points see clean arrival ETAs without nonstop phone calls."
      }
    ],
    comparisonTitle: "Spreadsheets & SMS Searches vs LifeWise Trips",
    comparisonRows: [
      {
        criterion: "Forgotten senior medicine on trips",
        typical: "Realized mid-flight or at hotel without prescription copy",
        lifewise: "Trip Readiness pairs directly with Member Medicine Stock & Medical ID"
      },
      {
        criterion: "Flight/Train status checks",
        typical: "Digging through email PDFs for PNR or web check-in links",
        lifewise: "Live countdown card with airline check-in, gate, platform & delay badge"
      },
      {
        criterion: "Road trip compliance",
        typical: "Stopped at toll because PUC or insurance quietly lapsed",
        lifewise: "Linked Vehicle module surfaces RC, PUC, and motor policy status upfront"
      },
      {
        criterion: "Destination visa & docs",
        typical: "Scattered screenshots across siblings' phones",
        lifewise: "All travelers' visas, passports & tickets shared per permission in Family Hub"
      }
    ],
    sections: [
      {
        id: "india-first-travel-integrations",
        heading: "7-Platform Fare Compare, Budget Impact & Indian Rail/Sky Readiness",
        body: [
          "From festival family train journeys via IRCTC to domestic IndiGo/Air India/Akasa hops and international NRI visits, LifeWise brings 7-platform travel comparison (Solo, Couple, Family, Group modes), trip budget-load checks synced to Family Money & Autopilot (Comfortable vs Tight vs EMI Risk), airline web check-in shortcuts, and boarding passes into Family Hub.",
          "Whenever a parent visits an adult child abroad or travels across India, every connected caregiver sees departure countdowns, arrival status, and emergency medical backups effortlessly."
        ]
      }
    ],
    qas: [
      {
        q: "Which Indian airlines and rail trips work with LifeWise Countdown Cards?",
        a: "Countdown Cards support major Indian carriers including IndiGo, Air India, Akasa Air, and SpiceJet with direct web check-in shortcuts, plus Indian Railways IRCTC platform, PNR summary, and live delay updates."
      },
      {
        q: "Does Travel Readiness check medicine strips before multi-day family trips?",
        a: "Yes. Because Family Trips lives inside Family Hub, it reads each traveling member's Medicine Stock count and prompts if refills are needed before departure."
      }
    ],
    accentGradient: "from-sky-500/20 via-indigo-500/15 to-amber-500/10",
    cardSummary:
      "Per-traveler passport, visa & medicine checklists, live IndiGo/Air India/IRCTC countdown cards, Wallet passes & road PUC checks."
  },
  {
    slug: "nri-parents-care",
    path: "/nri-parents-care",
    category: "NRI & Elder Care",
    readTime: "6 min read",
    updatedAt: "2026-12-18",
    seoTitle: "Manage Parents in India from USA, UK & UAE | LifeWise App",
    seoDescription:
      "Care for parents in India from USA, UK, UAE, or Singapore. Track meds with 30m alerts, view INR/USD/AED balances, get 'I'm OK' pings & pay Indian bills.",
    keywords: [
      "NRI care for elderly parents in India app",
      "manage parents medicine from USA UK UAE",
      "Indian parents health app for NRI children",
      "multi currency family expense app INR USD AED",
      "Senior Mode zero password app parents India",
      "remote bill reminder parents India app"
    ],
    badge: {
      en: "NRI Care · USA, UK, UAE & Singapore → India",
      gu: "NRI પેરેન્ટ કેર · વિદેશથી ભારતમાં માતા-પિતાની સંભાળ",
      hi: "NRI पेरेंट केयर · विदेश से भारत में माता-पिता की देखभाल"
    },
    h1: {
      en: "NRI Remote Parent Care: Stay Close to Papa & Mummy in India Across Every Time Zone",
      gu: "NRI પેરેન્ટ કેર: અમેરિકા, યુકે કે દુબઈથી ભારતમાં માતા-પિતાની દવા, બિલ અને સેફ્ટી સાચવો",
      hi: "NRI पेरेंट केयर: अमेरिका, UK, UAE या सिंगापुर से भारत में माता-पिता की पूरी देखभाल"
    },
    pitch: {
      en: "Stop relying on delayed evening WhatsApp calls across 9.5 to 12.5-hour time differences. Set Papa's medicines and Indian utility bills remotely, view expenses in USD/GBP/AED alongside INR, and get instant alerts if anything needs attention.",
      gu: "ટાઈમ-ઝોનના તફાવત વચ્ચે માત્ર WhatsApp કોલ પર આધાર રાખવો બંધ કરો. દવા, બિલ અને ખર્ચ USD/AED માં જુઓ અને 30 મિનિટમાં મિસ્ડ ડોઝ કે 'I'm OK' અપડેટ મેળવો.",
      hi: "टाइम-ज़ोन के अंतर में सिर्फ़ शाम के WhatsApp कॉल पर निर्भर न रहें। विदेश से दवाई, बिल और खर्च USD/GBP/AED में देखें और तुरंत अलर्ट पाएं।"
    },
    definitionTitle: "How LifeWise Helps NRIs Manage Parents Back Home in India",
    definitionTerm: "LifeWise NRI Parent Care",
    definitionBody:
      "LifeWise NRI Parent Care is purpose-built for Indian diaspora households in the US, UK, UAE, Canada, Australia, and Singapore caring for aging parents in India. Adult children configure Senior Mode (fingerprint/Face ID login, oversized Taken & 'I'm OK' buttons, 7 Indian languages) from abroad, track 30-minute missed-dose escalations, share Insurance Quick Cards & doctor vitals, contribute to Safety Net INR pools, and view all household balances live in USD, GBP, EUR, or AED via ECB rates.",
    keyStats: [
      { label: "Live FX Display", value: "INR ↔ USD · GBP · AED" },
      { label: "Senior Setup", value: "Zero-Typing Biometrics" },
      { label: "Daily Reassurance", value: "1-Tap 'I'm OK' + Alerts" },
      { label: "Caregiver Network", value: "India + Abroad Siblings" }
    ],
    stepsTitle: "Set Up Remote Parent Care Across Borders in 4 Steps",
    steps: [
      {
        title: "Configure Papa & Mummy's Hub Cards Remotely",
        detail:
          "Install LifeWise with fingerprint/Face ID App Lock on parents' phones once, or have a sibling scan once in India. You edit dosages, utility bills, and doctor appointments from anywhere."
      },
      {
        title: "Switch Senior Mode On in Hindi, Gujarati or Regional Language",
        detail:
          "Parents see only big-button medicine prompts, loud ringtones from the 25-sound kit, 1-tap 'I'm OK' morning check-ins, and free SOS without complex expense menus."
      },
      {
        title: "Monitor Sibling & Household Costs in Your Own Currency",
        detail:
          "View Family Money contributions, Safety Net medical reserves, and Autopilot bill statuses stored accurately in INR while displaying cleanly in USD, GBP, EUR, or AED."
      },
      {
        title: "Keep Hospital Quick Cards & Travel Docs Synced Across Continents",
        detail:
          "Keep local emergency numbers, TPA insurance cards, doctor PDF compliance summaries, and urgent India visit flight/IRCTC countdowns accessible for every sibling."
      }
    ],
    comparisonTitle: "Evening Phone Guessing vs LifeWise NRI Parent Loop",
    comparisonRows: [
      {
        criterion: "Time-zone gap management",
        typical: "Waking up to 10 missed family texts when EST meets IST morning",
        lifewise: "Instant Taken timestamps, Missed escalations & quiet-hours control"
      },
      {
        criterion: "Currency & NRI sibling splits",
        typical: "Manual WhatsApp spreadsheets converting dollars and rupees",
        lifewise: "INR base ledger with live ECB USD/GBP/EUR/AED conversion"
      },
      {
        criterion: "Indian utility & insurance continuity",
        typical: "Dad's electricity or health policy lapses unnoticed",
        lifewise: "30/7/1-day insurance nudges + Autopilot bill tracking for family"
      },
      {
        criterion: "Medical emergencies from abroad",
        typical: "Scrambling for hospital policy PDFs or doctor prescriptions at 3 AM",
        lifewise: "Instant offline/online Insurance Quick Card + Doctor Vitals PDF"
      }
    ],
    sections: [
      {
        id: "built-for-joint-indian-diaspora",
        heading: "Cross-Border OTPs, Shared Medical Pools & 90-Day Referral Rewards",
        body: [
          "Care rarely falls on one person: one sibling may live in Pune, another in New Jersey, and parents in Surat or Ahmedabad. Fast2SMS Multi-Channel Auth delivers login OTPs over WhatsApp and Global SMS cleanly across India, US, UK, UAE, and Canada, while scoped multi-caregiver invites update every sibling the second Papa marks his morning BP tablet Taken or pays an electricity bill.",
          "With Pro's 5 joint-family sub-accounts, doctor-ready bilingual PDFs, shared INR Safety Net medical pools viewed live in USD/GBP/AED, and 90-day Referral Rewards (earn points up to 500 pts for 10% subscription discounts or 7 days Family Plan at 10 invites via WISEFAMILY), cross-border family care stays organized, transparent, and deeply respectful of parents' independence."
        ]
      }
    ],
    qas: [
      {
        q: "Can parents in India log in without remembering passwords or OTPs every week?",
        a: "Yes. After initial setup, Senior Mode uses native Android fingerprint or iOS Face ID App Lock, letting parents tap 'Taken', 'I'm OK', or SOS in one screen without typing passwords."
      },
      {
        q: "Does LifeWise show expenses and Safety Net reserves in USD, AED, or GBP?",
        a: "Yes. Every Family Money and Autopilot figure is stored accurately in Indian Rupees (INR) and automatically supports live ECB currency conversion views for USD, EUR, and GBP alongside multi-currency display across international households."
      }
    ],
    accentGradient: "from-indigo-500/20 via-rose-500/15 to-amber-500/10",
    cardSummary:
      "Manage parents in India from USA, UK, UAE or Singapore with live INR/USD/AED views, 30m dose alerts, 'I'm OK' & Quick Cards."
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
    authors: [{ name: "Ruchit Lukhi", url: `${SITE_URL}/authors/ruchit-lukhi` }],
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
      publishedTime: g.updatedAt,
      modifiedTime: g.updatedAt,
      authors: [`${SITE_URL}/authors/ruchit-lukhi`],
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
