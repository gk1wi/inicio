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
 *   TURNSTILE_SECRET    (Secret)  Secret Key de Cloudflare Turnstile (anti-spam)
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
const HOSTS_TURNSTILE = ["developers.gk1wi.com", "gk1wi.github.io"];

// países: ISO + lada : longitudes válidas del número sin lada (libphonenumber)
const PAISES = Object.fromEntries("AC247:5;AD376:6.9;AE971:8-9;AF93:9;AG1:10;AI1:10;AL355:8-9;AM374:8;AO244:9;AR54:10-11;AS1:10;AT43:4-13;AU61:9;AW297:7;AX358:6-10;AZ994:9;BA387:8-9;BB1:10;BD880:6-10;BE32:8-9;BF226:8;BG359:6-9;BH973:8;BI257:8;BJ229:10;BL590:9;BM1:10;BN673:7;BO591:8;BQ599:7;BR55:10-11;BS1:10;BT975:7-8;BW267:7-8;BY375:9;BZ501:7;CA1:10;CC61:9;CD243:7-10;CF236:8;CG242:9;CH41:9;CI225:10;CK682:5;CL56:9;CM237:9;CN86:7-11;CO57:8.10;CR506:8;CU53:6.7.8.10;CV238:7;CW599:7-8;CX61:9;CY357:8;CZ420:9;DE49:5-15;DJ253:8;DK45:8;DM1:10;DO1:10;DZ213:8-9;EC593:8-9;EE372:7-8;EG20:8-10;EH212:9;ER291:7;ES34:9;ET251:9;FI358:5-10;FJ679:7;FK500:5;FM691:7;FO298:6;FR33:9;GA241:7-8;GB44:9-10;GD1:10;GE995:9;GF594:9;GG44:10;GH233:9;GI350:8;GL299:6;GM220:7.9;GN224:8-9;GP590:9;GQ240:9;GR30:10;GT502:8;GU1:10;GW245:9;GY592:7;HK852:8;HN504:8;HR385:8-9;HT509:8;HU36:8-9;ID62:7-12;IE353:7-10;IL972:8.9.11.12;IM44:10;IN91:10;IO246:7;IQ964:8-10;IR98:6.7.10;IS354:7.9;IT39:6-12;JE44:10;JM1:10;JO962:8-9;JP81:9-10;KE254:7-9;KG996:9;KH855:8-9;KI686:5.8;KM269:7;KN1:10;KP850:8.10;KR82:5.6.8.9.10;KW965:8;KY1:10;KZ7:10;LA856:8-10;LB961:7-8;LC1:10;LI423:7.9;LK94:9;LR231:7-9;LS266:8;LT370:8;LU352:4-11;LV371:8;LY218:9;MA212:9;MC377:8-9;MD373:8;ME382:8;MF590:9;MG261:9;MH692:7;MK389:8;ML223:8;MM95:6-10;MN976:8-10;MO853:8;MP1:10;MQ596:9;MR222:8;MS1:10;MT356:8;MU230:7-8;MV960:7;MW265:7.9;MX52:10;MY60:8-10;MZ258:8-9;NA264:8-9;NC687:6;NE227:8;NF672:6;NG234:10;NI505:8;NL31:9.11;NO47:8;NP977:8.10;NR674:7;NU683:4.7;NZ64:8-10;OM968:8;PA507:7-8;PE51:8-9;PF689:8;PG675:7-8;PH63:6.8.9.10;PK92:9-10;PL48:7.9;PM508:6.9;PR1:10;PS970:8-9;PT351:9;PW680:7;PY595:7-9;QA974:8;RE262:9;RO40:6.9;RS381:7-12;RU7:10;RW250:8-9;SA966:9;SB677:5.7;SC248:7;SD249:9;SE46:7-9;SG65:8;SH290:4-5;SI386:8;SJ47:8;SK421:6.7.9;SL232:8;SM378:8.10;SN221:9;SO252:6-9;SR597:6-7;SS211:9;ST239:7;SV503:8;SX1:10;SY963:8-9;SZ268:8;TA290:4;TC1:10;TD235:8;TG228:8;TH66:8-9;TJ992:9;TK690:4-7;TL670:7-8;TM993:8;TN216:8;TO676:5.7;TR90:10;TT1:10;TV688:5-7;TW886:8-9;TZ255:9;UA380:9;UG256:9;US1:10;UY598:8;UZ998:9;VA39:6-11;VC1:10;VE58:10;VG1:10;VI1:10;VN84:9-10;VU678:5.7;WF681:6;WS685:5.6.7.10;XK383:8-12;YE967:7-9;YT262:9;ZA27:5-9;ZM260:9;ZW263:9".split(";").map(x => {
  const m = x.match(/^([A-Z]{2})(\d+):(.+)$/);
  const lens = m[3].includes("-") ? (([a, b]) => Array.from({ length: b - a + 1 }, (_, i) => a + i))(m[3].split("-").map(Number)) : m[3].split(".").map(Number);
  return [m[1], { cc: m[2], lens }];
}));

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
    const pais = limpiar(d.pais, 2).toUpperCase();
    const telPais = limpiar(d.telPais, 2).toUpperCase();
    const digitos = limpiar(d.telefono, 20).replace(/\D/g, "");
    const correo = limpiar(d.correo, 120).toLowerCase();
    const necesidad = limpiar(d.necesidad, 60);
    const mensaje = limpiar(d.mensaje, 1500);
    if (nombre.length < 2 || !/\p{L}/u.test(nombre)) return json({ ok: false, error: "nombre" }, 400);
    if (!PAISES[pais]) return json({ ok: false, error: "pais" }, 400);
    const pt = PAISES[telPais];
    if (!pt || !pt.lens.includes(digitos.length)) return json({ ok: false, error: "telefono" }, 400);
    if (correo && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(correo)) return json({ ok: false, error: "correo" }, 400);
    if (!necesidad) return json({ ok: false, error: "necesidad" }, 400);

    // ---- verificación de persona (Cloudflare Turnstile) ----
    if (env.TURNSTILE_SECRET) {
      const v = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ secret: env.TURNSTILE_SECRET, response: String(d.ts || ""), remoteip: ip }),
      }).then(r => r.json()).catch(() => ({}));
      if (!v.success || (v.hostname && !HOSTS_TURNSTILE.includes(v.hostname))) return json({ ok: false, error: "verificacion" }, 403);
    }

    // ---- filtros de spam: enlaces, nombre con enlaces y solicitudes repetidas ----
    const enlaces = (s) => (s.match(/https?:\/\/|www\.|\.(ru|cn|xyz|top|click)\b/gi) || []).length;
    if (enlaces(nombre) > 0 || enlaces(mensaje) > 1) return json({ ok: true });
    if (await repetido(pt.cc + digitos)) return json({ ok: true });   // ya nos avisó hoy

    const intl = pt.cc + digitos;
    const tel = `+${pt.cc} ${digitos}`;
    const wa = intl;
    const nombrePais = (iso) => { try { return new Intl.DisplayNames(["es"], { type: "region" }).of(iso); } catch { return iso; } };
    const FROM = env.FROM || "gK1wi Developers <developers@gk1wi.com>";
    const fecha = new Date().toLocaleString("es-MX", { timeZone: "America/Mexico_City", dateStyle: "medium", timeStyle: "short" });

    const saludoWa = encodeURIComponent(lang === "en"
      ? `Hi ${nombre}, this is gK1wi Developers. Thanks for reaching out about ${necesidad.toLowerCase()}.`
      : `Hola ${nombre}, te escribo de gK1wi Developers. Gracias por contactarnos sobre ${necesidad.toLowerCase()}.`);
    const filas = [
      ["Nombre", nombre], ["País", nombrePais(pais)], ["WhatsApp", `${tel} (${nombrePais(telPais)})`], ["Correo", correo || "—"],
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
          text: `🆕 Nuevo cliente — gK1wi Developers\n\n👤 ${nombre}\n🌎 ${nombrePais(pais)}\n📱 ${tel}\n✉️ ${correo || "—"}\n🧩 ${necesidad}\n🌐 ${lang === "en" ? "Inglés" : "Español"} · ${fecha}` + (mensaje ? `\n\n💬 ${mensaje}` : ""),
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
    await marcar(intl);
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

const dupKey = (numero) => new Request(`https://dup.gk1wi.internal/${numero}`);
async function repetido(numero) { return !!(await caches.default.match(dupKey(numero))); }     // mismo número en 24 h
async function marcar(numero) { await caches.default.put(dupKey(numero), new Response("1", { headers: { "Cache-Control": "max-age=86400" } })); }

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
