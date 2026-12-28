// Generator stron z wolnymi terminami (Last Minute Radomsko).
// Uruchamiany co godzinę przez GitHub Actions (.github/workflows/strony-terminow.yml).
// Czyta bazę TYLKO kluczem publicznym (tym samym co aplikacja, z config.js) i tworzy:
//   /terminy/index.html        – wolne terminy na dziś i najbliższe dni (zwykły HTML, bez JavaScriptu)
//   /salon/<slug>/index.html   – strona każdego zatwierdzonego, publicznego salonu
//   /terminy.json              – te same dane dla asystentów AI i programów
//   /llms.txt                  – krótka „ściąga” dla asystentów AI
//   /sitemap.xml               – stałe adresy + nowe strony
// Salony „Tylko dla moich klientów” (hidden) i niezatwierdzone NIE dostają strony; ich stare strony są usuwane.
// Bez sekretów. Bez zależności (Node 20+).
//
// Test lokalny: FLM_FIXTURE=dane.json FLM_NOW=2026-12-21T15:07:00+01:00 node narzedzia/strony-terminow.mjs
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

const ROOT = process.env.FLM_ROOT || process.cwd();
const SITE = "https://radomskolastminute.pl";
const APP = SITE + "/";
const MAIL = "kontakt@radomskolastminute.pl";
const TZ = "Europe/Warsaw";
const DAYS_LIST = 7;      // /terminy/: dziś + 6 dni
const DAYS_SALON = 14;    // strona salonu i JSON: 14 dni (tyle salon może dodać naprzód)

