/* ════════════════════════════════════════════════════════════
   AHQ Associates — Groq API Proxy (Cloudflare Worker)
   
   This worker acts as a secure middleman between your GitHub
   Pages website and the Groq API. The key stays here — never
   in your public GitHub code.

   HOW TO DEPLOY:
   1. Go to https://workers.cloudflare.com → sign up free
   2. Create Worker → paste this entire file
   3. Settings → Variables → Add:
        Variable name : GROQ_API_KEY
        Value         : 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
        ✅ Click Encrypt (makes it a secret)
   4. Save and Deploy
   5. Copy your worker URL → paste in js/chatbot.js → PROXY_URL
════════════════════════════════════════════════════════════ */

const GROQ_URL = "https://api.groq.com/openai/v1/chat/completions";

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "*";

    /* ── CORS preflight ── */
    if (request.method === "OPTIONS") {
      return new Response(null, {
        status: 204,
        headers: corsHeaders(origin)
      });
    }

    if (request.method !== "POST") {
      return new Response(JSON.stringify({ error: "Only POST allowed" }), {
        status: 405, headers: corsHeaders(origin)
      });
    }

    let body;
    try {
      body = await request.json();
    } catch {
      return new Response(JSON.stringify({ error: "Invalid JSON body" }), {
        status: 400, headers: corsHeaders(origin)
      });
    }

    /* ── Forward to Groq with secret key ── */
    try {
      const groqRes = await fetch(GROQ_URL, {
        method: "POST",
        headers: {
          "Content-Type" : "application/json",
          "Authorization": `Bearer ${env.GROQ_API_KEY}`
        },
        body: JSON.stringify(body)
      });

      const data = await groqRes.json();
      return new Response(JSON.stringify(data), {
        status: groqRes.status,
        headers: corsHeaders(origin)
      });

    } catch (err) {
      return new Response(JSON.stringify({ error: { message: err.message } }), {
        status: 502, headers: corsHeaders(origin)
      });
    }
  }
};

function corsHeaders(origin) {
  return {
    "Content-Type"                : "application/json",
    "Access-Control-Allow-Origin" : "*",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type"
  };
}
