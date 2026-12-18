import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { docsPageSchemas } from "@/lib/json-ld";
import { SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: "API, MCP & Agent Discovery Documentation",
  description:
    "Explore LifeWise machine-readable API catalog, OpenAPI spec, A2A Agent Card with AP2, MCP Server Card, x402 payment, Auth.md, and AI Search endpoints.",
  alternates: {
    canonical: `${SITE_URL}/docs`
  }
};

export default function DocsPage() {
  return (
    <>
      <JsonLd data={docsPageSchemas()} />
      <main className="section-max py-16 sm:py-20">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-wide text-primary">
          LifeWise Developer &amp; Agent Documentation
        </p>
        <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
          API &amp; Agent Discovery
        </h1>
        <p className="mt-3 text-slate-700 dark:text-slate-300 leading-relaxed">
          LifeWise exposes standardized machine-readable protocols for AI agents, commerce
          protocols, and developer integrations.
        </p>

        <div className="mt-8 space-y-6">
          <section className="glass p-6">
            <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
              Discovery Endpoints
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-slate-700 dark:text-slate-300">
              <li>
                <strong>API Catalog (RFC 9727):</strong>{" "}
                <code className="text-xs bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded">
                  /.well-known/api-catalog
                </code>
              </li>
              <li>
                <strong>OpenAPI Specification:</strong>{" "}
                <code className="text-xs bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded">
                  /openapi.json
                </code>
              </li>
              <li>
                <strong>A2A Agent Card &amp; AP2 Extension:</strong>{" "}
                <code className="text-xs bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded">
                  /.well-known/agent-card.json
                </code>
              </li>
              <li>
                <strong>Agent Skills Discovery:</strong>{" "}
                <code className="text-xs bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded">
                  /.well-known/agent-skills/index.json
                </code>
              </li>
              <li>
                <strong>Auth.md Protocol:</strong>{" "}
                <code className="text-xs bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded">
                  /auth.md
                </code>
              </li>
              <li>
                <strong>MCP Server Card (SEP-1649):</strong>{" "}
                <code className="text-xs bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded">
                  /.well-known/mcp/server-card.json
                </code>
              </li>
              <li>
                <strong>Agentic Commerce (ACP):</strong>{" "}
                <code className="text-xs bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded">
                  /.well-known/acp.json
                </code>
              </li>
              <li>
                <strong>Universal Commerce Protocol (UCP):</strong>{" "}
                <code className="text-xs bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded">
                  /.well-known/ucp
                </code>
              </li>
            </ul>
          </section>

          <section className="glass p-6">
            <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
              AI Content Negotiation
            </h2>
            <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">
              LifeWise supports Markdown for Agents. Requesting any webpage with header{" "}
              <code className="text-xs bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded">
                Accept: text/markdown
              </code>{" "}
              returns an LLM-optimized Markdown representation. Full plaintext references are also published at{" "}
              <code className="text-xs bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded">/llms.txt</code>{" "}
              and{" "}
              <code className="text-xs bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded">/llms-full.txt</code>.
              Machine discovery is also published via DNS-AID (<code className="text-xs bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded">_agents.lifewiseee.com</code>), RFC 8288 <code className="text-xs bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded">Link</code> headers, WebMCP tools, and explicit <code className="text-xs bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded">Content-Signal</code> directives in <code className="text-xs bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded">/robots.txt</code>.
            </p>
          </section>

          <section className="glass p-6">
            <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
              Agent Search &amp; Payments (x402 / AP2)
            </h2>
            <p className="mt-2 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              Query indexed site content directly using Cloudflare Search for Agents via{" "}
              <code className="text-xs bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded">
                /.well-known/search?q=medicine
              </code>
              . Protected API endpoints (<code className="text-xs bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded">/api</code>,{" "}
              <code className="text-xs bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded">/api/v1</code>, and{" "}
              <code className="text-xs bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded">/api/payment</code>) advertise Base USDC payment requirements via x402 headers and AP2 merchant extensions, with discovery metadata at{" "}
              <code className="text-xs bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded">/.well-known/x402</code> and{" "}
              <code className="text-xs bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded">/auth.md</code>.
            </p>
          </section>
        </div>

        <div className="mt-8">
          <Link href="/" className="font-medium text-primary hover:underline text-sm">
            &larr; Back to LifeWise Home
          </Link>
        </div>
      </div>
    </main>
    </>
  );
}

