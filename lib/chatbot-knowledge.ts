/**
 * LifeWise Chatbot Knowledge Base
 * Comprehensive product knowledge for intelligent, real-time answers.
 */

export type KnowledgeEntry = {
  intent: string;
  triggers: string[];
  response: string;
  followUp?: string;
  nextIntent?: string;
  quickReplies?: string[];
};

export const KNOWLEDGE_BASE: KnowledgeEntry[] = [
  // ── Product Overview ──
  {
    intent: "what_is_lifewise",
    triggers: [
      "what is lifewise", "lifewise kya hai", "tell me about lifewise",
      "what does lifewise do", "about lifewise", "lifewise app",
      "explain lifewise", "intro", "introduction", "overview",
      "what app", "kya app", "konsi app", "which app"
    ],
    response: "LifeWise is India's Family Operating System, built for family use.\n\nOne Family Hub where each person has a card:\n• Papa's medicine reminders\n• Electricity and mobile bills\n• Health Monitoring (manual + Apple Health / Health Connect)\n• Family Ledger (who paid, for whom)\n• Family Location with consent\n• WiseAI and caregiver sync\n\nAvailable on Google Play (com.lifewise) and the App Store. Hindi, Gujarati, Marathi, Tamil, Telugu and Bengali.",
    followUp: "Would you like to know about pricing, features, or how to download?",
    nextIntent: "pricing",
    quickReplies: ["Plan pricing ₹", "All 24 features", "How to download"]
  },

  // ── Full Features Overview ──
  {
    intent: "features_overview",
    triggers: [
      "features", "all features", "what features", "modules", "20 modules",
      "22 modules", "all 22", "24 modules", "all 24", "nearby care", "digital keys", "work shifts",
      "feature list", "what can lifewise do", "capabilities",
      "सुविधा", "फीचर्स", "ફીચર્સ", "સુવિધાઓ"
    ],
    response: "LifeWise brings 24 modular capabilities together inside one Family Hub:\n\n❤️ Care & Health (9): Medicine Tracking, Medication Stock, Doctor Appointments, Health Monitoring, Doctors & Nearby Care (24×7 hospitals + AI triage), Emergency Hub (SOS), Diet & Food, Fitness, & Mental Wellness (/medicine-reminders)\n💸 Money & Essentials (5): Bill Management + Official Bill Pay, Subscriptions, Family Money khata, Insurance & Documents, & Digital Keys (/family-money, /autopilot)\n📅 Daily Life (7): Daily Routine, Reminder Tasks, Call & Check-in, Work & Shifts, Travel & Visits, Study, & Custom Feature (/family-trips)\n🏡 Home & Safety (3): Assets & Vehicles (RC/PUC), Home Maintenance (AMC), & Family Location (/insurance-vault, /family-safety)",
    followUp: "Want to see Free vs Starter/Family/Pro pricing next?",
    nextIntent: "pricing",
    quickReplies: ["Plan pricing ₹", "Autopilot Loan Killer", "Download the app"]
  },

  // ── Family Hub ──
  {
    intent: "family_hub",
    triggers: [
      "family hub", "family feature", "add member", "add papa",
      "add mummy", "family management", "family member", "profile",
      "member profile", "parivaar", "parivar", "ghar"
    ],
    response: "Family Hub is LifeWise's main feature.\n\nEach family member gets a card. Modules attach to that person, not to a generic inbox:\n\n• Medicines + Health Monitoring (Apple Health / Health Connect)\n• Bills (due dates) + Family Ledger (who paid, for whom)\n• Daily Routine, documents, insurance\n• Family Location (consent-based, pause anytime)\n• Up to 24 modules per member\n\nCaregivers get View / Edit / Full Access. If Papa misses a medicine, connected caregivers are alerted within 30 minutes. That member-first model is what makes LifeWise different from a personal reminder or bill app.",
    followUp: "Want Family Ledger, Family Location, or how to add a caregiver?",
    nextIntent: "caregiver",
    quickReplies: ["Add a caregiver", "Family Money Khata", "Consent Location"]
  },

  // ── Medicine Reminders ──
  {
    intent: "medicine_reminder",
    triggers: [
      "medicine", "reminder", "dawai", "tablet", "pill", "medicine reminder",
      "papa medicine", "mummy medicine", "health reminder", "dose",
      "dosage", "goli", "aushadh", "dawa", "medical reminder"
    ],
    response: "Setting up medicine reminders is easy! 💊\n\n📱 Open Family Hub → Select Papa/Mummy\n✅ Enable Medicine module\n💊 Add medicine name, dosage & time (e.g., 8 AM & 8 PM)\n🔔 LifeWise sends push notifications at the right time\n\n🎤 Voice shortcut: Say \"Papa ki medicine 8 baje\" on the Home screen!\n\nFamily and Pro plans add:\n• Missed-dose alerts to caregivers (within 30 min)\n• Medicine stock tracking\n• Monthly compliance reports",
    followUp: "Need help with bill reminders, Family Ledger, or caregiver setup?",
    nextIntent: "bills",
    quickReplies: ["Autopilot & EMIs", "Caregiver escalation", "Plan pricing ₹"]
  },

  {
    intent: "uniqueness",
    triggers: [
      "unique", "difference", "different", "vs", "versus", "competitor",
      "why lifewise", "special", "kya alag", "alag", "better than",
      "splitwise", "life360", "medisafe", "reminder app vs", "what makes"
    ],
    response: "LifeWise is unique because it is a Family OS, not one-job apps glued together.\n\n• Family Hub: every task sits on a member card\n• Missed medicines alert caregivers, not only Papa's phone\n• Bills (what is due) stay separate from Family Ledger (who paid)\n• Family Location needs consent and can pause\n• Wearables sync to that member; family sharing is a second permission\n• Smart Automation routes missed tasks and optional bill-to-ledger posting",
    followUp: "Want details on Family Hub, Family Ledger, or health sync?",
    nextIntent: "family_hub",
    quickReplies: ["Family Hub (24 Modules)", "Family Money Khata", "Apple/Galaxy Watch sync"]
  },

  {
    intent: "family_ledger",
    triggers: [
      "family ledger", "ledger", "khata", "khatabook", "who paid",
      "shared expense", "family money", "contribution", "balance",
      "split expense", "expense tracking"
    ],
    response: "Family Ledger is LifeWise's family money module inside Family Hub.\n\nRecord: amount, category, paid by, expense for, payment method, date, optional receipt.\nIt answers who paid and for whom. Bill Management answers what still needs to be paid.\nWhen you mark a bill paid, LifeWise can ask to add that amount to Family Ledger once, so the two records stay linked without duplicating the payment.",
    followUp: "Want Autopilot Safe-to-Spend or Money Leak alerts next?",
    nextIntent: "autopilot",
    quickReplies: ["Autopilot Safe-to-Spend", "Money Leak alerts", "Plan pricing ₹"]
  },

  {
    intent: "family_location",
    triggers: [
      "location", "family location", "gps", "tracking", "safe place",
      "where is papa", "live location", "share location", "map"
    ],
    response: "Family Location is consent-based, not covert tracking.\n\nA member must opt in, pick who can view, and can pause sharing in one tap.\nOptional Safe Places (Home, School, Work) and arrival alerts only if someone turns them on.\nLifeWise does not promise a fixed update every few minutes; phones control background timing.",
    followUp: "Need Emergency SOS or caregiver permissions?",
    nextIntent: "sos",
    quickReplies: ["Emergency Crash SOS", "Add caregivers", "Safety guide"]
  },

  {
    intent: "health_wearables",
    triggers: [
      "apple health", "healthkit", "health connect", "apple watch",
      "galaxy watch", "fitbit", "garmin", "wearable", "smartwatch",
      "steps", "sleep", "heart rate", "bp sync"
    ],
    response: "Health Monitoring lives on the family member's card.\n\niOS: Apple Health / HealthKit (Apple Watch and compatible sources)\nAndroid: Health Connect (including Galaxy Watch via Samsung Health when synced)\nYou can still log BP, sugar, and weight by hand.\nConnecting a watch does not auto-share with the whole family. The member chooses LifeWise family sharing separately. Last synced time is shown; updates follow the phone and watch, not a promised every-second feed.",
    followUp: "Want medicine reminders or Family Hub setup?",
    nextIntent: "medicine_reminder",
    quickReplies: ["Medicine reminders", "Family Hub (24 Modules)", "Emergency SOS"]
  },

  // ── Bills ──
  {
    intent: "bills",
    triggers: [
      "bill", "electricity", "bijli", "recharge", "mobile bill",
      "gas bill", "broadband", "credit card", "rent", "upi",
      "payment", "due date", "utility", "upi pay"
    ],
    response: "Never miss a bill or EMI again with Autopilot! 💡\n\nLifeWise Fixed Money Shield tracks all commitments in one place:\n⚡ Electricity, Gas & Fiber\n🏠 Rent & Home/Bike EMIs\n💳 Credit Card bills & SIPs\n🥛 Cash household costs (Milk, Maid, Tuition)\n\n📅 Alerts at 3 days before, 1 day before, and on due date\n💳 One-tap Pay via GPay / UPI + Paid/Unpaid toggle\n🛡️ Bounce Shield warns before low-balance auto-debits fail\n\nMoney Leak Detection also flags unused subscriptions on Family & Pro.",
    followUp: "Want Safe-to-Spend & Loan Killer details next?",
    nextIntent: "autopilot",
    quickReplies: ["Safe to Spend Today", "Loan Killer calculator", "Download the app"]
  },

  // ── Pricing ──
  {
    intent: "pricing",
    triggers: [
      "price", "pricing", "cost", "kitna", "kharcha", "paisa", "charges", "fee",
      "free", "premium", "199", "99", "499", "799", "1499", "3999", "starter",
      "family plan", "pro plan", "subscription", "plan", "rupees",
      "rs", "monthly", "yearly", "payment plan", "kimat", "rate", "kya app free hai",
      "is it free", "paywall", "कितना", "कीमत", "પ્લાન", "કિંમત", "પૈસા", "ફ્રી"
    ],
    response: "LifeWise has a permanent Free tier plus three paid plans:\n\n• Free (₹0): 2 family members, 3 modules each, 10 reminders, 7 days history, 1 bill/member, 5 Voice uses & 5 WiseAI messages/month (Zero ads).\n• Starter (₹99/mo or ₹799/yr - 33% off): 4 members, 8 modules, 50 reminders, 3 months history, 1 caregiver, & Autopilot Bounce Shield.\n• Family (₹199/mo or ₹1,499/yr - 37% off, Best Value): Unlimited members & all 24 modules, Money Leak alerts, Loan Killer, location up to 6, SOS, PDF reports & 100 WiseAI messages/mo.\n• Pro (₹499/mo or ₹3,999/yr): Everything in Family + unlimited vault documents, 300 WiseAI messages, medicine interaction checker, 5 sub-accounts & 24-hour priority support.\n\nAll plans display in INR, USD, EUR, GBP, or AED and cancel anytime via Profile → Subscription.",
    followUp: "Would you like the direct Play Store & App Store download links?",
    nextIntent: "download",
    quickReplies: ["Download the app", "Compare all 24 features", "Is my data safe?"]
  },

  // ── Download ──
  {
    intent: "download",
    triggers: [
      "download", "install", "play store", "app store", "android",
      "ios", "iphone", "get app", "where to download", "kaise download",
      "link", "google play", "डाउनलोड", "ડાઉનલોડ"
    ],
    response: "Download LifeWise now on Google Play and the App Store! 📲\n\n🤖 Android: https://play.google.com/store/apps/details?id=com.lifewise\n🍎 iPhone / iPad: https://apps.apple.com/us/app/lifewise-smart-life-assistant/id6803865970\n🌐 Quick Install Page: https://www.lifewiseee.com\n\n⚠️ Only download from lifewiseee.com or official stores (package com.lifewise).",
    followUp: "Want help setting up your first family member card after installing?",
    nextIntent: "family_hub",
    quickReplies: ["How to set up Family Hub", "Senior Mode for parents", "Plan pricing ₹"]
  },

  // ── WiseAI ──
  {
    intent: "wiseai",
    triggers: [
      "wiseai", "ai", "artificial intelligence", "smart assistant",
      "ai chat", "ask ai", "claude", "chatbot in app", "ai feature",
      "wise ai", "intelligent"
    ],
    response: "WiseAI is your family assistant. Limits: 5 messages/month on Free, 30 on Starter, 100 on Family, 300 on Pro.\n\nAsk questions like:\n• \"What reminders does Papa have this week?\"\n• \"How much spent on food this month?\"\n• \"Mummy ki next appointment kab hai?\"\n• \"Which subscriptions are expiring soon?\"\n\nPrivacy-first: uses your family data securely. Document images are NEVER sent to AI.\nWorks in Hindi and English.",
    followUp: "Want plan limits, or other Family Hub features?",
    nextIntent: "pricing",
    quickReplies: ["Plan pricing ₹", "Family Hub (24 Modules)", "Is WiseAI private?"]
  },

  // ── Language Support ──
  {
    intent: "language",
    triggers: [
      "hindi", "gujarati", "language", "bhasha", "marathi", "tamil",
      "telugu", "bengali", "english", "regional", "indian language",
      "voice", "bolna", "हिंदी", "ગુજરાતી", "भाषा", "ભાષા"
    ],
    response: "LifeWise speaks your language! 🗣️\n\nSupported languages:\n🇮🇳 English\n🇮🇳 Hindi\n🇮🇳 Gujarati\n🇮🇳 Marathi\n🇮🇳 Tamil\n🇮🇳 Telugu\n🇮🇳 Bengali\n\n🎤 Voice Reminder understands Hindi & Hinglish commands like:\n\"Papa ko kal subah 8 baje medicine deni hai\"\n\n🤖 WiseAI answers in both Hindi & English. Change app language anytime in Settings.",
    followUp: "Want to try Voice Reminder examples or check download links?",
    nextIntent: "voice_reminder",
    quickReplies: ["Voice reminder examples", "Download the app", "Plan pricing ₹"]
  },

  // ── Caregiver ──
  {
    intent: "caregiver",
    triggers: [
      "caregiver", "care giver", "share", "invite", "family share",
      "permission", "access", "connect family", "sync", "real time",
      "dekhbhal", "seva", "sibling", "brother", "sister"
    ],
    response: "Stay connected with your family through Caregivers! 👨‍👩‍👧‍👦\n\n📱 Family Hub → Select member → Settings → Manage Caregivers\n\nInvite anyone with 3 permission levels:\n👁️ View Only: see reminders & status\n✏️ Can Edit: add/modify reminders\n🔑 Full Access: complete management\n\n🔔 Missed-dose alerts: When Papa misses medicine, ALL caregivers get notified within 30 minutes.\n\nPerfect for siblings sharing parent care across Indian cities or NRIs abroad.",
    followUp: "Need help with SOS emergency setup or NRI parent care?",
    nextIntent: "sos",
    quickReplies: ["Emergency Crash SOS", "NRI Parent Care", "Medicine escalation"]
  },

  // ── SOS Emergency ──
  {
    intent: "sos",
    triggers: [
      "sos", "emergency", "help button", "panic", "urgent", "crash",
      "fall detection", "elderly", "alone", "safety", "suraksha"
    ],
    response: "Emergency SOS keeps your family safe, always free! 🆘\n\n🔴 Activate by:\n• Shake phone 3 times rapidly\n• Long-press SOS button\n• Crash auto-alert during sustained high-speed stops\n\n📲 LifeWise immediately notifies emergency contacts with live location and displays your offline Medical ID + Hospital Insurance Quick Card.\n\nExplore full details at /family-safety!",
    followUp: "Want to know about privacy, Consent Location, or Apple/Galaxy Watch sync?",
    nextIntent: "family_location",
    quickReplies: ["Consent Location rules", "Apple/Galaxy Watch sync", "Is it free?"]
  },

  // ── Privacy & Security ──
  {
    intent: "privacy",
    triggers: [
      "privacy", "security", "data", "safe", "secure", "encrypt",
      "personal data", "information safe", "data sell", "trust",
      "surakshit", "private", "dpdp", "sms", "gmail"
    ],
    response: "Your family's data stays strictly private under India's DPDP Act 2023! 🔒\n\n🛡️ LifeWise Privacy Architecture:\n• Encrypted authentication (Face ID / Fingerprint / Firebase)\n• Vault IDs stored on encrypted AWS S3; document images are NEVER sent to WiseAI\n• Raw SMS/UPI messages are never stored or uploaded (only structured confirmation fields under 'Needs Your OK')\n• Data is NEVER sold to third parties and zero ads appear in the app\n\n📤 Full export & one-tap account deletion anytime in Profile settings.",
    followUp: "Want to check the encrypted Insurance Vault or free vs paid plans?",
    nextIntent: "vault_insurance",
    quickReplies: ["Insurance & RC Vault", "Plan pricing ₹", "Download the app"]
  },

  // ── Contact Support ──
  {
    intent: "support",
    triggers: [
      "support", "contact", "call", "whatsapp", "email", "help",
      "phone number", "sampark", "madad", "customer care",
      "complaint", "issue", "problem", "bug", "not working", "human", "agent"
    ],
    response: "LifeWise India Support is here to help! 🙏\n\n📧 Email: support@lifewiseee.com\n📞 Call: +91 63538 91986\n💬 WhatsApp: +91 63538 91986\n🌐 Support page: /support\n\nWe assist with Family Hub setup, billing, and caregiver invites in English & Hindi, replying within 24 hours.",
    followUp: "Want me to help with pricing, Family Hub, or app download while you're here?",
    nextIntent: "pricing",
    quickReplies: ["Plan pricing ₹", "Download the app", "Family Hub features"]
  },

  // ── Senior Mode ──
  {
    intent: "senior_mode",
    triggers: [
      "senior", "elderly", "old age", "parents", "grandparents",
      "budhe", "buzurg", "simple mode", "easy mode", "large text",
      "password", "otp", "not tech savvy", "father", "mother"
    ],
    response: "LifeWise has a zero-typing Senior-Friendly Mode built for Indian parents! 👴👵\n\n🔤 Shows only 6 large-touch essentials (hides budget & shift clutter)\n🔐 Fingerprint / Face ID App Lock (no passwords or OTPs needed)\n🔔 Louder ringtones + spoken prompts in 7 Indian languages\n👍 Single large 'Taken' & 'I'm OK' buttons synced live to siblings\n👨‍👩‍👧 You set up medicines & bills remotely from your phone!",
    followUp: "Want to see how Emergency SOS or NRI Parent Care works?",
    nextIntent: "sos",
    quickReplies: ["Emergency Crash SOS", "NRI Parent Care", "Download the app"]
  },

  // ── Insurance & Subscriptions ──
  {
    intent: "insurance_subscriptions",
    triggers: [
      "insurance", "bima", "policy", "renewal", "netflix",
      "subscription", "ott", "prime", "hotstar", "money leak"
    ],
    response: "Track every policy & stop quiet subscription leaks! 📋\n\n🏥 Insurance & Vault (/insurance-vault):\n• Health, Term Life, Motor & Home policies with Coverage At A Glance\n• Renewal reminders: 30 days, 7 days, and 1 day before expiry\n• Offline Hospital Quick Card + TPA helpline & DigiLocker import\n\n📺 Money Leak Detection:\n• Flags duplicate or unused OTT/autopay subscriptions (e.g., saving ₹3,600/year), and never cancels anything without your approval.",
    followUp: "Want to see Autopilot Safe-to-Spend or plan pricing next?",
    nextIntent: "pricing",
    quickReplies: ["Plan pricing ₹", "Autopilot Safe-to-Spend", "Open Vault guide"]
  },

  // ── Reports & Life Score ──
  {
    intent: "reports",
    triggers: [
      "report", "pdf", "analytics", "insights", "summary",
      "monthly report", "health report", "compliance", "track", "life score"
    ],
    response: "Get clear family insights & doctor-ready PDFs! 📊\n\n✨ Unified 0–100 Life Score (/life-score): syncs medicine compliance, on-time Autopilot bills, health vitals & daily routines across Home and Reports.\n🔊 25 distinct module ringtones + quiet hours.\n📄 Monthly & Annual PDF exports (Family & Pro): doctor-ready BP/Sugar/Adherence history in English, Hindi & Gujarati + Work Shifts CSV.",
    followUp: "Want to see Starter vs Family vs Pro plan differences?",
    nextIntent: "pricing",
    quickReplies: ["Plan pricing ₹", "Life Score simulator", "Download the app"]
  },

  // ── Target Audience ──
  {
    intent: "who_is_it_for",
    triggers: [
      "who is it for", "target", "audience", "kiske liye",
      "for whom", "use case", "suitable", "who is this app for", "who can use", "kon use kari sake"
    ],
    response: "LifeWise is built for every generation in an Indian family! 🇮🇳\n\n👨‍👩‍👧‍👦 Ideal for:\n• Adult children (25–45) managing parents across cities\n• NRI children in the USA, UK, UAE, or Singapore caring for parents back home (/nri-parents-care)\n• Seniors (55+) using one-tap 'Taken', 'I'm OK', and free SOS\n• Working parents tracking Autopilot EMIs, vehicles & home AMC\n• Students & young adults tracking expenses and schedules",
    followUp: "Ready to see the Free plan & pricing options?",
    nextIntent: "pricing",
    quickReplies: ["Plan pricing ₹", "NRI Parent Care", "Download the app"]
  },

  // ── Voice Reminder ──
  {
    intent: "voice_reminder",
    triggers: [
      "voice", "voice reminder", "speak", "mic", "whisper",
      "bolo", "awaz", "speech"
    ],
    response: "Create reminders or expenses just by speaking! 🎤\n\nSay naturally on the Home screen:\n• \"Papa ko kal subah 8 baje BP tablet leni hai\"\n• \"₹500 Swiggy dinner for family yesterday\"\n• \"Bijli ka bill 15 tarikh ko\"\n\n⚡ OpenAI Whisper detects family member, amount, time, and category in Hindi, English, or Hinglish!\nIncludes 5 uses/mo Free, 30 on Starter, and Unlimited on Family & Pro.",
    followUp: "Would you like to check WiseAI chat or Autopilot next?",
    nextIntent: "autopilot",
    quickReplies: ["Autopilot Safe-to-Spend", "WiseAI assistant", "Plan pricing ₹"]
  },

  // ── Autopilot ──
  {
    intent: "autopilot",
    triggers: [
      "autopilot", "safe to spend", "emi", "loan", "loan killer",
      "bounce shield", "salary week", "emi impact", "low balance", "budget", "salary"
    ],
    response: "Meet LifeWise Autopilot: your daily Safe to Spend Today shield! 🛡️\n\n💡 Locks Savings/SIP, Rent, EMIs, Bills, Credit Cards & cash expenses upfront so you see exact Safe to Spend Today every morning.\n🚨 Smart Bounce Shield: Salary-Week (1st–10th) >=60% warnings + 72h Low-Balance check before auto-debits fail.\n🧮 Decision Tools: Test any new loan with New EMI Impact Check, or shave months & interest off active loans with Loan Killer Calculator (/autopilot).",
    followUp: "Want to check Family Money Khata or see Starter/Family pricing?",
    nextIntent: "family_ledger",
    quickReplies: ["Family Money Khata", "Plan pricing ₹", "Download the app"]
  },

  // ── Insurance Vault & DigiLocker / RC-PUC ──
  {
    intent: "vault_insurance",
    triggers: [
      "vault", "digilocker", "aadhaar", "pan card", "passport", "rc",
      "puc", "vehicle", "car", "bike", "amc", "digital keys", "wifi password", "quick card", "parivahan"
    ],
    response: "Keep every family document & vehicle paper safe in LifeWise Vault! 🔐\n\n📄 Encrypted S3 Document Vault (0 photos sent to AI):\n• Health/Life Insurance Coverage At A Glance & Gap Checker\n• Offline Hospital Insurance Quick Card + TPA helpline\n• DigiLocker & Parivahan import + Indian RC/PUC OCR\n• 30-day, 7-day & 1-day renewal reminders + Home AMC\n• Biometric Digital Keys for Wi-Fi & gate PINs\n\nExplore the interactive preview at /insurance-vault!",
    followUp: "Want to inspect Family Trips or NRI Parent Care?",
    nextIntent: "trips_nri_lifescore",
    quickReplies: ["Trips & IRCTC tracker", "NRI Parent Care", "Plan pricing ₹"]
  },

  // ── Family Trips & NRI Parent Care & Life Score ──
  {
    intent: "trips_nri_lifescore",
    triggers: [
      "trip", "travel", "flight", "train", "irctc", "indigo", "air india",
      "nri", "abroad", "usa", "uk", "dubai", "uae", "singapore", "usd", "aed", "life score", "sound", "shift", "work", "offline", "internet"
    ],
    response: "LifeWise covers Trips, Life Score, Offline Sync & NRI Care end-to-end! ✈️🌍\n\n🚄 Family Trips (/family-trips): Live lock-screen IndiGo/Air India gate & IRCTC platform countdowns, Apple Wallet boarding passes & per-traveler medicine checklists.\n📊 Life Score (/life-score): Unified 0-100 score, 25 custom sounds, offline queue sync & doctor PDFs.\n🇺🇸🇦🇪 NRI Parent Care (/nri-parents-care): Live INR to USD/GBP/AED/SGD views, biometric Senior Mode & 30-min missed-dose alerts!",
    followUp: "Ready to see plans or download links?",
    nextIntent: "pricing",
    quickReplies: ["Plan pricing ₹", "Download the app", "All 24 features"]
  },

  // ── Offline Mode & Company / Disambiguation / Smalltalk ──
  {
    intent: "disambiguation_company",
    triggers: [
      "student insurance", "assurance company", "axoryte", "who made", "developer",
      "company", "official", "fake", "how are you", "who are you", "what can you do", "kya kar sakte"
    ],
    response: "LifeWise: Your Smart Life Assistant (com.lifewise, website https://www.lifewiseee.com) is built by Axoryte Infosoft (Surat, India) for families.\n\n⚠️ Note: LifeWise is India's Family Operating System for medicines, bills, Family Hub & WiseAI, and is NOT affiliated with LifeWise Student Insurance or LifeWise Assurance Company.\n\nOffline reminders work from local device cache and sync cleanly when internet returns.",
    followUp: "Would you like a quick overview of our top features or plan pricing?",
    nextIntent: "features_overview",
    quickReplies: ["All 24 features", "Plan pricing ₹", "Download the app"]
  }
];

