/**
 * gK1wi Developers — Formulario de contacto (Cloudflare Worker)
 * Recibe el formulario de developers.gk1wi.com/contacto y te avisa:
 *   • por Telegram (principal)
 *   • por correo con Resend (opcional, solo si configuras RESEND_API_KEY y NOTIFY_TO)
 * Al cliente NO se le envía ningún correo.
 *
 * Variables en Cloudflare (Worker → Settings → Variables and Secrets):
 *   TELEGRAM_BOT_TOKEN  (Secret)  token de tu bot
 *   TELEGRAM_CHAT_ID    (Text)    tu chat id
 *   RESEND_API_KEY      (Secret)  opcional
 *   NOTIFY_TO           (Text)    opcional, tu correo
 *   FROM                (Text)    opcional, por defecto: gK1wi Developers <developers@gk1wi.com>
 */

const ORIGINS = [
  "https://developers.gk1wi.com",
  "https://gk1wi.github.io",
  "http://localhost:8123",
];
const MAX_POR_IP = 5;           // envíos por IP
const VENTANA_S = 600;          // en 10 minutos
const SITIO = "https://developers.gk1wi.com";

export default {
  async fetch(req, env, ctx) {
    const origin = req.headers.get("Origin") || "";
    const cors = {
      "Access-Control-Allow-Origin": ORIGINS.includes(origin) ? origin : ORIGINS[0],
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "Access-Control-Max-Age": "86400",
      "Vary": "Origin",
    };
    const json = (obj, status = 200) =>
      new Response(JSON.stringify(obj), { status, headers: { ...cors, "Content-Type": "application/json" } });

    if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
    if (req.method !== "POST") return json({ ok: false, error: "method" }, 405);
    if (!ORIGINS.includes(origin)) return json({ ok: false, error: "origin" }, 403);

    let d;
    try { d = await req.json(); } catch { return json({ ok: false, error: "json" }, 400); }

    // ---- anti-spam: campo trampa + tiempo mínimo para llenar ----
    if (d.web) return json({ ok: true });                               // bot: respondemos "ok" y no hacemos nada
    if (typeof d.t === "number" && Date.now() - d.t < 2500) return json({ ok: true });

    // ---- límite por IP ----
    const ip = req.headers.get("CF-Connecting-IP") || "0";
    if (await limitado(ip)) return json({ ok: false, error: "rate" }, 429);

    // ---- validar ----
    const lang = d.lang === "en" ? "en" : "es";
    const nombre = limpiar(d.nombre, 80);
    const tel = limpiar(d.telefono, 30);
    const correo = limpiar(d.correo, 120).toLowerCase();
    const necesidad = limpiar(d.necesidad, 60);
    const mensaje = limpiar(d.mensaje, 1500);
    const digitos = tel.replace(/\D/g, "");
    if (nombre.length < 2) return json({ ok: false, error: "nombre" }, 400);
    if (digitos.length < 8 || digitos.length > 15) return json({ ok: false, error: "telefono" }, 400);
    if (correo && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(correo)) return json({ ok: false, error: "correo" }, 400);
    if (!necesidad) return json({ ok: false, error: "necesidad" }, 400);

    const wa = (digitos.length === 10 ? "52" : "") + digitos;          // 10 dígitos = número de México
    const FROM = env.FROM || "gK1wi Developers <developers@gk1wi.com>";
    const fecha = new Date().toLocaleString("es-MX", { timeZone: "America/Mexico_City", dateStyle: "medium", timeStyle: "short" });

    const saludoWa = encodeURIComponent(lang === "en"
      ? `Hi ${nombre}, this is gK1wi Developers. Thanks for reaching out about ${necesidad.toLowerCase()}.`
      : `Hola ${nombre}, te escribo de gK1wi Developers. Gracias por contactarnos sobre ${necesidad.toLowerCase()}.`);
    const filas = [
      ["Nombre", nombre], ["WhatsApp / teléfono", tel], ["Correo", correo || "—"],
      ["Necesita", necesidad], ["Idioma", lang === "en" ? "Inglés" : "Español"], ["Fecha", fecha],
    ];
    const htmlTi = plantilla(`
      <p style="margin:0 0 6px;font-size:12px;letter-spacing:2px;text-transform:uppercase;color:#8e8e8a">Nuevo cliente</p>
      <h1 style="margin:0 0 22px;font-size:26px;line-height:1.15;color:#0b0b0b">${esc(nombre)}</h1>
      <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="border-collapse:collapse;font-size:15px">
        ${filas.map(([k, v]) => `<tr><td style="padding:9px 0;border-top:1px solid #ececea;color:#8e8e8a;width:42%">${k}</td><td style="padding:9px 0;border-top:1px solid #ececea;color:#0b0b0b">${esc(v)}</td></tr>`).join("")}
      </table>
      ${mensaje ? `<p style="margin:22px 0 6px;font-size:12px;letter-spacing:2px;text-transform:uppercase;color:#8e8e8a">Mensaje</p><p style="margin:0;font-size:15px;line-height:1.6;color:#0b0b0b;white-space:pre-wrap">${esc(mensaje)}</p>` : ""}
      <p style="margin:28px 0 0">
        <a href="https://wa.me/${wa}?text=${saludoWa}" style="display:inline-block;background:#0b0b0b;color:#fff;text-decoration:none;padding:13px 22px;border-radius:999px;font-size:15px">Escribirle por WhatsApp</a>
        ${correo ? `&nbsp; <a href="mailto:${esc(correo)}" style="display:inline-block;color:#0b0b0b;text-decoration:none;padding:12px 20px;border-radius:999px;border:1px solid #d6d6d2;font-size:15px">Responder por correo</a>` : ""}
      </p>`);
    const textoTi = filas.map(([k, v]) => `${k}: ${v}`).join("\n") + (mensaje ? `\n\nMensaje:\n${mensaje}` : "") + `\n\nWhatsApp: https://wa.me/${wa}`;

    // ---- avisos: Telegram y/o correo. Basta con que uno llegue ----
    const tareas = [];
    if (env.TELEGRAM_BOT_TOKEN && env.TELEGRAM_CHAT_ID) {
      tareas.push(fetch(`https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: env.TELEGRAM_CHAT_ID, disable_web_page_preview: true,
          text: `🆕 Nuevo cliente — gK1wi Developers\n\n👤 ${nombre}\n📱 ${tel}\n✉️ ${correo || "—"}\n🧩 ${necesidad}\n🌐 ${lang === "en" ? "Inglés" : "Español"} · ${fecha}` + (mensaje ? `\n\n💬 ${mensaje}` : ""),
          reply_markup: { inline_keyboard: [[{ text: "Escribirle por WhatsApp", url: `https://wa.me/${wa}?text=${saludoWa}` }]] },
        }),
      }).then(r => r.ok).catch(() => false));
    }
    if (env.RESEND_API_KEY && env.NOTIFY_TO) {
      tareas.push(enviar(env, {
        from: FROM, to: [env.NOTIFY_TO], subject: `Nuevo cliente: ${nombre} — ${necesidad}`,
        html: htmlTi, text: textoTi, ...(correo ? { reply_to: correo } : {}),
      }));
    }
    if (!tareas.length) return json({ ok: false, error: "config" }, 500);
    const res = await Promise.all(tareas);
    if (!res.some(Boolean)) return json({ ok: false, error: "aviso" }, 502);
    return json({ ok: true });
  },
};

