// ============================================================================
// HAMSE CHEATS - ALL-IN-ONE WORKER (Full Admin Panel + Auth + Payload Loader)
// ============================================================================

import payload from './1_GitHub/2.lua'; // <-- Wuxuu si toos ah u akhrinayaa faylkaaga Lua

const REPO_OWNER = "libanmohamud50-sudo"; 
const REPO_NAME = "Hamse-cheats";            
const BRANCH = "main";              

const MAX_FORM_BYTES = 1024;
const COMMON_HEADERS = Object.freeze({
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, HEAD, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Cache-Control': 'no-store, max-age=0',
  'X-Content-Type-Options': 'nosniff',
});

class RequestError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

function response(body, status = 200, extraHeaders = {}) {
  return new Response(body, {
    status,
    headers: { ...COMMON_HEADERS, 'Content-Type': 'text/plain; charset=utf-8', ...extraHeaders },
  });
}

async function readForm(request) {
  const type = (request.headers.get('Content-Type') || '').split(';', 1)[0].trim().toLowerCase();
  if (type !== 'application/x-www-form-urlencoded') throw new RequestError(400, 'Expected form data');
  const length = request.headers.get('Content-Length');
  if (length !== null && !/^\d+$/.test(length)) throw new RequestError(400, 'Invalid request length');
  if (length !== null && Number(length) > MAX_FORM_BYTES) throw new RequestError(413, 'Request too large');
  let text = '';
  let size = 0;
  if (request.body) {
    const reader = request.body.getReader();
    const decoder = new TextDecoder('utf-8', { fatal: true });
    try {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        size += value.byteLength;
        if (size > MAX_FORM_BYTES) {
          await reader.cancel().catch(() => {});
          throw new RequestError(413, 'Request too large');
        }
        text += decoder.decode(value, { stream: true });
      }
      text += decoder.decode();
    } catch (error) {
      if (error instanceof RequestError) throw error;
      throw new RequestError(400, 'Invalid request body');
    } finally {
      reader.releaseLock();
    }
  }
  const form = new URLSearchParams(text);
  if (form.getAll('key_path').length !== 1 || [...form.keys()].some(key => key !== 'key_path')) {
    throw new RequestError(400, 'Expected one key_path');
  }
  return form.get('key_path');
}

