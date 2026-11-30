// ============================================================================
// Cloudflare Worker — Fetches 2.lua from GitHub Raw and serves to game client
// ============================================================================

function xorCrypt(data, key) {
  let out = "";
  for (let i = 0; i < data.length; i++) {
    out += String.fromCharCode(data.charCodeAt(i) ^ key.charCodeAt(i % key.length));
  }
  return out;
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const encrypted = url.searchParams.get("encrypted") === "1";
    const clientIP = request.headers.get("cf-connecting-ip") || "unknown";

    const GITHUB_RAW_URL = env.GITHUB_RAW_URL || "https://raw.githubusercontent.com/libanmohamud50-sudo/Hamse-cheats/main/2.lua";
    const XOR_KEY = env.XOR_KEY || "HAMSECHEATS2026";

    const headers = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "Cache-Control": "no-cache, no-store, must-revalidate",
    };

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers });
    }
    if (request.method !== "GET" && request.method !== "POST") {
      return new Response("Method not allowed", { status: 405, headers });
    }

    let payload;
    try {
      const ghResponse = await fetch(GITHUB_RAW_URL, { cf: { cacheEverything: false } });
      if (!ghResponse.ok) throw new Error("GitHub raw fetch failed: " + ghResponse.status);
      payload = await ghResponse.text();
    } catch (e) {
      return new Response("Server upstream error: " + e.message, { status: 502, headers });
    }

    let body = payload;
    if (encrypted) {
      body = xorCrypt(payload, XOR_KEY);
      headers["X-Encrypted"] = "1";
      headers["Content-Type"] = "application/octet-stream";
    } else {
      headers["Content-Type"] = "text/plain; charset=utf-8";
    }

    console.log(`[REMOTE-SERVER] Served 2.lua to ${clientIP} encrypted=${encrypted} size=${body.length}`);
    return new Response(body, { headers });
  },
};
