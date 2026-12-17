import { createX402ChallengeResponse } from "@/lib/x402";

export const dynamic = "force-dynamic";

export function GET() {
  return createX402ChallengeResponse({
    amount: "1000",
    description: "LifeWise API & Agent Services",
    resourceUrl: "https://www.lifewiseee.com/api"
  });
}

export function POST() {
  return GET();
}