function md5(string) {
    function RotateLeft(lValue, iShiftBits) { return (lValue << iShiftBits) | (lValue >>> (32 - iShiftBits)); }
    function AddUnsigned(lX, lY) {
        var lX4, lY4, lX8, lY8, lResult;
        lX8 = (lX & 0x80000000); lY8 = (lY & 0x80000000); lX4 = (lX & 0x40000000); lY4 = (lY & 0x40000000);
        lResult = (lX & 0x3FFFFFFF) + (lY & 0x3FFFFFFF);
        if (lX4 & lY4) return (lResult ^ 0x80000000 ^ lX8 ^ lY8);
        if (lX4 | lY4) {
            if (lResult & 0x40000000) return (lResult ^ 0xC0000000 ^ lX8 ^ lY8);
            else return (lResult ^ 0x40000000 ^ lX8 ^ lY8);
        } else return (lResult ^ lX8 ^ lY8);
    }
    function F(x, y, z) { return (x & y) | ((~x) & z); }
    function G(x, y, z) { return (x & z) | (y & (~z)); }
    function H(x, y, z) { return (x ^ y ^ z); }
    function I(x, y, z) { return (y ^ (x | (~z))); }
    function FF(a, b, c, d, x, s, ac) { a = AddUnsigned(a, AddUnsigned(AddUnsigned(F(b, c, d), x), ac)); return AddUnsigned(RotateLeft(a, s), b); };
    function GG(a, b, c, d, x, s, ac) { a = AddUnsigned(a, AddUnsigned(AddUnsigned(G(b, c, d), x), ac)); return AddUnsigned(RotateLeft(a, s), b); };
    function HH(a, b, c, d, x, s, ac) { a = AddUnsigned(a, AddUnsigned(AddUnsigned(H(b, c, d), x), ac)); return AddUnsigned(RotateLeft(a, s), b); };
    function II(a, b, c, d, x, s, ac) { a = AddUnsigned(a, AddUnsigned(AddUnsigned(I(b, c, d), x), ac)); return AddUnsigned(RotateLeft(a, s), b); };
    function ConvertToWordArray(string) {
        var lWordCount; var lMessageLength = string.length; var lNumberOfWords_temp1 = lMessageLength + 8;
        var lNumberOfWords_temp2 = (lNumberOfWords_temp1 - (lNumberOfWords_temp1 % 64)) / 64;
        var lNumberOfWords = (lNumberOfWords_temp2 + 1) * 16; var lWordArray = Array(lNumberOfWords - 1);
        var lBytePosition = 0; var lByteCount = 0;
        while (lByteCount < lMessageLength) {
            lWordCount = (lByteCount - (lByteCount % 4)) / 4; lBytePosition = (lByteCount % 4) * 8;
            lWordArray[lWordCount] = (lWordArray[lWordCount] | (string.charCodeAt(lByteCount) << lBytePosition));
            lByteCount++;
        }
        lWordCount = (lByteCount - (lByteCount % 4)) / 4; lBytePosition = (lByteCount % 4) * 8;
        lWordArray[lWordCount] = lWordArray[lWordCount] | (0x80 << lBytePosition);
        lWordArray[lNumberOfWords - 2] = lMessageLength << 3; lWordArray[lNumberOfWords - 1] = lMessageLength >>> 29;
        return lWordArray;
    };
    function WordToHex(lValue) {
        var WordToHexValue = "", WordToHexValue_temp = "", lByte, lCount;
        for (lCount = 0; lCount <= 3; lCount++) {
            lByte = (lValue >>> (lCount * 8)) & 255; WordToHexValue_temp = "0" + lByte.toString(16);
            WordToHexValue = WordToHexValue + WordToHexValue_temp.substr(WordToHexValue_temp.length - 2, 2);
        }
        return WordToHexValue;
    };
    var x = Array(); var k, AA, BB, CC, DD, a, b, c, d; var S11 = 7, S12 = 12, S13 = 17, S14 = 22; var S21 = 5, S22 = 9, S23 = 14, S24 = 20; var S31 = 4, S32 = 11, S33 = 16, S34 = 23; var S41 = 6, S42 = 10, S43 = 15, S44 = 21;
    string = unescape(encodeURIComponent(string)); x = ConvertToWordArray(string);
    a = 0x67452301; b = 0xEFCDAB89; c = 0x98BADCFE; d = 0x10325476;
    for (k = 0; k < x.length; k += 16) {
        AA = a; BB = b; CC = c; DD = d;
        a = FF(a, b, c, d, x[k + 0], S11, 0xD76AA478); d = FF(d, a, b, c, x[k + 1], S12, 0xE8C7B756); c = FF(c, d, a, b, x[k + 2], S13, 0x242070DB); b = FF(b, c, d, a, x[k + 3], S14, 0xC1BDCEEE);
        a = FF(a, b, c, d, x[k + 4], S11, 0xF57C0FAF); d = FF(d, a, b, c, x[k + 5], S12, 0x4787C62A); c = FF(c, d, a, b, x[k + 6], S13, 0xA8304613); b = FF(b, c, d, a, x[k + 7], S14, 0xFD469501);
        a = FF(a, b, c, d, x[k + 8], S11, 0x698098D8); d = FF(d, a, b, c, x[k + 9], S12, 0x8B44F7AF); c = FF(c, d, a, b, x[k + 10], S13, 0xFFFF5BB1); b = FF(b, c, d, a, x[k + 11], S14, 0x895CD7BE);
        a = FF(a, b, c, d, x[k + 12], S11, 0x6B901122); d = FF(d, a, b, c, x[k + 13], S12, 0xFD987193); c = FF(c, d, a, b, x[k + 14], S13, 0xA679438E); b = FF(b, c, d, a, x[k + 15], S14, 0x49B40821);
        a = GG(a, b, c, d, x[k + 1], S21, 0xF61E2562); d = GG(d, a, b, c, x[k + 6], S22, 0xC040B340); c = GG(c, d, a, b, x[k + 11], S23, 0x265E5A51); b = GG(b, c, d, a, x[k + 0], S24, 0xE9B6C7AA);
        a = GG(a, b, c, d, x[k + 5], S21, 0xD62F105D); d = GG(d, a, b, c, x[k + 10], S22, 0x2441453); c = GG(c, d, a, b, x[k + 15], S23, 0xD8A1E681); b = GG(b, c, d, a, x[k + 4], S24, 0xE7D3FBC8);
        a = GG(a, b, c, d, x[k + 9], S21, 0x21E1CDE6); d = GG(d, a, b, c, x[k + 14], S22, 0xC33707D6); c = GG(c, d, a, b, x[k + 3], S23, 0xF4D50D87); b = GG(b, c, d, a, x[k + 8], S24, 0x455A14ED);
        a = GG(a, b, c, d, x[k + 13], S21, 0xA9E3E905); d = GG(d, a, b, c, x[k + 2], S22, 0xFCEFA3F8); c = GG(c, d, a, b, x[k + 7], S23, 0x676F02D9); b = GG(b, c, d, a, x[k + 12], S24, 0x8D2A4C8A);
        a = HH(a, b, c, d, x[k + 5], S31, 0xFFFA3942); d = HH(d, a, b, c, x[k + 8], S32, 0x8771F681); c = HH(c, d, a, b, x[k + 11], S33, 0x6D9D6122); b = HH(b, c, d, a, x[k + 14], S34, 0xFDE5380C);
        a = HH(a, b, c, d, x[k + 1], S31, 0xA4BEEA44); d = HH(d, a, b, c, x[k + 4], S32, 0x4BDECFA9); c = HH(c, d, a, b, x[k + 7], S33, 0xF6BB4B60); b = HH(b, c, d, a, x[k + 10], S34, 0xBEBFBC70);
        a = HH(a, b, c, d, x[k + 13], S31, 0x289B7EC6); d = HH(d, a, b, c, x[k + 0], S32, 0xEAA127FA); c = HH(c, d, a, b, x[k + 3], S33, 0xD4EF3085); b = HH(b, c, d, a, x[k + 6], S34, 0x4881D05);
        a = HH(a, b, c, d, x[k + 9], S31, 0xD9D4D039); d = HH(d, a, b, c, x[k + 12], S32, 0xE6DB99E5); c = HH(c, d, a, b, x[k + 15], S33, 0x1FA27CF8); b = HH(b, c, d, a, x[k + 2], S34, 0xC4AC5665);
        a = II(a, b, c, d, x[k + 0], S41, 0xF4292244); d = II(d, a, b, c, x[k + 7], S42, 0x432AFF97); c = II(c, d, a, b, x[k + 14], S43, 0xAB9423A7); b = II(b, c, d, a, x[k + 5], S44, 0xFC93A039);
        a = II(a, b, c, d, x[k + 12], S41, 0x655B59C3); d = II(d, a, b, c, x[k + 3], S42, 0x8F0CCC92); c = II(c, d, a, b, x[k + 10], S43, 0xFFEFF47D); b = II(b, c, d, a, x[k + 1], S44, 0x85845DD1);
        a = II(a, b, c, d, x[k + 8], S41, 0x6FA87E4F); d = II(d, a, b, c, x[k + 15], S42, 0xFE2CE6E0); c = II(c, d, a, b, x[k + 6], S43, 0xA3014314); b = II(b, c, d, a, x[k + 13], S44, 0x4E0811A1);
        a = II(a, b, c, d, x[k + 4], S41, 0xF7537E82); d = II(d, a, b, c, x[k + 11], S42, 0xBD3AF235); c = II(c, d, a, b, x[k + 2], S43, 0x2AD7D2BB); b = II(b, c, d, a, x[k + 9], S44, 0xEB86D391);
        a = AddUnsigned(a, AA); b = AddUnsigned(b, BB); c = AddUnsigned(c, CC); d = AddUnsigned(d, DD);
    }
    var temp = WordToHex(a) + WordToHex(b) + WordToHex(c) + WordToHex(d);
    return temp.toLowerCase();
}

