export const dynamic = "force-static";

export function GET() {
  const content = `# LifeWise robots.txt
# https://www.lifewiseee.com

User-agent: *
Allow: /
Disallow: /api/
Disallow: /*?format=
Disallow: /*?q=
Disallow: /*?auto=

# Content Signals (https://contentsignals.org/)
Content-Signal: ai-train=yes, search=yes, ai-input=yes

# Explicit AI Search, Citations & Assistant Policies
User-agent: OAI-SearchBot
Allow: /
Disallow: /api/

User-agent: GPTBot
Allow: /
Disallow: /api/

User-agent: ChatGPT-User
Allow: /
Disallow: /api/

User-agent: Google-Extended
Allow: /
Disallow: /api/

User-agent: Google-CloudVertexBot
Allow: /
Disallow: /api/

User-agent: Google-Agent
Allow: /
Disallow: /api/

User-agent: Google-GeminiNotebook
Allow: /
Disallow: /api/

User-agent: GoogleOther
Allow: /
Disallow: /api/

User-agent: DuckAssistBot
Allow: /
Disallow: /api/

User-agent: Googlebot
Allow: /
Disallow: /api/
Disallow: /*?format=
Disallow: /*?q=
Disallow: /*?auto=

User-agent: Bingbot
Allow: /
Disallow: /api/
Disallow: /*?format=
Disallow: /*?q=
Disallow: /*?auto=

User-agent: Claude-SearchBot
Allow: /
Disallow: /api/

User-agent: Claude-User
Allow: /
Disallow: /api/

User-agent: ClaudeBot
Allow: /
Disallow: /api/

User-agent: Anthropic-AI
Allow: /
Disallow: /api/

User-agent: PerplexityBot
Allow: /
Disallow: /api/

User-agent: Perplexity-User
Allow: /
Disallow: /api/

User-agent: Applebot
Allow: /
Disallow: /api/

User-agent: Applebot-Extended
Allow: /
Disallow: /api/

User-agent: Amazonbot
Allow: /
Disallow: /api/

User-agent: cohere-ai
Allow: /
Disallow: /api/

User-agent: meta-externalagent
Allow: /
Disallow: /api/

User-agent: Bytespider
Allow: /
Disallow: /api/

User-agent: CCBot
Allow: /
Disallow: /api/

User-agent: YouBot
Allow: /
Disallow: /api/

Sitemap: https://www.lifewiseee.com/sitemap.xml
Agentmap: https://www.lifewiseee.com/.well-known/ai-catalog.json
Host: https://www.lifewiseee.com
`;

  return new Response(content, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=86400, stale-while-revalidate=86400",
      "Content-Signal": "ai-train=yes, search=yes, ai-input=yes",
      "Access-Control-Allow-Origin": "*"
    }
  });
}

