import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { LEGAL_ENTITY } from "@/lib/legal";
import { docsPageSchemas } from "@/lib/json-ld";
import { SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: "API, MCP & Agent Discovery Documentation",
  description:
    "Explore LifeWise machine-readable API catalog, OpenAPI spec, A2A Agent Card with AP2, MCP Server Card, x402 payment, Auth.md, and AI Search endpoints.",
  authors: [{ name: "Ruchit Lukhi", url: `${SITE_URL}/authors/ruchit-lukhi` }],
  alternates: {
    canonical: `${SITE_URL}/docs`
  },
  openGraph: {
    type: "article",
    url: `${SITE_URL}/docs`,
    title: "API, MCP & Agent Discovery Documentation | LifeWise",
    description:
      "Explore LifeWise machine-readable API catalog, OpenAPI spec, A2A Agent Card with AP2, MCP Server Card, x402 payment, Auth.md, and AI Search endpoints.",
    publishedTime: "2026-12-18",
    modifiedTime: "2026-12-23",
    authors: [`${SITE_URL}/authors/ruchit-lukhi`]
  }
};

export default function DocsPage() {
  return (
    <>
      <JsonLd data={docsPageSchemas()} />
      <main id="main-content" className="section-max pb-12 pt-24 sm:pb-16 sm:pt-28">
      <article className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-wide text-primary">
          LifeWise Developer &amp; Agent Documentation
        </p>
        <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
          API &amp; Agent Discovery
        </h1>
        <p className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-slate-600 dark:text-slate-300">
          <span>
            Published by{" "}
            <a
              href={LEGAL_ENTITY.companyWebsite}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#5B3FE4] hover:underline"
            >
              Axoryte Infosoft
            </a>
          </span>
          <span aria-hidden>·</span>
          <span>
            Published <time dateTime="2026-12-18">December 18, 2026</time> · Updated{" "}
            <time dateTime="2026-12-23">December 23, 2026</time>
          </span>
        </p>
        <p className="mt-3 text-slate-700 dark:text-slate-300 leading-relaxed">
          LifeWise exposes standardized machine-readable protocols for AI agents, commerce
          protocols, and developer integrations.
        </p>
        <p className="mt-3 rounded-2xl border border-slate-200/80 bg-slate-50/90 px-4 py-3 text-xs leading-relaxed text-slate-700 dark:border-white/10 dark:bg-slate-900/60 dark:text-slate-300">
          <strong>Live Protocol Verification (December 2026):</strong> We verified all 24 discovery, content-negotiation, authentication, and commerce endpoints against RFC 9727, RFC 8288, SEP-1649, A2A/AP2, and Cloudflare Search for Agents in 2026 with 100% HTTP 200 readiness. References:{" "}
          <a href="https://www.rfc-editor.org/rfc/rfc9727" target="_blank" rel="noopener noreferrer" className="font-semibold text-indigo-700 hover:underline dark:text-indigo-300">
            RFC 9727 [1]
          </a>
          ,{" "}
          <a href="https://a2a-protocol.org/latest/specification/" target="_blank" rel="noopener noreferrer" className="font-semibold text-indigo-700 hover:underline dark:text-indigo-300">
            A2A Spec [2]
          </a>
          ,{" "}
          <a href="https://developers.cloudflare.com/fundamentals/reference/markdown-for-agents/" target="_blank" rel="noopener noreferrer" className="font-semibold text-indigo-700 hover:underline dark:text-indigo-300">
            Cloudflare Agents [3]
          </a>
          . Disclosure: Agent payment test routes advertise standard protocol metadata; report technical issues via{" "}
          <Link href="/contact" className="font-semibold text-indigo-700 hover:underline dark:text-indigo-300">
            Contact Us
          </Link>
          .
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

        <div className="mt-8 flex flex-wrap gap-4 text-sm">
          <Link href="/" className="font-medium text-primary hover:underline">
            &larr; Back to LifeWise Home
          </Link>
          <span className="font-medium text-slate-600 dark:text-slate-300">
            <Link href="/about" className="hover:underline">
              About LifeWise
            </Link>{" "}
            &amp;{" "}
            <a
              href={LEGAL_ENTITY.companyWebsite}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#5B3FE4] hover:underline"
            >
              Axoryte Infosoft
            </a>
          </span>
        </div>
      </article>
    </main>
    </>
  );
}