export default {
  async fetch(request, env) {
    const ORIGIN = "https://libanmohamud50-sudo.github.io";
    const url = new URL(request.url);
    const path = url.pathname;
    const isAdmin = path.startsWith("/admin");
    const isProxy = path.endsWith(".lua");
    const isRoot = path === "/";
    const isHealth = path === "/health";

    const cors = {
      "Access-Control-Allow-Origin": isAdmin ? ORIGIN : "*",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS, HEAD",
      "Access-Control-Allow-Headers": "Content-Type, User-Agent, Authorization",
      "Cache-Control": "no-store",
    };

    if (request.method === "OPTIONS") return new Response(null, { status: 200, headers: cors });

    // 1. PAYLOAD LOADER (For Game)
    if (isRoot || isHealth) {
        const method = request.method.toUpperCase();
        if (method === "GET" || method === "HEAD") {
            if (isHealth) return response(method === "HEAD" ? null : JSON.stringify({ ok: true, payload: "2.lua" }), 200, { 'Content-Type': 'application/json; charset=utf-8' });
            if (isRoot) return response(method === "HEAD" ? null : "Not found", 404); // Root POST ayaa loo isticmaalaa
        }
        if (method === "POST" && isRoot) {
            try {
                const keyPath = await readForm(request);
                if (keyPath !== "2.lua") return response("Not found", 404);
                return response(payload); // Wuxuu soo celinayaa payload-ka Lua ee import-ka ka yimid
            } catch (err) {
                return response(err.message || "Bad Request", err.status || 400);
            }
        }
        return response("Method not allowed", 405, { Allow: "POST, OPTIONS, HEAD" });
    }

    // 2. PROXY (.lua FILES FROM GITHUB)
    if (isProxy) {
      const filePath = path.replace(/^\//, "");
      const rawUrl = `https://raw.githubusercontent.com/${REPO_OWNER}/${REPO_NAME}/${BRANCH}/${filePath}`;
      try {
        const resp = await fetch(rawUrl);
        if (!resp.ok) return new Response("Not found", { status: 404 });
        return new Response(await resp.text(), { headers: { "Content-Type": "text/plain", "Access-Control-Allow-Origin": "*" } });
      } catch (err) {
        return new Response("Proxy error", { status: 502 });
      }
    }

    // 3. PANEL & AUTH
    const J = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { ...cors, "Content-Type": "application/json" } });
    
    try {
      if (!env.DB) return J({ error: "DB binding missing", status: false, reason: "DB binding missing" }, 500);
      await initDB(env);
      
      if (isAdmin) return await admin(request, env, url, J);
      return await verify(request, env, url, J);
    } catch (e) {
      const m = String((e && e.message) || e);
      return isAdmin
        ? J({ error: m }, 500)
        : J({ status: false, reason: "Server error", code: 1, msg: "Server error", result: 0, valid: false });
    }
  },
};