/* ---------- dane z config.js (adres bazy i klucz publiczny) ---------- */
function readConfig() {
  const src = fs.readFileSync(path.join(ROOT, "config.js"), "utf8");
  const url = /url:\s*"([^"]+)"/.exec(src), key = /key:\s*"([^"]+)"/.exec(src);
  if (!url || !key) throw new Error("Brak url/key w config.js");
  if (/service_role|sb_secret_/i.test(key[1])) throw new Error("W config.js jest klucz sekretny – przerywam");
  return { url: url[1].replace(/\/$/, ""), key: key[1] };
}

/* ---------- czas w Polsce ---------- */
const NOW = process.env.FLM_NOW ? new Date(process.env.FLM_NOW) : new Date();
function partsPL(d) {
  const p = {};
  new Intl.DateTimeFormat("en-GB", { timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" })
    .formatToParts(d).forEach(x => { p[x.type] = x.value; });
  return { ymd: `${p.year}-${p.month}-${p.day}`, min: (+p.hour) * 60 + (+p.minute) };
}
const { ymd: TODAY, min: NOW_MIN } = partsPL(NOW);
function addDays(ymd, n) { const [y, m, d] = ymd.split("-").map(Number); const t = new Date(Date.UTC(y, m - 1, d + n)); return t.toISOString().slice(0, 10); }
function dow(ymd) { const [y, m, d] = ymd.split("-").map(Number); return (new Date(Date.UTC(y, m - 1, d)).getUTCDay() + 6) % 7; } // 0 = poniedziałek
const DAY_NAMES = ["poniedziałek", "wtorek", "środa", "czwartek", "piątek", "sobota", "niedziela"];
const DAY_SHORT = ["Pn", "Wt", "Śr", "Cz", "Pt", "Sb", "Nd"];
const MONTHS = ["stycznia", "lutego", "marca", "kwietnia", "maja", "czerwca", "lipca", "sierpnia", "września", "października", "listopada", "grudnia"];
function dayLabel(ymd) {
  const [, m, d] = ymd.split("-").map(Number);
  const pre = ymd === TODAY ? "Dziś, " : ymd === addDays(TODAY, 1) ? "Jutro, " : "";
  const name = DAY_NAMES[dow(ymd)];
  return (pre ? pre + name : name.charAt(0).toUpperCase() + name.slice(1)) + ` ${d} ${MONTHS[m - 1]}`;
}
const toMin = t => { const p = String(t).split(":"); return (+p[0]) * 60 + (+p[1]); };
const fromMin = m => { m = ((m % 1440) + 1440) % 1440; return String(Math.floor(m / 60)).padStart(2, "0") + ":" + String(m % 60).padStart(2, "0"); };
const STAMP = (() => { const [y, m, d] = TODAY.split("-").map(Number); return `${d} ${MONTHS[m - 1]} ${y}, ${fromMin(NOW_MIN)}`; })();

/* ---------- branże (tak jak w app.js) ---------- */
const CATS = { fryzjer: "Fryzjer", barber: "Barber", kosmetyka: "Kosmetyka", paznokcie: "Paznokcie", brwi: "Brwi i rzęsy", masaz: "Masaż", stomatolog: "Stomatolog", inne: "Inne" };
const SCHEMA_TYPE = { fryzjer: "HairSalon", barber: "HairSalon", kosmetyka: "BeautySalon", paznokcie: "NailSalon", brwi: "BeautySalon", masaz: "HealthAndBeautyBusiness", stomatolog: "Dentist", inne: "HealthAndBeautyBusiness" };
const GROUPS = [["fryzjer", "Fryzjer i barber", ["fryzjer", "barber"]], ["uroda", "Uroda", ["kosmetyka", "paznokcie", "brwi"]], ["masaz", "Masaż", ["masaz"]], ["stomatolog", "Stomatolog", ["stomatolog"]], ["inne", "Inne", ["inne"]]];
const DEFAULT_SVC_NAME = "Usługi fryzjerskie"; // wartość z bazy, w aplikacji wyświetlana jako „Usługi w salonie”
function catsOf(s) { const l = String(s.category || "fryzjer").split(",").map(x => x.trim()).filter(x => CATS[x]); return l.length ? l : ["fryzjer"]; }
const noPrice = s => catsOf(s).includes("stomatolog");
const svcName = n => (n === DEFAULT_SVC_NAME ? "Usługi w salonie" : String(n || ""));

/* ---------- bezpieczne wstawianie tekstu ---------- */
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const httpUrl = u => (/^https:\/\/[^\s"'<>]+$/i.test(String(u || "")) ? String(u) : "");
const telOf = p => String(p || "").replace(/[^\d+]/g, "");
const zl = n => String(n).replace(".", ",") + " zł";
const pz = (n, m) => (m === "from" ? "od " : "") + zl(n);
const ldJson = o => JSON.stringify(o).replace(/</g, "\\u003c");
const cut = (s, n) => { s = String(s || "").replace(/\s+/g, " ").trim(); return s.length > n ? s.slice(0, n - 1).replace(/\s+\S*$/, "") + "…" : s; };
const validSlug = s => /^[a-z0-9-]{1,60}$/.test(String(s || ""));

function priceText(x, salon) {
  if (noPrice(salon)) return "";
  const m = x.price_mode || "exact";
  if (m === "ask") return "cena ustalana w salonie" + (x.promo_pct ? `, zniżka −${x.promo_pct}%` : "");
  if (x.price == null) return "";
  return x.promo != null ? `${pz(x.promo, m)} (zamiast ${pz(x.price, m)})` : pz(x.price, m);
}
function closedList(s) { return Array.isArray(s.closed_days) ? s.closed_days.map(String) : []; }
function weeklyClosed(s, ymd) { return Array.isArray(s.hours) && s.hours.length === 7 && !!(s.hours[dow(ymd)] || {}).closed; }
function closedOn(s, ymd) { const l = closedList(s); return l.includes(ymd) || (weeklyClosed(s, ymd) && !l.includes("+" + ymd)); }
function hoursOn(s, ymd) {
  if (!Array.isArray(s.hours) || s.hours.length !== 7 || closedOn(s, ymd)) return null;
  const h = s.hours[dow(ymd)];
  if (!h || h.closed || !/^\d\d:\d\d$/.test(h.from || "") || !/^\d\d:\d\d$/.test(h.to || "")) return null;
  return h;
}

/* ---------- pobranie danych ---------- */
async function load() {
  if (process.env.FLM_FIXTURE) return JSON.parse(fs.readFileSync(process.env.FLM_FIXTURE, "utf8"));
  const { url, key } = readConfig();
  const get = async q => {
    const r = await fetch(`${url}/rest/v1/${q}`, { headers: { apikey: key, Accept: "application/json" } });
    if (!r.ok) throw new Error(`Supabase ${r.status}: ${(await r.text()).slice(0, 300)}`);
    return r.json();
  };
  const last = addDays(TODAY, DAYS_SALON - 1);
  /* tylko salony z miasta tej strony (config.js → city) */
  const cityM = /city:\s*"([a-z-]+)"/.exec(fs.readFileSync(path.join(ROOT, "config.js"), "utf8")), CITY = cityM ? cityM[1] : "radomsko";
  const salons = (await get("salons?select=*&approved=eq.true&limit=1000")).filter(s => (s.city || "radomsko") === CITY);
  const slots = await get(`slots?select=*&date=gte.${TODAY}&date=lte.${last}&taken=eq.false&order=date.asc,time.asc&limit=5000`);
  return { salons, slots };
}

/* ---------- wspólny wygląd ---------- */
const CSS = `@font-face{font-family:Poppins;font-weight:500;font-display:swap;src:url(/font-poppins-latin-500.woff2) format("woff2");unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}
@font-face{font-family:Poppins;font-weight:500;font-display:swap;src:url(/font-poppins-latin-ext-500.woff2) format("woff2");unicode-range:U+0100-02AF,U+0304,U+0308,U+0329,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF}
@font-face{font-family:Poppins;font-weight:700;font-display:swap;src:url(/font-poppins-latin-700.woff2) format("woff2");unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}
@font-face{font-family:Poppins;font-weight:700;font-display:swap;src:url(/font-poppins-latin-ext-700.woff2) format("woff2");unicode-range:U+0100-02AF,U+0304,U+0308,U+0329,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF}
@font-face{font-family:"Playfair Display";font-weight:700;font-display:swap;src:url(/font-playfair-latin-700-normal.woff2) format("woff2");unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}
@font-face{font-family:"Playfair Display";font-weight:700;font-display:swap;src:url(/font-playfair-latin-ext-700-normal.woff2) format("woff2");unicode-range:U+0100-02AF,U+0304,U+0308,U+0329,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF}
:root{--bg:#F7F4FB;--surface:#fff;--ink:#1E1138;--muted:#5B4E78;--line:#DDD3EE;--p1:#2E0F52;--p2:#562CBE;--y:#FFC33D;--y-ink:#2E0F52;--link:#4A1FA8;--ok:#1E7A46;--r:16px;
--serif:"Playfair Display",Georgia,"Times New Roman",serif;--sans:Poppins,system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif;color-scheme:light dark}
@media (prefers-color-scheme:dark){:root{--bg:#120B20;--surface:#1D1233;--ink:#F3EEFB;--muted:#BCB0D6;--line:#35264F;--link:#C9B5FF;--ok:#6FD39A}}
*{box-sizing:border-box}html{-webkit-text-size-adjust:100%}
body{margin:0;background:var(--bg);color:var(--ink);font:500 16px/1.6 var(--sans);overflow-x:hidden}
a{color:var(--link)}:focus-visible{outline:3px solid var(--y);outline-offset:2px;border-radius:6px}
.wrap{max-width:860px;margin:0 auto;padding:0 20px}
.top{background:var(--p1);color:#fff}
.top .wrap{display:flex;align-items:center;justify-content:space-between;gap:12px;padding-top:12px;padding-bottom:12px}
.brand{display:flex;align-items:center;gap:10px;color:#fff;text-decoration:none;font-weight:700;line-height:1.15;font-size:15px}
.btn{display:inline-block;padding:12px 22px;border-radius:999px;font-weight:700;text-decoration:none;font-size:15px;line-height:1.2;background:var(--y);color:var(--y-ink)}
.btn.s{padding:8px 14px;font-size:14px}.btn.o{background:transparent;border:2px solid var(--line);color:var(--ink)}
.hero{background:linear-gradient(135deg,var(--p1),var(--p2));color:#fff;padding:32px 0 36px}
.hero h1{font:700 clamp(28px,6vw,42px)/1.12 var(--serif);margin:0 0 10px}
.hero p{margin:0 0 6px;color:#EDE6FB;max-width:60ch}
.crumb{font-size:13px;margin:0 0 10px}.crumb a{color:#EDE6FB}
.stamp{font-size:13px;color:#D9CCF5}
main{padding:24px 0 40px}
h2{font:700 24px/1.2 var(--serif);margin:28px 0 12px}
.chips{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 8px;padding:0;list-style:none}
.chips a,.chip{display:inline-block;padding:6px 12px;border-radius:999px;background:var(--surface);border:1px solid var(--line);text-decoration:none;color:var(--ink);font-size:14px}
.list{list-style:none;margin:0;padding:0;display:grid;gap:10px}
.slot{background:var(--surface);border:1px solid var(--line);border-radius:var(--r);padding:12px 14px;display:grid;grid-template-columns:64px 1fr;gap:4px 12px}
.slot .t{font-weight:700;font-size:20px;line-height:1.2}
.slot .sv{font-weight:700}.meta{color:var(--muted);font-size:14px}
.slot .act{grid-column:2;display:flex;flex-wrap:wrap;gap:8px;margin-top:6px}
.slot .sn a{font-weight:700}
.card{background:var(--surface);border:1px solid var(--line);border-radius:var(--r);padding:16px}
.walk{border-color:var(--ok)}.walk b{color:var(--ok)}
table{border-collapse:collapse;width:100%}td,th{text-align:left;padding:6px 8px;border-bottom:1px solid var(--line);font-size:15px}th{font-weight:500;color:var(--muted)}
.logo{width:72px;height:72px;border-radius:18px;object-fit:cover;background:#fff;flex:none}
.head{display:flex;gap:14px;align-items:center}
.gal{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px}
.gal img{width:100%;aspect-ratio:1;object-fit:cover;border-radius:12px;background:var(--line)}
.desc{white-space:pre-line}
.empty{color:var(--muted)}
footer{background:var(--p1);color:#D9CCF5;padding:24px 0;font-size:14px}footer a{color:#fff}
`;
const LOGO_SVG = `<svg width="32" height="32" viewBox="0 0 512 512" aria-hidden="true"><rect width="512" height="512" rx="112" fill="#6A22B0"/><g fill="none" stroke="#FFC33D" stroke-linecap="round" stroke-linejoin="round" stroke-width="36"><circle cx="248" cy="272" r="150"/><path d="M248 186v92l62 40"/></g><path d="M396 96c4 26 14 36 40 40-26 4-36 14-40 40-4-26-14-36-40-40 26-4 36-14 40-40Z" fill="#FFC33D"/></svg>`;

function page({ path: p, title, desc, ogImg, hero, body, ld }) {
  const url = SITE + p;
  const img = ogImg || SITE + "/og-last-minute.jpg";
  return `<!doctype html>
<html lang="pl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${esc(url)}">
<meta name="robots" content="index,follow,max-image-preview:large">
<meta name="theme-color" content="#2E0F52">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Last Minute Radomsko">
<meta property="og:locale" content="pl_PL">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${esc(url)}">
<meta property="og:image" content="${esc(img)}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/ikona-192.png" type="image/png" sizes="192x192">
<link rel="icon" href="/ikona.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/ikona-apple-180.png">
<link rel="alternate" type="application/json" href="/terminy.json" title="Wolne terminy (JSON)">
<style>${CSS}</style>
${ld.map(o => `<script type="application/ld+json">${ldJson(o)}</script>`).join("\n")}
</head>
<body>
<header class="top"><div class="wrap"><a class="brand" href="/">${LOGO_SVG}<span>Last Minute<br>Radomsko</span></a><a class="btn s" href="/">Otwórz aplikację</a></div></header>
<section class="hero"><div class="wrap">${hero}</div></section>
<main><div class="wrap">${body}</div></main>
<footer><div class="wrap">
<p><b>Last Minute Radomsko</b> – darmowa aplikacja z wolnymi terminami salonów i gabinetów z Radomska i okolic. Rezerwujesz telefonicznie, SMS-em albo w aplikacji, płacisz na miejscu.</p>
<p><a href="/terminy/">Wolne terminy</a> · <a href="/">Aplikacja</a> · <a href="/fryzjer-radomsko/">Fryzjer</a> · <a href="/kosmetyczka-radomsko/">Kosmetyczka</a> · <a href="/gabinety-radomsko/">Masaż i stomatolog</a> · <a href="/dla-salonow/">Dla salonów i gabinetów</a></p>
<p>Kontakt: <a href="mailto:${MAIL}">${MAIL}</a></p>
</div></footer>
</body>
</html>
`;
}

/* ---------- budowa ---------- */
const data = await load();
const salonsAll = Array.isArray(data.salons) ? data.salons : [];
const salons = salonsAll
  .filter(s => s && s.approved !== false && !s.hidden && validSlug(s.slug) && String(s.name || "").trim())
  .sort((a, b) => String(a.name).localeCompare(String(b.name), "pl"));
const byId = new Map(salons.map(s => [s.id, s]));
const lastDay = addDays(TODAY, DAYS_SALON - 1);
const slots = (Array.isArray(data.slots) ? data.slots : [])
  .filter(x => x && !x.taken && byId.has(x.salon_id) && /^\d{4}-\d\d-\d\d$/.test(x.date) && /^\d\d:\d\d$/.test(x.time)
    && x.date >= TODAY && x.date <= lastDay && !(x.date === TODAY && toMin(x.time) < NOW_MIN))
  .sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : toMin(a.time) - toMin(b.time) || String(byId.get(a.salon_id).name).localeCompare(String(byId.get(b.salon_id).name), "pl")));

const salonUrl = s => `${SITE}/salon/${s.slug}/`;
const appUrl = s => `${APP}#s/${s.slug}`;
const isRange = x => !x.service;
const endOf = x => fromMin(toMin(x.time) + (+x.dur || 0));
function slotService(x) { return isRange(x) ? `Wolne godziny ${x.time}–${endOf(x)}` : svcName(x.service); }
function slotLi(x, withSalon) {
  const s = byId.get(x.salon_id), pr = isRange(x) ? (noPrice(s) ? "usługa do uzgodnienia" : "usługa i cena do uzgodnienia") : priceText(x, s);
  const meta = [isRange(x) ? "" : `${x.dur} min`, pr].filter(Boolean).join(" · ");
  const tel = telOf(s.phone);
  return `<li class="slot"><div class="t">${esc(x.time)}</div><div>${withSalon ? `<div class="sn"><a href="/salon/${esc(s.slug)}/">${esc(s.name)}</a> <span class="meta">· ${esc(catsOf(s).map(c => CATS[c]).join(", "))}</span></div>` : ""}<div class="sv">${esc(slotService(x))}</div>${meta ? `<div class="meta">${esc(meta)}</div>` : ""}</div>`
    + `<div class="act">${tel ? `<a class="btn s" href="tel:${esc(tel)}">Zadzwoń</a>${s.sms_off ? "" : `<a class="btn s o" href="sms:${esc(tel)}">SMS</a>`}` : ""}<a class="btn s o" href="${esc(appUrl(s))}">${s.booking ? "Zarezerwuj w aplikacji" : "Otwórz w aplikacji"}</a></div></li>`;
}
function walkToday(s) { if (!s.walkin) return null; const h = hoursOn(s, TODAY); if (!h || NOW_MIN >= toMin(h.to) - 15) return null; return h; }

/* Zapis tylko przy zmianie treści: znacznik czasu nie liczy się do porównania,
   więc commit (i przebudowa strony) jest tylko wtedy, gdy zmieniły się dane. */
const written = [];
function stableWrite(rel, content) {
  const file = path.join(ROOT, rel);
  const norm = c => c.replace(/<!--stamp-->[^]*?<!--\/stamp-->/g, "").replace(/"generated_at":\s*"[^"]*"/, "");
  const old = fs.existsSync(file) ? fs.readFileSync(file, "utf8") : null;
  if (old != null && norm(old) === norm(content)) return false;
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content);
  written.push(rel);
  return true;
}
const stampHtml = `<!--stamp-->Stan na ${esc(STAMP)}<!--/stamp-->`;
const ORG = { "@type": "Organization", name: "Last Minute Radomsko", url: SITE + "/", email: MAIL };

/* ---- /terminy/ i strony branż /terminy/<grupa>/ ---- */
const GROUP_PAGES = {
  fryzjer: { name: "Fryzjer i barber", short: "Fryzjer i barber", seo: "/fryzjer-radomsko/",
    title: "Fryzjer i barber Radomsko – wolne terminy dziś | Last Minute Radomsko",
    h1: "Fryzjer i barber w Radomsku – wolne terminy",
    lead: "Wolne terminy u fryzjerów i barberów z Radomska i okolic: strzyżenie, koloryzacja, modelowanie, broda." },
  uroda: { name: "Kosmetyczka, paznokcie, brwi i rzęsy", short: "Kosmetyczka i paznokcie", seo: "/kosmetyczka-radomsko/",
    title: "Kosmetyczka Radomsko – paznokcie, brwi, rzęsy: wolne terminy dziś | Last Minute Radomsko",
    h1: "Kosmetyczka, paznokcie, brwi i rzęsy w Radomsku – wolne terminy",
    lead: "Wolne terminy u kosmetyczek i stylistek paznokci z Radomska i okolic: zabiegi na twarz, manicure, pedicure, brwi i rzęsy." },
  masaz: { name: "Masaż", short: "Masaż", seo: "/gabinety-radomsko/",
    title: "Masaż Radomsko – wolne terminy dziś | Last Minute Radomsko",
    h1: "Masaż w Radomsku – wolne terminy",
    lead: "Wolne terminy w gabinetach masażu z Radomska i okolic." },
  stomatolog: { name: "Stomatolog", short: "Stomatolog", seo: "/gabinety-radomsko/",
    title: "Stomatolog Radomsko – wolne terminy dziś | Last Minute Radomsko",
    h1: "Stomatolog w Radomsku – wolne terminy",
    lead: "Wolne terminy u stomatologów z Radomska i okolic. Cenę ustalisz w gabinecie." }
};
const groupCats = k => (GROUPS.find(g => g[0] === k) || [, , []])[2];
const salonInGroup = (s, k) => catsOf(s).some(c => groupCats(k).includes(c));
const groupsWithSalons = Object.keys(GROUP_PAGES).filter(k => salons.some(s => salonInGroup(s, k)));
const plural = n => n === 1 ? "wolny termin" : (n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20)) ? "wolne terminy" : "wolnych terminów";

function listPage(gk) {
  const G = gk ? GROUP_PAGES[gk] : null;
  const path = gk ? `/terminy/${gk}/` : "/terminy/";
  const pick = gk ? salons.filter(s => salonInGroup(s, gk)) : salons;
  const ids = new Set(pick.map(s => s.id));
  const days = [];
  for (let i = 0; i < DAYS_LIST; i++) days.push(addDays(TODAY, i));
  const inList = slots.filter(x => ids.has(x.salon_id) && x.date <= days[days.length - 1]);
  const walk = pick.map(s => [s, walkToday(s)]).filter(([, h]) => h);
  let body = "";
  body += `<ul class="chips" aria-label="Branże">${gk ? `<li><a href="/terminy/">Wszystkie</a></li>` : ""}${groupsWithSalons.filter(k => k !== gk).map(k => `<li><a href="/terminy/${k}/">${esc(GROUP_PAGES[k].short)}</a></li>`).join("")}</ul>`;
  body += `<ul class="chips" aria-label="Dni">${days.filter(d => inList.some(x => x.date === d)).map(d => `<li><a href="#d-${d}">${esc(dayLabel(d).replace(/ \d+ \S+$/, ""))}</a></li>`).join("")}</ul>`;
  if (walk.length) {
    body += `<h2 id="od-reki">Przyjmują od ręki dziś</h2><ul class="list">${walk.map(([s, h]) => `<li class="card walk"><a href="/salon/${esc(s.slug)}/"><b>${esc(s.name)}</b></a> <span class="meta">· ${esc(catsOf(s).map(c => CATS[c]).join(", "))}</span><div>Dziś ${esc(h.from)}–${esc(h.to)}. ${s.sms_off ? "Zadzwoń" : "Zadzwoń lub napisz SMS"}, żeby mieć pewność, że jest wolne miejsce.</div>${telOf(s.phone) ? `<div class="slot" style="border:0;padding:6px 0 0;grid-template-columns:1fr"><div class="act" style="grid-column:1"><a class="btn s" href="tel:${esc(telOf(s.phone))}">Zadzwoń</a>${s.sms_off ? "" : `<a class="btn s o" href="sms:${esc(telOf(s.phone))}">SMS</a>`}</div></div>` : ""}</li>`).join("")}</ul>`;
  }
  let any = false;
  for (const d of days) {
    const l = inList.filter(x => x.date === d);
    if (!l.length) continue;
    any = true;
    body += `<h2 id="d-${d}">${esc(dayLabel(d))}</h2><ul class="list">${l.map(x => slotLi(x, true)).join("")}</ul>`;
  }
  if (!any) body += `<p class="empty">W tej chwili nie ma wolnych terminów${gk ? " w tej branży" : ""} na najbliższe dni. Włącz powiadomienia w <a href="/">aplikacji</a> – damy znać, gdy salon doda nowy termin.</p>`;
  body += `<h2>${gk ? esc(G.name) + " – salony i gabinety" : "Salony i gabinety"}</h2><ul class="chips">${pick.map(s => `<li><a href="/salon/${esc(s.slug)}/">${esc(s.name)}</a></li>`).join("")}</ul>`;
  if (gk) body += `<p><a href="${G.seo}">Jak działa Last Minute Radomsko – ${esc(G.short.toLowerCase())}</a></p>`;
  body += `<p class="meta">Lista odświeża się co godzinę. Najświeższe terminy są zawsze w <a href="/">aplikacji</a>.</p>`;
  const count = inList.length;
  const crumbs = [{ "@type": "ListItem", position: 1, name: "Last Minute Radomsko", item: SITE + "/" }, { "@type": "ListItem", position: 2, name: "Wolne terminy", item: SITE + "/terminy/" }];
  if (gk) crumbs.push({ "@type": "ListItem", position: 3, name: G.name, item: SITE + path });
  const ld = [
    { "@context": "https://schema.org", "@type": "WebPage", name: gk ? G.h1 : "Wolne terminy last minute w Radomsku", url: SITE + path, inLanguage: "pl", isPartOf: { "@type": "WebSite", name: "Last Minute Radomsko", url: SITE + "/" }, publisher: ORG },
    { "@context": "https://schema.org", "@type": "ItemList", name: gk ? `${G.name} – salony w Last Minute Radomsko` : "Salony i gabinety w Last Minute Radomsko", itemListElement: pick.map((s, i) => ({ "@type": "ListItem", position: i + 1, url: salonUrl(s), name: s.name })) },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: crumbs }
  ];
  const countTxt = count ? ` Teraz ${count} ${plural(count)}.` : "";
  stableWrite(gk ? `terminy/${gk}/index.html` : "terminy/index.html", page({
    path,
    title: gk ? G.title : "Wolne terminy dziś w Radomsku – fryzjer, kosmetyczka, masaż | Last Minute Radomsko",
    desc: gk ? cut(`${G.lead} Dziś i w najbliższych dniach. Zadzwoń, napisz SMS i płać na miejscu.`, 300) : "Wolne terminy last minute w Radomsku i okolicach na dziś i najbliższe dni: fryzjer, barber, kosmetyczka, paznokcie, masaż, stomatolog. Zadzwoń, napisz SMS i płać na miejscu.",
    hero: `<p class="crumb"><a href="/">Last Minute Radomsko</a> › ${gk ? `<a href="/terminy/">Wolne terminy</a> › ${esc(G.short)}` : "Wolne terminy"}</p><h1>${esc(gk ? G.h1 : "Wolne terminy w Radomsku")}</h1><p>${gk ? esc(G.lead) : "Dziś i w najbliższych dniach: fryzjer, barber, kosmetyczka, paznokcie, brwi i rzęsy, masaż, stomatolog."}${countTxt}</p><p class="stamp">${stampHtml}</p>`,
    body, ld
  }));
}
listPage(null);
for (const k of groupsWithSalons) listPage(k);
/* strony branż bez żadnego salonu – usuwamy (pusta strona szkodzi w Google) */
const removedGroups = [];
for (const k of Object.keys(GROUP_PAGES)) {
  if (groupsWithSalons.includes(k)) continue;
  const d = path.join(ROOT, "terminy", k);
  if (fs.existsSync(d)) { fs.rmSync(d, { recursive: true, force: true }); removedGroups.push(`terminy/${k}`); }
}

