import { NextResponse } from "next/server";

const FACILITATOR_URL = process.env.X402_FACILITATOR_URL || "https://facilitator.x402.org";
const WALLET_ADDRESS = process.env.X402_WALLET_ADDRESS || "0x2e9f1a2636a0E5728a38F3c3757C4c30c5123d6a";
const BASE_USDC_ADDRESS = "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913";

export interface X402TermsInput {
  amount?: string;
  description?: string;
  resourceUrl?: string;
}

export const X402_DISCOVERY = {
  $schema: "https://x402.org/schema/v1/discovery.json",
  x402Version: "1.0",
  version: "1.0",
  facilitator: FACILITATOR_URL,
  network: "base",
  asset: "USDC",
  wallet: WALLET_ADDRESS,
  payTo: WALLET_ADDRESS,
  schemes: ["exact"],
  endpoints: [
    {
      path: "/api",
      amount: "1000",
      currency: "USDC",
      scheme: "exact",
      description: "LifeWise API & Agent Subscription Execution"
    },
    {
      path: "/api/v1",
      amount: "1000",
      currency: "USDC",
      scheme: "exact",
      description: "LifeWise API v1 Agent Access"
    },
    {
      path: "/api/payment",
      amount: "10000",
      currency: "USDC",
      scheme: "exact",
      description: "LifeWise Agentic Checkout Execution"
    }
  ]
};

export function buildX402PaymentTerms(custom?: X402TermsInput) {
  const amount = custom?.amount || "1000";
  const description = custom?.description || "LifeWise API & Agent Services";
  const url = custom?.resourceUrl || "https://www.lifewiseee.com/api";

  return {
    x402Version: 2,
    error: "PAYMENT-SIGNATURE header is required",
    resource: {
      url,
      description,
      mimeType: "application/json"
    },
    accepts: [
      {
        scheme: "exact",
        network: "eip155:8453",
        amount,
        maxAmountRequired: amount,
        asset: BASE_USDC_ADDRESS,
        payTo: WALLET_ADDRESS,
        maxTimeoutSeconds: 60,
        facilitator: FACILITATOR_URL,
        extra: {
          name: "USD Coin",
          version: "2"
        }
      }
    ],
    scheme: "exact",
    network: "base",
    asset: "USDC",
    payTo: WALLET_ADDRESS,
    amount,
    currency: "USDC",
    facilitator: FACILITATOR_URL,
    description
  };
}

export function createX402ChallengeResponse(customTerms?: X402TermsInput) {
  const terms = buildX402PaymentTerms(customTerms);
  const base64 = Buffer.from(JSON.stringify(terms)).toString("base64");

  return NextResponse.json(
    {
      ...terms,
      error: "Payment Required",
      message: "Endpoint requires payment via the x402 protocol or OAuth 2.0 Bearer token.",
      payment_required: base64
    },
    {
      status: 402,
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
        "Access-Control-Allow-Headers":
          "Content-Type, Authorization, X-Payment, X-Payment-Token, PAYMENT-SIGNATURE",
        "Access-Control-Expose-Headers":
          "PAYMENT-REQUIRED, PAYMENT-RESPONSE, WWW-Authenticate, X-Payment-Required",
        "PAYMENT-REQUIRED": base64,
        "WWW-Authenticate": `X402 token_type="exact", asset="USDC", network="base", amount="${terms.amount}", payTo="${WALLET_ADDRESS}"`,
        "Cache-Control": "no-store"
      }
    }
  );
}