async function initDB(env) {
  await env.DB.batch([
    env.DB.prepare("CREATE TABLE IF NOT EXISTS keys (license TEXT PRIMARY KEY, created INTEGER, duration INTEGER, max_devices INTEGER, status TEXT, expires INTEGER, note TEXT)"),
    env.DB.prepare("CREATE TABLE IF NOT EXISTS devices (license TEXT, serial TEXT, first_seen INTEGER, last_seen INTEGER, PRIMARY KEY (license, serial))"),
    env.DB.prepare("CREATE TABLE IF NOT EXISTS logs (id INTEGER PRIMARY KEY AUTOINCREMENT, t INTEGER, info TEXT)"),
  ]);
}

const fmt = (s) => new Date(s * 1000).toISOString().slice(0, 19).replace("T", " ");

function rand() {
  const c = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const a = new Uint8Array(16);
  crypto.getRandomValues(a);
  let s = "";
  for (let i = 0; i < 16; i++) {
    s += c[a[i] % c.length];
    if (i % 4 === 3 && i < 15) s += "-";
  }
  return s;
}

async function verify(request, env, url, J) {
  const now = Math.floor(Date.now() / 1000);
  const raw = request.method === "POST" ? await request.text() : "";
  const q = url.searchParams;
  let key = q.get("key") || q.get("user_key") || q.get("license") || "";
  let serial = q.get("serial") || q.get("device") || q.get("uuid") || "";
  let game = q.get("game") || "BGMI";
  
  if (raw) {
    try {
      const j = JSON.parse(raw);
      key = key || j.key || j.user_key || j.license || "";
      serial = serial || j.serial || j.device || j.uuid || j.deviceId || "";
      game = j.game || game;
    } catch (e) {
      const p = new URLSearchParams(raw);
      key = key || p.get("key") || p.get("user_key") || p.get("license") || "";
      serial = serial || p.get("serial") || p.get("device") || p.get("uuid") || "";
      game = p.get("game") || game;
    }
  }
  
  key = String(key).trim();
  serial = String(serial).trim() || "unknown";

  let r;
  const row = key ? await env.DB.prepare("SELECT * FROM keys WHERE license=?").bind(key).first() : null;
  
  if (!key) r = { reason: "Key is missing" };
  else if (!row) r = { reason: "Invalid key" };
  else if (row.status !== "active") r = { reason: "Key is deactivated" };
  else if (row.expires && row.expires <= now) r = { reason: "Key expired" };
  else {
    const dev = await env.DB.prepare("SELECT serial FROM devices WHERE license=?").bind(key).all();
    const known = dev.results.some((d) => d.serial === serial);
    
    if (!known && dev.results.length >= row.max_devices) {
      r = { reason: "Device limit reached (" + row.max_devices + ")" };
    } else {
      let exp = row.expires;
      const st = [];
      if (!exp && row.duration > 0) {
        exp = now + row.duration;
        st.push(env.DB.prepare("UPDATE keys SET expires=? WHERE license=?").bind(exp, key));
      }
      if (known) st.push(env.DB.prepare("UPDATE devices SET last_seen=? WHERE license=? AND serial=?").bind(now, key, serial));
      else st.push(env.DB.prepare("INSERT INTO devices (license, serial, first_seen, last_seen) VALUES (?,?,?,?)").bind(key, serial, now, now));
      await env.DB.batch(st);
      r = { ok: true, exp };
    }
  }

  await env.DB.prepare("INSERT INTO logs (t, info) VALUES (?,?)")
    .bind(now, JSON.stringify({ method: request.method, q: url.search, body: raw.slice(0, 300), key, serial, result: r.ok ? "OK" : r.reason }))
    .run();
  await env.DB.prepare("DELETE FROM logs WHERE id <= (SELECT MAX(id) FROM logs) - 30").run();

  if (!r.ok) {
    return J({ status: false, valid: false, reason: r.reason, code: 1, msg: r.reason, result: 0 });
  }
  
  const expire = r.exp ? fmt(r.exp) : "2099-12-31 23:59:59";
  const duration = r.exp ? Math.ceil((r.exp - now) / 86400) + " days" : "lifetime";
  
  const secret = 'HAMSE_CHEATS_VIP_2026_V1';
  const expectedToken = md5(game + '-' + key + '-' + serial + '-' + secret);

  return J({
    status: true, valid: true, reason: "", code: 0, msg: "success", result: 1,
    expire, duration, ok: true, expires_at: expire,
    data: { 
      valid: true, 
      expire, 
      duration,
      token: expectedToken,
      rng: now
    },
    kv: { license: key, expire, status: "active", licenseCount: row.max_devices },
  });
}

