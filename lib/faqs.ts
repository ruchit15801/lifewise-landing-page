/** Landing vs Support FAQs stay separate so Google does not dilute duplicate FAQPage markup. */

export type FaqItem = {
  question: string;
  answer: string;
  keywords?: string[];
};

/**
 * Home / landing FAQ  product-understanding questions.
 * First sentence of each answer is a complete standalone snippet for AEO.
 */
export const LANDING_FAQ_ITEMS: FaqItem[] = [
  {
    question: "What is LifeWise?",
    answer:
      "LifeWise: Your Smart Life Assistant is a family management app for Indian households: one mobile app that lets one person manage medicine reminders, bills, insurance, health, Family Ledger, documents and daily routines for their entire family, not just themselves. Instead of using 5 different apps for Papa's medicine, Mummy's doctor visits, electricity bills and insurance renewals, everything lives inside one Family Hub, and every family member can see and act on it together.",
    keywords: [
      "what is lifewise",
      "lifewise app kya hai",
      "family os",
      "family operating system"
    ]
  },
  {
    question: "What makes LifeWise unique compared to other family or reminder apps?",
    answer:
      "LifeWise is unique because it is a Family Operating System built around Family Hub: every medicine, bill, health reading, routine, Family Ledger entry, and location share belongs to a family member, not to a personal inbox. Other apps usually do one job for one person. LifeWise keeps the household on one member-card model, with caregiver alerts, real-time sync, Smart Automation for missed tasks, and Indian-language voice.",
    keywords: [
      "lifewise unique",
      "lifewise vs reminder app",
      "best family management app india",
      "family operating system vs to do app"
    ]
  },
  {
    question: "How is LifeWise different from a normal medicine reminder or to-do app?",
    answer:
      "A normal reminder app only reminds you. LifeWise reminds the right person and every caregiver connected to them  so if Papa misses his 8 PM tablet, his son and daughter both get notified, not just Papa. Most reminder apps are single-user; LifeWise is built around a family of members, each with their own profile, modules, and history, connected through one Family Hub.",
    keywords: [
      "medicine reminder app india",
      "family app vs reminder app",
      "caregiver notification"
    ]
  },
  {
    question: 'What is "Family Hub" in LifeWise and why is it the main feature?',
    answer:
      "Family Hub is the screen where every family member  Papa, Mummy, kids, spouse  gets their own card with their own medicines, bills, health data and documents attached to them. Every other feature in LifeWise (reminders, insights, WiseAI) pulls its data from Family Hub, which is why it's the star-badged, primary tab in the app. You add a member once, choose what you want to track for them, and their entire life fits on one card.",
    keywords: ["family hub app india", "family hub meaning", "family hub"]
  },
  {
    question: "What is Family Ledger in LifeWise?",
    answer:
      "Family Ledger is LifeWise's family money module: who paid, what was spent, who it was for, contributions, and optional balances. It is different from Bill Management, which only tracks what still needs to be paid and when. When a bill is marked paid, LifeWise can offer to add that amount to Family Ledger once, so the obligation and the money event stay linked without being duplicated.",
    keywords: [
      "family ledger app india",
      "family expense tracker india",
      "shared family expenses app"
    ]
  },
  {
    question: "Does LifeWise share family location, and is it tracking?",
    answer:
      "Family Location is a consent-based Family Hub module, not covert tracking. A member must opt in, choose who can view, and can pause sharing in one tap. Optional Safe Places (Home, School, Work) and arrival alerts exist only when someone turns them on. LifeWise does not promise a fixed update every few minutes, because phone operating systems control background timing.",
    keywords: [
      "family location sharing app india",
      "consent based family location",
      "family safety location app"
    ]
  },
  {
    question: "Can LifeWise sync Apple Watch, Galaxy Watch, or Health Connect?",
    answer:
      "Yes, Health Monitoring on a member card can read permitted data from Apple Health on iOS and Health Connect on Android, including compatible watches and bands that already write into those hubs. Manual logging still works if a device is not connected. Connecting a watch does not automatically share health data with the whole family; the member still chooses family sharing separately.",
    keywords: [
      "apple health family app india",
      "health connect family",
      "smartwatch family health app",
      "wearable family tracker"
    ]
  },
  {
    question: "What are the 24 modules inside LifeWise, and do I need to use all of them?",
    answer:
      "LifeWise offers 24 per-member modules organized across four groups: Care & Health (9 modules: Medicine Tracking, Medication Stock, Doctor Appointments, Health Monitoring, Doctors & Nearby Care, Emergency Hub SOS, Diet & Food, Fitness Tracking, Mental Health & Wellness), Money & Essentials (5 modules: Bill Management, Subscription Tracking, Family Money, Insurance & Documents, Digital Keys), Daily Life & Productivity (7 modules: Daily Routine, Reminder Tasks, Call & Check-in, Work & Shifts, Travel & Visits, Study & Education, Custom Feature), and Home & Safety (3 modules: Assets & Vehicles, Home Maintenance, and consent-based Family Location). You switch on only what applies -- Papa might only need Medicines + Nearby Care + Bills, while a student might use Study + Work & Shifts + Family Money.",
    keywords: [
      "lifewise modules",
      "family management app features india",
      "24 modules"
    ]
  },
  {
    question: 'How does the caregiver / "connected member" system work?',
    answer:
      'When you add a family member, LifeWise asks "who should manage or receive alerts for this person?"  you can connect one or more caregivers (son, daughter, spouse) to that member. Every reminder for that person is then sent to both the member and every connected caregiver, and when any one of them marks it done, it updates instantly for everyone else. This means if you and your sibling both look after Mummy, you\'re never both wondering whether her BP medicine was taken.',
    keywords: [
      "caregiver app india",
      "caregiver reminder app",
      "connected member"
    ]
  },
  {
    question: "What is WiseAI and what can I actually ask it?",
    answer:
      'WiseAI is LifeWise\'s built-in AI chat assistant, powered by Claude, that understands your family\'s data and answers in plain language. You can type or say things like "What reminders does Papa have this week?", "How much have we spent on food this month?", or "Mummy ki next doctor appointment kab hai?" and WiseAI replies using your actual family data. Limits are 5 messages per month on Free, 30 on Starter, 100 on Family, and 300 on Pro.',
    keywords: ["wiseai family assistant", "ai reminder app india", "wiseai"]
  },
  {
    question: "Can I add a reminder just by speaking in Hindi or Gujarati?",
    answer:
      'Yes  LifeWise has a Voice Reminder feature where you tap the mic icon and simply say something like "Papa ko kal subah 8 baje medicine leni hai," and the app automatically detects the family member, the task, and the time, then creates the reminder for you to confirm. It\'s built for how Indian families actually talk, not just typed English commands.',
    keywords: [
      "voice reminder app hindi",
      "hindi medicine reminder app",
      "gujarati family app"
    ]
  },
  {
    question: "How does LifeWise Autopilot calculate Safe to Spend Today and protect against EMI bounces?",
    answer:
      "LifeWise Autopilot locks your savings goal, upcoming EMIs, rent, utility bills, credit card dues, SIPs, and recurring cash expenses first, then divides what remains by the days left in the month to give you an exact Safe to Spend Today number every morning. Smart Bounce Shield also warns if 60%+ of EMIs fall between the 1st and 10th or if your recent 72-hour bank balance is lower than an upcoming auto-debit, while New EMI Impact Check and the Loan Killer Calculator show how new EMIs or extra prepayments change your monthly buffer.",
    keywords: [
      "lifewise autopilot",
      "safe to spend today app india",
      "emi bounce shield alert",
      "loan killer calculator",
      "electricity bill reminder"
    ]
  },
  {
    question: "What happens if a family member misses a reminder?",
    answer:
      'If a reminder isn\'t marked done within 30 minutes of its scheduled time, LifeWise automatically marks it "Missed" and instantly alerts every connected caregiver  so you find out the same day, not a week later. Missed reminders are also shown in red across the Home screen and Reminders tab, and a daily summary notification tells you exactly how many reminders were missed that day.',
    keywords: [
      "medicine reminder app for parents",
      "missed medicine alert",
      "dawai miss"
    ]
  },
  {
    question: "If my sibling and I both manage Mummy's account, do we see the same updates instantly?",
    answer:
      "Yes  LifeWise uses real-time sync, so when one caregiver marks a reminder as done, it updates on every other connected caregiver's phone within seconds, without anyone needing to refresh the app. This is what makes LifeWise a true shared family system rather than separate individual reminder lists.",
    keywords: [
      "family sync app india",
      "shared family reminder app",
      "real-time sync"
    ]
  },
  {
    question: 'What is "Money Leak Alert" and how does it actually save money?',
    answer:
      'Money Leak Alert is a Family and Pro feature that scans your family\'s recurring spending and flags waste you\'d otherwise miss, like paying for Netflix, Prime, and Hotstar together, or multiple food-delivery subscriptions. It shows the exact potential saving, for example "Rs. 3,600/year if you cancel one," so you can act on it in one tap instead of manually auditing every subscription yourself.',
    keywords: [
      "family expense tracker india",
      "subscription tracker app india",
      "money leak"
    ]
  },
  {
    question: "Can one app really handle both Papa's medicines and my own bill payments?",
    answer:
      "Yes. That is the core idea of LifeWise. Every family member gets their own profile with only the modules relevant to them, so Papa's card can show Medicine + Insurance while your own card shows Bills + Family Ledger + Subscriptions, all inside the same Family Hub, under one login, one Home screen, and one set of notifications.",
    keywords: ["best family management app india", "one app family"]
  },
  {
    question: "Is LifeWise suitable for elderly parents who aren't comfortable with technology?",
    answer:
      'Yes  LifeWise is designed so that an adult child (25–45) can set up and manage everything on behalf of an elderly parent, while the parent simply receives simple notifications like "Papa ki BP Tablet lene ka time ho gaya" and taps one button to mark it done. Parents don\'t need to configure anything themselves  the heavy setup is done by whoever is caring for them.',
    keywords: [
      "senior medicine reminder app",
      "dawai reminder app",
      "tablet reminder app india"
    ]
  },
  {
    question: "What is the Emergency SOS feature and how does it work?",
    answer:
      "Emergency SOS lets any family member trigger help in one action  shaking the phone three times or long-pressing the SOS button  which instantly sends an SMS and call alert with their location to up to 5 saved emergency contacts. It also generates a shareable digital medical card with blood group, allergies, existing conditions, and current medications, so first responders have critical information immediately.",
    keywords: ["sos emergency feature family app", "emergency sos"]
  },
  {
    question: "Does LifeWise work without internet?",
    answer:
      "Yes  LifeWise caches your last-fetched reminders and family data on your device, so you can view existing reminders and mark them done even when you're offline. Any actions you take offline are queued and automatically synced to the server and to your caregivers the moment your connection returns.",
    keywords: ["offline family app india", "offline reminders"]
  },
  {
    question: "Is my family's health, financial, and personal data safe with LifeWise?",
    answer:
      "Yes  LifeWise stores your family's data securely with encrypted authentication (JWT + Firebase Auth), documents stored on secure AWS S3 storage, and access limited to only the caregivers you personally connect to each member. Sensitive items like document images are never sent to the WiseAI assistant, and you control exactly who can view or edit each family member's information through Family Permissions.",
    keywords: [
      "dpdp compliant family app",
      "family data privacy india",
      "privacy"
    ]
  },
  {
    question: "What do I get for free, and what are the LifeWise paid plans?",
    answer:
      "LifeWise has a Free plan plus three paid subscriptions: Starter, Family, and Pro. Free is Rs. 0 and includes 2 family members, 3 modules per member, 10 reminders, 7 days of expense history, 1 bill per member, 1 Aadhaar or PAN document, 5 voice uses, basic Autopilot Safe-to-Spend, and 5 WiseAI messages per month, with unlimited push notifications and no ads. Starter is Rs. 99/month or Rs. 799/year (33% off) for 4 members, 8 modules, and Autopilot Bounce Shield. Family is the recommended plan at Rs. 199/month or Rs. 1,499/year (37% off) with unlimited members, all 24 modules, Autopilot Loan Killer, Money Leak, location for up to 6 people, SOS, and PDF reports. Pro is Rs. 499/month or Rs. 3,999/year for unlimited documents, 300 WiseAI messages, medicine interaction checks, and 5 sub-accounts. Listed prices are INR. The pricing section can show USD, EUR, and GBP converted from INR. Stores bill in your local currency.",
    keywords: [
      "lifewise free plan",
      "lifewise starter 99",
      "lifewise family plan 199",
      "lifewise pro 499",
      "lifewise yearly 1499",
      "is lifewise free to use in india",
      "family os pricing usd"
    ]
  },
  {
    question: "When does LifeWise show a paywall on the Free plan?",
    answer:
      "LifeWise uses hard limits, not a broken Free app. The paywall appears when you try to add a 3rd family member, a 4th module on any member, an 11th reminder, history older than 7 days, a 2nd document, a 6th voice reminder in the month, advanced Autopilot Loan Killer/EMI checks, or a 6th WiseAI message. PDF export, monthly reports, bank statement import, and budget limits are paid-plan features. The idea is you need more after regular use, typically within the first one to two months.",
    keywords: [
      "lifewise free limits",
      "lifewise paywall",
      "lifewise upgrade",
      "freemium family app india"
    ]
  },
  {
    question: "What is the difference between LifeWise Starter, Family, and Pro?",
    answer:
      "Starter (Rs. 99/month) is for a couple or small family: 4 members, 8 modules, 50 reminders, 3 months of history, and 1 caregiver per member, with no PDF export or location sharing. Family (Rs. 199/month, recommended) is the complete Family plan: unlimited members and modules, 12 months of history, Money Leak, location for up to 6 members, SOS, PDF reports, and 100 WiseAI messages per month. Pro (Rs. 499/month) adds unlimited documents, 300 WiseAI messages, doctor-ready annual health PDF, medicine interaction checker, WhatsApp reminders (beta), priority 24-hour support, and 5 sub-accounts.",
    keywords: [
      "lifewise starter vs family",
      "lifewise family vs pro",
      "lifewise recommended plan",
      "lifewise subscription comparison"
    ]
  },
  {
    question: "Can I pay for LifeWise yearly instead of monthly?",
    answer:
      "Yes. Starter yearly is Rs. 799 (33% off versus Rs. 99 each month). Family yearly is Rs. 1,499 (37% off versus Rs. 199 each month). Pro yearly is Rs. 3,999 versus Rs. 499 each month. Free stays Rs. 0. Manage or cancel from Profile, then Subscription in the app. Stores bill in your local currency.",
    keywords: [
      "lifewise yearly plan",
      "lifewise annual subscription",
      "lifewise 799 1499 3999"
    ]
  },
  {
    question: "Which languages does LifeWise support?",
    answer:
      "LifeWise supports English, Hindi, Gujarati, Marathi, Tamil, Telugu, and Bengali across the app, and both Voice Reminder and WiseAI chat understand natural Hindi/Gujarati phrasing  not just formal typed English  so it fits how Indian families actually speak to each other.",
    keywords: [
      "family app hindi gujarati",
      "lifewise hindi gujarati support",
      "languages"
    ]
  },
  {
    question: "How do Insurance Vault, DigiLocker import, and Vehicle RC/PUC reminders work?",
    answer:
      "LifeWise stores policies, Aadhaar, PAN, passports, and vehicle RC/PUC papers in an encrypted AWS S3 vault separated from WiseAI. It shows a Family Coverage At A Glance view, an offline hospital Insurance Quick Card with TPA helpline, and sends 30-day, 7-day, and 1-day renewal alerts plus DigiLocker and Parivahan import support.",
    keywords: [
      "family document vault app india",
      "health insurance renewal reminder india",
      "digilocker family document app",
      "vehicle rc puc tracker india"
    ]
  },
  {
    question: "What is Life Score, Family Trips Countdown, and NRI Parent Care?",
    answer:
      "Life Score (0 to 100) combines medicine compliance, Autopilot on-time bills, health vitals, and routines across Home and Reports with 25 custom notification sounds. Family Trips adds IndiGo, Air India, and IRCTC live countdown cards plus per-traveler medicine checklists. NRIs in the US, UK, UAE, or Singapore use NRI Parent Care to view balances in USD/GBP/AED alongside INR and receive 30-minute missed-dose and one-tap 'I'm OK' updates.",
    keywords: [
      "lifewise life score",
      "irctc flight countdown app",
      "nri parent care app india",
      "25 custom sounds lifewise"
    ]
  },
  {
    question: "Who is LifeWise actually built for  only parents, or everyone in the family?",
    answer:
      "LifeWise is built for four kinds of users in one family: the adult child (25–45) who manages Papa and Mummy's medicines and bills; the senior parent (55+) who just receives and taps reminders; the caregiver spouse or sibling who shares the responsibility; and young adults or students who use it for their own expenses and study schedules. It's one app the whole family uses together, each person using only what's relevant to them.",
    keywords: [
      "family management app india",
      "family app for parents",
      "who is lifewise for"
    ]
  }
];

