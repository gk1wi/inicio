/* gK1wi Developers — utilidades compartidas (idioma, encabezado, animaciones de entrada) */
window.GK = (() => {
  /* ============ EDITA AQUÍ TUS DATOS ============ */
  const CONFIG = {
    version:  "4.2.1",                         // versión del sitio (se muestra en el pie de página)
    empresa:  "gK1wi Developers",
    nombre:   "Irving Pardo Canales",
    correo:   "developers@gk1wi.com",
    apiContacto: "https://developers.gk1wi.com/api/contacto",  // Cloudflare Worker (ruta) que envía el formulario
    turnstile: "0x4AAAAAAGrefhyOHMSAOJhr",                              // Site Key de Cloudflare Turnstile (anti-spam). Vacío = desactivado
    urlSitio: "https://developers.gk1wi.com"    // el QR apunta a urlSitio + /contacto/
  };

  const $ = id => document.getElementById(id);
  let dict = null, lang = "es";

  /* idioma: 1) lo que eligió antes  2) idioma del navegador  3) zona horaria de México -> es */
  function detect() {
    try { const s = localStorage.getItem("gk-lang"); if (s === "es" || s === "en") return s; } catch (e) {}
    const f = ((navigator.languages && navigator.languages[0]) || navigator.language || "").toLowerCase();
    if (f.startsWith("es")) return "es";
    if (f.startsWith("en")) return "en";
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    return /^America\/(Mexico_City|Monterrey|Merida|Cancun|Chihuahua|Ciudad_Juarez|Hermosillo|Mazatlan|Tijuana|Matamoros|Ojinaga|Bahia_Banderas)$/.test(tz) ? "es" : "en";
  }
  function apply(next, save) {
    lang = next; const T = dict[lang];
    document.documentElement.lang = lang;
    if (T.title) document.title = T.title;
    document.querySelectorAll("[data-i18n]").forEach(el => { const v = T[el.dataset.i18n]; if (v != null) el.innerHTML = v; });
    document.querySelectorAll("[data-i18n-ph]").forEach(el => { const v = T[el.dataset.i18nPh]; if (v != null) el.placeholder = v; });
    const b = $("lang");
    if (b) { b.textContent = lang === "es" ? "EN" : "ES"; b.setAttribute("aria-label", lang === "es" ? "Switch to English" : "Cambiar a español"); }
    if (save) try { localStorage.setItem("gk-lang", lang); } catch (e) {}
    document.dispatchEvent(new CustomEvent("gk:lang", { detail: lang }));
  }
  function i18n(d) {
    dict = d; apply(detect(), false);
    const b = $("lang"); if (b) b.addEventListener("click", () => apply(lang === "es" ? "en" : "es", true));
  }

  /* tema blanco / negro (se recuerda entre visitas) */
  const th = $("theme");
  function setTheme(t) {
    document.documentElement.dataset.theme = t;
    const m = document.querySelector("meta[name=theme-color]"); if (m) m.content = t === "light" ? "#f5f5f3" : "#070707";
    if (th) th.setAttribute("aria-label", (lang === "en" ? (t === "light" ? "Switch to dark mode" : "Switch to light mode") : (t === "light" ? "Cambiar a modo oscuro" : "Cambiar a modo claro")));
  }
  if (th) th.addEventListener("click", () => {
    const t = document.documentElement.dataset.theme === "light" ? "dark" : "light";
    setTheme(t); try { localStorage.setItem("gk-theme", t); } catch (e) {}
  });
  document.addEventListener("gk:lang", () => setTheme(document.documentElement.dataset.theme || "dark"));

  /* encabezado con fondo al hacer scroll */
  const hdr = $("hdr");
  if (hdr) { const f = () => hdr.classList.toggle("scrolled", scrollY > 8); addEventListener("scroll", f, { passive: true }); f(); }

  /* aparición suave al hacer scroll */
  const rv = document.querySelectorAll(".rv");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }),
      { rootMargin: "0px 0px -8% 0px", threshold: .12 });
    rv.forEach((el, i) => { el.style.setProperty("--i", i % 4); io.observe(el); });
  } else rv.forEach(el => el.classList.add("in"));

  const yr = $("yr"); if (yr) yr.textContent = new Date().getFullYear();
  const ver = $("ver"); if (ver) ver.textContent = "v" + CONFIG.version;

  /* barra de avance de lectura (páginas legales) */
  const bar = $("bar");
  if (bar) { const f = () => { const h = document.documentElement.scrollHeight - innerHeight; bar.style.transform = "scaleX(" + (h > 0 ? scrollY / h : 0) + ")"; };
    addEventListener("scroll", f, { passive: true }); addEventListener("resize", f); f(); }

  return { CONFIG, i18n, get lang() { return lang; }, t: k => dict[lang][k] };
})();