// ------------------------------------------------------------------ utilidades
function limpiar(v, max) { return String(v ?? "").replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").trim().slice(0, max); }
function esc(s) { return String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }

async function limitado(ip) {
  const cache = caches.default, key = new Request(`https://rl.gk1wi.internal/${ip}`);
  const prev = await cache.match(key);
  const n = prev ? parseInt(await prev.text(), 10) || 0 : 0;
  if (n >= MAX_POR_IP) return true;
  await cache.put(key, new Response(String(n + 1), { headers: { "Cache-Control": `max-age=${VENTANA_S}` } }));
  return false;
}

async function enviar(env, body) {
  try {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { "Authorization": `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    return r.ok;
  } catch { return false; }
}

function plantilla(contenido) {
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta name="color-scheme" content="light"></head>
<body style="margin:0;background:#f5f5f3;font-family:Inter,'Helvetica Neue',Arial,sans-serif;-webkit-font-smoothing:antialiased">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f5f5f3"><tr><td align="center" style="padding:36px 16px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px">
<tr><td style="padding:0 6px 18px;font-size:15px;font-weight:600;letter-spacing:-.2px;color:#0b0b0b">gK1wi <span style="font-weight:400;color:#8e8e8a">Developers</span></td></tr>
<tr><td style="background:#fff;border:1px solid #e6e6e3;border-radius:22px;padding:34px 30px">${contenido}</td></tr>
<tr><td style="padding:18px 6px 0;font-size:12px;color:#8e8e8a">© ${new Date().getFullYear()} gK1wi Developers · <a href="${SITIO}" style="color:#8e8e8a">developers.gk1wi.com</a></td></tr>
</table></td></tr></table></body></html>`;
}
