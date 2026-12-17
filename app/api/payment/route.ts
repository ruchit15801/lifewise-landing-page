import { createX402ChallengeResponse } from "@/lib/x402";

export const dynamic = "force-dynamic";

export function POST() {
  return createX402ChallengeResponse({
    amount: "10000",
    description: "LifeWise Agentic Checkout Execution (x402 & AP2)",
    resourceUrl: "https://www.lifewiseee.com/api/payment"
  });
}

export function GET() {
  return POST();
}