// ── Synonym Map for fuzzy matching ──
export const SYNONYMS: Record<string, string[]> = {
  "medicine": ["dawai", "tablet", "pill", "goli", "dawa", "aushadh", "med", "दवाई", "गोली", "દવા", "ગોળી"],
  "bill": ["bijli", "recharge", "payment", "kharcha", "bill", "बिल", "બિલ"],
  "family": ["parivaar", "parivar", "ghar", "kutumb", "gharwale", "परिवार", "પરિવાર"],
  "ledger": ["khata", "khatabook", "expense", "kharcha", "खाता", "ખર્ચ", "ખાતું"],
  "location": ["gps", "map", "tracking", "लोकेशन", "લોકેશન"],
  "unique": ["alag", "different", "vs"],
  "reminder": ["yaad", "notification", "alert", "remind", "रिमाइंडर", "યાદ"],
  "download": ["install", "setup", "get", "lena", "डाउनलोड", "ડાઉનલોડ"],
  "price": ["cost", "kitna", "kimat", "paisa", "rate", "rupees", "कीमत", "કિંમત"],
  "help": ["madad", "sahayata", "support", "problem", "मदद", "મદદ"],
  "safe": ["surakshit", "secure", "trust", "सुरक्षित", "સુરક્ષિત"],
  "old": ["buzurg", "budhe", "senior", "elderly", "बुजुर्ग", "વડીલ"],
  "emergency": ["sos", "urgent", "panic", "khatara"],
  "language": ["bhasha", "hindi", "gujarati", "bolna", "हिंदी", "ગુજરાતી"],
  "parent": ["papa", "mummy", "maa", "baap", "parents", "ma", "pitaji", "पापा", "मम्मी", "પપ્પા", "મમ્મી"]
};

