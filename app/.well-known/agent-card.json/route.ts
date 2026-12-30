import { NextResponse } from "next/server";

export const dynamic = "force-static";

export function GET() {
  const card = {
    $schema: "https://a2a-protocol.org/latest/schemas/agent-card.json",
    name: "LifeWise Agent",
    version: "1.0.0",
    description: "LifeWise AI Family Operating System autonomous agent for family health, bill tracking, finances, schedules, and subscription management.",
    supportedInterfaces: [
      {
        url: "https://www.lifewiseee.com/api/agent",
        protocolBinding: "HTTP+JSON",
        protocolVersion: "1.0",
        transport: "http",
        protocol: "a2a/1.0"
      },
      {
        url: "https://www.lifewiseee.com/api/mcp",
        protocolBinding: "SSE",
        protocolVersion: "1.0",
        transport: "sse",
        protocol: "mcp/1.0"
      }
    ],
    capabilities: {
      streaming: false,
      pushNotifications: false,
      ap2Supported: true,
      extensions: [
        {
          uri: "https://github.com/google-agentic-commerce/AP2/tree/v0.1.0",
          name: "ap2",
          description: "Agent Payments Protocol (AP2 v0.1.0) extension for secure transaction handling",
          required: true,
          params: {
            role: "merchant",
            roles: ["merchant"]
          }
        },
        {
          uri: "https://github.com/google-agentic-commerce/ap2/v1",
          name: "ap2",
          description: "Agent Payments Protocol (AP2 v1) extension",
          required: true,
          params: {
            role: "merchant",
            roles: ["merchant"]
          }
        },
        {
          uri: "https://github.com/google-agentic-commerce/ap2/tree/v0.1",
          name: "ap2",
          description: "Agent Payments Protocol (AP2 v0.1) extension",
          required: true,
          params: {
            role: "merchant",
            roles: ["merchant"]
          }
        }
      ]
    },
    ap2Supported: true,
    extensions: [
      {
        uri: "https://github.com/google-agentic-commerce/AP2/tree/v0.1.0",
        name: "ap2",
        description: "Agent Payments Protocol (AP2 v0.1.0) extension for secure transaction handling",
        required: true,
        params: {
          role: "merchant",
          roles: ["merchant"]
        }
      },
      {
        uri: "https://github.com/google-agentic-commerce/ap2/v1",
        name: "ap2",
        description: "Agent Payments Protocol (AP2 v1) extension",
        required: true,
        params: {
          role: "merchant",
          roles: ["merchant"]
        }
      },
      {
        uri: "https://github.com/google-agentic-commerce/ap2/tree/v0.1",
        name: "ap2",
        description: "Agent Payments Protocol (AP2 v0.1) extension",
        required: true,
        params: {
          role: "merchant",
          roles: ["merchant"]
        }
      }
    ],
    skills: [
      {
        id: "family-management",
        name: "LifeWise Family Management",
        description: "Organize family hub, medicine reminders, routine notifications, and safety features."
      },
      {
        id: "subscription-purchase",
        name: "LifeWise Subscription Checkout",
        description: "Purchase or renew LifeWise Starter, Family, and Pro subscription plans via Agent Payments Protocol."
      }
    ]
  };

  return NextResponse.json(card, {
    status: 200,
    headers: {
      "Content-Type": "application/json",
      "X-Robots-Tag": "noindex, follow",
      "Access-Control-Allow-Origin": "*",
      "Cache-Control": "public, max-age=3600"
    }
  });
}
