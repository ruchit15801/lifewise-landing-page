/**
 * LifeWise Chatbot Engine - Advanced intent matching with
 * synonym expansion, fuzzy scoring, FAQ fallback, and context awareness.
 */

import { FAQ_ITEMS, SUPPORT_FAQ_ITEMS } from "@/lib/faqs";
import { SUPPORT_EMAIL, SUPPORT_PHONE_DISPLAY } from "@/lib/support";
import {
  AFFIRMATIVES,
  GREETINGS,
  KNOWLEDGE_BASE,
  NEGATIVES,
  SYNONYMS,
  THANKS,
  type KnowledgeEntry
} from "@/lib/chatbot-knowledge";

export type ChatMessage = {
  id: string;
  role: "user" | "bot";
  text: string;
  intent?: string;
};

export type ChatReplyResult = {
  text: string;
  intent: string;
  quickReplies: readonly string[];
};

const GREETING_RESPONSE =
  "Namaste! 🙏 I'm LifeWise Assistant, your smart guide to India's Family Operating System.\n\nI can help you with:\n💊 Medicine reminders & 30-min alerts\n💸 Autopilot Safe-to-Spend & Loan Killer\n👨‍👩‍👧‍👦 Family Hub (22 modules) & Caregivers\n💰 Pricing & Plans (Free, ₹99, ₹199, ₹499)\n🔐 Insurance Vault, Trips & NRI Care\n📲 Download & Setup\n\nAsk me anything about LifeWise!";

const THANKS_RESPONSE =
  "You're welcome! 🙏 Happy to help. Feel free to ask anything else about LifeWise anytime!";

const NO_RESPONSE =
  "No problem at all! 😊 Feel free to ask anytime about Family Hub, Autopilot, medicine reminders, NRI parent care, or download links.";

const FALLBACK =
  `I'd love to help with that! Here are ways to reach our team or jump to what you need:\n\n📧 Email: ${SUPPORT_EMAIL}\n📞 Call/WhatsApp: ${SUPPORT_PHONE_DISPLAY}\n🌐 Support page: /support\n\nOr pick a topic below like Plan Pricing, All 22 Features, Autopilot, or Medicine Reminders!`;

const QUICK_REPLIES = [
  "What is LifeWise?",
  "Plan pricing ₹",
  "All 22 features",
  "Medicine reminder setup",
  "Download the app"
] as const;

function normalize(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\da-z\u0900-\u097F\u0A80-\u0AFF₹\s]/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function stripLeadingAffirmative(q: string): string {
  const words = q.split(" ");
  if (words.length <= 1) return q;
  if (AFFIRMATIVES[words[0]]) {
    return words.slice(1).join(" ");
  }
  return q;
}

function isPureAffirmative(q: string): boolean {
  if (AFFIRMATIVES[q]) return true;
  const words = q.split(" ").filter(Boolean);
  return words.length > 0 && words.length <= 3 && words.every((w) => Boolean(AFFIRMATIVES[w]));
}

function isPureNegative(q: string): boolean {
  if (NEGATIVES[q]) return true;
  const words = q.split(" ").filter(Boolean);
  return words.length > 0 && words.length <= 2 && words.every((w) => Boolean(NEGATIVES[w]));
}

function formatEntryReply(entry: KnowledgeEntry, prefix = ""): ChatReplyResult {
  let reply = prefix ? `${prefix}\n\n${entry.response}` : entry.response;
  if (entry.followUp) {
    reply += `\n\n${entry.followUp}`;
  }
  return {
    text: reply,
    intent: entry.intent,
    quickReplies: entry.quickReplies ?? QUICK_REPLIES
  };
}

/** Expand query words using synonym map */
function expandWithSynonyms(words: string[]): string[] {
  const expanded = new Set(words);
  for (const word of words) {
    for (const [canonical, syns] of Object.entries(SYNONYMS)) {
      if (word === canonical || syns.includes(word)) {
        expanded.add(canonical);
        syns.forEach((s) => expanded.add(s));
      }
    }
  }
  return Array.from(expanded);
}

/** Score a knowledge entry against user query */
function scoreEntry(query: string, entry: KnowledgeEntry): number {
  const q = normalize(query);
  if (!q) return 0;
  const words = q.split(" ").filter((w) => w.length >= 2);
  const expanded = expandWithSynonyms(words);
  let score = 0;

  // Direct trigger match (highest weight)
  for (const trigger of entry.triggers) {
    const t = normalize(trigger);
    if (!t) continue;
    if (q === t) return 100;
    if (q.includes(t)) score += 15;
    if (t.includes(q) && q.length > 3) score += 12;
  }

  // Word-level matching against triggers
  for (const word of expanded) {
    if (word.length < 2) continue;
    for (const trigger of entry.triggers) {
      const t = normalize(trigger);
      if (t.includes(word)) score += 4;
      if (word.includes(t) && t.length >= 3) score += 3;
    }
  }

  // Match against response content (lower weight)
  const resp = normalize(entry.response);
  for (const word of expanded) {
    if (word.length < 3) continue;
    if (resp.includes(word)) score += 1;
  }

  return score;
}