// ── Affirmative & Negative reply detection for conversational follow-ups ──
export const AFFIRMATIVES: Record<string, boolean> = {
  "yes": true, "y": true, "yeah": true, "yep": true, "yup": true,
  "sure": true, "ok": true, "okay": true, "k": true, "kk": true,
  "please": true, "pls": true, "of course": true, "definitely": true,
  "go ahead": true, "tell me": true, "show me": true, "more": true,
  "continue": true, "next": true, "batao": true, "bataiye": true,
  "kahiye": true, "ha": true, "haa": true, "haan": true, "han": true,
  "ji": true, "ha ji": true, "haan ji": true, "hanji": true, "zaroor": true,
  "हाँ": true, "हां": true, "जी": true, "बताओ": true,
  "હા": true, "હાં": true, "હં": true, "બતાવો": true, "ઓકે": true
};

export const NEGATIVES: Record<string, boolean> = {
  "no": true, "n": true, "nope": true, "nah": true, "nahi": true,
  "na": true, "naa": true, "not now": true, "later": true, "skip": true,
  "नहीं": true, "ना": true, "ના": true, "નહીં": true
};

// ── Greeting variations ──
export const GREETINGS: Record<string, boolean> = {
  "hi": true, "hello": true, "hey": true, "namaste": true,
  "hii": true, "hiii": true, "namaskar": true, "kem cho": true,
  "kaise ho": true, "howdy": true, "sup": true, "yo": true
};

// ── Thank you variations ──
export const THANKS: Record<string, boolean> = {
  "thanks": true, "thank you": true, "dhanyavaad": true,
  "shukriya": true, "thanx": true, "ty": true, "thnx": true,
  "dhanyawad": true, "aabhar": true
};