/**
 * /support FAQ  transactional help only (contact, download, official site).
 * Do not repeat landing product FAQs here.
 */
export const SUPPORT_FAQ_ITEMS: FaqItem[] = [
  {
    question: "How do I contact LifeWise support?",
    answer:
      "Email support@lifewiseee.com, call or WhatsApp +91 63538 91986, or fill the support form on this page. We help with setup, billing, and app issues in English and Hindi.",
    keywords: ["support", "contact", "help", "call", "whatsapp", "email"]
  },
  {
    question: "How do I download the official LifeWise app?",
    answer:
      "Download LifeWise: Your Smart Life Assistant free on Google Play at https://play.google.com/store/apps/details?id=com.lifewise (package com.lifewise) or on the App Store at https://apps.apple.com/us/app/lifewise-smart-life-assistant/id6803865970. Use only lifewiseee.com or the official store listings. Avoid similarly named insurance apps.",
    keywords: ["download", "install", "play store", "app store", "android", "ios", "iphone", "com.lifewise"]
  },
  {
    question: "Is lifewiseee.com the official LifeWise website?",
    answer:
      "Yes. https://www.lifewiseee.com is the official LifeWise website. The official app is LifeWise: Smart Life Assistant on Google Play (package com.lifewise) and the App Store (lifewise-smart-life-assistant).",
    keywords: ["official", "lifewiseee", "website", "real lifewise"]
  },
  {
    question: "Is LifeWise the same as LifeWise Student Insurance?",
    answer:
      "No. LifeWise at lifewiseee.com (Google Play package com.lifewise) is India's Family Operating System for medicine reminders, bills, and Family Hub. It is not affiliated with LifeWise Student Insurance or LifeWise Assurance Company.",
    keywords: ["lifewise insurance", "student insurance", "different"]
  },
  {
    question: "How do I cancel a LifeWise plan or manage billing?",
    answer:
      "Open LifeWise, then Profile, then Subscription to view, change, or cancel Starter, Family, or Pro. Listed prices are INR (Starter Rs. 99/month or Rs. 799/year, Family Rs. 199/month or Rs. 1,499/year, Pro Rs. 499/month or Rs. 3,999/year). For a payment issue, email support@lifewiseee.com or WhatsApp +91 63538 91986.",
    keywords: ["cancel", "billing", "subscription", "payment", "refund"]
  },
  {
    question: "How fast does LifeWise support reply?",
    answer:
      "Most messages get a reply within 24 hours. Use WhatsApp or a call for faster help, and email for detailed billing or account issues.",
    keywords: ["reply time", "response", "how long", "24 hours"]
  }
];

/** Home FAQ alias  chatbot / SEO consumers that mean the landing set */
export const FAQ_ITEMS = LANDING_FAQ_ITEMS;