async function admin(request, env, url, J) {
  if (!env.ADMIN_KEY || request.headers.get("Authorization") !== "Bearer " + env.ADMIN_KEY) {
    return J({ error: "Unauthorized" }, 401);
  }
  const now = Math.floor(Date.now() / 1000);
  const path = url.pathname;

  if (request.method === "GET" && path === "/admin/keys") {
    const ks = (await env.DB.prepare("SELECT * FROM keys ORDER BY created DESC").all()).results;
    const ds = (await env.DB.prepare("SELECT * FROM devices ORDER BY last_seen DESC").all()).results;
    const map = {};
    ds.forEach((d) => (map[d.license] = map[d.license] || []).push({ serial: d.serial, first_seen: d.first_seen, last_seen: d.last_seen }));
    return J({ now, keys: ks.map((k) => ({ ...k, devices: map[k.license] || [] })) });
  }
  
  if (request.method === "GET" && path === "/admin/logs") {
    const l = (await env.DB.prepare("SELECT t, info FROM logs ORDER BY id DESC LIMIT 30").all()).results;
    return J({ logs: l });
  }
  
  if (request.method !== "POST") return J({ error: "Not found" }, 404);
  const b = await request.json().catch(() => ({}));

  if (path === "/admin/create") {
    const dur = Math.max(0, Math.floor(+b.duration || 0));
    const md = Math.min(100000, Math.max(1, Math.floor(+b.max_devices || 1)));
    const qty = Math.min(500, Math.max(1, Math.floor(+b.quantity || 1)));
    const out = [];
    if (b.license) {
      const k = String(b.license).trim();
      if (!/^[A-Za-z0-9_-]{4,64}$/.test(k)) return J({ error: "Custom key: 4-64 characters, letters, numbers, - and _ only" }, 400);
      if (await env.DB.prepare("SELECT 1 FROM keys WHERE license=?").bind(k).first()) return J({ error: "Key already exists" }, 400);
      out.push(k);
    } else {
      for (let i = 0; i < qty; i++) out.push(rand());
    }
    await env.DB.batch(out.map((k) =>
      env.DB.prepare("INSERT INTO keys (license, created, duration, max_devices, status, expires, note) VALUES (?,?,?,?,?,NULL,'')").bind(k, now, dur, md, "active")
    ));
    return J({ created: out });
  }

  if (path === "/admin/update") {
    const k = String(b.license || "");
    const row = await env.DB.prepare("SELECT * FROM keys WHERE license=?").bind(k).first();
    if (!row) return J({ error: "Key not found" }, 404);
    const v = b.value;
    const run = (sql, ...a) => env.DB.prepare(sql).bind(...a).run();
    
    switch (b.action) {
      case "addtime": {
        const s = Math.floor(+v || 0);
        if (row.duration === 0) return J({ error: "Lifetime key has no time to change" }, 400);
        if (row.expires) {
          await run("UPDATE keys SET expires=? WHERE license=?", row.expires + s, k);
        } else {
          if (row.duration + s <= 0) return J({ error: "Duration must stay above 0" }, 400);
          await run("UPDATE keys SET duration=? WHERE license=?", row.duration + s, k);
        }
        break;
      }
      case "adddevices":
        await run("UPDATE keys SET max_devices=? WHERE license=?", Math.min(100000, Math.max(1, row.max_devices + Math.floor(+v || 0))), k);
        break;
      case "setdevices":
        await run("UPDATE keys SET max_devices=? WHERE license=?", Math.min(100000, Math.max(1, Math.floor(+v || 1))), k);
        break;
      case "status":
        await run("UPDATE keys SET status=? WHERE license=?", v === "inactive" ? "inactive" : "active", k);
        break;
      case "removedevice":
        await run("DELETE FROM devices WHERE license=? AND serial=?", k, String(v));
        break;
      case "resetdevices":
        await run("DELETE FROM devices WHERE license=?", k);
        break;
      case "lifetime":
        await run("UPDATE keys SET duration=0, expires=NULL WHERE license=?", k);
        break;
      case "delete":
        await env.DB.batch([
          env.DB.prepare("DELETE FROM devices WHERE license=?").bind(k),
          env.DB.prepare("DELETE FROM keys WHERE license=?").bind(k),
        ]);
        break;
      default:
        return J({ error: "Unknown action" }, 400);
    }
    return J({ success: true });
  }
  return J({ error: "Not found" }, 404);
}