/** Score FAQ items as fallback */
function scoreFaq(query: string, faq: (typeof FAQ_ITEMS)[number]): number {
  const q = normalize(query);
  if (!q) return 0;
  const words = q.split(" ").filter((w) => w.length >= 2);
  const expanded = expandWithSynonyms(words);
  let score = 0;

  const question = normalize(faq.question);
  if (q.includes(question) || (question.includes(q) && q.length >= 4)) score += 10;

  for (const word of expanded) {
    if (word.length < 3) continue;
    if (question.includes(word)) score += 2;
    if (faq.answer.toLowerCase().includes(word)) score += 1;
    faq.keywords?.forEach((kw) => {
      if (kw.includes(word) || word.includes(kw)) score += 3;
    });
  }

  return score;
}

export function getChatbotGreeting(): string {
  return GREETING_RESPONSE;
}

export function getQuickReplies(): readonly string[] {
  return QUICK_REPLIES;
}

export function getChatbotReplyWithContext(
  userMessage: string,
  lastIntent?: string
): ChatReplyResult {
  const rawNormalized = normalize(userMessage);

  if (!rawNormalized) {
    return {
      text: "Please type your question about LifeWise. I'm here to help! 😊",
      intent: lastIntent ?? "greeting",
      quickReplies: QUICK_REPLIES
    };
  }

  // Check pure greeting
  const firstWord = rawNormalized.split(" ")[0];
  if (
    (GREETINGS[rawNormalized] || GREETINGS[firstWord]) &&
    rawNormalized.split(" ").length <= 2
  ) {
    return {
      text: GREETING_RESPONSE,
      intent: "greeting",
      quickReplies: QUICK_REPLIES
    };
  }

  // Check thanks
  if (THANKS[rawNormalized] || THANKS[firstWord]) {
    return {
      text: THANKS_RESPONSE,
      intent: "thanks",
      quickReplies: ["Plan pricing ₹", "Download the app", "All 22 features"]
    };
  }

  // Check polite negative / decline ("no", "nahi", "not now")
  if (isPureNegative(rawNormalized)) {
    return {
      text: NO_RESPONSE,
      intent: "neutral",
      quickReplies: QUICK_REPLIES
    };
  }

  // Check pure affirmative continuation ("yes", "ha", "haan", "ok", "sure", "batao", etc.)
  if (isPureAffirmative(rawNormalized)) {
    const prevEntry = lastIntent
      ? KNOWLEDGE_BASE.find((e) => e.intent === lastIntent)
      : undefined;
    const targetIntent = prevEntry?.nextIntent ?? (lastIntent === "pricing" ? "download" : "pricing");
    const nextEntry = KNOWLEDGE_BASE.find((e) => e.intent === targetIntent) ?? KNOWLEDGE_BASE[0];
    return formatEntryReply(nextEntry, "Sure! Here are the details:");
  }

  const effectiveQuery = stripLeadingAffirmative(rawNormalized);

  // Score all knowledge entries
  let bestEntry: KnowledgeEntry | null = null;
  let bestScore = 0;

  for (const entry of KNOWLEDGE_BASE) {
    const s = scoreEntry(effectiveQuery, entry);
    if (s > bestScore) {
      bestScore = s;
      bestEntry = entry;
    }
  }

  // If knowledge base has a solid match
  if (bestEntry && bestScore >= 6) {
    return formatEntryReply(bestEntry);
  }

  // Fall back to FAQ matching (landing product + support transactional)
  const allFaqs = [...FAQ_ITEMS, ...SUPPORT_FAQ_ITEMS];
  let bestFaq = allFaqs[0];
  let bestFaqScore = 0;

  for (const faq of allFaqs) {
    const s = scoreFaq(effectiveQuery, faq);
    if (s > bestFaqScore) {
      bestFaqScore = s;
      bestFaq = faq;
    }
  }

  if (bestFaqScore >= 3) {
    return {
      text: `${bestFaq.answer}\n\nWould you like to check pricing, features, or download links?`,
      intent: "pricing_hint",
      quickReplies: ["Plan pricing ₹", "All 22 features", "Download the app"]
    };
  }

  return {
    text: FALLBACK,
    intent: "fallback",
    quickReplies: QUICK_REPLIES
  };
}

export function getChatbotReply(userMessage: string): string {
  return getChatbotReplyWithContext(userMessage).text;
}
