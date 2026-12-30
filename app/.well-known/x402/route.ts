import { NextResponse } from "next/server";
import { X402_DISCOVERY } from "@/lib/x402";

export const dynamic = "force-static";
export const revalidate = 86400;

const COMMON_HEADERS = {
  "Content-Type": "application/json; charset=utf-8",
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, HEAD, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Payment, PAYMENT-SIGNATURE",
  "X-Robots-Tag": "noindex, follow",
  "Cache-Control": "public, max-age=86400, s-maxage=86400"
};

export function GET() {
  return NextResponse.json(X402_DISCOVERY, {
    status: 200,
    headers: COMMON_HEADERS
  });
}

export function HEAD() {
  return new NextResponse(null, {
    status: 200,
    headers: COMMON_HEADERS
  });
}

export function OPTIONS() {
  return new NextResponse(null, {
    status: 204,
    headers: COMMON_HEADERS
  });
}