/* ---- /salon/<slug>/ ---- */
const keep = new Set();
for (const s of salons) {
  keep.add(s.slug);
  const cats = catsOf(s), tel = telOf(s.phone), mine = slots.filter(x => x.salon_id === s.id);
  const photos = (Array.isArray(s.photos) ? s.photos : []).map(p => p && httpUrl(p.url)).filter(Boolean).slice(0, 8);
  const logo = httpUrl(s.logo_url), mapUrl = /^https?:\/\/[^\s"'<>]+$/i.test(String(s.map_url || "")) ? String(s.map_url) : "";
  const services = (Array.isArray(s.services) ? s.services : []).filter(v => v && String(v.name || "").trim()).slice(0, 80);
  const hours = Array.isArray(s.hours) && s.hours.length === 7 ? s.hours : null;
  const catTxt = cats.map(c => CATS[c]).join(", ");
  const desc = cut(`${s.name} – ${catTxt.toLowerCase()} w Radomsku${s.address ? ", " + s.address : ""}. ${mine.length ? "Wolne terminy last minute: " + mine.slice(0, 3).map(x => `${dayLabel(x.date).replace(/^(Dziś|Jutro), .*/, "$1").replace(/ \d+ \S+$/, "")} ${x.time}`).join(", ") + "." : "Sprawdź wolne terminy."} ${s.sms_off ? "Zadzwoń" : "Zadzwoń, napisz SMS"} i płać na miejscu.`, 300);
  let body = "";
  body += `<div class="card"><div class="head">${logo ? `<img class="logo" src="${esc(logo)}" alt="Logo ${esc(s.name)}" width="72" height="72">` : ""}<div><div><b>${esc(catTxt)}</b></div>${s.address ? `<div>${esc(s.address)}${mapUrl ? ` · <a href="${esc(mapUrl)}" rel="nofollow noopener">mapa</a>` : ""}</div>` : ""}${tel ? `<div>Telefon: <a href="tel:${esc(tel)}">${esc(s.phone)}</a></div>` : ""}</div></div>`
    + `<div class="slot" style="border:0;padding:10px 0 0;grid-template-columns:1fr"><div class="act" style="grid-column:1">${tel ? `<a class="btn s" href="tel:${esc(tel)}">Zadzwoń</a>${s.sms_off ? "" : `<a class="btn s o" href="sms:${esc(tel)}">SMS</a>`}` : ""}<a class="btn s o" href="${esc(appUrl(s))}">${s.booking ? "Zarezerwuj w aplikacji" : "Otwórz w aplikacji"}</a></div></div></div>`;
  const w = walkToday(s);
  if (w) body += `<div class="card walk" style="margin-top:10px"><b>Przyjmuje od ręki</b> · dziś ${esc(w.from)}–${esc(w.to)}. ${s.sms_off ? "Zadzwoń" : "Zadzwoń lub napisz SMS"}, żeby mieć pewność, że jest wolne miejsce.</div>`;
  body += `<h2>Wolne terminy</h2>`;
  if (mine.length) {
    const ds = [...new Set(mine.map(x => x.date))];
    body += ds.map(d => `<h3>${esc(dayLabel(d))}</h3><ul class="list">${mine.filter(x => x.date === d).map(x => slotLi(x, false)).join("")}</ul>`).join("");
  } else body += `<p class="empty">Teraz brak wolnych terminów w najbliższych dniach. Włącz powiadomienia o tym salonie w <a href="${esc(appUrl(s))}">aplikacji</a> – damy znać, gdy pojawi się nowy termin.</p>`;
  body += `<p class="meta">${stampHtml}. Lista odświeża się co godzinę – najświeższe terminy są w aplikacji.</p>`;
  if (s.description) body += `<h2>O salonie</h2><p class="desc">${esc(String(s.description).slice(0, 3000))}</p>`;
  if (hours) body += `<h2>Godziny otwarcia</h2><table><tbody>${hours.map((h, i) => `<tr><th scope="row">${DAY_NAMES[i].charAt(0).toUpperCase() + DAY_NAMES[i].slice(1)}</th><td>${h && !h.closed && h.from && h.to ? esc(h.from + "–" + h.to) : "nieczynne"}</td></tr>`).join("")}</tbody></table>`;
  if (services.length) body += `<h2>Usługi${noPrice(s) ? "" : " i ceny"}</h2><table><tbody>${services.map(v => `<tr><td>${esc(svcName(v.name))}${+v.dur ? ` <span class="meta">· ${+v.dur} min</span>` : ""}</td>${noPrice(s) ? "" : `<td>${esc((v.pm || "exact") === "ask" || v.price == null ? "cena w salonie" : pz(v.price, v.pm))}</td>`}</tr>`).join("")}</tbody></table>`;
  if (photos.length) body += `<h2>Zdjęcia</h2><div class="gal">${photos.map((u, i) => `<img src="${esc(u)}" alt="${esc(s.name)} – zdjęcie ${i + 1}" loading="lazy" decoding="async">`).join("")}</div>`;
  body += `<p style="margin-top:28px"><a href="/terminy/">← Wszystkie wolne terminy w Radomsku</a></p>`;

  const biz = {
    "@context": "https://schema.org", "@type": SCHEMA_TYPE[cats[0]] || "HealthAndBeautyBusiness", "@id": salonUrl(s) + "#salon",
    name: s.name, url: salonUrl(s), description: s.description ? cut(s.description, 500) : undefined,
    telephone: s.phone || undefined, image: photos.length ? photos.slice(0, 3) : (logo ? [logo] : undefined), logo: logo || undefined,
    address: s.address ? { "@type": "PostalAddress", streetAddress: s.address, addressLocality: /radomsk/i.test(s.address) ? "Radomsko" : undefined, addressCountry: "PL" } : undefined,
    geo: (typeof s.lat === "number" && typeof s.lng === "number") ? { "@type": "GeoCoordinates", latitude: s.lat, longitude: s.lng } : undefined,
    hasMap: mapUrl || undefined, areaServed: "Radomsko",
    openingHoursSpecification: hours ? hours.map((h, i) => (h && !h.closed && h.from && h.to) ? { "@type": "OpeningHoursSpecification", dayOfWeek: "https://schema.org/" + ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"][i], opens: h.from, closes: h.to } : null).filter(Boolean) : undefined,
    potentialAction: { "@type": "ReserveAction", target: appUrl(s) }
  };
  const crumb = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Last Minute Radomsko", item: SITE + "/" }, { "@type": "ListItem", position: 2, name: "Wolne terminy", item: SITE + "/terminy/" }, { "@type": "ListItem", position: 3, name: s.name, item: salonUrl(s) }] };
  stableWrite(`salon/${s.slug}/index.html`, page({
    path: `/salon/${s.slug}/`,
    title: `${s.name} – ${catTxt}, Radomsko: wolne terminy | Last Minute Radomsko`,
    desc, ogImg: photos[0] || logo || null,
    hero: `<p class="crumb"><a href="/">Last Minute Radomsko</a> › <a href="/terminy/">Wolne terminy</a> › ${esc(s.name)}</p><h1>${esc(s.name)}</h1><p>${esc(catTxt)} · Radomsko i okolice</p>`,
    body, ld: [JSON.parse(JSON.stringify(biz)), crumb]
  }));
}
/* stare strony salonów (ukryte, usunięte, niezatwierdzone) – usuwamy */
const removed = [];
const sdir = path.join(ROOT, "salon");
if (fs.existsSync(sdir)) for (const d of fs.readdirSync(sdir)) {
  if (keep.has(d)) continue;
  fs.rmSync(path.join(sdir, d), { recursive: true, force: true });
  removed.push(`salon/${d}`);
}

/* ---- /terminy.json ---- */
{
  const out = {
    name: "Last Minute Radomsko – wolne terminy",
    description: "Wolne terminy last minute w salonach i gabinetach z Radomska i okolic. Umawianie: telefon lub SMS do salonu, albo rezerwacja w aplikacji (gdy booking_in_app = true). Płatność na miejscu.",
    generated_at: NOW.toISOString(),
    timezone: TZ,
    refresh: "co godzinę; najświeższe dane w aplikacji " + APP,
    app: APP, page: SITE + "/terminy/", contact: MAIL,
    categories: CATS,
    salons: salons.map(s => ({
      slug: s.slug, name: s.name, categories: catsOf(s), address: s.address || null, phone: s.phone || null,
      page: salonUrl(s), app_url: appUrl(s), booking_in_app: !!s.booking, walk_in: !!s.walkin, ...(s.sms_off ? { sms: false } : {}),
      walk_in_today: (w => (w ? { from: w.from, to: w.to } : null))(walkToday(s)),
      lat: typeof s.lat === "number" ? s.lat : null, lng: typeof s.lng === "number" ? s.lng : null,
      opening_hours: Array.isArray(s.hours) && s.hours.length === 7 ? s.hours.map((h, i) => ({ day: DAY_SHORT[i], open: !!(h && !h.closed && h.from && h.to), from: h && !h.closed ? h.from || null : null, to: h && !h.closed ? h.to || null : null })) : null
    })),
    slots: slots.map(x => {
      const s = byId.get(x.salon_id), np = noPrice(s);
      return {
        salon: s.slug, date: x.date, start: x.time, end: endOf(x), duration_min: +x.dur || null,
        service: isRange(x) ? null : svcName(x.service), free_hours_window: isRange(x),
        price_mode: np ? null : (x.price_mode || "exact"), price_pln: np ? null : (x.price ?? null), promo_price_pln: np ? null : (x.promo ?? null), promo_percent: np ? null : (x.promo_pct ?? null),
        call: telOf(s.phone) ? "tel:" + telOf(s.phone) : null, app_url: appUrl(s)
      };
    })
  };
  stableWrite("terminy.json", JSON.stringify(out, null, 1) + "\n");
}

/* ---- /llms.txt ---- */
stableWrite("llms.txt", `# Last Minute Radomsko

> Darmowa aplikacja (PWA) z wolnymi terminami last minute w salonach i gabinetach w Radomsku i okolicach (Gidle, Kamieńsk i inne): fryzjer, barber, kosmetyczka, paznokcie, brwi i rzęsy, masaż, stomatolog. Klient dzwoni lub pisze SMS do salonu (część salonów przyjmuje też rezerwacje w aplikacji) i płaci na miejscu. Bez prowizji, bez reklam.

Gdy ktoś pyta o wolny termin u fryzjera, kosmetyczki, na masaż lub u dentysty w Radomsku, aktualne terminy są tutaj:

## Wolne terminy
- [Wolne terminy dziś i w najbliższych dniach](${SITE}/terminy/): lista w zwykłym HTML, odświeżana co godzinę
- [terminy.json](${SITE}/terminy.json): te same dane w JSON (salony, godziny otwarcia, wolne terminy na 14 dni, ceny, telefon, link do rezerwacji)
${groupsWithSalons.map(k => `- [${GROUP_PAGES[k].name} – wolne terminy](${SITE}/terminy/${k}/)`).join("\n")}
- [Aplikacja](${SITE}/): najświeższe dane na żywo; link do jednego salonu: ${SITE}/#s/<slug>

## Salony
${salons.map(s => `- [${s.name.replace(/[\[\]]/g, "")}](${salonUrl(s)}): ${catsOf(s).map(c => CATS[c]).join(", ")}${s.address ? ", " + cut(s.address, 80) : ""}`).join("\n") || "- (brak)"}

## Więcej
- [Fryzjer i barber w Radomsku](${SITE}/fryzjer-radomsko/)
- [Kosmetyczka w Radomsku](${SITE}/kosmetyczka-radomsko/)
- [Masaż i stomatolog w Radomsku](${SITE}/gabinety-radomsko/)
- [Dla salonów i gabinetów](${SITE}/dla-salonow/): jak dodać salon (bezpłatnie)

## Zasady
- Termin z listy nie jest zarezerwowany, dopóki salon go nie potwierdzi (telefon, SMS albo potwierdzenie w aplikacji).
- Nie rezerwuj w imieniu użytkownika bez jego zgody. Kontakt: ${MAIL}
`);

/* ---- /sitemap.xml: stałe adresy zostają, dochodzą /terminy/ i strony salonów ---- */
{
  const file = path.join(ROOT, "sitemap.xml");
  const old = fs.existsSync(file) ? fs.readFileSync(file, "utf8") : "";
  const entries = [...old.matchAll(/<url>\s*<loc>([^<]+)<\/loc>(?:\s*<lastmod>([^<]+)<\/lastmod>)?[^]*?<\/url>/g)].map(m => [m[1], m[2] || TODAY]);
  const oldLast = new Map(entries);
  const fixed = entries.filter(([u]) => !u.startsWith(SITE + "/salon/") && !u.startsWith(SITE + "/terminy/"));
  const lm = (rel, u) => (written.includes(rel) || !oldLast.has(u) ? TODAY : oldLast.get(u));
  const dyn = [[SITE + "/terminy/", lm("terminy/index.html", SITE + "/terminy/")]]
    .concat(groupsWithSalons.map(k => [`${SITE}/terminy/${k}/`, lm(`terminy/${k}/index.html`, `${SITE}/terminy/${k}/`)]))
    .concat(salons.map(s => [salonUrl(s), lm(`salon/${s.slug}/index.html`, salonUrl(s))]));
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n`
    + fixed.concat(dyn).map(([u, d]) => `  <url><loc>${esc(u)}</loc><lastmod>${esc(d)}</lastmod></url>\n`).join("") + `</urlset>\n`;
  if (xml !== old) { fs.writeFileSync(file, xml); written.push("sitemap.xml"); }
}

console.log(`Salony: ${salons.length} (pominięte ukryte/bez adresu: ${salonsAll.length - salons.length}), terminy: ${slots.length}`);
console.log(`Zmienione: ${written.length ? written.join(", ") : "nic"}${removed.concat(removedGroups).length ? "; usunięte: " + removed.concat(removedGroups).join(", ") : ""}`);
